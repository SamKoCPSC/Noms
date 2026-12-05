import { BackSide, DoubleSide, WebGLRenderTarget } from 'three';

// GLTFLoader asks for all compressed buffer views together. Yield between small
// batches so decoding a room doesn't occupy a whole input/animation frame.
export function createStreamDecoder(decoder, signal) {
  let tail = decoder.ready, deadline = 0;
  return {
    supported: decoder.supported,
    decodeGltfBufferAsync(...args) {
      const result = tail.then(async () => {
        signal.throwIfAborted();
        if (performance.now() >= deadline) {
          if (globalThis.scheduler?.yield) await globalThis.scheduler.yield();
          else await new Promise(resolve => setTimeout(resolve, 0));
          signal.throwIfAborted();
          deadline = performance.now() + 4;
        }
        return decoder.decodeGltfBufferAsync(...args);
      });
      tail = result.catch(() => {});
      return result;
    },
  };
}

// One GPU operation per frame across both streaming slots. A zero-timeout
// fence check keeps the browser from waiting synchronously on earlier uploads.
export function createRoomPreparation(renderer) {
  const gl = renderer.getContext();
  const linearTarget = new WebGLRenderTarget(1, 1);
  const jobs = [], pendingPrograms = new Map();
  let frame = null, fence = null, paused = false, closed = false;
  let preparedGlassScene = false;
  let quietAfter = 0, needsRoom = false, upgradingPreview = false, nextMovingStep = 0;

  function wake() {
    if (!closed && !paused && jobs.length && frame === null) frame = requestAnimationFrame(runNext);
  }

  function runNext() {
    frame = null;
    // During camera motion, leave GPU time for the visible village. A missing
    // destination always advances, including when both load slots are occupied.
    const now = performance.now();
    const movingInVillage = !needsRoom && now < quietAfter;
    if (movingInVillage && (!upgradingPreview || now < nextMovingStep)) {
      wake();
      return;
    }
    if (fence) {
      if (gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) {
        wake();
        return;
      }
      gl.deleteSync(fence);
      fence = null;
    }
    // A shader linking in the driver can wait while another room uploads a texture.
    const index = jobs.findIndex(job => !job.program || job.program.isReady());
    if (index !== -1) {
      const [job] = jobs.splice(index, 1);
      try {
        if (job.work) {
          job.work();
          fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          if (movingInVillage) nextMovingStep = performance.now() + 180;
        }
        job.resolve();
      } catch (error) { job.reject(error); }
    }
    wake();
  }

  function schedule(work, program) {
    return new Promise((resolve, reject) => {
      if (closed) throw new DOMException('Tour closed', 'AbortError');
      jobs.push({ work, program, resolve, reject });
      wake();
    });
  }

  return {
    async prepare(root, camera, scene, materials, configureMaterials) {
      // A room can generate a reflection map while configuring its materials.
      // Give this its own frame before starting the shader and texture work.
      if (configureMaterials) await schedule(configureMaterials);
      const textures = new Set(), glass = [];
      let hasTransmission = false;
      for (const material of materials) {
        for (const value of Object.values(material)) {
          if (value?.isTexture && !value.isRenderTargetTexture) textures.add(value);
        }
        if (material.transmission > 0) {
          hasTransmission = true;
          if (material.side === DoubleSide) glass.push(material);
        }
      }
      let shaders;
      await schedule(() => {
        const existing = new Set(renderer.info.programs);
        // Match both passes of Three's glass renderer: linear refraction and the screen.
        const target = renderer.getRenderTarget();
        try {
          renderer.setRenderTarget(linearTarget);
          // The first physical pane also draws the existing preview world
          // into its refraction target, including the sky and instanced trees.
          if (hasTransmission && !preparedGlassScene) {
            renderer.compile(scene, camera);
            preparedGlassScene = true;
          }
          renderer.compile(root, camera, scene);
          // Three renders the backs of double-sided glass into the transmission target.
          if (glass.length && !renderer.extensions.has('WEBGL_multisampled_render_to_texture')) {
            for (const material of glass) material.side = BackSide;
            renderer.compile(root, camera, scene);
          }
        } finally {
          for (const material of glass) material.side = DoubleSide;
          renderer.setRenderTarget(target);
        }
        renderer.compile(root, camera, scene);
        for (const program of renderer.info.programs) {
          if (existing.has(program)) continue;
          // In the pinned Three renderer, first uniform access initializes both
          // uniforms and attribute locations, even for a precompiled program.
          const task = schedule(() => program.getUniforms(), program)
            .finally(() => pendingPrograms.delete(program));
          pendingPrograms.set(program, task);
        }
        shaders = [...pendingPrograms.values()];
      });
      async function uploadTextures() {
        for (const texture of textures) await schedule(() => renderer.initTexture(texture));
      }
      await Promise.all([...shaders, uploadTextures()]);
      // Let the last upload finish on the GPU before the first visible draw.
      await schedule();
    },
    pause() {
      paused = true;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    },
    update(moving, waiting, replacingPreview = false) {
      if (moving) quietAfter = performance.now() + 150;
      needsRoom = waiting;
      upgradingPreview = replacingPreview;
      paused = false;
      wake();
    },
    dispose() {
      closed = true;
      if (frame !== null) cancelAnimationFrame(frame);
      if (fence) gl.deleteSync(fence);
      linearTarget.dispose();
      for (const job of jobs.splice(0)) job.reject(new DOMException('Tour closed', 'AbortError'));
    },
  };
}
