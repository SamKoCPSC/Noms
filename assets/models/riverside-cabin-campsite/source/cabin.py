"""Cabin envelope, glazed joinery and porch furniture in campsite coordinates."""

from random import Random

CX, CY = -1.85, 1.76
WEST, EAST = CX-1.60, CX+1.60
FRONT, BACK = CY-1.30, CY+1.30
FLOOR, EAVE, RIDGE = .29, 3.59, 4.58
DOOR_X = CX+.38
FRONT_WINDOWS = [
    ('Ground floor window', CX-1.0, 1.25, .72, .87),
    ('Upper left window', CX-.84, 2.79, .82, .88),
    ('Upper right window', CX+.78, 2.79, .82, .88),
]
SIDE_WINDOWS = [('Side window', CY+.38, z, .86, .85) for z in (1.25,2.79)]

for key, color in {
    'cedarAmber':'#A96E49', 'cedarHoney':'#AD7551', 'cedarWarm':'#9F6949',
    'cedarRusset':'#A36C48', 'cedarEnd':'#916044', 'insidePine':'#C7A17A',
    'cabinMortar':'#736961', 'chimneySoot':'#3D3831', 'windowGasket':'#504C42',
    'roofMetal':'#4C655A', 'roofFlashing':'#637A6E',
}.items():
    M[key] = material(key, color, .8)
M['cabinGlass'] = material('Cabin clear glazing', '#F8FFFC', .04, trans=1)
M['cabinGlass']['village_clear_glass'] = True


def aperture(x, z, width, height):
    return (x-width/2, x+width/2, z-height/2, z+height/2)


def wall_cut(wall, label, center, dimensions):
    # Cuts are authored in the editable model and travel with every export.
    cutter = box(label, center, dimensions, 'insidePine', 0)
    cut = wall.modifiers.new(label, 'BOOLEAN')
    cut.object = cutter
    bpy.context.view_layer.objects.active = wall
    bpy.ops.object.modifier_apply(modifier=cut.name)
    bpy.data.objects.remove(cutter, do_unlink=True)


def window_apertures(windows):
    return [aperture(x,z,w+.04,h+.04) for _,x,z,w,h in windows]


def cedar_course(name, start, end, u, base, height, mat, clip=None):
    # A tapered, lapped section closes the black gaps between flat boards.
    across = Vector((u[0],u[1],0))
    outward = across.cross(Vector((0,0,1)))
    origin = Vector(start)
    width = (Vector(end)-origin).dot(across)
    if width < .015:
        return
    section = [(-.012,0),(.029,0),(.036,.012),(.009,height),(-.012,height)]
    if clip:
        for limit, sign in zip(clip,(1,-1)):
            clipped=[]
            for a,b in zip(section,section[1:]+section[:1]):
                ain=(a[1]-limit)*sign>=-1e-8
                bin=(b[1]-limit)*sign>=-1e-8
                if ain:
                    clipped.append(a)
                if ain!=bin:
                    t=(limit-a[1])/(b[1]-a[1])
                    clipped.append((a[0]+t*(b[0]-a[0]),limit))
            section=clipped
        if len(section)<3:
            return
    rings = [tuple(origin + offset*across + outward*d + Vector((0,0,base+h)))
             for offset in (0,width) for d,h in section]
    n=len(section)
    faces=[tuple(range(n)),tuple(reversed(range(n,2*n)))]
    faces.extend((i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n))
    part = mesh(name, rings, faces, mat)
    bevel(part,.0017,2)


def course_runs(low, high, openings, bottom, top):
    runs = [(low,high)]
    for left,right,sill,head in openings:
        if head<=bottom or sill>=top:
            continue
        runs = [portion for a,b in runs for portion in (
            (a,min(left,b)),(max(a,right),b)) if portion[1]-portion[0]>.015]
    return runs


def cabin_shell():
    rounded_slab('Cabin stone footing',(CX,CY,.18),3.40,2.78,.24,.06,'cabinMortar')
    front_holes = window_apertures(FRONT_WINDOWS) + [aperture(DOOR_X,1.16,.91,1.72)]
    right_holes = window_apertures(SIDE_WINDOWS)
    wall = box('Cabin enclosed body',(CX,CY,(FLOOR+EAVE)/2),(3.2,2.6,EAVE-FLOOR),'insidePine',0)
    # The daylight builder’s existing hollowing pass lies inside this cavity.
    inset = .119
    wall_cut(wall,'Hollow cedar wall shell',(CX,CY,(FLOOR+EAVE)/2),
             (3.20-2*inset,2.60-2*inset,EAVE-FLOOR-2*inset))
    for a,b,z,h in front_holes:
        wall_cut(wall,'Front rough opening',((a+b)/2,FRONT,z+(h-z)/2),(b-a,.40,h-z))
    for a,b,z,h in right_holes:
        wall_cut(wall,'Right rough opening',(EAST,(a+b)/2,z+(h-z)/2),(.40,b-a,h-z))
    seed = Random(21)
    tone = ('cedarAmber','cedarHoney','cedarWarm','cedarRusset','cedarAmber')
    # The four course axes are chosen so that their outward normal faces the viewer.
    walls = [
        ('Front', WEST, EAST, lambda u:(u,FRONT,0), (1,0), front_holes),
        ('Right', FRONT, BACK, lambda u:(EAST,u,0), (0,1), right_holes),
        ('Rear', -EAST, -WEST, lambda u:(-u,BACK,0), (-1,0), []),
        ('Left', -BACK, -FRONT, lambda u:(WEST,-u,0), (0,-1), []),
    ]
    for label,low,high,point,axis,holes in walls:
        for i in range(24):
            z=FLOOR+.141*i
            height=min(.151,EAVE-z)
            levels=sorted({z,z+height,*[edge for hole in holes for edge in hole[2:] if z<edge<z+height]})
            for bottom,top in zip(levels,levels[1:]):
                runs=course_runs(low+.022,high-.022,holes,bottom,top)
                for start,end in runs:
                    cuts=[start,end]
                    if len(levels)==2 and end-start>1.5 and i%3!=2:
                        cuts.insert(1,start+(end-start)*seed.uniform(.29,.72))
                    for a,b in zip(cuts,cuts[1:]):
                        cedar_course(label+' lapped cedar siding',point(a),point(b-.003),axis,z,height,
                                     seed.choice(tone),(bottom-z,top-z) if len(levels)>2 else None)
    for x in (WEST,EAST):
        for y in (FRONT,BACK):
            box('Cabin wrapped corner trim',(x,y,(FLOOR+EAVE)/2),(.096,.093,EAVE-FLOOR),'ivory',.005)
    for y, label, axis in ((FRONT,'Front',(1,0)),(BACK,'Rear',(-1,0))):
        verts=[(WEST,y,EAVE-.018),(EAST,y,EAVE-.018),(CX,y,RIDGE)]
        gable=mesh(label+' closed cedar gable',verts,[(0,1,2)] if y==FRONT else [(0,2,1)],'cedarEnd')
        gable.modifiers.new('Gable backing','SOLIDIFY').thickness=.11
        for i in range(7):
            z=EAVE+.135*i-.015
            span=1.6*(RIDGE-(z+.137))/(RIDGE-EAVE)
            a,b=CX-span,CX+span
            start,end=(a,b) if y==FRONT else (b,a)
            cedar_course(label+' gable cedar course',(start,y,0),(end,y,0),axis,z,.145,seed.choice(tone))
    for side in (-1,1):
        edge = CX+side*1.80
        top=[(CX,FRONT-.25,4.64),(edge,FRONT-.25,3.54),(edge,BACK+.22,3.54),(CX,BACK+.22,4.64)]
        roof=mesh('Green folded roof sheet',top,[(0,1,2,3)] if side==1 else [(0,3,2,1)],'roofMetal')
        roof.modifiers.new('Roof material thickness','SOLIDIFY').thickness=.048
        for i in range(11):
            y=FRONT-.23+i*(BACK-FRONT+.43)/10
            seam=box('Folded standing seam',((CX+edge)/2,y,4.109),(math.hypot(1.8,1.10),.024,.032),'roof',.003)
            seam.rotation_euler.y=side*math.atan2(1.10,1.80)
        for y in (FRONT-.266,BACK+.245):
            rod('Cream rake fascia',(CX,y,4.591),(edge,y,3.51),.034,'ivory',12)
        rod('Eave drip edge',(edge,FRONT-.25,3.536),(edge,BACK+.23,3.536),.018,'roofFlashing',8)
    ridge=mesh('Folded ridge cap',[(x,y,z) for y in (FRONT-.269,BACK+.244)
                                  for x,z in ((CX-.136,4.576),(CX,4.675),(CX+.136,4.576))],
               [(0,1,4,3),(1,2,5,4)],'roofFlashing')
    ridge.modifiers.new('Folded zinc','SOLIDIFY').thickness=.019
    chimney(CX-.73,CY+.40)


def chimney(x,y):
    for course in range(6):
        z=4.06+.124*course
        # Four separate pieces leave a real passage through the brickwork.
        for side in (-1,1):
            box('Chimney stacked masonry',(x+side*.139,y,z),(.075,.39,.122),
                'rock' if (course+side)%3 else 'cabinMortar',.009)
            box('Chimney stacked masonry',(x,y+side*.154,z),(.206,.080,.122),
                'rock' if course%2 else 'cabinMortar',.009)
    for side in (-1,1):
        box('Chimney cap with open flue',(x+side*.144,y,4.85),(.14,.48,.080),'steelDark',.008)
        box('Chimney cap with open flue',(x,y+side*.16,4.85),(.15,.16,.080),'steelDark',.008)
        box('Soot-dark flue liner',(x+side*.070,y,4.75),(.024,.205,.164),'chimneySoot',.004)
        box('Soot-dark flue liner',(x,y+side*.101,4.75),(.118,.024,.164),'chimneySoot',.004)


def window_case(name, x, z, width, height, center, angle=0, double=True):
    # The glazing sits behind the sash. Full-depth returns fill the rough opening.
    def fittings():
        y=.005
        box(name+' clear pane',(0,y,z),(width,.019,height),'cabinGlass',.001)
        for sign in (-1,1):
            box(name+' side jamb',(sign*(width/2+.021),.047,z),(.048,.184,height+.08),'cedarEnd',.004)
            box(name+' continuous casing stile',(sign*(width/2+.048),-.045,z),
                (.070,.064,height+.12),'ivory',.006)
            box(name+' glazing stop',(sign*(width/2-.012),-.007,z),(.027,.033,height),'windowGasket',.003)
        for dz in (-height/2,height/2):
            box(name+' continuous sash rail',(0,-.044,z+dz),(width+.079,.070,.060),'ivory',.004)
            box(name+' jamb return head or sill',(0,.047,z+dz), (width,.180,.039),'cedarEnd',.004)
        box(name+' center mullion',(0,-.021,z),(.036,.048,height),'ivory',.003)
        if double:
            box(name+' center rail',(0,-.024,z),(width,.043,.038),'ivory',.003)
        box(name+' sloped sill',(0,-.069,z-height/2-.045),(width+.16,.215,.056),'oak2',.005).rotation_euler.x = .087
        # Small warm interior boards reflect daylight through each narrow pane.
        for sign in (-1,1):
            box(name+' inside casing',(sign*width*.49,.154,z),(.072,.034,height+.06),'insidePine',.005)
    return local_group(name+' fitted sash',center,angle,fittings)


def cabin_joinery():
    for name,x,z,w,h in FRONT_WINDOWS:
        window_case(name,x,z,w,h,(x,FRONT,0))
    for i,(_,y,z,w,h) in enumerate(SIDE_WINDOWS):
        window_case('Side window '+str(i+1),y,z,w,h,(EAST,y,0),pi/2)
    for sign in (-1,1):
        box('Door anchored jamb',(DOOR_X+sign*.45,FRONT-.029,1.16),(.065,.157,1.77),'oak3',.007)
    box('Door header',(DOOR_X,FRONT-.029,2.035),(.96,.155,.099),'oak3',.005)
    box('Door timber threshold',(DOOR_X,FRONT+.01,.399),(.91,.225,.038),'oak2',.005)
    for sign in (-1,1):
        box('Four-panel door stile',(DOOR_X+sign*.369,FRONT-.034,1.174),(.141,.074,1.61),'walnut2',.008)
    for z,height in ((.477,.187),(1.085,.136),(1.883,.170)):
        box('Four-panel door cross rail',(DOOR_X,FRONT-.038,z),(.662,.080,height),'walnut2',.007)
    box('Recessed lower door panel',(DOOR_X,FRONT-.021,.800),(.641,.049,.490),'cedarEnd',.012)
    pane_z=1.474
    box('Door inset clear glazing',(DOOR_X,FRONT-.032,pane_z),(.624,.017,.647),'cabinGlass',.001)
    for x in (DOOR_X-.320,DOOR_X,DOOR_X+.320):
        box('Door connected sash stile',(x,FRONT-.074,pane_z),(.039,.041,.671),'oak3',.004)
    for z in (1.141,1.477,1.812):
        box('Door connected sash rail',(DOOR_X,FRONT-.076,z),(.681,.042,.036),'oak3',.004)
    box('Door bronze backplate',(DOOR_X+.355,FRONT-.077,1.088),(.070,.020,.172),'brass',.008)
    rod('Lever spindle',(DOOR_X+.353,FRONT-.084,1.112),(DOOR_X+.352,FRONT-.136,1.111),.012,'brass')
    curve('Curved bronze lever',[(DOOR_X+.353,FRONT-.136,1.111),(DOOR_X+.30,FRONT-.146,1.111),
                                (DOOR_X+.246,FRONT-.144,1.103)],.012,'brass')
    for z in (.666,1.759):
        rod('Door exposed hinge knuckle',(DOOR_X-.444,FRONT-.092,z-.038),
            (DOOR_X-.444,FRONT-.092,z+.038),.012,'steelDark',10)
    # A partial floor and a bench face the ground-floor window and catch daylight.
    box('Interior plank landing',(CX,CY,.425),(2.93,2.37,.044),'insidePine',.006)
    box('Interior landing ceiling',(CX,CY,2.14),(2.96,2.40,.074),'insidePine',.004)
    for x in (CX-1.18,CX-.57):
        box('Interior bench leg',(x,2.47,.64),(.072,.264,.43),'walnut2',.005)
    rounded_slab('Interior window bench',(CX-.875,2.47,.872),.85,.43,.073,.047,'insidePine')
    for sign in (-1,1):
        for i in range(7):
            x=CX-1.0+sign*(.236+.022*i)
            # Short folded drapes stay behind the jamb and preserve a view through the glass.
            box('Ground floor pleated linen curtain',(x,.67,1.249),
                (.025,.018+(.023 if i%2 else .006),.835),'linen',.010)


def porch_deck():
    colors=('oak2','oak3','cedarHoney')
    for i in range(18):
        x=CX-1.70+i*.20
        box('Porch lapped deck board',(x,-.12,.335),(.197,1.18,.09),colors[i%3],.003)
        for y in (-.648,.404):
            cyl('Porch recessed pin head',(x,y,.379),.006,.0024,'walnut2',8)
    for x in (CX-1.62,CX,CX+1.62):
        box('Porch support pier',(x,-.52,.167),(.23,.23,.207),'rock',.019)
        box('Porch beam bearing',(x,-.29,.256),(.116,.89,.098),'walnut2',.004)
    box('Porch front rim joist',(CX,-.681,.277),(3.61,.092,.128),'cedarEnd',.006)
    for x in (DOOR_X-.43,DOOR_X+.43):
        box('Stair bottom stringer',(x,-1.01,.128),(.090,.58,.126),'walnut2',.007)
        box('Stair upper stringer',(x,-.862,.223),(.090,.30,.105),'walnut2',.007)
    for i, (y,top) in enumerate(((-.86,.315),(-1.14,.225))):
        box('Stair closed riser',(DOOR_X,y-.127,(top+.075)/2),(1.08,.042,top-.075),'cedarEnd',.005)
        box('Porch broad stair',(DOOR_X,y,top-.035),(1.12,.31,.070),'cedarHoney',.006)
        box('Stair rounded nosing',(DOOR_X,y-.147,top-.025),(1.127,.038,.046),'oak3',.013)
        for x in (DOOR_X-.43,DOOR_X+.43):
            cyl('Stair pegged tread',(x,y,top-.001),.011,.003,'walnut2',10)


def porch_furniture():
    def lounge():
        for x in (-.285,.285):
            rod('Lounge tapered front leg',(x,-.28,.023),(x,-.23,.51),.032,'walnut2',12)
            rod('Lounge raked rear leg',(x,.46,.023),(x,.11,.44),.032,'walnut2',12)
            rod('Lounge shaped seat bearer',(x,-.35,.40),(x,.31,.32),.035,'walnut2',12)
        for z,y in ((.213,-.26),(.245,.25),(.58,.405)):
            rod('Lounge braced cross stretcher',(-.305,y,z),(.304,y,z),.025,'walnut2',12)
        for i in range(8):
            y=-.32+i*.082
            z=.406-i*.010
            box('Lounge wooden seat slat',(0,y,z),(.65,.077,.037),'oak3' if i%3 else 'cedarHoney',.007)
            for x in (-.277,.277):
                cyl('Lounge inset seat fastener',(x,y,z+.0185),.006,.002,'steelDark',10)
        for i in range(5):
            x=(i-2)*.135
            h=.77-.06*abs(i-2)
            slat=box('Lounge wooden back slat',(x,.39,.75),(.123,.040,h),'oak2',.008)
            slat.rotation_euler.x=-.20
        for x in (-.34,.34):
            box('Lounge rounded wood arm',(x,.02,.61),(.129,.70,.055),'oak3',.013)
            rod('Lounge arm upright',(x,-.21,.39),(x,-.21,.59),.023,'walnut2',12)
    local_group('Slatted porch chair',(-2.82,-.12,.38),-.10,lounge)
    x,y=-1.99,-.25
    rounded_slab('Porch side table chamfered top',(x,y,.78),.44,.42,.078,.050,'oak3')
    for dx in (-.161,.161):
        for dy in (-.151,.151):
            rod('Side table tapered deck leg',(x+dx*1.07,y+dy*1.07,.396),(x+dx,y+dy,.749),.022,'walnut2',12)
        box('Side table tennoned rail',(x+dx,y,.702),(.037,.288,.061),'cedarEnd',.005)
    for yy in (y-.151,y+.151):
        box('Side table cross rail',(x,yy,.702),(.32,.033,.059),'cedarEnd',.005)
    camp_mug('Porch coffee',x,y,.819,.054,'ivory')
    detailed_lantern('Door lantern',-.77,.14,.38,.78)
