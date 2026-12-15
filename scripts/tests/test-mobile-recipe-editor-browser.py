#!/usr/bin/env python3
"""Mobile authoring and keyboard viewport regressions in a local mock-auth stack."""
import argparse
import asyncio
import json
import re
import uuid
from pathlib import Path
from urllib.parse import urlsplit

from editor_layout import check_ingredient_layout

VIEWPORT = """(() => {
  const viewport = new EventTarget();
  let height = null, offset = 0;
  Object.defineProperties(viewport, {
    height: {get: () => height ?? window.innerHeight},
    width: {get: () => window.innerWidth},
    offsetTop: {get: () => offset}, offsetLeft: {get: () => 0},
    pageTop: {get: () => window.scrollY + offset},
    pageLeft: {get: () => window.scrollX}, scale: {get: () => 1}
  });
  Object.defineProperty(window, 'visualViewport', {configurable: true, get: () => viewport});
  window.editorKeyboard = (nextHeight = null, nextOffset = 0) => {
    height = nextHeight; offset = nextOffset;
    viewport.dispatchEvent(new Event('resize'));
    viewport.dispatchEvent(new Event('scroll'));
  };
})();"""


async def main(args):
    from playwright.async_api import async_playwright, expect
    expect.set_options(timeout=30000)
    assert re.fullmatch(r'noms-[a-z0-9][a-z0-9-]*', args.instance)
    meta = dict(line.split('=', 1) for line in
                (Path('/tmp/noms-dev') / args.instance / 'metadata').read_text().splitlines() if '=' in line)
    base = meta['APP_URL']
    assert meta['STATE'] == 'ready' and urlsplit(base).hostname in {'127.0.0.1', 'localhost', '::1'}
    args.output.mkdir(parents=True, exist_ok=True)
    checks, errors = [], []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path='/usr/bin/chromium', args=['--disable-dev-shm-usage'])
        context = await browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        await context.add_init_script(VIEWPORT)
        await context.route(re.compile(r'https://fonts\.(googleapis|gstatic)\.com/'), lambda route: route.abort())
        page = await context.new_page()
        page.set_default_navigation_timeout(120000)
        page.on('pageerror', lambda error: errors.append(str(error)))
        suffix = uuid.uuid4().hex[:10]
        await page.goto(base + '/login', wait_until='networkidle')
        await page.get_by_role('link', name='Continue with Google').click()
        await page.locator('input[name=username]').fill('mobile-editor-' + suffix)
        await page.locator('textarea[name=claims]').fill(json.dumps({
            'email': f'mobile-editor-{suffix}@example.test', 'email_verified': True, 'name': 'Mobile Editor Demo'}))
        await page.locator('input[type=submit]').click()
        await page.wait_for_url(base + '/**')
        await page.goto(base + '/recipes/new', wait_until='networkidle')
        await page.get_by_label('Recipe name', exact=True).fill('Mobile recipe ' + suffix)
        await page.get_by_label('Servings', exact=True).fill('2')
        await page.get_by_label('Prep time in minutes', exact=True).fill('10')
        await page.get_by_label('Cook time in minutes', exact=True).fill('20')
        await page.get_by_label('Description', exact=True).fill('A quick chickpea supper.')
        visibility = page.get_by_role('button', name='Visibility when published', exact=True)
        visibility_menu = page.get_by_role('menu', name='Visibility when published', exact=True)
        await visibility.tap()
        await expect(visibility_menu.get_by_role('menuitemradio')).to_have_count(3)
        await visibility_menu.get_by_role('menuitemradio', name='Unlisted', exact=False).tap()
        await expect(visibility).to_contain_text('Unlisted')
        await expect(visibility_menu).to_be_hidden()
        await visibility.press('ArrowDown')
        await page.keyboard.press('End')
        await expect(visibility_menu.get_by_role('menuitemradio', name='Public', exact=False)).to_be_focused()
        await page.keyboard.press('Enter')
        await expect(visibility).to_be_focused()
        await expect(visibility).to_contain_text('Public')
        await visibility.press('ArrowDown')
        await page.keyboard.press('Escape')
        await expect(visibility_menu).to_be_hidden()
        await expect(visibility).to_be_focused()
        await visibility.evaluate("el=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top-700,behavior:'instant'})")
        await visibility.tap()
        # Responsive reflow must keep the compact menu anchored and field-width.
        await visibility.evaluate("el=>el.style.width='250px'")
        await page.wait_for_timeout(100)
        menu_box, field_box = await visibility_menu.bounding_box(), await visibility.bounding_box()
        assert abs(field_box['y'] - menu_box['y'] - menu_box['height'] - 4) <= 2
        assert abs(field_box['width'] - menu_box['width']) <= 1
        for option in await visibility_menu.get_by_role('menuitemradio').all():
            assert 31 <= (await option.bounding_box())['height'] <= 33
        await visibility.evaluate("el=>el.style.removeProperty('width')")
        await visibility_menu.get_by_role('menuitemradio', name='Private', exact=False).tap()
        await expect(visibility).to_contain_text('Private')
        checks.append('themed visibility menu supports touch, keyboard, Escape, and anchoring through reflow')
        print('PASS:', checks[-1], flush=True)
        sections = page.get_by_role('navigation', name='Recipe editor sections', exact=True)
        await sections.get_by_role('link', name='Ingredients', exact=False).click()
        await page.get_by_role('button', name='+ Add Ingredient', exact=True).click()
        name = page.get_by_label('Ingredient 1 name', exact=True)
        await name.fill('Chickpeas')
        await name.press('Escape')
        await page.get_by_label('Ingredient 1 amount', exact=True).fill('200')
        await page.get_by_label('Ingredient 1 unit', exact=True).fill('g')
        await page.get_by_label('Ingredient 1 unit', exact=True).press('Enter')
        primary = page.locator('.recipe-ingredient-editor').first
        await primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True).click()
        await page.get_by_label('Ingredient 1 text before', exact=True).fill('Acme')
        await page.get_by_label('Ingredient 1 text after', exact=True).fill(', drained and rinsed')
        await primary.locator(':scope > .recipe-ingredient-substitutions > summary').click()
        await primary.get_by_role('button', name='Add substitution', exact=True).click()
        await page.get_by_label('Ingredient 1 substitution 1 name', exact=True).fill('White beans')
        await page.get_by_label('Ingredient 1 substitution 1 name', exact=True).press('Escape')
        await page.get_by_label('Ingredient 1 substitution 1 amount', exact=True).fill('200')
        await page.get_by_label('Ingredient 1 substitution 1 unit', exact=True).fill('g')
        await page.get_by_label('Ingredient 1 substitution 1 unit', exact=True).press('Enter')

        async def keyboard(opened):
            await expect(page.locator('html')).to_have_attribute('data-mobile-keyboard', 'open' if opened else 'closed')
            toolbar = page.locator('.recipe-editor__actions')
            if opened:
                await expect(toolbar).to_be_hidden()
            else:
                await expect(toolbar).to_be_visible()

        async def check_toolbar(button_count):
            toolbar = page.locator('.recipe-editor__actions')
            await expect(toolbar.get_by_role('button')).to_have_count(button_count)
            assert (await toolbar.bounding_box())['height'] <= 64
            await expect(toolbar).to_have_css('box-shadow', 'none')
            await expect(toolbar.get_by_role('button', name='Draft actions', exact=True)).to_be_visible()
            for button in await toolbar.get_by_role('button').all():
                # Measure rendered text, excluding the visually hidden menu name.
                assert await button.evaluate("""el => {
                    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                    const lines = [];
                    while (walker.nextNode()) {
                        const node = walker.currentNode;
                        if (!node.textContent.trim() || node.parentElement.closest('.sr-only')) continue;
                        const range = document.createRange();
                        range.selectNodeContents(node);
                        lines.push(...range.getClientRects());
                    }
                    return lines.length > 0 && lines.every(r => Math.abs(r.top - lines[0].top) < 2);
                }""")
                await expect(button).to_have_css('box-shadow', 'none')
                assert 'system-ui' in await button.evaluate('el=>getComputedStyle(el).fontFamily')

        for width in [320, 390, 430, 760]:
            await page.set_viewport_size({'width': width, 'height': 844})
            await page.evaluate('editorKeyboard()')
            await keyboard(False)
            for prefix in ['Ingredient 1', 'Ingredient 1 substitution 1']:
                field = page.get_by_label(prefix + ' name', exact=True)
                basic = field.locator('xpath=ancestor::div[contains(@class,"recipe-ingredient-basic")]')
                await check_ingredient_layout(page, basic, prefix, width)
            assert (await sections.bounding_box())['height'] <= 52
            tab_boxes = [await link.bounding_box() for link in await sections.get_by_role('link').all()]
            assert max(box['y'] for box in tab_boxes) - min(box['y'] for box in tab_boxes) <= 1
            assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            await check_toolbar(4)
            timing = page.locator('.recipe-editor__timing')
            timing_boxes = [await timing.get_by_role('spinbutton', name=label, exact=True).bounding_box()
                            for label in ['Prep time in minutes', 'Cook time in minutes', 'Servings']]
            assert max(box['y'] for box in timing_boxes) - min(box['y'] for box in timing_boxes) <= 1
            assert max(box['height'] for box in timing_boxes) - min(box['height'] for box in timing_boxes) <= 1
            for label in await timing.locator('label > span').all():
                assert await label.evaluate('el=>el.scrollWidth<=el.clientWidth'), (width, await label.inner_text())
            panels = page.locator('.recipe-editor__panel')
            await expect(panels).to_have_count(6)
            panel_boxes = []
            for panel in await panels.all():
                await expect(panel).to_be_visible()
                panel_boxes.append(await panel.bounding_box())
                assert float((await panel.evaluate('el=>getComputedStyle(el).rowGap')).replace('px','')) <= 14
            for previous, current in zip(panel_boxes, panel_boxes[1:]):
                assert 0 <= current['y'] - previous['y'] - previous['height'] <= 21
        checks.append('aligned time/servings inputs, single-line minute labels, compact gaps and all six sections continuously visible')
        print('PASS:', checks[-1], flush=True)
        await page.set_viewport_size({'width': 390, 'height': 844})
        for label in ['Notes', 'Basics', 'Photos', 'Ingredients', 'Method', 'Equipment', 'Basics']:
            heading = page.locator('#recipe-' + label.lower())
            await sections.get_by_role('link', name=label, exact=False).click()
            await expect(heading).to_be_focused()
            await expect(sections.get_by_role('link', name=label, exact=False)).to_have_attribute('aria-current', 'location')
            await expect(name).to_have_value('Chickpeas')
            box = await heading.bounding_box()
            nav_box = await sections.bounding_box()
            assert box['y'] >= nav_box['y'] + nav_box['height'] - 2
            assert box['y'] < 760
        await page.screenshot(path=str(args.output / 'basics-mobile.png'))
        await sections.get_by_role('link', name='Ingredients', exact=False).click()
        checks.append('section tabs scroll and focus every section without hiding fields or losing ingredient values')
        print('PASS:', checks[-1], flush=True)
        checks.append('full-width primary/substitution names, quantity alignment, modifiers below quantity, single-row sections and flat toolbar at 320–760px')
        print('PASS:', checks[-1], flush=True)

        await page.set_viewport_size({'width': 390, 'height': 844})
        await page.evaluate('editorKeyboard()')
        await name.focus()
        await name.press('Escape')
        await keyboard(False)  # Hardware keyboard or ordinary focus must keep actions.
        await page.evaluate('editorKeyboard(760)')
        await keyboard(False)  # Browser chrome is not an onscreen keyboard.
        await page.evaluate('editorKeyboard(500, 20)')
        await keyboard(True)
        await expect(page.locator('.recipe-editor__contents')).to_have_css('position', 'static')
        await page.evaluate('editorKeyboard()')
        await keyboard(False)  # Closing the keyboard does not require blurring.
        await page.evaluate('editorKeyboard(500)')
        await page.set_viewport_size({'width': 390, 'height': 500})
        await keyboard(True)  # Regression: Android resizes BOTH viewports.
        await name.fill('Chickpeas, cooked')
        await name.press('Escape')
        await name.evaluate('el=>el.scrollIntoView({block:"center",behavior:"instant"})')
        await page.screenshot(path=str(args.output / 'keyboard-open.png'))
        await page.set_viewport_size({'width': 390, 'height': 844})
        await page.evaluate('editorKeyboard()')
        await keyboard(False)
        await expect(name).to_have_value('Chickpeas, cooked')
        await page.get_by_label('Ingredient 1 optional', exact=True).focus()
        await page.evaluate('editorKeyboard(500)')
        await keyboard(False)  # Checkboxes never imply a text keyboard.
        await page.evaluate('editorKeyboard()')
        checks.append('keyboard open/close, viewport panning, resize-both Android behavior, hardware focus, browser chrome, and checkbox focus')
        print('PASS:', checks[-1], flush=True)

        # Last tabs remain reachable without remounting the autosaved draft.
        retained_name = await name.element_handle()
        await sections.get_by_role('link', name='Notes', exact=False).click()
        await expect(page.locator('.recipe-editor__notes')).to_be_visible()
        await sections.get_by_role('link', name='Ingredients', exact=False).click()
        await expect(name).to_have_value('Chickpeas, cooked')
        assert await retained_name.evaluate('el=>el.isConnected'), 'Section switching must retain the input DOM'
        await expect(page.get_by_label('Ingredient 1 text before', exact=True)).to_have_value('Acme')
        await expect(page.get_by_role('button', name='Saved', exact=True)).to_be_visible()
        await page.reload(wait_until='networkidle')
        await expect(page.get_by_label('Prep time in minutes', exact=True)).to_have_value('10')
        await expect(page.get_by_label('Cook time in minutes', exact=True)).to_have_value('20')
        await expect(page.get_by_label('Servings', exact=True)).to_have_value('2')
        for panel in await page.locator('.recipe-editor__panel').all():
            await expect(panel).to_be_visible()
        await sections.get_by_role('link', name='Ingredients', exact=False).click()
        await primary.get_by_role('button', name='Edit Ingredient 1', exact=True).click()
        await name.press('Escape')
        await primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True).click()
        await expect(page.get_by_label('Ingredient 1 text after', exact=True)).to_have_value(', drained and rinsed')
        await check_toolbar(4)
        await page.get_by_role('button', name='Review', exact=True).click()
        dialog = page.get_by_role('dialog')
        await expect(dialog.get_by_role('heading', name='Review your recipe', exact=True)).to_be_visible()
        await dialog.get_by_role('button', name='Keep editing', exact=True).click()
        await expect(dialog).to_have_count(0)
        await keyboard(False)
        checks.append('last section navigation, retained field values, saved draft reload, four-action toolbar and publication review')
        print('PASS:', checks[-1], flush=True)
        await sections.get_by_role('link', name='Ingredients', exact=False).click()
        await page.screenshot(path=str(args.output / 'editor-mobile.png'))

        await sections.get_by_role('link', name='Method', exact=False).click()
        for index, step in enumerate(['Make sauce', 'Prepare vegetables', 'Dice onions'], 1):
            await page.get_by_role('button', name='+ Add Step', exact=True).click()
            await page.get_by_label(f'Method step {index}', exact=True).fill(step)

        async def step_action(index, action):
            await page.get_by_role('button', name=f'Step {index} actions', exact=True).click()
            await page.get_by_role('menuitem', name=action, exact=True).click()

        for index in [2, 3, 3]:
            await step_action(index, 'Indent step')
        grips = page.locator('.recipe-editor__step-row .editor-grip')
        positions = 'nodes => nodes.map(node => node.getBoundingClientRect().left)'
        first, second, third = await grips.evaluate_all(positions)
        assert second - first >= 8 and third - second >= 8, (first, second, third)
        await step_action(3, 'Outdent step')
        assert await grips.evaluate_all(positions) == [first, second, second]
        checks.append('mobile step numbers visibly reflect indentation and outdenting')

        await page.set_viewport_size({'width': 1440, 'height': 1000})
        await keyboard(False)
        await expect(page.locator('.recipe-editor__actions')).to_have_css('position', 'static')
        await expect(page.get_by_role('button', name='Review & publish', exact=True)).to_be_visible()
        await sections.get_by_role('link', name='Notes', exact=False).click()
        await expect(page.locator('#recipe-notes')).to_be_focused()
        await expect(sections.get_by_role('link', name='Notes', exact=False)).to_have_attribute('aria-current', 'location')
        await sections.get_by_role('link', name='Basics', exact=False).click()
        await expect(page.locator('#recipe-basics')).to_be_focused()
        await page.screenshot(path=str(args.output / 'basics-desktop.png'))
        await page.get_by_role('button', name='Toggle theme', exact=True).click()
        await page.set_viewport_size({'width': 390, 'height': 844})
        await expect(page.locator('html')).to_have_class(re.compile('dark'))
        await check_toolbar(4)
        await page.screenshot(path=str(args.output / 'editor-mobile-dark.png'))
        checks.append('desktop actions preserved and mobile dark theme remains flat and compact')
        await browser.close()
    assert not errors, errors
    result = {'checks': checks, 'javascript_errors': errors}
    (args.output / 'result.json').write_text(json.dumps(result, indent=2))
    print(json.dumps(result, indent=2))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--instance', required=True)
    parser.add_argument('--output', type=Path, required=True)
    asyncio.run(main(parser.parse_args()))
