import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

const [input, output] = process.argv.slice(2);
const { outputFiles } = await build({
  entryPoints: [new URL('basic-preview.js', import.meta.url).pathname],
  minify: true, write: false, bundle: true, format: 'iife',
});
const license = await readFile(new URL('../../../../tools/about/three/THREE-LICENSE.txt',import.meta.url),'utf8');
const model = await readFile(input, 'base64');
await writeFile(output, `<!doctype html>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>How to boil one egg · Noms</title>
<!-- ${license} -->
<style>
body {margin:0;background:#fff1d9;color:#36211d;font:600 16px system-ui;overflow:hidden}
canvas{display:block}
button,output{position:fixed;bottom:6%;left:50%;transform:translateX(-50%);white-space:nowrap}
button{font:inherit;color:white;cursor:pointer;padding:12px 22px;border-radius:99px;background:#332520ed;border:1px solid #fff9;box-shadow:0 4px 16px #38252036}
button:focus-visible,button:hover{outline:3px solid #ff745c}
kbd{border-radius:5px;background:#fff6e4;padding:2px 7px;color:#32241c;font:700 15px system-ui}
output{top:50%;bottom:auto}
.sr-only{width:1px;height:1px;clip-path:inset(50%);overflow:hidden}
@media(pointer:coarse){.key{display:none}}
@media(pointer:fine){.tap{display:none}}
</style>
<canvas aria-label="Kitchen counter with a plate and three trays of eggs"></canvas>
<output role="status">Preparing the kitchen…</output>
<button hidden><span class="key">Press <kbd>F</kbd></span><span class="tap">Tap</span> to boil one egg</button>
<script id="kitchen" type="application/octet-stream">${model}</script>
<script>${outputFiles[0].text.replaceAll('</script', '<\\/script')}</script>`);
