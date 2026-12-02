"""Physical key spacing and print registration shared by the room and its artwork."""

SIZE = 2048
NOTEBOOK = ((8, 1140, 360, 800), (384, 1140, 360, 800))
# Widths are in standard key units. Each row fills the same 15-unit case.
ROWS = (
    [('Esc', 1)] + [(k, 1) for k in '1234567890-='] + [('Back', 2)],
    [('Tab', 1.5)] + [(k, 1) for k in 'QWERTYUIOP[]'] + [('\\', 1.5)],
    [('Caps', 1.75)] + [(k, 1) for k in "ASDFGHJKL;'"] + [('Enter', 2.25)],
    [('Shift', 2.25)] + [(k, 1) for k in 'ZXCVBNM,./'] + [('Shift', 2.75)],
    [('Ctrl', 1.25), ('Super', 1.25), ('Alt', 1.25), ('', 6.25),
     ('Alt', 1.25), ('Fn', 1.25), ('Menu', 1.25), ('Ctrl', 1.25)],
)

# Field, modifier and accent keys for the three workstations.
PALETTES = (
    ('#485451', '#364441', '#d5ccb5'),
    ('#dfd9c9', '#c7c3b3', '#b97456'),
    ('#353e4c', '#495263', '#b5cbd0'),
)


def keys(desk):
    for row, keys_in_row in enumerate(ROWS):
        column = 0
        for legend, width in keys_in_row:
            tone = 2 if legend in ('Esc', 'Enter') else int(width > 1)
            tile = (round(842 + column*78), 1126 + desk*305 + row*60, round(width*78), 60)
            yield row, column, width, legend, tone, tile
            column += width
        assert column == 15


def print_uv(tile):
    x, y, w, h = tile
    return [((x+1)/SIZE, 1-(y+h-1)/SIZE), ((x+w-1)/SIZE, 1-(y+h-1)/SIZE),
            ((x+w-1)/SIZE, 1-(y+1)/SIZE), ((x+1)/SIZE, 1-(y+1)/SIZE)]
