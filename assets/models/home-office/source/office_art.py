"""Paint the emissive displays and the printed spine transfers for the project room."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import sys

INK = '#283c38'
FONT = 'DejaVuSans.ttf'
BOLD = 'DejaVuSans-Bold.ttf'
MONO = 'DejaVuSansMono.ttf'
EDITS = [
    ('pantry.rs', 'Pantry matching', [
        ('fn', ' missing_count('), ('', '  stock: &[bool],'), ('', ') -> usize {'),
        ('', '  stock.iter()'), ('', '    .filter(|&&has| !has)'), ('', '    .count()'), ('', '}')]),
    ('servings.rs', 'Recipe scaling', [
        ('let', ' portions = 4;'), ('let', ' factor = portions / base;'), ('', ''),
        ('for', ' item in ingredients {'), ('', '  item.amount *= factor;'), ('', '}')]),
    ('pantry_test.rs', 'Pantry tests', [
        ('', '#[test]'), ('fn', ' almost_ready() {'), ('', '  let dish = pancakes();'),
        ('', '  let pantry = test_stock();'), ('', ''), ('', '  assert_eq!('),
        ('', '    missing(dish, pantry), 1);'), ('', '}')]),
]
TITLES = ['SOURDOUGH', 'NOODLES', 'WEEKEND BAKES', 'THE SAUCE BOOK', 'SEASONAL', 'PRESERVES',
          'RICE & GRAINS', 'FAMILY RECIPES', 'TARTS', 'CITRUS', 'PANTRY NOTES', 'COFFEE',
          'SOUPS', 'HERBS', 'BREAD', 'MARKET DAYS']


def font(size, face=FONT):
    return ImageFont.truetype(face, size)


def draw_editor(folder, index):
    filename, section, lines = EDITS[index]
    img = Image.new('RGB', (960, 600), '#19272a')
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, 960, 68), fill='#25393a')
    d.rounded_rectangle((18, 15, 74, 51), radius=8, fill='#476b59')
    d.text((30, 17), '{ }', font=font(21, MONO), fill='#eef4de')
    d.text((97, 16), filename, font=font(30, BOLD), fill='#f4ead4')
    d.text((928, 22), 'noms  /  src', font=font(19, MONO), anchor='ra', fill='#aec6be')
    d.text((69, 93), '// ' + section, font=font(25, MONO), fill='#9fb48f')
    for i, (keyword, rest) in enumerate(lines):
        y = 156 + i * 41
        d.text((40, y + 4), str(i + 1), anchor='ra', font=font(20, MONO), fill='#8ba19c')
        d.text((68, y), keyword, font=font(30, MONO), fill='#f3b58d')
        d.text((68 + d.textlength(keyword, font=font(30, MONO)), y), rest, font=font(30, MONO), fill='#dce7de')
    d.rectangle((0, 558, 960, 600), fill='#2c4941')
    d.text((24, 566), 'main', font=font(19, MONO), fill='#e7ebd3')
    d.text((933, 566), 'Rust    UTF-8', anchor='ra', font=font(19, MONO), fill='#cbdfce')
    img.save(folder / f'editor-{index}.png')


def draw_labels(folder):
    # Sixteen horizontal foil-stamped bookplates. Their long axes run up the spines.
    img = Image.new('RGB', (1024, 1024))
    d = ImageDraw.Draw(img)
    for i, title in enumerate(TITLES):
        x, y = (i % 2) * 512, (i // 2) * 128
        stock = ['#294943', '#713e32', '#3d4a57', '#594c3b'][i % 4]
        d.rectangle((x, y, x + 511, y + 127), fill=stock)
        d.rectangle((x + 9, y + 9, x + 502, y + 118), outline='#c3a46e', width=3)
        d.text((x + 30, y + 21), 'NOMS  /  COOKERY', font=font(17, BOLD), fill='#e0c59d')
        d.text((x + 30, y + 51), title, font=font(38, BOLD), fill='#f6e8c7')
    img.save(folder / 'spines.png')


def draw_phone(folder):
    img = Image.new('RGB', (320, 592), '#fcf5e8')
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, 320, 86), fill='#376653')
    d.text((22, 23), 'Noms', font=font(33, BOLD), fill='white')
    d.text((21, 113), 'My pantry', font=font(38, BOLD), fill=INK)
    for i, name in enumerate(('Flour', 'Eggs', 'Butter', 'Coffee')):
        y = 194 + 83 * i
        d.ellipse((23, y, 58, y + 35), fill=['#c7ab82', '#dbbe9a', '#e8ba5a', '#775044'][i])
        d.text((76, y), name, font=font(27), fill=INK)
        d.line((22, y + 59, 297, y + 59), fill='#ddcfb8', width=2)
    img.save(folder / 'phone.png')


if __name__ == '__main__':
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    for index in range(len(EDITS)):
        draw_editor(folder, index)
    draw_labels(folder)
    draw_phone(folder)
