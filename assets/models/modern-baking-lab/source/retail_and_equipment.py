"""Revision 2: bakery production equipment and expanded retail frontage."""
collection('18 Reversible dough sheeter',offset=(.6,-.8,.3))
SX,SY=-2.12,.65
# Cabinet-supported reversible sheeter, with two extended fabric conveyor tables.
box('Sheeter motor cabinet',(SX,SY,.61),(.58,.66,.93),'ivory',.04)
for x in [SX-.23,SX+.23]:
 for y in [SY-.25,SY+.25]:
  box('Sheeter caster fork',(x,y,.15),(.07,.06,.09),'steelSoft',.01)
  o=cyl('Sheeter caster wheel',(x,y,.11),.052,.035,'black',24);o.rotation_euler.x=pi/2
box('Sheeter stainless base rail',(SX,SY,.22),(.66,.70,.08),'steelSoft',.015)
for dx in [-.77,.77]:
 rounded_slab('Sheeter conveyor frame',(SX+dx,SY,1.05),1.04,.72,.055,.045,'steelSoft')
 rounded_slab('Sheeter cream woven conveyor',(SX+dx,SY,1.084),.98,.62,.016,.035,'linen')
 for y in [SY-.34,SY+.34]:rod('Sheeter edge rail',(SX+dx-.48,y,1.05),(SX+dx+.48,y,1.05),.015,'steelInside')
 for x in [SX+dx-.44,SX+dx+.44]:rod('Conveyor end roller',(x,SY-.30,1.07),(x,SY+.30,1.07),.025,'steelSoft')
 # Braces attach the long tables to the motor cabinet.
 rod('Sheeter folding table support',(SX+( .23 if dx>0 else -.23),SY,.65),(SX+dx,SY,1.02),.016,'steelInside')
box('Sheeter roller head',(SX,SY,1.28),(.44,.78,.44),'ivory',.055)
for x in [SX-.235,SX+.235]:
 rod('Polished dough compression roller',(x,SY-.29,1.15),(x,SY+.29,1.15),.065,'steelSoft',40)
 # Guard bars are attached around both feeding mouths.
 for j in range(6):rod('Sheeter safety grille',(x,SY-.28+j*.112,1.17),(x+(.15 if x>SX else -.15),SY-.28+j*.112,1.27),.007,'steelInside',10)
 rod('Sheeter guard crossbar',(x+(.15 if x>SX else -.15),SY-.31,1.27),(x+(.15 if x>SX else -.15),SY+.31,1.27),.009,'steelInside',12)
box('Sheeter front control label',(SX,SY-.397,1.38),(.31,.01,.10),'steelSoft',.007)
text('Sheeter model','LAMINATE  /  500',(SX,SY-.407,1.38),.028,'ink')
# Visible adjustment wheel, scale pointer and emergency stop.
wheel=(SX+.12,SY-.43,1.19)
torus('Sheeter thickness handwheel',wheel,.095,.011,'steelInside',(pi/2,0,0),40)
for a in [0,2*pi/3,4*pi/3]:rod('Handwheel spoke',wheel,(wheel[0]+.084*cos(a),wheel[1],wheel[2]+.084*sin(a)),.006,'steelSoft',12)
o=cyl('Emergency stop collar',(SX-.12,SY-.435,1.25),.041,.025,'honey',32);o.rotation_euler.x=pi/2
o=cyl('Red emergency stop',(SX-.12,SY-.453,1.25),.026,.03,'red',32);o.rotation_euler.x=pi/2
laminated_sheet(SX-.72,SY,1.092)
rod('Sheeter foot pedal stem',(SX,SY-.18,.3),(SX,SY-.55,.12),.018,'steelInside')
box('Sheeter foot control',(SX,SY-.55,.12),(.22,.15,.045),'black',.012)
curve('Sheeter tucked cable',[(SX,SY+.30,.50),(SX-.2,SY+.43,.15),(SX-.55,SY+.47,.11),(SX-.55,1.96,.15)],.009,'black')

collection('19 Stainless ingredient refrigerator',offset=(.5,-.8,.2))
FX,FY=3.08,2.40
box('Ingredient fridge insulated cabinet',(FX,FY,1.44),(1.32,1.11,2.50),'steelSoft',.035)
for x in [FX-.49,FX+.49]:
 for y in [FY-.36,FY+.36]:cyl('Ingredient fridge adjustable foot',(x,y,.14),.045,.14,'black',24)
box('Ingredient fridge door gasket',(FX,1.832,1.52),(1.22,.03,2.20),'black',.016)
box('Ingredient fridge upper door',(FX,1.80,1.91),(1.18,.065,1.37),'steelLight',.025)
box('Ingredient fridge lower freezer door',(FX,1.80,.79),(1.18,.065,.78),'steelLight',.025)
for a,b in [(1.42,2.12),(.57,.98)]:
 rod('Fridge attached vertical pull',(FX-.42,1.71,a),(FX-.42,1.71,b),.022,'steelInside')
 for z in [a,b]:rod('Fridge handle bracket',(FX-.42,1.71,z),(FX-.42,1.80,z),.015,'steelInside')
box('Fridge control screen',(FX,1.815,2.66),(.45,.025,.09),'screen',.007)
text('Fridge temperature','3 C  /  -18 C',(FX,1.797,2.64),.036,'digit')
for j in range(8):box('Fridge base ventilation',(FX-.46+j*.13,1.833,.28),(.075,.012,.018),'steelInside',.003)
# Small dated kitchen labels and a temperature log give it a working bakery feel.
for x,z,label in [(FX-.18,2.18,'BUTTER'),(FX+.18,2.18,'CREAM'),(FX,1.88,'COLD STORAGE')]:
 box('Refrigerator ingredient label',(x,1.763,z),(.28,.003,.095),'paper',.004)
 text('Fridge label '+label,label,(x,1.759,z-.008),.022,'ink')

collection('20 Glass cake and drinks refrigerator',offset=(.5,-.8,.2))
GX,GY=4.58,2.40
for x in [GX-.61,GX+.61]:box('Retail fridge insulated side',(x,GY,1.43),(.08,1.07,2.46),'ivory',.018)
box('Retail fridge back',(GX,GY+.49,1.43),(1.26,.08,2.46),'ivory',.015)
for z in [.26,2.65]:box('Retail fridge cap',(GX,GY,z),(1.30,1.10,.12),'ivory',.02)
for x in [GX-.49,GX+.49]:
 for y in [GY-.35,GY+.35]:cyl('Retail fridge adjustable foot',(x,y,.14),.045,.14,'black',24)
# Broad opal diffusers light the stock from both sides and fill the back of the
# cabinet. Their matte ivory face stays softly lit in the shared daylight bake.
diffuser = material('Cake case • opal ivory diffuser','#C4BCAB',.78)
lamp = diffuser.node_tree.nodes.get('Principled BSDF')
lamp.inputs['Emission Color'].default_value = rgb('#FFF3DC')
lamp.inputs['Emission Strength'].default_value = .58
box('Cake case back diffuser',(GX,GY+.442,1.446),(1.13,.016,2.238),diffuser,.007)
for side in (-1,1):
 box('Cake case side diffuser',(GX+side*.564,GY-.015,1.446),(.012,.89,2.238),diffuser,.005)
for z in (.326,2.584):
 box('Cake case end diffuser',(GX,GY-.015,z),(1.122,.89,.012),diffuser,.005)

case_glass = material('Cake case • clear glass','#FFFFFF',0,trans=1)
case_glass.node_tree.nodes.get('Principled BSDF').inputs['IOR'].default_value=1.45
for z in [.53,1.02,1.51,2.0]:
 shelf=box('Chilled cake glass shelf',(GX,GY-.02,z),(1.09,.89,.012),case_glass,.002)
 shelf.visible_shadow=False
 # A slim satin-steel edge caps the front of the clear pane.
 box('Cake shelf front trim',(GX,GY-.469,z),(1.092,.008,.018),'steelSoft',.002)
 for x in [GX-.54,GX+.54]:rod('Cake shelf support',(x,GY-.40,z-.02),(x,GY+.36,z-.02),.008,'steelSoft',12)
for x in [GX-.58,GX+.58]:box('Retail fridge vertical frame',(x,1.842,1.45),(.045,.05,2.24),'steelSoft',.008)
for z in [.33,2.56]:box('Retail fridge door rail',(GX,1.842,z),(1.20,.05,.05),'steelSoft',.008)
door=box('Retail fridge clear door',(GX,1.851,1.45),(1.12,.009,2.18),case_glass,.002)
door.visible_shadow=False
rod('Retail fridge pull',(GX+.46,1.76,1.11),(GX+.46,1.76,1.72),.018,'steelInside')
for z in [1.11,1.72]:rod('Retail fridge pull bracket',(GX+.46,1.76,z),(GX+.46,1.85,z),.014,'steelInside')
box('Cake fridge branding strip',(GX,1.832,2.66),(.89,.025,.11),'sageDark',.008)
text('Cake fridge label','CAKES  /  COLD DRINKS',(GX,1.813,2.64),.042,'paper')

def layer_cake(n,x,y,z,r=.21):
 plate(n+' serving board',x,y,z,r*1.17)
 cyl(n+' golden sponge',(x,y,z+.1165),r,.197,'crustLight',48)
 for zz in [z+.08,z+.15,z+.223]:cyl(n+' cream layer',(x,y,zz),r+.003,.021,'paper',48)
 for j in range(7):
  a=j*2*pi/7
  uv(n+' strawberry',(x+r*.72*cos(a),y+r*.72*sin(a),z+.252),(.027,.025,.035),'red',16,10)
  uv(n+' berry leaf',(x+r*.72*cos(a),y+r*.72*sin(a),z+.28),(.025,.015,.003),'leaf',12,6)
layer_cake('Whole strawberry cake',GX,GY-.095,2.006,.238)

# Leave a real wedge open to the aisle, including both freshly cut faces.
def chocolate_cake(x,y,z):
 r=.237
 cyl('Gold cake board',(x,y,z+.005),r+.031,.010,'cakeFoil',72)
 steps=60
 arc=[(x+r*cos(a),y+r*sin(a)) for a in
      (math.radians(-53+286*i/steps) for i in range(steps+1))]
 outline=[(x,y),*arc]
 n=len(outline)
 height=z+.010
 for i,(thickness,mat) in enumerate(((.043,'chocolate'),(.012,'dough'),(.043,'chocolate'),
                                     (.012,'dough'),(.043,'chocolate'),(.012,'beefCrust'))):
  verts=[(xx,yy,h) for h in (height,height+thickness) for xx,yy in outline]
  faces=[(0,j+1,j) for j in range(1,n-1)]+[(n,n+j,n+j+1) for j in range(1,n-1)]
  faces.extend((j,(j+1)%n,(j+1)%n+n,j+n) for j in range(n))
  mesh('Cut chocolate cake • layer '+str(i+1),verts,faces,mat)
  height+=thickness
 for i in range(7):
  a=math.radians(-42+i*43)
  xx,yy=x+.183*cos(a),y+.183*sin(a)
  uv('Ganache rosette',(xx,yy,height+.015),(.029,.028,.018),'chocolate',16,8)
  shard=mesh('Dark chocolate shard',[(-.017,0,0),(.018,0,0),(.006,.012,.052)],[(0,1,2)],'beefCrust')
  shard.location=(xx,yy,height+.023)
  shard.rotation_euler.z=a
  shard.modifiers.new('Thin chocolate','SOLIDIFY').thickness=.002
M['cakeFoil']=material('Cake board • brushed gold','#BD985A',.48,.47)
chocolate_cake(GX,GY-.08,1.516)

px,py,pz=GX,GY-.10,1.026
box('Bakery pickup carton',(px,py,pz+.105),(.46,.35,.210),'bookCream',.009)
box('Pickup carton lid',(px,py,pz+.228),(.477,.367,.038),'paper',.006)
box('Pickup ribbon across lid',(px-.139,py,pz+.248),(.036,.366,.002),'sage',.0005)
for side in (-1,1):
 box('Pickup ribbon around lid',(px-.139,py+side*.184,pz+.228),(.036,.002,.038),'sage',.0005)
 box('Pickup ribbon on carton',(px-.139,py+side*.1755,pz+.105),(.036,.002,.210),'sage',.0005)
box('Pickup order ticket',(px+.051,py-.177,pz+.111),(.246,.003,.117),'paper',.003)
text('Boxed cake order','PICKUP  /  12',(px+.051,py-.1795,pz+.110),.031,'pastryPencil')
text('Boxed cake time','NOMS   •   2 PM',(px+.051,py-.1795,pz+.077),.018,'pastryPencil')
for j in range(6):
 x=GX-.43+j*.17
 lathe('Cold milk bottle',(x,GY-.17,.545),[(0,0),(.047,0),(.05,.035),(.048,.18),(.029,.23),(.027,.26),(0,.26)],'ivory',32)
 cyl('Milk bottle cap',(x,GY-.17,.81),.031,.02,'sageDark',24)

collection('21 Storefront bread wall and bakery sign',offset=(.5,-.6,.3))
def bread_wall():
 # Local front points toward +X after rotation onto the left wall.
 board('Bakery wall brand','NOMS  /  BAKEHOUSE',0,-.02,3.08,2.88,.32,'sageDark',.145)
 for z in [2.05,2.60]:
  box('Retail wall oak shelf',(0,-.25,z),(2.82,.48,.06),'oak3',.01)
  for x in [-1.15,1.15]:
   rod('Bread shelf angled bracket',(x,-.03,z-.22),(x,-.43,z-.04),.012,'steelInside',12)
  rod('Bread shelf retaining rail',(-1.37,-.48,z+.11),(1.37,-.48,z+.11),.009,'steelInside',12)
  for x in [-1.37,1.37]:rod('Bread shelf rail attachment',(x,-.48,z+.03),(x,-.48,z+.11),.009,'steelInside',12)
  for i in range(6):
   x=-1.16+i*.46
   if z>2.3:
    pattern=('leaf','slashes','window')[i%3]
    display_bread('Bread wall sourdough • '+pattern,(x,-.24,z+.030),-.18+.11*(i%4),
                  (.182,.147),.188,pattern,i)
   else:
    display_bread('Bread wall baguette',(x,-.24,z+.030),pi/2+.065*((i%3)-1),
                  (.060,.201-.009*(i%3)),.110,'baton',i)
 for x,label in [(-.85,'SOURDOUGH'),(.85,'BAKED TODAY')]:
  box('Wall shelf bread ticket',(x,-.505,2.08),(.62,.01,.12),'paper',.005)
  text('Wall shelf ticket '+label,label,(x,-.513,2.064),.048,'ink')
local_group('Left wall bakery display',(-3.82,-1.93,0),pi/2,bread_wall)

collection('22 Checkout and takeaway counter',offset=(.5,-.8,.2))
CX,CY=-.35,-2.74
box('Checkout oak body',(CX,CY,.62),(1.60,1.08,.88),'oak3',.02)
box('Checkout recessed foot',(CX,CY,.18),(1.49,.96,.18),'gap',.01)
rounded_slab('Checkout pale countertop',(CX,CY,1.095),1.65,1.15,.07,.04,'stone')
# POS terminal with a tilted screen, attached pole and contactless reader.
rounded_slab('Till base',(CX+.28,CY+.20,1.145),.30,.27,.04,.035,'steelInside')
rod('Till fixed neck',(CX+.28,CY+.20,1.16),(CX+.28,CY+.24,1.36),.025,'steelInside')
o=box('POS tablet body',(CX+.28,CY+.23,1.47),(.39,.045,.27),'black',.025);o.rotation_euler.x=-.20
o=box('POS luminous screen',(CX+.28,CY+.201,1.47),(.35,.006,.23),'screen',.008);o.rotation_euler.x=-.20
text('Till screen text','NOMS\nBAKERY',(CX+.28,CY+.186,1.49),.043,'paper')
box('Card reader',(CX+.38,CY-.30,1.17),(.14,.21,.065),'steelInside',.016)
box('Card reader screen',(CX+.38,CY-.30,1.207),(.095,.12,.003),'digit',.005)
# Stack two collapsed bags, then seat the open bag on the upper spare.
bag_x,bag_y=CX-.215,CY+.079
counter_top=1.130
for i in range(2):
 xx,yy=bag_x-.022*i,bag_y+.012*i
 base=counter_top+i*.004
 box('Folded kraft spare',(xx,yy,base+.002),(.345,.25,.004),'bookRust',.001)
 curve('Flat bag bottom fold',[(xx-.162,yy-.117,base+.0045),(xx-.112,yy-.075,base+.0045),
       (xx+.112,yy-.075,base+.0045),(xx+.162,yy-.117,base+.0045)],.0009,'crustDark',poly=True)
 curve('Flat loop on spare',[(xx-.062,yy+.122,base+.002),(xx-.057,yy+.172,base+.002),
       (xx+.057,yy+.172,base+.002),(xx+.062,yy+.122,base+.002)],.002,'walnut2')
def open_shop_bag():
 verts=[]
 for w,d,fold,height in ((.112,.059,.003,0),(.125,.068,.013,.062),(.134,.079,.026,.303)):
  verts.extend([(xx,yy,height-(.009 if height>.3 and index in (2,5) else 0))
               for index,(xx,yy) in enumerate(((-w,-d),(w,-d),(w-fold,0),(w,d),(-w,d),(-w+fold,0)))])
 faces=[tuple(reversed(range(6)))]+[(j+i,j+(i+1)%6,j+(i+1)%6+6,j+i+6) for j in (0,6) for i in range(6)]
 paper=mesh('Open gusseted kraft bag',verts,faces,'bookRust')
 paper.modifiers.new('Kraft paper thickness','SOLIDIFY').thickness=.001
 for side in (-1,1):
  yy=side*.077
  curve('Checkout bag paper handle',[(-.061,yy,.295),(-.060,yy,.353),(-.039,yy,.383),
        (.04,yy,.383),(.060,yy,.353),(.061,yy,.295)],.0034,'walnut2')
 text('Open bag bakery stamp','NOMS', (0,-.0748,.177),.041,'pastryPencil',rot=(pi/2+.045,0,0))
local_group('Takeaway bag ready to fill',(bag_x,bag_y,counter_top+.008),.033,open_shop_bag)
# Tongs have their own space in front of the stack.
mat_thickness=.008
mat_center=(CX-.36,CY-.31,counter_top+mat_thickness/2)
rounded_slab('Service mat',mat_center,.46,.30,mat_thickness,.02,'sageDark')

# Sweep a single folded strip of brushed steel from one scalloped jaw, around
# the spring at the heel, and back to the other jaw. Twist the broad paddles
# onto their edges so their cupped faces can close around a pastry.
# Each row gives x, arm spread, half-width, and clearance above the mat.
def checkout_tongs():
    arm=[(-.094,.017,.005,0),(-.070,.020,.006,.004),
         (.030,.036,.007,.011),(.047,.040,.007,.009),(.065,.044,.007,.006),
         (.075,.046,.010,.004),(.084,.048,.014,.002),
         (.092,.049,.017,0),(.100,.050,.0145,0),(.108,.051,.017,0),
         (.116,.052,.0145,0),(.124,.053,.016,0),(.132,.054,.014,0),
         (.139,.054,.009,.001),(.142,.054,.003,.002)]
    heel=[(-.094-.017*cos(a),.017*sin(a),.005,0)
          for a in (-pi/2+i*pi/12 for i in range(1,12))]
    strip=[(x,-y,w,h) for x,y,w,h in reversed(arm)]+heel+arm
    verts=[]
    faces=[]
    for i, (x, y, width, height) in enumerate(strip):
        first = strip[max(0, i-1)]
        last = strip[min(len(strip)-1, i+1)]
        dx, dy = last[0]-first[0], last[1]-first[1]
        length = math.hypot(dx, dy)
        nx, ny = -dy/length, dx/length
        lip = max(0, width-.007)*.24  # gentle cupping across each flattened jaw
        section = ((-1, lip), (0, 0), (1, lip), (1, lip+.003), (0, .003), (-1, lip+.003))
        # The strip runs in opposite directions along the two arms. Rotating
        # about its tangent therefore turns both gripping faces inward.
        progress = min(1.0, max(0.0, (x-.020)/(.084-.020)))
        angle = (pi/2) * progress**2 * (3-2*progress)
        cosine, sine = cos(angle), sin(angle)
        # Lift the centerline as the strip turns. The widest scallops on each
        # jaw and the flat spring heel form the three supports on the mat.
        axis_height = height + .017*sine
        for side, z in section:
            lateral = side*width*cosine - z*sine
            vertical = side*width*sine + z*cosine
            verts.append((x+nx*lateral, y+ny*lateral, axis_height+vertical))
        if i:
            for corner in range(6):
                a = 6*(i-1) + corner
                b = 6*(i-1) + (corner+1)%6
                faces.append((a, b, b+6, a+6))
    faces.extend((tuple(reversed(range(6))), tuple(range(len(verts)-6, len(verts)))))
    tongs=mesh('Checkout pastry tongs',verts,faces,'steelSoft')
    bevel(tongs,.0006,2)
    return tongs

tongs=checkout_tongs()
tongs.location=(mat_center[0],mat_center[1],mat_center[2]+mat_thickness/2)
tongs.rotation_euler.z=math.radians(16)

collection('23 Refrigerated pastry counter',offset=(.5,-.8,.2))
TX,TY=1.52,-2.74
box('Patisserie refrigerated base',(TX,TY,.62),(2.12,1.08,.88),'oak3',.025)
box('Patisserie base kick',(TX,TY,.18),(2.0,.97,.18),'steelInside',.015)
for i in range(12):box('Patisserie front air vent',(TX-.82+i*.15,TY-.547,.35),(.10,.01,.015),'steelInside',.003)
rounded_slab('Chilled display metal worktop',(TX,TY,1.095),2.17,1.15,.07,.04,'steelLight')
for z in [1.16,1.52]:
 rounded_slab('Patisserie display shelf',(TX,TY,z),2.01,.91,.023,.025,'steelSoft')
 for x in [TX-.96,TX+.96]:rod('Chilled case shelf support',(x,TY+.40,1.12),(x,TY+.40,z),.014,'steelInside')
for x in [TX-1.04,TX+1.04]:
 box('Patisserie glass end',(x,TY,1.52),(.008,1.05,.79),'glass',.002)
 for y in [TY-.52,TY+.52]:rod('Patisserie case upright',(x,y,1.13),(x,y,1.92),.012,'steelInside')
box('Patisserie clear front',(TX,TY-.52,1.52),(2.08,.008,.79),'glass',.002)
box('Patisserie glass roof',(TX,TY,1.92),(2.12,1.08,.008),'glass',.002)
for y in [TY-.52,TY+.52]:rod('Patisserie top frame',(TX-1.04,y,1.92),(TX+1.04,y,1.92),.012,'steelInside')

def tart_shell(x, y, z):
    sides = 64
    verts = []
    for radius,height in ((.090,0),(.114,.011),(.126,.052),(.121,.060),(.109,.057),(.103,.035)):
        for i in range(sides):
            a = 2*pi*i/sides
            fluted = radius+.004*cos(16*a)
            verts.append((x+fluted*cos(a),y+fluted*sin(a),z+height))
    faces = [(j*sides+i,j*sides+(i+1)%sides,(j+1)*sides+(i+1)%sides,(j+1)*sides+i)
             for j in range(5) for i in range(sides)]
    faces.extend((tuple(reversed(range(sides))),tuple(range(5*sides,6*sides))))
    smooth(mesh('Tartlet • fluted shortcrust shell',verts,faces,'crustLight'))


def strawberry_slice(x, y, z, turn, scale):
    # A longitudinal slice with a pale core and its pointed tip fanned out.
    outline = [(-.006,-.055),(.022,-.025),(.032,.014),(.025,.038),(.009,.049),
               (-.013,.048),(-.030,.035),(-.031,.010),(-.021,-.023)]
    verts = [(xx*scale,yy*scale,h+.08*yy) for h in (0,.008) for xx,yy in outline]
    n = len(outline)
    faces = [tuple(reversed(range(n))),tuple(range(n,2*n))]
    faces.extend((i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n))
    obj = mesh('Strawberry fan • cut slice',verts,faces,'berryRed')
    obj.location=(x,y,z)
    obj.rotation_euler.z=turn
    core = [(0,-.033),(.011,.011),(.007,.039),(-.006,.039),(-.010,.012)]
    obj = mesh('Strawberry fan • pale heart',[(xx*scale,yy*scale,.0085+.08*yy) for xx,yy in core],
               [tuple(range(len(core)))],'berryCore')
    obj.location=(x,y,z)
    obj.rotation_euler.z=turn


def meringue_kiss(x,y,z,r):
    verts=[]
    for j,(radius,h) in enumerate(((.7,0),(1,.17),(.88,.62),(.49,.99),(.17,1.3),(.025,1.51))):
        for i in range(30):
            a = 2*pi*i/30
            rr = r*radius*(1+.13*cos(6*a-j*.65))
            verts.append((x+rr*cos(a)+r*.21*(h/1.51)**3,y+rr*sin(a),z+r*h))
    faces = [(j*30+i,j*30+(i+1)%30,(j+1)*30+(i+1)%30,(j+1)*30+i) for j in range(5) for i in range(30)]
    obj = smooth(mesh('Lemon tart • piped meringue',verts,faces,'rice'))
    obj.data.materials.append(M['meringueTip'])
    for face in list(obj.data.polygons)[-30:]:
        face.material_index=1


def finish_tart(x,y,z,flavor,variation):
    tart_shell(x,y,z)
    cyl('Tart • set filling',(x,y,z+.048),.110,.019,'lemonCurd' if flavor=='Lemon' else 'dough',48)
    if flavor=='Blueberry':
        for j in range(9):
            a = j*2.40+variation
            distance=.075*((j+.4)/9)**.5
            xx,yy=x+distance*cos(a),y+distance*sin(a)
            r=.020+.003*((j+variation)%3)
            uv('Blueberry • bloom',(xx,yy,z+.057+r*.66),(r,r*.97,r*.88),'berryBlue',14,8)
            verts=[(xx,yy,z+.057+r*1.55)]+[(xx+r*(.12 if k%2 else .32)*cos(k*pi/5),
                   yy+r*(.12 if k%2 else .32)*sin(k*pi/5),z+.057+r*1.55) for k in range(10)]
            mesh('Blueberry • blossom scar',verts,[(0,k+1,(k+1)%10+1) for k in range(10)],'navy')
    elif flavor=='Strawberry':
        for j in range(6):
            a=(j-2.5)*.42+variation*.14
            strawberry_slice(x+.049*sin(a),y-.047*cos(a)+.023,z+.061+j*.0034,a,1.12)
    else:
        for j in range(3):
            a = 1.65+j*.80+variation*.11
            meringue_kiss(x+.063*cos(a),y+.061*sin(a),z+.057,.025+j*.004)
        pts = [(x+.029+.033*cos(.3+j*.32),y-.030+.025*sin(.3+j*.32),z+.061+j*.0011) for j in range(15)]
        curve('Lemon zest • curl',pts,.0034,'lemon',poly=True)


def ganache_slice(x,y,z,turn):
    def layers():
        outline=[(-.085,-.115),(.088,-.075),(.052,.121)]
        for label,bottom,thickness,mat in [('sponge',0,.032,'chocolate'),('cream',.032,.011,'dough'),
              ('sponge',.043,.033,'chocolate'),('cream',.076,.012,'dough'),('sponge',.088,.026,'chocolate'),
              ('ganache',.114,.012,'ganache')]:
            verts=[(xx,yy,h) for h in (bottom,bottom+thickness) for xx,yy in outline]
            bevel(mesh('Chocolate gateau • '+label,verts,[(2,1,0),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],mat),.002,2)
        # A ribbon of shaved chocolate stands up on the ganache.
        verts=[]
        for j in range(21):
            a=j*pi/8
            for side in (-1,1):
                verts.append((-.020+j*.0025,-.045+.025*sin(a)+side*.009,.152-.023*cos(a)))
        curl=mesh('Gateau • chocolate curl',verts,[(j,j+1,j+3,j+2) for j in range(0,40,2)],'chocolate')
        curl.modifiers.new('Chocolate shaving thickness','SOLIDIFY').thickness=.0015
    plate('Gateau saucer',x,y,z,.143)
    local_group('Chocolate cream gateau',(x,y,z+.015),turn,layers)


# Original single-stroke shop lettering. The slight slant and uneven baseline
# give each ticket a felt-tip finish and keep the words legible through glass.
letter_strokes = {
    'A':['04 20 44','13 33'], 'B':['04 00 20 31 22 02','22 43 34 04'],
    'C':['40 20 01 03 14 44'], 'E':['40 00 04 44','02 32'],
    'G':['40 20 01 03 14 44 42 22'], 'H':['00 04','40 44','02 42'],
    'L':['00 04 44'], 'M':['04 00 22 40 44'], 'N':['04 00 44 40'],
    'O':['10 30 41 43 34 14 03 01 10'], 'R':['04 00 30 41 32 02','22 44'],
    'S':['40 10 01 12 32 43 34 04'], 'T':['00 40','20 24'],
    'U':['00 03 14 34 43 40'], 'W':['00 14 22 34 40'], 'Y':['00 22 40','22 24'],
}
def flavor_card(x,y,z,title,subtitle):
    box('Folded flavor card foot',(x,y+.019,z+.004),(.404,.057,.008),'oak2',.004)
    box('Cream tent card • '+title,(x,y,z+.054),(.396,.008,.103),'paper',.004)
    pitch=.037
    for j,char in enumerate(title.upper()):
        left=x+(j-(len(title)-1)/2)*pitch-.012
        for path in letter_strokes[char]:
            pts=[]
            for digit in path.split():
                u,v=int(digit[0]),int(digit[1])
                pts.append((left+.0057*u+.0012*(4-v),y-.0056,z+.057+.0076*(4-v)+.0014*sin(7*j)))
            curve('Hand-lettered '+title,pts,.0018,'pastryPencil',poly=True)
    text('Flavour note • '+title,subtitle,(x,y-.006,z+.020),.023,'pastryPencil')


for key,color in [('berryRed','#CC4547'),('berryCore','#FAC0A8'),('berryBlue','#49506F'),
                  ('lemonCurd','#ECB941'),('meringueTip','#D19E67'),('ganache','#503128')]:
    M[key] = material(key,color,.70)
for level,shelf_z in enumerate((1.16,1.52)):
    z = shelf_z+.012
    for col,flavor in enumerate(('Blueberry','Strawberry','Lemon','Ganache')):
        x = TX-.72+col*.48
        for row,dy in enumerate((-.16,.185)):
            yy = TY+dy
            if (level,col,row)==(1,2,0):
                for j in range(13):
                    a = j*2.4
                    span = .081*(j/13)**.5
                    uv('Sold tart • crumb',(x+span*cos(a),yy+span*sin(a),z+.003),
                       (.003+.002*(j%3),.003,.0027),'crustLight',8,4)
                tx = x+.118
                curve('Patisserie serving tongs',[(tx-.038,yy-.067,z+.020),(tx-.022,yy+.073,z+.040),
                      (tx,yy+.094,z+.043),(tx+.019,yy+.072,z+.038),(tx+.038,yy-.066,z+.02)],.005,'steelSoft')
                for side in (-1,1):
                    uv('Tongs scalloped paddle',(tx+.038*side,yy-.076,z+.013),(.017,.037,.012),'steelSoft',16,8)
            elif col==3:
                ganache_slice(x,yy,z,(row-.5)*.34+level*.18)
            else:
                finish_tart(x,yy,z,flavor,row+2*level)
        if level==0:
            flavor_card(x,TY-.420,z,flavor,('custard tart','fan tart','curd & meringue','layer cake')[col])

collection('24 Bread baskets and bakery menu',offset=(.6,-.8,.2))
# Low open retail stand at the right end leaves a staff entrance behind it.
BX,BY=3.46,-2.70
crate('Freestanding bread crate',BX,BY,.38,.95,.75,.45)
for x in [BX-.35,BX+.35]:
 for y in [BY-.25,BY+.25]:rod('Bread stand leg',(x,y,.1),(x,y,.40),.03,'oak2')
for i in range(5):
 def upright_bread():baguette('Basket baguette',0,0,0,.78)
 o=local_group('Leaning retail baguette',(BX-.31+i*.16,BY+.10,.55),0,upright_bread);o.rotation_euler.x=1.13
# A-frame chalkboard at the customer entrance, complete with paired legs and hinge.
MX,MY=4.75,-3.25
for dx in [-.36,.36]:
 rod('Menu A-frame front leg',(MX+dx,MY-.28,.10),(MX+dx,MY,1.14),.027,'oak2')
 rod('Menu A-frame back leg',(MX+dx,MY+.30,.10),(MX+dx,MY,1.14),.027,'oak2')
rod('Menu board top hinge',(MX-.39,MY,1.14),(MX+.39,MY,1.14),.025,'steelInside')
board('Front-of-shop chalk menu','BAKED TODAY\n\nSourdough\nButter croissants\nFruit tarts\n\nFRESH / DAILY',MX,MY-.17,.70,.76,.86,'sageDark',.071)
# A restrained wall menu faces the retail area above the front displays.
def wall_menu():board('Bakery opening-hours board','GOOD BREAD\nTAKES TIME\n\n7 AM - 5 PM',0,0,0,1.07,.72,'ivory',.075)
local_group('Shop hours',(-3.83,.40,2.45),pi/2,wall_menu)
