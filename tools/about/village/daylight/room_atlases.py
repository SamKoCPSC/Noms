"""Light-map group names and native bake sizes for each shared-daylight room."""
from bedroom_details import BEDROOM_ATLASES
from kitchen_island import KITCHEN_ATLASES, ROOM_ATLASES


def room_atlases(room):
    extra = {
        'kitchen': KITCHEN_ATLASES,
        'bedroom': BEDROOM_ATLASES,
        'social-kitchen': {'simmer-finishes': (1536, 1536)},
        'brick-kitchen': {'masonry': (2048, 2048), 'finishes': (768, 768)},
        'corporate-office': {'lunch': (1536, 1536), 'plaster': (1024, 1024)},
        'office': {'furniture': (2048, 2048), 'electronics': (2048, 2048), 'plaster': (1536, 1536)},
    }
    return ROOM_ATLASES | extra.get(room, {})
