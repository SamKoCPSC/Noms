"""Load the editable Test Kitchen sections in their original room coordinates."""
import hashlib
import json
import re
from pathlib import Path

MODEL = Path(__file__).resolve().parents[4] / 'assets/models/terraced-village/daylight/models/test-kitchen-original.blend'
COLLECTION = 'Test Kitchen island'
STOCK_PREFIXES = ('Island ·', 'Stool ·', 'Croissant', 'Cookie', 'Burger', 'Fries ·', 'Soda ·',
                  'Laptop ·', 'Recipe book ·')
COOKING_STATION = 'Test Kitchen cooking station'
STATION_PREFIXES = ('Range ·', 'Wok ·', 'Pot ·', 'Prep ·', 'Chef knife ·')
APPLIANCES = 'Test Kitchen appliances'
APPLIANCE_PREFIXES = ('Mixer ·', 'Blender ·', 'Sourdough ·', 'Espresso ·',
                      'Fridge ·', 'Shelf ·', 'Shelf trailing pothos ·', 'Toaster oven ·', 'Continuous ',
                      'Bread ·', 'Bread board ·', 'Bread knife ·', 'French press ·', 'Pour-over ·')
PERIMETER = 'Test Kitchen perimeter'
PERIMETER_PREFIXES = ('Hood ·', 'Onion ·', 'Counter herb plant ·', 'Backsplash ·',
                      'Back corner cabinet ·', 'Corner join ·', 'Left oven cabinet ·',
                      'Mixer cabinet ·', 'Blender cabinet ·', 'Left wall window · rounded sill',
                      'Right wall window · rounded sill')
ROOM_ATLASES = {'architecture': (2048, 2048), 'details': (2048, 2048)}
KITCHEN_ATLASES = {
    'island': (2048, 2048), 'cookbook': (1320, 840), 'screen': (1120, 700),
    'pastry': (2048, 1024), 'keyboard': (1536, 576), 'station': (1536, 1536),
    'appliances': (2048, 2048), 'worktops': (1024, 1024), 'breadboard': (768, 768),
    'perimeter': (2048, 2048),
}
AUTHORED_UV_ATLASES = ('cookbook', 'screen', 'pastry', 'keyboard', 'worktops', 'breadboard')


def island_revision():
    return hashlib.sha256(MODEL.read_bytes() + Path(__file__).read_bytes()).hexdigest()


def install_kitchen_sections(kitchen):
    import bpy
    from glass import label

    sections = {COLLECTION: STOCK_PREFIXES, COOKING_STATION: STATION_PREFIXES,
                APPLIANCES: APPLIANCE_PREFIXES, PERIMETER: PERIMETER_PREFIXES}
    section_atlases = {COOKING_STATION: 'station', APPLIANCES: 'appliances', PERIMETER: 'perimeter'}
    originals = {}
    for name, prefixes in sections.items():
        stock = [obj for obj in kitchen.objects if label(obj.name).startswith(prefixes)]
        # Appending a refreshed master can add a Blender suffix after the source
        # hash. Keep numbered parts in the authored name (e.g. keycap.001).
        originals[name] = {re.sub(r'(::[0-9a-f]{8})\.\d+$', r'\1', obj.name) for obj in stock}
        for obj in stock:
            bpy.data.objects.remove(obj, do_unlink=True)

    with bpy.data.libraries.load(str(MODEL), link=False) as (available, requested):
        assert sections.keys() <= set(available.collections)
        requested.collections = list(sections)
    for section in requested.collections:
        stock = originals[section.name]
        retired = set(json.loads(section['retired_stock']))
        assert len(stock) == section['source_object_count'] and retired <= stock, section.name
        assert stock - retired <= set(section.objects.keys()), section.name
        kitchen.children.link(section)
        for obj in section.objects:
            name = label(obj.name)
            if section.name in section_atlases:
                group = obj.get('kitchen_atlas', section_atlases[section.name])
            elif name.startswith(('Recipe book · left printed', 'Recipe book · right printed')):
                group = 'cookbook'
            elif name == 'Laptop · Noms editor display':
                group = 'screen'
            else:
                group = obj.get('island_atlas', 'island')
            assert group in KITCHEN_ATLASES, obj.name
            obj['bake_group'] = group
