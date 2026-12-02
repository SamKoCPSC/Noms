"""Furniture joinery and table settings for the four-seat oak dining area."""

DINING_SHIFT = -.22
ISLAND_SHIFT = .27
TABLE_SURFACE = .8875


def dining_table():
    rounded_slab('Dining table rounded top', (0, -2.15, .84), 2.62, 1.12, .095, .10, 'oak3')
    for dx in (-1.17, 1.17):
        for dy in (-.42, .42):
            rod('Dining table tapered leg', (dx*1.04, -2.15+dy*1.04, .062),
                (dx, -2.15+dy, .805), .043, 'walnut2', 20)
    for y in (-2.15-.42, -2.15+.42):
        box('Joined table side apron', (0, y, .744), (2.37, .058, .106), 'oak2', .009)
    for x in (-1.17, 1.17):
        box('Joined table end apron', (x, -2.15, .744), (.061, .86, .106), 'oak2', .009)


def dining_chair(name, location, angle):
    def make_chair():
        rounded_slab(name+' timber seat', (0, 0, .51), .54, .53, .088, .113, 'walnut2')
        pill(name+' canvas seat cushion', (0, -.015, .562), (.48, .46, .090), 'cream')
        for x in (-.192, .192):
            for y in (-.178, .178):
                rod(name+' splayed leg', (x*1.30, y*1.27, .065),
                    (x, y, .501), .024, 'walnut2', 16)
        for x in (-.207, .207):
            curve(name+' bent oak rear support', [(x, .186, .486), (x, .219, .72),
                                                 (x*.91, .266, .889), (x*.9, .270, .919)],
                  .022, 'walnut2')
        # The two uprights terminate behind the wooden backing and do not pierce the fabric face.
        pill(name+' curved wooden back panel', (0, .253, .925), (.477, .072, .156), 'oak2')
        pill(name+' fitted upholstered back', (0, .207, .929), (.45, .066, .145), 'cream')
    local_group(name, location, angle, make_chair)


def place_utensils(x, y, angle):
    def utensils():
        z = TABLE_SURFACE
        rounded_slab('Joined dinner fork handle', (-.263, -.040, z+.004), .019, .119, .008, .007, 'steel')
        box('Fork shoulder', (-.263, .039, z+.004), (.027, .049, .008), 'steel', .004)
        for i in range(4):
            px = -.263+(i-1.5)*.006
            rod('Connected fork tine', (px, .052, z+.004), (px, .089, z+.007), .0022, 'steel', 10)
        rounded_slab('Dinner knife handle', (.264, -.034, z+.004), .019, .126, .008, .008, 'steel')
        rounded_slab('Dinner knife blade', (.258, .041, z+.0035), .025, .113, .007, .011, 'steel')
    local_group('Cutlery facing diner', (x, y, 0), angle, utensils)


def soup_spoon(x, y, angle):
    def spoon():
        z = TABLE_SURFACE
        rod('Soup spoon handle', (0, -.047, z+.004), (0, .049, z+.006), .0043, 'steel', 12)
        lathe('Soup spoon oval bowl', (0, .067, z+.001),
              [(0, 0), (.012, 0), (.020, .005), (.021, .009),
               (.018, .009), (.016, .0055), (0, .0025)], 'steel', 24, (1, 1.34, 1))
    local_group('Soup spoon facing diner', (x, y, 0), angle, spoon)


def carving_knife(x, y, height, angle):
    def knife():
        rounded_slab('Carving knife handle', (0, .067, .010), .044, .138, .020, .022, 'charcoal')
        for dy in (.031, .083, .112):
            cyl('Carving knife handle pin', (0, dy, .020), .0037, .002, 'steel', 10)
        outline = [(-.020, .002), (.015, .002), (.021, -.126), (.014, -.220), (-.009, -.243), (-.020, -.182)]
        n = len(outline)
        vertices = [(dx, dy, z) for z in (.004, .009) for dx, dy in outline]
        faces = [tuple(range(n)), tuple(reversed(range(n, n*2)))]
        for i in range(n):
            j = (i+1)%n
            faces.append((j, i, i+n, j+n))
        bevel(mesh('Tapered stainless carving blade', vertices, faces, 'steel'), .0015, 2)
    local_group('Grounded carving knife', (x, y, height), angle, knife)


def roasting_tray(x, y, surface):
    # The baking tray has a single continuous rounded rim and a flat interior.
    profile = [(.64, .47, .043, 0), (.685, .515, .051, .019),
               (.704, .537, .055, .067), (.696, .529, .051, .073),
               (.677, .510, .047, .067), (.647, .478, .043, .020)]
    rings = [rounded_points(x, y, surface+z, width, depth, r) for width, depth, r, z in profile]
    count = len(rings[0])
    faces = [tuple(reversed(range(count)))]
    for k in range(len(rings)-1):
        faces.extend((k*count+i, k*count+(i+1)%count,
                      (k+1)*count+(i+1)%count, (k+1)*count+i) for i in range(count))
    faces.append(tuple(range((len(rings)-1)*count, len(rings)*count)))
    tray = mesh('One-piece folded steel roasting tray', [v for ring in rings for v in ring],
                faces, 'roastingSteel')
    bevel(tray, .0035, 3)
    for side in (-1, 1):
        curve('Joined roasting tray loop handle',
              [(x+side*.346, y-.103, surface+.050), (x+side*.404, y-.087, surface+.053),
               (x+side*.404, y+.087, surface+.053), (x+side*.346, y+.103, surface+.050)],
              .009, 'steel')
