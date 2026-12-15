"""Shared Playwright measurements for the responsive ingredient form."""


async def check_ingredient_layout(page, basic, prefix, width):
    """Measure the whole row in one frame, retrying while the viewport settles."""
    controls = {'row': await basic.element_handle()}
    for label in ('name', 'amount', 'unit', 'optional', 'modifiers'):
        controls[label] = await basic.get_by_label(f'{prefix} {label}', exact=True).element_handle()
    controls['remove'] = await basic.get_by_label(f'Remove {prefix}', exact=True).element_handle()
    await page.wait_for_function("""({controls, width}) => {
        const boxes = Object.fromEntries(Object.entries(controls).map(
            ([name, el]) => [name, el.getBoundingClientRect()]));
        const {row, name, amount, unit, optional, modifiers, remove} = boxes;
        if (!Object.values(boxes).every(box => box.width && box.height)) return false;
        const inline = width > 760;
        const quantity = [amount, unit, optional];
        const aligned = inline ? [...quantity, name, modifiers] : quantity;
        const centers = aligned.map(box => box.y + box.height / 2);
        if (Math.max(...centers) - Math.min(...centers) > 8) return false;
        return inline || (Math.abs(name.width - row.width) <= 1
            && modifiers.top >= Math.max(...quantity.map(box => box.bottom))
            && remove.bottom <= name.top);
    }""", arg={'controls': controls, 'width': width}, polling='raf', timeout=5000)
