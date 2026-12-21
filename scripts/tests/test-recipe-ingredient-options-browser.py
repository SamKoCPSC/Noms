#!/usr/bin/env python3
"""Ingredient authoring against a ready local mock-auth stack. Cookies stay in memory."""
import argparse
import asyncio
import json
import re
import subprocess
import uuid
from pathlib import Path
from urllib.parse import urlsplit

from editor_layout import check_ingredient_layout


def sql(instance, statement):
    return subprocess.run(
        ['docker', '--host=unix:///var/run/docker.sock', 'exec', '-i', f'{instance}-postgres-1',
         'sh', '-c', 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -v ON_ERROR_STOP=1 -At'],
        input=statement, capture_output=True, text=True, check=True).stdout.strip()


async def check_divided_ingredients(page, base, suffix):
    """Exercise split editing, persistence, validation, and scaled amounts in both readers."""
    from playwright.async_api import expect

    def button(name):
        return page.get_by_role('button', name=name, exact=True)

    def field(name):
        return page.get_by_label(name, exact=True)

    await page.goto(base + '/recipes/new', wait_until='networkidle')
    await field('Recipe name').fill('Caramel filling ' + suffix)
    await field('Servings').fill('4')
    await button('+ Add Ingredient').click()
    await field('Ingredient 1 name').fill('Sugar')
    await field('Ingredient 1 name').press('Escape')
    await field('Ingredient 1 amount').fill('300')
    await field('Ingredient 1 unit').fill('g')
    await field('Ingredient 1 unit').press('Enter')
    await button('Confirm Ingredient 1').click()
    for number, text in enumerate(['Make caramel.', 'Beat the filling until smooth.'], 1):
        await button('+ Add Step').click()
        await field(f'Method step {number}').fill(text)
        await button(f'Inputs for step {number}').click()
        picker = page.locator('.flow-picker')
        await picker.get_by_role('checkbox', name=re.compile('Sugar')).check()
        portion = picker.locator('.portion-field input')
        if number == 1:
            await button('Divide Sugar').click()
            await portion.fill('100')
            await expect(picker).to_contain_text('200 g left')
        else:
            await expect(portion).to_have_value('200')
            await expect(picker).to_contain_text('Fully allocated')
            await portion.fill('230')
            await expect(picker).to_contain_text('30 g over the total')
        await button(f'Inputs for step {number}').click()

    await expect(button('Saved')).to_be_visible()
    await page.reload(wait_until='networkidle')
    ingredient = page.locator('.recipe-ingredient-editor').first
    await expect(ingredient).to_contain_text('30 g over the total')
    await button('Review & publish').click()
    await page.get_by_role('dialog').get_by_role('button', name='Publish recipe', exact=True).click()
    await expect(page.get_by_role('alert').filter(has_text='Check the portions for Sugar')).to_be_visible()
    await button('Edit split for Sugar').click()
    parts = ingredient.locator('.portion-field input')
    await expect(parts.nth(1)).to_have_value('230')
    await button('Use remaining for Sugar in step 2').click()
    await parts.first.fill('80')
    await expect(parts.nth(1)).to_have_value('220')
    await expect(page.locator('.flow-chip').last).to_contain_text('220 g')
    await button('Split evenly').click()
    for part in await parts.all():
        await expect(part).to_have_value('150')

    # With three equal portions, removing the first must not move its
    # unchecked DOM state to the next linked step.
    await button('+ Add Step').click()
    await field('Method step 3').fill('Chill until set.')
    await ingredient.locator('.portion-other summary').click()
    await field('Link Sugar to step 3').check()
    await button('Split evenly').click()
    await expect(parts).to_have_count(3)
    await parts.first.fill('')
    await expect(ingredient).to_contain_text('200 / 300 g allocated')
    await expect(ingredient).to_contain_text('Enter a positive amount')
    await parts.first.fill('100')
    await field('Link Sugar to step 1').uncheck()
    await expect(parts).to_have_count(2)
    await expect(ingredient).to_contain_text('100 g left')
    for number in (2, 3):
        await expect(field(f'Link Sugar to step {number}')).to_be_checked()
        await expect(field(f'Sugar in step {number} amount in g')).to_have_value('100')
    await ingredient.locator('.portion-other summary').click()
    await field('Link Sugar to step 1').check()
    await expect(ingredient).to_contain_text('Fully allocated')
    await expect(button('Saved')).to_be_visible()
    await page.reload(wait_until='networkidle')
    await button('Edit split for Sugar').click()
    await expect(parts).to_have_count(3)
    for number in (1, 2, 3):
        await expect(field(f'Link Sugar to step {number}')).to_be_checked()
        await expect(field(f'Sugar in step {number} amount in g')).to_have_value('100')

    # Freeze the relinked remainder before assigning it to step 2 instead.
    await button('Use remaining for Sugar in step 1').click()
    await field('Link Sugar to step 3').uncheck()
    await button('Use remaining for Sugar in step 2').click()
    await expect(button('Saved')).to_be_visible()
    await button('Review & publish').click()
    await page.get_by_role('dialog').get_by_role('button', name='Publish recipe', exact=True).click()
    await page.wait_for_url(re.compile(r'.*/recipes/[0-9a-f-]{36}$'))
    await page.locator('.method-flow summary').click()
    await page.locator('.flow-step').filter(has_text='Step 2').click()
    await expect(page.locator('.flow-focus')).to_contain_text('200 g Sugar')
    await button('Increase servings').click()
    await expect(page.locator('.flow-focus')).to_contain_text('250 g Sugar')
    await expect(page.locator('.flow-food[data-related=true]')).to_have_count(1)
    await expect(page.locator('.step-portions')).to_have_text(['125 g Sugar', '250 g Sugar'])
    await page.set_viewport_size({'width': 390, 'height': 844})
    await button('Start cooking').click()
    await expect(page.locator('.mobile-cooking .flow-sources')).to_contain_text('125 g Sugar')
    await button('Next step').click()
    await expect(page.locator('.mobile-cooking .flow-sources')).to_contain_text('250 g Sugar')
    await button('Close').click()

    # A target between hundredths must stay intact in both checklists and
    # the two step amounts. Rounding 0.125 to 0.13 here would add 4%.
    await page.get_by_role('button', name='Scale Recipe').click()
    await field('Desired ingredient amount').fill('0.125')
    await button('Apply ingredient amount').click()
    await expect(page.locator('.session-checklist .ingredient-quantity')).to_have_text('0.125 g')
    await expect(page.locator('.step-portions')).to_have_text(['0.0417 g Sugar', '0.0833 g Sugar'])
    await button('Start cooking').click()
    await page.locator('.mobile-cooking details summary').click()
    await expect(page.locator('.mobile-cooking .ingredient-quantity')).to_have_text('0.125 g')
    await button('Close').click()

    # Exercise the actual editor font and inset padding at narrow widths.
    await page.goto(page.url + '/edit', wait_until='networkidle')
    for unit in ('kg', 'US tbsp'):
        await button('Edit Ingredient 1').click()
        await field('Ingredient 1 amount').fill('0.225')
        await field('Ingredient 1 unit').fill(unit)
        await field('Ingredient 1 unit').press('Enter')
        await button('Confirm Ingredient 1').click()
        if not await button('Split evenly').is_visible():
            await button('Edit split for Sugar').click()
        await button('Split evenly').click()
        await expect(ingredient).to_contain_text(f'0.225 / 0.225 {unit} allocated')
        await expect(ingredient).to_contain_text('Fully allocated')
        for width in (320, 390, 1440):
            await page.set_viewport_size({'width': width, 'height': 1000})
            await expect(parts.first).to_have_value('0.1125')
            assert await parts.first.evaluate("""input => {
                const range = document.createRange()
                range.selectNodeContents(input.nextElementSibling)
                return input.scrollWidth <= input.clientWidth && range.getClientRects().length === 1
            }"""), f'Clipped amount or wrapped unit for {unit} at {width}px'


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
        context = await browser.new_context(viewport={'width': 1440, 'height': 1100})
        await context.route(re.compile(r'https://fonts\.(googleapis|gstatic)\.com/'), lambda route: route.abort())
        page = await context.new_page()
        page.set_default_navigation_timeout(120000)
        page.on('pageerror', lambda error: errors.append(str(error)))
        suffix = uuid.uuid4().hex[:10]
        await page.goto(base + '/login', wait_until='networkidle')
        await page.get_by_role('link', name='Continue with Google').click()
        await page.locator('input[name=username]').fill('ingredient-options-' + suffix)
        await page.locator('textarea[name=claims]').fill(json.dumps({
            'email': f'ingredient-options-{suffix}@example.test', 'email_verified': True, 'name': 'Ingredient Demo'}))
        await page.locator('input[type=submit]').click()
        await page.wait_for_url(base + '/**')
        await page.goto(base + '/recipes/new', wait_until='networkidle')
        await page.get_by_label('Recipe name', exact=True).fill('Ingredient options ' + suffix)
        await page.get_by_label('Servings', exact=True).fill('2')
        await page.get_by_role('button', name='+ Add Ingredient', exact=True).click()
        await expect(page.locator('.recipe-ingredient-basic').first).to_have_css('display','grid')
        await expect(page.get_by_role('button',name='Confirm Ingredient 1',exact=True)).to_be_disabled()
        await page.get_by_label('Ingredient 1 name', exact=True).fill('chickpea')
        field = page.get_by_label('Ingredient 1 name', exact=True)
        await expect(field).to_have_attribute('aria-expanded', 'true')
        options = page.locator('#recipe-ingredient-0-name-suggestions').get_by_role('option')
        await options.first.click()
        primary_name = await field.input_value()
        await page.get_by_label('Ingredient 1 amount', exact=True).fill('2')
        await page.get_by_label('Ingredient 1 unit', exact=True).fill('grammes')
        await page.get_by_label('Ingredient 1 unit', exact=True).press('Enter')
        await expect(page.get_by_label('Ingredient 1 unit', exact=True)).to_have_value('g')
        primary = page.locator('.recipe-ingredient-editor').first
        await primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True).click()
        await page.get_by_label('Ingredient 1 optional', exact=True).check()
        await page.get_by_label('Ingredient 1 text before', exact=True).fill('Acme')
        await page.get_by_label('Ingredient 1 text after', exact=True).fill(', drained and rinsed')
        await expect(primary.get_by_text('add extra details about the ingredient',exact=True)).to_be_visible()
        await primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True).click()
        await expect(page.get_by_label('Ingredient 1 text before',exact=True)).to_be_hidden()
        await expect(primary.locator('.recipe-ingredient-preview').first).to_be_visible()
        toggle=primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True)
        await expect(toggle).to_have_attribute('aria-expanded','false')
        await toggle.focus()
        await toggle.press('Enter')
        await expect(toggle).to_have_attribute('aria-expanded','true')
        await primary.locator(':scope > .recipe-ingredient-substitutions > summary').click()
        await expect(primary.get_by_text('add alternative ingredients',exact=True)).to_be_visible()
        await primary.get_by_role('button', name='Add substitution', exact=True).click()
        await page.get_by_label('Ingredient 1 substitution 1 name', exact=True).fill('lentil')
        await expect(page.get_by_label('Ingredient 1 substitution 1 name', exact=True)).to_have_attribute('aria-expanded', 'true')
        await page.locator('#recipe-ingredient-0-substitute-0-name-suggestions').get_by_role('option').first.click()
        substitute_name = await page.get_by_label('Ingredient 1 substitution 1 name', exact=True).input_value()
        await page.get_by_label('Ingredient 1 substitution 1 amount', exact=True).fill('400')
        await page.get_by_label('Ingredient 1 substitution 1 unit', exact=True).fill('g')
        await page.get_by_label('Ingredient 1 substitution 1 unit', exact=True).press('Enter')
        substitute = primary.locator('.recipe-ingredient-substitute').first
        await substitute.get_by_role('button', name='Ingredient 1 substitution 1 modifiers', exact=True).click()
        await page.get_by_label('Ingredient 1 substitution 1 optional', exact=True).check()
        await page.get_by_label('Ingredient 1 substitution 1 text before', exact=True).fill('cooked')
        await page.get_by_label('Ingredient 1 substitution 1 text after', exact=True).fill('and cooled')
        await primary.get_by_role('button', name='Add substitution', exact=True).click()
        await page.get_by_label('Ingredient 1 substitution 2 name', exact=True).fill('Grandma’s special beans')
        await page.get_by_role('button', name='Remove Ingredient 1 substitution 2', exact=True).click()
        await expect(primary.locator('.recipe-ingredient-substitute')).to_have_count(1)
        await expect(primary.locator('.recipe-ingredient-preview').first).to_have_text(f'2 g Acme {primary_name}, drained and rinsed (optional)')
        checks.append('primary and substitute autocomplete, independent fields, optional flags, preview, add/remove')
        print('PASS:',checks[-1],flush=True)
        await page.get_by_label('Ingredient 1 text before', exact=True).fill('Brand' * 100)
        for width in [320,390,760,1100,1440]:
            await page.set_viewport_size({'width':width,'height':1100})
            await expect(primary).to_be_visible()
            assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'Overflow at {width}'
            basic=primary.locator(':scope > .recipe-ingredient-basic')
            await check_ingredient_layout(page, basic, 'Ingredient 1', width)
            for label in ['amount', 'unit']:
                box = await basic.get_by_label('Ingredient 1 ' + label, exact=True).bounding_box()
                assert box['width'] >= 44, f'Quantity inputs too narrow at {width}'
            for row in [primary, primary.locator('.recipe-ingredient-substitute').first]:
                assert await row.evaluate('el=>el.scrollWidth<=el.clientWidth'), f'Ingredient row overflow at {width}'
            order=await primary.evaluate("""el=>{const mods=el.querySelector(':scope > .recipe-ingredient-modifier-section'), preview=el.querySelector(':scope > .recipe-ingredient-preview'), subs=el.querySelector(':scope > .recipe-ingredient-substitutions');return !!(mods.compareDocumentPosition(preview)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(preview.compareDocumentPosition(subs)&Node.DOCUMENT_POSITION_FOLLOWING)}""")
            assert order, 'Modifiers, display text and substitutions must stay in order'
        await page.set_viewport_size({'width':1440,'height':1100})
        if await primary.get_by_role('button',name='Ingredient 1 modifiers',exact=True).get_attribute('aria-expanded') != 'true':
            await primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True).click()
        await page.get_by_label('Ingredient 1 text before', exact=True).fill('Acme')
        await primary.get_by_role('button',name='Ingredient 1 modifiers',exact=True).click()
        await primary.locator(':scope > .recipe-ingredient-substitutions > summary').click()
        for width,filename in [(1440,'collapsed-desktop.png'),(390,'collapsed-mobile.png')]:
            await page.set_viewport_size({'width':width,'height':2000})
            await page.evaluate('window.scrollTo({top:0,behavior:"instant"})')
            await expect(page.get_by_label('Ingredient 1 text before',exact=True)).to_be_hidden()
            await expect(primary.get_by_text('add alternative ingredients',exact=True)).to_be_hidden()
            await expect(primary.locator(':scope > .recipe-ingredient-preview')).to_be_visible()
            await primary.screenshot(path=str(args.output/filename))
        await primary.get_by_role('button',name='Ingredient 1 modifiers',exact=True).click()
        await primary.locator(':scope > .recipe-ingredient-substitutions > summary').click()
        await page.set_viewport_size({'width':1440,'height':1100})
        await primary.screenshot(path=str(args.output/'editor-desktop.png'))
        await page.set_viewport_size({'width':390,'height':2000})
        await page.evaluate('window.scrollTo({top:0,behavior:"instant"})')
        if await primary.get_by_role('button',name='Ingredient 1 modifiers',exact=True).get_attribute('aria-expanded') != 'true':
            await primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True).click()
        await primary.screenshot(path=str(args.output/'editor-mobile.png'))
        await page.set_viewport_size({'width':1440,'height':1100})
        await page.get_by_role('button',name='Toggle theme',exact=True).click()
        await expect(page.locator('html')).to_have_class(re.compile('dark'))
        await primary.screenshot(path=str(args.output/'editor-dark.png'))
        await page.set_viewport_size({'width':320,'height':1000})
        assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        await page.set_viewport_size({'width':1440,'height':1100})
        await page.get_by_role('button',name='Toggle theme',exact=True).click()
        checks.append('320/390/760/1100/1440px layouts and dark appearance')
        print('PASS:',checks[-1],flush=True)
        # Confirm rows without publishing, then reopen every authored field.
        child_done=primary.get_by_role('button',name='Confirm Ingredient 1 substitution 1',exact=True)
        await child_done.focus()
        await child_done.press('Enter')
        await expect(primary.get_by_role('button',name='Edit Ingredient 1 substitution 1',exact=True)).to_be_focused()
        await expect(substitute.locator('.recipe-ingredient-compact')).to_contain_text(f'400 g cooked {substitute_name} and cooled (optional)')
        expanded_height=(await primary.bounding_box())['height']
        await primary.get_by_role('button',name='Confirm Ingredient 1',exact=True).click()
        await expect(primary.get_by_role('button',name='Edit Ingredient 1',exact=True)).to_be_focused()
        await expect(primary.locator(':scope > .recipe-ingredient-compact')).to_contain_text('1 alternative substitution')
        await expect(page.get_by_label('Ingredient 1 name',exact=True)).to_have_count(0)
        assert (await primary.bounding_box())['height'] < expanded_height/2
        assert re.search(r'/recipes/(new|drafts/[0-9a-f-]{36}/edit)$',page.url), 'Done must not publish or submit the recipe'
        for width in [320,390,760,1100,1440]:
            await page.set_viewport_size({'width':width,'height':2000})
            assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'Compact overflow at {width}'
            assert await primary.evaluate('el=>el.scrollWidth<=el.clientWidth')
            if width in [390,1440]:
                await page.evaluate('window.scrollTo({top:0,behavior:"instant"})')
                await primary.screenshot(path=str(args.output/f'confirmed-{width}.png'))
        # Removing an earlier confirmed row must not hide a later unfinished row.
        for number,name in [(2,'Paprika'),(3,'Cumin')]:
            await page.get_by_role('button',name='+ Add Ingredient',exact=True).click()
            await expect(page.get_by_role('button',name=f'Confirm Ingredient {number}',exact=True)).to_be_disabled()
            await page.get_by_label(f'Ingredient {number} name',exact=True).fill(name)
            await page.get_by_label(f'Ingredient {number} amount',exact=True).fill('1')
            await page.get_by_label(f'Ingredient {number} unit',exact=True).fill('g')
            await page.get_by_label(f'Ingredient {number} unit',exact=True).press('Enter')
            if number==2:
                await page.get_by_role('button',name='Confirm Ingredient 2',exact=True).click()
                for width,label in [(1440,'desktop'),(390,'mobile')]:
                    await page.set_viewport_size({'width':width,'height':2200})
                    await page.evaluate('window.scrollTo({top:0,behavior:"instant"})')
                    panel=page.locator('#recipe-ingredients').locator('..')
                    await panel.screenshot(path=str(args.output/f'confirmed-list-{label}.png'))
                await page.set_viewport_size({'width':1440,'height':2000})
        await page.get_by_role('button',name='Remove Ingredient 2',exact=True).click()
        await expect(page.get_by_label('Ingredient 2 name',exact=True)).to_have_value('Cumin')
        await page.get_by_role('button',name='+ Add Ingredient',exact=True).click()
        await expect(page.get_by_label('Ingredient 3 name',exact=True)).to_have_value('')
        await page.get_by_role('button',name='Remove Ingredient 3',exact=True).click()
        await page.get_by_role('button',name='Remove Ingredient 2',exact=True).click()
        await primary.get_by_role('button',name='Edit Ingredient 1',exact=True).click()
        await page.get_by_label('Ingredient 1 name',exact=True).press('Escape')
        await expect(page.get_by_label('Ingredient 1 name',exact=True)).to_be_focused()
        await expect(page.get_by_label('Ingredient 1 text before',exact=True)).to_have_value('Acme')
        await primary.locator(':scope > .recipe-ingredient-substitutions > summary').click()
        await primary.get_by_role('button',name='Edit Ingredient 1 substitution 1',exact=True).click()
        await page.get_by_label('Ingredient 1 substitution 1 name',exact=True).press('Escape')
        await primary.get_by_role('button',name='Ingredient 1 substitution 1 modifiers',exact=True).click()
        await expect(page.get_by_label('Ingredient 1 substitution 1 text after',exact=True)).to_have_value('and cooled')
        await page.get_by_label('Ingredient 1 substitution 1 unit',exact=True).fill('pinch')
        await page.get_by_label('Ingredient 1 substitution 1 unit',exact=True).press('Enter')
        await expect(primary.get_by_role('button',name='Confirm Ingredient 1',exact=True)).to_be_disabled()
        await expect(primary.get_by_role('button',name='Confirm Ingredient 1 substitution 1',exact=True)).to_be_disabled()
        await page.get_by_label('Ingredient 1 substitution 1 unit',exact=True).fill('g')
        await page.get_by_label('Ingredient 1 substitution 1 unit',exact=True).press('Enter')
        await primary.get_by_role('button',name='Confirm Ingredient 1',exact=True).click()
        checks.append('Done/Edit confirmation, compact responsive summaries, keyboard focus, validation, and row removal')
        print('PASS:',checks[-1],flush=True)
        await page.get_by_role('button', name='+ Add Step', exact=True).click()
        await page.get_by_label('Method step 1', exact=True).fill('Warm the beans.')
        guide_name = 'How recipe inputs work'
        guide = page.get_by_role('dialog', name=guide_name, exact=True)
        heading_help = page.get_by_role('button', name=guide_name, exact=True)
        await heading_help.press('Enter')
        await expect(guide.locator('h2')).to_be_focused()
        await expect(guide.locator('.flow-focus')).to_contain_text('Step 2 of 3')
        await guide.locator('.flow-step').last.press('Enter')
        await expect(guide.locator('.flow-focus')).to_contain_text('Step 2 · Blend in sour cream')
        await expect(guide.locator('.flow-focus')).to_contain_text('Eggs')
        await page.keyboard.press('Escape')
        await expect(heading_help).to_be_focused()
        await expect(page.locator('.flow-chip')).to_have_count(0)
        picker = page.get_by_role('button', name='Inputs for step 1', exact=True)
        await picker.click()
        await page.get_by_label('Search inputs for step 1', exact=True).fill(primary_name)
        row_help = page.get_by_role('button', name='Help with inputs for step 1', exact=True)
        editor_size = page.viewport_size
        await page.set_viewport_size({'width': 390, 'height': 844})
        await row_help.click()
        await expect(guide.locator('.flow-focus')).to_contain_text('Step 2 of 3')
        dismiss = guide.get_by_role('button', name='Got it', exact=True)
        await expect(dismiss).to_be_in_viewport(ratio=1)
        await dismiss.click()
        await expect(row_help).to_be_focused()
        await page.set_viewport_size(editor_size)
        await expect(page.get_by_label('Search inputs for step 1', exact=True)).to_have_value(primary_name)
        checks.append('method and row help, interactive example, keyboard focus and preserved search')
        await page.locator('.flow-picker label').filter(has_text=primary_name).locator('input').check()
        await picker.click()
        await expect(page.locator('.flow-chip')).to_contain_text(primary_name)

        await page.get_by_role('button', name='+ Add Step', exact=True).click()
        await page.get_by_label('Method step 2', exact=True).fill('Stir gently.')
        second_picker = page.get_by_role('button', name='Inputs for step 2', exact=True)
        await second_picker.click()
        await page.locator('.flow-picker label').filter(has_text='Warm the beans.').locator('input').check()
        await second_picker.click()

        await page.get_by_role('button', name='Step 2 actions', exact=True).click()
        await page.get_by_role('menuitem', name='Indent step', exact=True).click()
        await expect(page.get_by_label('Method step 1-a', exact=True)).to_have_value('Stir gently.')
        await page.get_by_role('button', name='+ Add Step', exact=True).click()
        await page.get_by_label('Method step 2', exact=True).fill('Serve warm.')
        await second_picker.click()
        child = page.locator('.flow-picker label').filter(has_text='Stir gently.')
        await expect(child).to_contain_text('Step 1-a')
        await child.locator('input').check()
        await second_picker.click()

        async def enter_then_add(number):
            await page.get_by_label(f'Ingredient {number} amount', exact=True).press('Enter')
            next_name = page.get_by_label(f'Ingredient {number + 1} name', exact=True)
            await expect(next_name).to_be_focused()
            await page.get_by_role('button', name='+ Add Ingredient', exact=True).click()
            await expect(next_name).to_be_focused()
            await expect(page.locator('.recipe-ingredient-editor')).to_have_count(number + 1)
            await next_name.fill(f'Extra ingredient {number + 1}')
            await next_name.press('Escape')
            await page.get_by_label(f'Ingredient {number + 1} amount', exact=True).fill('3')
            unit = page.get_by_label(f'Ingredient {number + 1} unit', exact=True)
            await unit.fill('g')
            await unit.press('Enter')
            await expect(page.get_by_role('button', name='Saved', exact=True)).to_be_visible()

        # Reuse the Enter-created placeholder and persist both ingredients.
        await primary.get_by_role('button', name='Edit Ingredient 1', exact=True).click()
        await enter_then_add(1)
        await page.reload(wait_until='networkidle')
        await expect(page.locator('.recipe-ingredient-editor')).to_have_count(2)
        await expect(page.locator('.recipe-ingredient-editor').last).to_contain_text('Extra ingredient 2')
        await expect(page.get_by_role('button',name='Edit Ingredient 1',exact=True)).to_be_visible()
        await page.get_by_role('button',name='Edit Ingredient 1',exact=True).click()
        await page.get_by_label('Ingredient 1 name',exact=True).press('Escape')
        await expect(page.get_by_label('Ingredient 1 name',exact=True)).to_have_value(primary_name)
        primary = page.locator('.recipe-ingredient-editor').first
        await primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True).click()
        await expect(page.get_by_label('Ingredient 1 optional',exact=True)).to_be_checked()
        await expect(page.get_by_label('Ingredient 1 text before',exact=True)).to_have_value('Acme')
        await primary.locator(':scope > .recipe-ingredient-substitutions > summary').click()
        await expect(primary.get_by_text('add alternative ingredients',exact=True)).to_be_visible()
        await primary.get_by_role('button',name='Edit Ingredient 1 substitution 1',exact=True).click()
        await page.get_by_label('Ingredient 1 substitution 1 name',exact=True).press('Escape')
        await expect(page.get_by_label('Ingredient 1 substitution 1 amount',exact=True)).to_have_value('400')
        await primary.get_by_role('button', name='Ingredient 1 substitution 1 modifiers', exact=True).click()
        await expect(page.get_by_label('Ingredient 1 substitution 1 optional',exact=True)).to_be_checked()
        await expect(page.get_by_label('Ingredient 1 substitution 1 text after',exact=True)).to_have_value('and cooled')
        checks.append('private draft reload retains all ingredient and substitute fields')
        # Also publish with an untouched trailing placeholder.
        await page.get_by_role('button', name='Edit Ingredient 2', exact=True).click()
        await page.get_by_label('Ingredient 2 amount', exact=True).press('Enter')
        await expect(page.get_by_label('Ingredient 3 name', exact=True)).to_be_focused()
        await page.get_by_role('button', name='Review & publish', exact=True).click()
        await page.get_by_role('dialog').get_by_role('button', name='Publish recipe', exact=True).click()
        await page.wait_for_url(re.compile(r'.*/recipes/[0-9a-f-]{36}$'))
        recipe_id = str(uuid.UUID(page.url.rsplit('/',1)[1]))
        stored=json.loads(sql(args.instance,f"SELECT ingredients FROM recipes WHERE id='{recipe_id}';"))
        assert len(stored) == 2
        assert stored[0]['optional'] is True and stored[0]['text_before']=='Acme'
        assert stored[0]['vocabulary_id'] and stored[0]['substitutes'][0]['vocabulary_id']
        assert stored[0]['substitutes'][0]['amount']=='400' and stored[0]['substitutes'][0]['unit']=='g'
        assert stored[0]['substitutes'][0]['optional'] is True
        checklist = page.locator('.session-checklist')
        await expect(checklist).to_be_visible()
        await expect(checklist).to_contain_text('Acme ' + primary_name + ', drained and rinsed (optional)')
        await expect(checklist).to_contain_text('Or 400 g cooked ' + substitute_name + ' and cooled (optional)')
        checks.append('publication persists full JSON and shows modifiers, optional flags, and alternatives')
        await page.goto(base+f'/recipes/{recipe_id}/edit',wait_until='networkidle')
        await page.get_by_role('button',name='Edit Ingredient 1',exact=True).click()
        await page.get_by_label('Ingredient 1 name',exact=True).press('Escape')
        await expect(page.get_by_label('Ingredient 1 name',exact=True)).to_have_value(primary_name)
        primary=page.locator('.recipe-ingredient-editor').first
        await primary.get_by_role('button', name='Ingredient 1 modifiers', exact=True).click()
        await page.get_by_label('Ingredient 1 optional',exact=True).uncheck()
        await page.get_by_label('Ingredient 1 text after',exact=True).fill(', warmed')
        await primary.locator(':scope > .recipe-ingredient-substitutions > summary').click()
        await expect(primary.get_by_text('add alternative ingredients',exact=True)).to_be_visible()
        await primary.get_by_role('button',name='Edit Ingredient 1 substitution 1',exact=True).click()
        await page.get_by_label('Ingredient 1 substitution 1 name',exact=True).press('Escape')
        await page.get_by_label('Ingredient 1 substitution 1 amount',exact=True).fill('500')
        await page.get_by_label('Ingredient 1 substitution 1 name',exact=True).fill('Grandma’s bean mix')
        await expect(page.get_by_role('button',name='Saved',exact=True)).to_be_visible()
        await page.get_by_role('button', name='Edit Ingredient 2', exact=True).click()
        await enter_then_add(2)
        await page.reload(wait_until='networkidle')
        await expect(page.locator('.recipe-ingredient-editor')).to_have_count(3)
        await expect(page.locator('.recipe-ingredient-editor').last).to_contain_text('Extra ingredient 3')
        await page.get_by_role('button', name='Review & publish', exact=True).click()
        await page.get_by_role('dialog').get_by_role('button', name='Publish recipe', exact=True).click()
        await page.wait_for_url(base+f'/recipes/{recipe_id}')
        stored=json.loads(sql(args.instance,f"SELECT ingredients FROM recipes WHERE id='{recipe_id}';"))
        assert len(stored) == 3
        assert not stored[0].get('optional',False)
        assert stored[0]['text_after']==', warmed' and stored[0]['substitutes'][0]['amount']=='500'
        assert 'vocabulary_id' not in stored[0]['substitutes'][0] and stored[0]['vocabulary_id']
        versions=json.loads(sql(args.instance,f"SELECT json_agg(snapshot ORDER BY version_number) FROM recipe_versions WHERE recipe_id='{recipe_id}';"))
        assert versions[0]['ingredients'][0]['optional'] is True
        assert versions[0]['ingredients'][0]['substitutes'][0]['amount']=='400'
        assert versions[-1]['ingredients']==stored
        for version in [versions[0], versions[-1]]:
            assert version['ingredients'][0]['id'] == stored[0]['id']
            assert version['instructions'][0]['id'] == versions[0]['instructions'][0]['id']
            assert version['instructions'][0]['inputs'] == [{'type': 'ingredient', 'id': stored[0]['id']}]
            nested = version['instructions'][0]['sub_steps'][0]
            assert nested['inputs'] == [{'type': 'step', 'id': version['instructions'][0]['id']}]
            assert version['instructions'][1]['inputs'] == [{'type': 'step', 'id': nested['id']}]
        checks.append('step inputs preserve ingredient and step identities across draft reload and both publications')
        checks.append('edit publication, free-text identity clearing, and immutable history preserve independent values')
        await page.set_viewport_size({'width':390,'height':1000})
        await expect(checklist).to_be_visible()
        await expect(checklist).to_contain_text('Or 500 g cooked Grandma’s bean mix and cooled (optional)')
        await checklist.screenshot(path=str(args.output/'detail-mobile.png'))
        await page.get_by_role('button',name='Increase servings',exact=True).click()
        await expect(checklist).to_contain_text('Or 750 g cooked Grandma’s bean mix and cooled (optional)')
        checks.append('mobile recipe view and independent substitute quantity scaling')

        await page.locator('.method-flow summary').click()
        await expect(page.locator('.flow-food')).to_contain_text('3 g Acme ' + primary_name)
        await expect(page.locator('.flow-step').filter(has_text='Stir gently.')).to_contain_text('Step 1-a')
        final_step = page.locator('.flow-step').filter(has_text='Serve warm.')
        await expect(final_step).to_contain_text('Step 2')
        await final_step.press('Enter')
        await expect(page.locator('.flow-focus')).to_contain_text('Step 1-a · Stir gently.')
        await page.locator('.method-flow summary').click()

        async def check_yield(multiplier, count, summary, substitute):
            await expect(page.locator('.recipe-scaler__badge')).to_have_text('×' + multiplier)
            await expect(page.locator('.recipe-facts > div').filter(has_text='Servings').locator('strong')).to_have_text(count)
            await expect(checklist.locator('.mobile-servings-stepper strong')).to_have_text(count)
            await expect(checklist).to_contain_text(substitute)
            await page.get_by_role('button', name='Start cooking', exact=True).click()
            dialog = page.locator('.mobile-cooking')
            await expect(dialog.locator('summary')).to_have_text('Ingredients · ' + summary)
            await dialog.locator('summary').click()
            await expect(dialog).to_contain_text(substitute)
            await dialog.get_by_role('button', name='Next step', exact=True).click()
            await expect(dialog.locator('.flow-sources')).to_contain_text('Step 1 · Warm the beans.')
            await dialog.get_by_role('button', name='Next step', exact=True).click()
            await expect(dialog.locator('.flow-sources')).to_contain_text('Step 1-a · Stir gently.')
            await dialog.get_by_role('button', name='Close', exact=True).click()

        await page.get_by_role('button', name='Scale Recipe').click()
        await page.get_by_role('button', name='½x', exact=True).click()
        await check_yield('0.5', '1', '1 serving', 'Or 250 g cooked')
        await page.get_by_label('Desired ingredient amount', exact=True).fill('0.5')
        await page.get_by_role('button', name='Apply ingredient amount').click()
        await check_yield('0.25', '0.5', '0.5 servings', 'Or 125 g cooked')
        await page.get_by_role('button', name='Increase servings', exact=True).click()
        await check_yield('0.5', '1', '1 serving', 'Or 250 g cooked')
        checks.append('fractional batches and singular servings agree across the header, checklist and cooking mode')
        checks.append('nested step labels match across editing, visual flow and cooking references')

        await page.set_viewport_size({'width': 1440, 'height': 1000})
        await page.goto(base+f'/recipes/{recipe_id}/versions/1', wait_until='networkidle')
        await page.locator('.method-flow summary').click()
        await page.get_by_role('button', name='Scale Recipe').click()
        saved_list = page.locator('.recipe-detail__ingredients-section')
        await page.get_by_role('button', name='2x', exact=True).click()
        await expect(saved_list).to_contain_text('2 g Acme ' + primary_name)
        await expect(page.locator('.recipe-scaler__body')).to_contain_text('4 g Acme ' + primary_name)
        for selector in ['.flow-food', '.flow-focus']:
            await expect(page.locator(selector)).to_contain_text('4 g Acme ' + primary_name)
        await page.get_by_role('button', name='Reset to original').click()
        for selector in ['.flow-food', '.flow-focus']:
            await expect(page.locator(selector)).to_contain_text('2 g Acme ' + primary_name)
        await page.get_by_role('button', name='2x', exact=True).click()
        await page.goto(base+f'/recipes/{recipe_id}/versions/2', wait_until='networkidle')
        await page.locator('.method-flow summary').click()
        await expect(page.locator('.flow-focus')).to_contain_text('2 g Acme ' + primary_name)
        checks.append('historical scaling and reset update both diagram and selection without changing saved amounts')
        await check_divided_ingredients(page, base, suffix)
        checks.append('divided amounts survive drafts, block excess at publish, and scale in flow and cooking mode')
        await browser.close()
    assert not errors,errors
    result={'checks':checks,'javascript_errors':errors}
    (args.output/'result.json').write_text(json.dumps(result,indent=2))
    print(json.dumps(result,indent=2))


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--instance',required=True)
    parser.add_argument('--output',type=Path,required=True)
    asyncio.run(main(parser.parse_args()))
