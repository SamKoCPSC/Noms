#!/usr/bin/env python3
"""Exercise the actual Rust About component, navigation and full-viewport village.
Run against a local web build: python scripts/tests/test-about-village-browser.py URL OUTPUT
The controlled RAF measures animation time independently of software GPU speed.
"""
import asyncio, base64, json, math, sys
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from playwright.async_api import async_playwright
CLOCK = '''(()=>{const nativeRAF=requestAnimationFrame.bind(window);window.paint=()=>new Promise(r=>nativeRAF(()=>nativeRAF(r)));
let q=new Map(),id=0,t=performance.now();requestAnimationFrame=f=>{q.set(++id,f);return id};cancelAnimationFrame=i=>q.delete(i);
window.step=async(n,dt=80)=>{for(let i=0;i<n;i++){t+=dt;const a=[...q.values()];q.clear();for(const f of a)f(t);await new Promise(r=>setTimeout(r,0));}}})();'''
async def ready(page):
    await page.wait_for_selector('.about-tour.is-flight')
    for _ in range(900):
        await page.evaluate('step(1)'); await page.wait_for_timeout(100)
        if await page.locator('#about-tour').get_attribute('data-entry-state')=='ready' and await page.locator('#story-three-canvas').get_attribute('data-ready')=='true':
            await page.evaluate('paint()'); return
        if await page.locator('#about-tour').get_attribute('data-renderer')=='fallback':
            raise AssertionError('Unexpected reading fallback')
    raise AssertionError('Village did not load')
async def screenshot(page,path):
    cdp=await page.context.new_cdp_session(page)
    result=await cdp.send('Page.captureScreenshot',{'format':'png','fromSurface':False,'captureBeyondViewport':False})
    path.write_bytes(base64.b64decode(result['data'])); await cdp.detach()
async def settle(page):
    await page.evaluate('paint()'); await page.evaluate('step(22)'); await page.evaluate('paint()')
async def geometry(page,i):
    return await page.evaluate('''i=>{const c=document.querySelector('#story-three-canvas'),p=document.querySelector(`#panel-${i}`),s=document.querySelector('#tour-scene-framing');const b=e=>{let r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]};return {canvas:b(c),panel:b(p),slot:b(s),model:JSON.parse(c.dataset.modelBounds),progress:+c.dataset.progress,overflow:p.scrollHeight>p.clientHeight+1,frame:[document.documentElement.clientWidth,innerHeight],scroll:scrollY}}''',i)
async def check_scroll_braking(page):
    # Equal scroll distances on either side of a stop keep its card in view.
    # Continuing to scroll carries the camera through the middle of the leg.
    await page.mouse.move(180, 250)
    canvas = page.locator('#story-three-canvas')
    leg_height = await page.locator('.waypoint').nth(10).evaluate('e=>e.clientHeight')

    async def wheel(fraction):
        y = await page.evaluate('scrollY')
        pixels = round(fraction * leg_height)
        await page.mouse.wheel(0, pixels)
        await page.wait_for_function('y => Math.abs(scrollY - y) <= 1', arg=y + pixels, polling=25)
        await settle(page)
        return float(await canvas.get_attribute('data-progress'))

    before = await wheel(-.1)
    after = await wheel(.2)
    assert 9.97 < before < 10 < after < 10.03, (before, after)
    assert abs((10 - before) - (after - 10)) < .002
    assert await page.locator('#panel-10').evaluate('p=>+p.style.opacity') > .9
    paused = await wheel(.4)
    assert abs(paused - 10.5) < .003, paused
    await page.evaluate('step(45)')
    assert float(await canvas.get_attribute('data-progress'))==paused
    assert await page.locator('#about-tour').get_attribute('data-camera-moving')=='false'
    assert await page.locator('.story-panel').evaluate_all('ps=>ps.every(p=>p.scrollTop===0)')

async def check_explore(page, out, progress):
    canvas = page.locator('#story-three-canvas')
    button = page.locator('#village-look-toggle')
    # Enter midway through the walk to check that the tour can resume between stops.
    fraction = progress % 1
    scroll = math.sqrt(fraction) / (math.sqrt(fraction) + math.sqrt(1 - fraction))
    await page.locator('.waypoint').nth(int(progress)).evaluate('(e,t)=>window.scrollBy(0,e.getBoundingClientRect().top+e.clientHeight*t)', scroll)
    await settle(page)
    async def pose():
        return await canvas.evaluate('e=>[JSON.parse(e.dataset.cameraEye),e.dataset.modelBounds,e.dataset.projection,e.dataset.progress]')
    saved = await pose()
    saved_scroll = await page.evaluate('scrollY')
    assert abs(float(saved[3])-progress)<.002
    assert await button.inner_text()=='Explore village'
    await button.click()
    await page.evaluate('step(1)')
    await page.evaluate('step(1,1200)')
    assert await page.locator('#story').evaluate('s=>s.inert')
    lowered = await pose()
    assert lowered[0][1]<saved[0][1]-2 and lowered[3]==saved[3]
    mobile = page.viewport_size['width']<=700
    assert await page.locator('.touch-walk-help' if mobile else '.desktop-walk-help').is_visible()
    if mobile:
        session = await page.context.new_cdp_session(page)
        await session.send('Emulation.setTouchEmulationEnabled',{'enabled':True})
        box = await page.locator('#village-walk-stick').bounding_box()
        finger = {'x':box['x']+box['width']/2,'y':box['y']+box['height']*.2,'id':1}
        async def touch(kind,points):
            await session.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':points})
        await touch('touchStart',[finger])
        await touch('touchStart',[finger,{'x':240,'y':380,'id':2}])
        await touch('touchMove',[finger,{'x':260,'y':370,'id':2}])
        await page.evaluate('step(7)')
        await touch('touchEnd',[])
        await session.detach()
    else:
        await page.mouse.click(580,350)
        await page.wait_for_function("document.pointerLockElement?.id === 'village-look-surface'",polling=50)
        async def check_speed(expected):
            start = (await pose())[0]
            await page.evaluate('step(1,50)')
            end = (await pose())[0]
            speed = math.hypot(end[0]-start[0], end[2]-start[2]) / .05
            assert abs(speed-expected)<.05,(speed,expected)
        # Check consecutive physics steps without allowing time to ramp or coast.
        await page.keyboard.down('w')
        await page.evaluate('step(1,50)')  # wake the idle renderer
        await check_speed(5.)
        await page.keyboard.down('ShiftLeft')
        await check_speed(10.)
        await page.keyboard.up('ShiftLeft')
        await check_speed(5.)
        await page.keyboard.up('w')
        await check_speed(0.)
        await page.evaluate('step(4,50)')  # allow the last footstep to settle
        standing = (await pose())[0]
        await page.keyboard.down('ControlLeft')
        await page.evaluate('step(1,50)')
        assert abs((await pose())[0][1]-standing[1]+.6)<.001
        await page.keyboard.down('d')
        await page.evaluate('step(1,50)')
        await check_speed(2.5)
        await page.keyboard.up('d')
        await page.keyboard.up('ControlLeft')
        await page.evaluate('step(4,50)')
        ground = (await pose())[0]
        await page.keyboard.down('Space')
        await page.evaluate('step(1,50)')
        await page.evaluate('step(8,50)')
        assert abs((await pose())[0][1]-ground[1]-3.0)<.001
        # A fresh press in midair and key repeats after landing cannot start another jump.
        await page.keyboard.up('Space')
        await page.keyboard.down('Space')
        await page.evaluate('step(7,50)')  # 350 ms after the apex, just above the ground
        assert 0.30 < (await pose())[0][1]-ground[1] < 0.33
        await page.evaluate('step(1,50)')
        assert (await pose())[0]==ground
        await page.keyboard.down('Space')
        await page.evaluate('step(3,50)')
        assert (await pose())[0]==ground
        await page.keyboard.up('Space')
        await page.keyboard.press('Space')
        await page.evaluate('step(3,50)')
        assert (await pose())[0][1]>ground[1]
        await page.evaluate('step(18,50)')
        assert (await pose())[0]==ground
        await page.mouse.move(600,350)
        await page.keyboard.press('Escape')
        await page.keyboard.up('w')
        await page.wait_for_function('!document.pointerLockElement',polling=50)
    await page.evaluate('step(8)')
    walking = await pose()
    assert math.dist(walking[0],lowered[0])>.2 and walking[3]==saved[3]
    await page.evaluate('step(4)')
    assert await pose()==walking
    await page.keyboard.press('ArrowLeft')
    await page.evaluate('step(2)')
    turned = await pose()
    assert turned[0]==walking[0] and turned[1]!=walking[1]
    await screenshot(page,out/f'first-person-{int(progress)}.png')
    await button.click()
    await page.evaluate('step(1)')
    await page.evaluate('step(1,1201)')
    assert await pose()==saved
    assert abs(await page.evaluate('scrollY') - saved_scroll) <= 1
    assert await button.inner_text()=='Explore village'
    print('PASS first-person movement and return to fractional tour pose',flush=True)

async def check_unlock_dismissal(page):
    explore = page.locator('#village-look-toggle')
    canvas = page.locator('#story-three-canvas')
    async def height():
        return await canvas.evaluate('e => JSON.parse(e.dataset.cameraEye)[1]')

    await explore.click()
    await page.evaluate('step(1)')
    await page.evaluate('step(1,1201)')
    ground = await height()
    for key in ('Space', 'Enter'):
        if key == 'Enter':
            # Earn the second sticker without leaving Explore.
            await page.evaluate("""() => {
                for (const name of ['penguini','cattatouille','owlfredo','terrimisu','pandacotta'])
                    window.dispatchEvent(new CustomEvent('noms:discovery', {detail: 'village.wave.' + name}))
            }""")
        await page.locator('.unlock-close').focus(timeout=3000)
        if key == 'Space':
            await page.keyboard.press('Shift+Tab')
            assert await page.locator('.unlock-copy a').evaluate("""async link => {
                await Promise.all(link.closest('.unlock-toast').getAnimations().map(a => a.finished))
                const style = getComputedStyle(link)
                const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset)
                const rect = link.getBoundingClientRect()
                const title = link.closest('.unlock-copy').querySelector('strong')
                return link.matches(':focus-visible') && style.outlineStyle !== 'none'
                    && rect.height >= 44 && rect.top - ring > title.getBoundingClientRect().bottom
            }""")
            await page.keyboard.press('Tab')
        await page.keyboard.press(key)
        await page.evaluate('step(3,50)')
        assert await page.locator('.unlock-toast').count() == 0, key
        assert await page.locator('#about-tour[data-walking]').count() == 1
        assert await height() == ground, key

    # Once focus leaves the notification, Space should jump again.
    await page.keyboard.press('Space')
    await page.evaluate('step(3,50)')
    assert await height() > ground
    await page.evaluate('step(18,50)')
    await explore.click()
    await page.evaluate('step(1)')
    await page.evaluate('step(1,1201)')
    print('PASS notification keyboard dismissal and Explore jump', flush=True)

async def check_soundtrack(page):
    music = page.locator('noms-tour-soundtrack')
    audio = music.locator('audio')
    credits = music.get_by_role('button', name='Music credits')
    play = music.locator('.tour-music-play')
    tracks = await music.locator('[data-audio]').evaluate_all(
        'links => links.map(link => new URL(link.dataset.audio, location.href).href)')
    assert len(set(tracks)) == 3

    async def wait_for_track(previous=None):
        await page.wait_for_function("""previous => {
            const a = document.querySelector('noms-tour-soundtrack audio');
            return a.currentSrc && a.currentSrc !== previous && !a.paused && a.currentTime > 0;
        }""", arg=previous, polling=50)
        return await audio.evaluate('a => a.currentSrc')

    order = [await wait_for_track()]
    assert await play.inner_text() == 'Pause music'
    await play.click()
    await credits.click()
    assert await music.locator('#tour-music-panel').is_visible()
    await credits.click()
    assert await audio.evaluate('a => a.paused')
    assert await play.inner_text() == 'Play music'
    await play.click()
    assert await wait_for_track() == order[0]

    explore = page.locator('#village-look-toggle')
    for _ in range(2):
        await explore.click()
        await page.evaluate('step(1)')
        await page.evaluate('step(1,1201)')
        assert await audio.evaluate('a => !a.paused && a.currentSrc') == order[0]

    for _ in range(5):
        # Simulate the track boundary so this check also works on servers without byte ranges.
        await audio.dispatch_event('ended')
        order.append(await wait_for_track(order[-1]))
    assert set(order[:3]) == set(order[3:]) == set(tracks)
    assert order[2] != order[3]
    await play.click()
    print('PASS shuffled soundtrack, pause/resume and continuous Explore playback', flush=True)

async def check_kitchen_collision(page):
    canvas = page.locator('#story-three-canvas')
    button = page.locator('#village-look-toggle')
    async def position():
        x, _, z = json.loads(await canvas.get_attribute('data-camera-eye'))
        return x, z
    await button.click()
    await page.evaluate('step(1)'); await page.evaluate('step(1,1201)')
    start = await position()
    mobile = page.viewport_size['width'] <= 700
    if mobile:
        session = await page.context.new_cdp_session(page)
        await session.send('Emulation.setTouchEmulationEnabled', {'enabled': True})
        box = await page.locator('#village-walk-stick').bounding_box()
        async def stick(kind, fraction):
            point = {'x': box['x']+box['width']/2, 'y': box['y']+box['height']*fraction, 'id': 1}
            await session.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind=='touchEnd' else [point]})
        await stick('touchStart', .1)
    else:
        await page.keyboard.down('ShiftLeft')
        await page.keyboard.down('w')
    await page.evaluate('step(60,80)')
    blocked = await position()
    assert 8 < math.dist(start,blocked) < 16, (start,blocked)
    await page.evaluate('step(6,80)')
    assert math.dist(blocked,await position())<.01
    if mobile:
        await stick('touchMove', .9)
    else:
        await page.keyboard.up('w')
        await page.keyboard.up('ShiftLeft')
        await page.keyboard.down('s')
    await page.evaluate('step(6,80)')
    assert math.dist(blocked,await position())>1
    if mobile:
        await stick('touchEnd', .9)
        await session.detach()
    else:
        await page.keyboard.up('s')
    await button.click()
    await page.evaluate('step(1)'); await page.evaluate('step(1,1201)')
    print('PASS kitchen furniture blocks travel and allows retreat',flush=True)

async def check_incremental_jump(browser, url):
    context = await browser.new_context(viewport={'width':393,'height':852})
    page = await context.new_page()
    last_preview, bedroom, library = asyncio.Event(), asyncio.Event(), asyncio.Event()
    retry_started = asyncio.Event()
    attempts = 0
    requests = []
    page.on('request', lambda request: requests.append(request.url))

    async def hold(route, gate):
        await gate.wait()
        await route.continue_()

    async def load_bedroom(route):
        nonlocal attempts
        attempts += 1
        if attempts == 1:
            await route.abort()
        else:
            retry_started.set()
            await hold(route, bedroom)

    try:
        await page.route('**/preview-riverside-campsite.glb', lambda route: hold(route, last_preview))
        await page.route('**/bedroom*.glb', load_bedroom)
        await page.route('**/library*.glb', lambda route: hold(route, library))
        await page.goto(url + '#gather', wait_until='domcontentloaded')
        canvas = page.locator('#story-three-canvas')
        root = page.locator('#about-tour')
        await page.wait_for_selector('#story-three-canvas[data-loaded-models="12"]', state='attached', timeout=120000)
        assert await root.get_attribute('data-entry-state') == 'loading'
        bar = page.get_by_role('progressbar', name='Tour loading progress')
        assert await bar.is_visible()
        assert await bar.evaluate('p => p.value === 12 && p.max === 13')
        last_preview.set()
        await page.wait_for_selector('.is-flight[data-entry-state=ready][data-active-stop="11"]', timeout=120000)
        assert await page.locator('#tour-loading-progress').evaluate('p => p.position === 1')
        assert not await bar.is_visible()
        assert await canvas.get_attribute('data-loaded-models') == '13'
        assert await canvas.get_attribute('data-preview-models') == '10'
        assert requests.count(urljoin(page.url, await root.get_attribute('data-village-garden-url'))) == 1
        assert not any(u.endswith('/preview-garden.glb') for u in requests)
        assert attempts == 0

        await page.evaluate("location.hash = 'creator'")
        await asyncio.wait_for(retry_started.wait(), timeout=90)
        assert attempts == 2
        assert not await page.locator('#village-room-poster').is_visible()
        assert await canvas.get_attribute('data-preview-models') == '10'
        await page.evaluate("location.hash = 'why'")
        await page.wait_for_selector('#about-tour[data-active-stop="1"]')
        assert not await page.locator('#village-room-poster').is_visible()
        library.set()
        await page.wait_for_selector('#story-three-canvas[data-preview-models="9"]', timeout=90000)
        bedroom.set()
        await page.wait_for_selector('#story-three-canvas[data-preview-models="8"]', timeout=90000)
        assert await canvas.get_attribute('data-loaded-models') == '13'
        print('PASS entry waits for the last preview, deep link opens in detail, and previews stay visible during retries and jumps', flush=True)
    finally:
        for gate in (last_preview, bedroom, library):
            gate.set()
        await context.close()

async def check_preview_fallback(browser, url):
    context = await browser.new_context(viewport={'width':393,'height':852})
    page = await context.new_page()
    release = asyncio.Event()
    async def delay_detail(route):
        await release.wait()
        await route.continue_()
    try:
        await page.route('**/preview-garden.glb', lambda route: route.abort())
        await page.route('**/garden*.glb', delay_detail)
        await page.goto(url, wait_until='domcontentloaded')
        await page.wait_for_selector('#story-three-canvas[data-loaded-models="12"]', state='attached', timeout=120000)
        assert await page.locator('#about-tour').get_attribute('data-entry-state') == 'loading'
        release.set()
        await page.wait_for_selector('.is-flight[data-entry-state=ready]', timeout=120000)
        canvas = page.locator('#story-three-canvas')
        assert await canvas.get_attribute('data-loaded-models') == '13'
        assert await canvas.get_attribute('data-preview-models') == '10'
        print('PASS failed preview replaced by detail before opening', flush=True)
    finally:
        release.set()
        await context.close()

async def main(url,out):
    assert urlsplit(url).hostname in ['127.0.0.1','localhost'];out.mkdir(parents=True,exist_ok=True)
    async with async_playwright() as p:
        browser=await p.chromium.launch(executable_path='/usr/bin/chromium',args=['--autoplay-policy=no-user-gesture-required','--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        initial_viewport={'width':393,'height':852} if '--mobile' in sys.argv else {'width':1280,'height':900}
        context=await browser.new_context(viewport=initial_viewport,device_scale_factor=1)
        await context.add_init_script(CLOCK);page=await context.new_page();page.set_default_timeout(120000)
        errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url))
        await page.goto(url);await ready(page)
        root = page.locator('#about-tour')
        canvas = page.locator('#story-three-canvas')
        assert await canvas.get_attribute('data-opening-models') == '13'
        assert await canvas.get_attribute('data-loaded-models') == '13'
        assert await canvas.get_attribute('data-preview-models') == '11'
        assert await canvas.get_attribute('data-resident-models') == '12'
        for attr in ['data-village-world-url', 'data-village-kitchen-url']:
            assert requests.count(urljoin(page.url, await root.get_attribute(attr))) == 1, attr
        for building in ['stock-pot', 'sauce', 'ham-cheese', 'french-alliums', 'ninos', 'apricot-villa']:
            interior_url = await root.get_attribute(f'data-village-{building}-url')
            assert interior_url and urljoin(page.url, interior_url) not in requests, f'{building} loaded during opening'
        assert not any('/assets/about/' in u and '.glb' in u and '/village/' not in u for u in requests),'Legacy scenes fetched'
        layout_url = await root.get_attribute('data-village-layout-url')
        layout = await (await page.request.get(urljoin(page.url,layout_url))).json()
        preview_dir = urljoin(page.url, await root.get_attribute('data-village-previews-url')).rstrip('/')
        for stop in layout['stops'][1:]:
            name = stop['id']
            assert requests.count(f'{preview_dir}/preview-{name}.glb') == 1, name
            assert urljoin(page.url, await root.get_attribute(f'data-village-{name}-url')) not in requests, name
        # The loading curtain reveals a distant kitchen, then the camera
        # reaches exactly the ordinary first-stop pose without scrolling.
        first=layout['stops'][0]['pose']
        async def eye():
            return json.loads(await page.locator('#story-three-canvas').get_attribute('data-camera-eye'))
        first_waypoint_top=await page.locator('.waypoint').first.evaluate('e=>e.getBoundingClientRect().top')
        assert abs(first_waypoint_top)<2,first_waypoint_top
        wide=await eye()
        assert math.dist(wide,first['target'])>2*math.dist(first['eye'],first['target'])
        await screenshot(page,out/'opening-wide.png')
        await page.evaluate('step(1)')
        await page.evaluate('step(1,2400)')
        assert 0<math.dist(await eye(),first['eye'])<math.dist(wide,first['eye'])
        await page.evaluate('step(1,2400)')
        assert math.dist(await eye(),first['eye'])<1e-5
        assert await page.locator('#about-tour').get_attribute('data-camera-moving')=='false'
        print('PASS opening approach and first-stop landing',flush=True)
        await check_unlock_dismissal(page)
        await check_soundtrack(page)
        await check_kitchen_collision(page)
        await check_explore(page,out,.55)
        await page.locator(".waypoint").first.evaluate("e=>e.scrollIntoView({behavior:'instant'})")
        await settle(page)
        results=[]
        for width,height in ([(393,852),(360,640)] if '--mobile' in sys.argv else [(1280,900),(393,852),(360,640)]):
            await page.set_viewport_size({'width':width,'height':height});await settle(page)
            for i in ([0,7,11] if '--smoke' in sys.argv else [0,2,4,6,8,10,1,3,5,7,9,11]):
                await page.evaluate('i=>{location.hash=document.querySelectorAll(".waypoint")[i].id;dispatchEvent(new HashChangeEvent("hashchange"))}',i)
                await page.evaluate('step(1)');await page.evaluate('step(1,1000)');await page.evaluate('paint()');g=await geometry(page,i);results.append(g)
                assert abs(g['progress']-i)<.002,g
                assert g['canvas']==[0,0,g['frame'][0],height],g
                assert not g['overflow'],g
                assert g['panel'][1]>=70 and g['panel'][3]<height-30,g
                if width>700: assert g['panel'][2]<g['model'][0],g
                else: assert g['panel'][3]<g['model'][1],g
                assert g['model'][0]>=-1 and g['model'][2]<=width+1 and g['model'][3]<=height+1,g
                if (width,height) in [(1280,900),(393,852)] and i in [0,1,7,11]: await screenshot(page,out/f'{width}-stop-{i}.png')
                print('PASS framing',width,height,i,flush=True)
        # A 6400ms quintic transition accelerates gently, then brakes symmetrically.
        label=await page.locator('#panel-0 .next-link').text_content()
        assert label.strip()=='Next page',repr(label)
        await page.set_viewport_size({'width':393,'height':852});await settle(page)
        await page.locator('#panel-11 .back-link').evaluate('e=>e.click()')
        samples=[]
        await page.evaluate('step(1)')
        for _ in range(3):
            await page.evaluate('step(1,1600)')
            assert await page.locator('#about-tour').get_attribute('data-camera-moving')=='true'
            samples.append(11-float(await page.locator('#story-three-canvas').get_attribute('data-progress')))
        early,middle,late=samples
        assert 0<early<.15 and abs(middle-.5)<.002 and .85<late<1,samples
        assert middle-early>early and abs((1-late)-early)<.002,samples
        await page.evaluate('step(1,1600)');assert await page.locator('#about-tour').get_attribute('data-camera-moving')=='false'
        assert abs(float(await page.locator('#story-three-canvas').get_attribute('data-progress'))-10)<.001
        assert await page.evaluate('document.activeElement.id')=='title-10'
        await check_scroll_braking(page)
        await check_explore(page,out,9.7)
        await page.locator('#village-view-toggle').click();assert await page.locator('#about-tour').get_attribute('data-renderer')=='fallback'
        await page.locator('#village-view-toggle').click();await settle(page);assert await page.locator('#about-tour').get_attribute('data-renderer')=='three-village'
        await page.locator('#story-three-canvas').evaluate('c=>c.dispatchEvent(new Event("webglcontextlost",{cancelable:true}))')
        assert await page.locator('#about-tour').get_attribute('data-renderer')=='fallback'
        assert await page.locator('.story-panel[inert]').count()==0
        assert not errors,errors
        print('PASS button timing, wheel over text, reading return, context loss',flush=True)
        (out/'geometry.json').write_text(json.dumps(results,indent=2))
        await context.close()
        await check_incremental_jump(browser,url)
        await check_preview_fallback(browser,url)
        for case in ['reduced','failure','loading-exit']:
            ctx=await browser.new_context(viewport={'width':393,'height':852},reduced_motion='reduce' if case=='reduced' else 'no-preference')
            tab=await ctx.new_page();seen=[];tab.on('request',lambda r:seen.append(r.url))
            if case=='failure': await ctx.route('**/assets/about/village/layout.json',lambda r:r.abort())
            release=asyncio.Event()
            if case=='loading-exit':
                async def stall(route):
                    await release.wait()
                    try:await route.abort()
                    except Exception:pass
                await ctx.route('**/preview-*.glb',stall)
            await tab.goto(url)
            if case=='loading-exit':
                await tab.wait_for_selector('#tour-loader-read',state='visible')
                await tab.locator('#tour-loader-read').evaluate('e=>e.click()')
                release.set()
            await tab.wait_for_selector('.about-tour.is-reader')
            assert await tab.locator('.story-panel[inert]').count()==0
            if case=='reduced':assert not any('/village/' in u and '.glb' in u for u in seen)
            print('PASS',case,flush=True);await ctx.close()
        await browser.close()
asyncio.run(main(sys.argv[1],Path(sys.argv[2])))
