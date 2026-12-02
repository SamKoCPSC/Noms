"""Concept 04: U-shaped industrial loft kitchen. Run Blender -b --python this_file.py."""
from pathlib import Path
HERE=Path(__file__).resolve().parent
exec(compile((HERE/'diorama_common.py').read_text(),str(HERE/'diorama_common.py'),'exec'))
exec(compile((HERE/'scene_details.py').read_text(),str(HERE/'scene_details.py'),'exec'))
for key,h in [('grout','#BBA48E'),('concrete','#B9B5A9'),('cabinet','#383E3E'),('door','#454A48'),('panel','#3E4442'),('steelSoft','#A5AAA6'),('copper','#AE7147'),('window','#FFFFFF'),('screen','#E8E2D2'),('leafDark','#34563C')]:M[key]=material(key,h,.8,.5 if key in ['steelSoft','copper'] else 0)
for i,h in enumerate(['#995B43','#A1664A','#AC7053','#8E5644','#AE7960','#9D654F']):M['brick'+str(i)]=material('Brick variation '+str(i),h,.93)
# Individual softened masonry with subtle procedural surface relief.
for i in range(6):
 m=M['brick'+str(i)];n=m.node_tree.nodes;l=m.node_tree.links;t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=65;b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=.18;b.inputs['Distance'].default_value=.008;l.new(t.outputs['Fac'],b.inputs['Height']);l.new(b.outputs[0],n.get('Principled BSDF').inputs['Normal'])
# Neutral clear panes stay transparent in the editable room and in the village.
window_shader=M['window'].node_tree.nodes.get('Principled BSDF')
window_shader.inputs['Transmission Weight'].default_value=1
window_shader.inputs['Roughness'].default_value=.025
M['joint']=material('Warm concrete joint','#A99F92',.9)
M['loftInk']=material('Loft printed ink','#322A24',.8)
M['loftInk']['preserve_artwork']=True
M['sear']=material('Toasted edges','#A85528',.79)
M['gold']=material('Golden toasted face','#D89145',.78)
M['seed']=material('Tomato seed gold','#EDB465',.66)
M['sauce']=material('Slow roasted tomato sauce','#A93D24',.48)
M['brushed']=material('Satin pewter','#939EA0',.43,.26)
M['ovenEnamel']=material('Blue black oven enamel','#334448',.49,.18)
M['enamel']=material('Warm ivory enamel','#D6C8AD',.52,.16)
M['herb']=material('Fresh parsley tips','#739448',.76)
# Long, subtle oak fibers carry across the dining edge and seat tops.
grain=M['oak3'].node_tree.nodes
grain.get('Vector Math').inputs[1].default_value=(1.3,38,7)
ramp=grain.get('Color Ramp').color_ramp
ramp.elements[0].color=rgb('#936938');ramp.elements[1].color=rgb('#D6AD76')
collection('01 Foundation and concrete floor',offset=(0,0,0))
rounded_slab('Oak-edged miniature foundation',(0,0,-.12),6.2,5.9,.25,.10,'oak2')
rounded_slab('Continuous concrete floor',(0,0,.016),6.04,5.74,.045,.06,'concrete')
for x in [-1.5,0,1.5]:box('Concrete expansion joint',(x,0,.0388),(.005,5.72,.0006),'joint',0)
for y in [-1.4,0,1.4]:box('Concrete expansion joint',(0,y,.039),(6.01,.005,.0006),'joint',0)

def masonry(side, exterior):
 # Model two wythes in running bond. Clip the head and sill courses in
 # height as well as width, so the opening is finished on both sides.
 verts=[]; faces=[]; finishes=[]
 start=-2.79 if side else -3.05
 # Stop the inside courses in the adjoining mortar core.
 end=2.80 if side else 3.0
 corner_x,corner_y=3.091,2.892
 plane=(3.077 if exterior else 2.923) if side else (2.878 if exterior else 2.722)
 direction=1 if exterior else -1
 def brick(left,right,bottom,top):
  if right-left<.018 or top-bottom<.012:return
  offset=len(verts)
  for face in [plane-direction*.005,plane+direction*.014]:
   for u,z in [(left,bottom),(right,bottom),(right,top),(left,top)]:
    verts.append((face,u,z) if side else (u,face,z))
  winding=[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]
  flip=(side and exterior) or (not side and not exterior)
  faces.extend(tuple(offset+i for i in (f[::-1] if flip else f)) for f in winding)
  finishes.extend([random.randrange(6)]*6)
 for row in range(19):
  bottom=.054+row*.1815;top=bottom+.172
  if exterior:
   # One L-shaped brick wraps the outside arris. Stagger its stretcher
   # and header faces, then lay the field outward from its two mortar joints.
   rear_leg,side_leg=(.449,.219) if row%2==0 else (.219,.449)
   if not side:
    x,y=corner_x,corner_y
    footprint=[(x-rear_leg,y-.019),(x-.019,y-.019),(x-.019,y-side_leg),
               (x,y-side_leg),(x,y),(x-rear_leg,y)]
    base=len(verts)
    verts.extend((px,py,pz) for pz in (bottom,top) for px,py in footprint)
    shell=[(5,4,3,2,1,0),(6,7,8,9,10,11)]
    shell.extend((i,(i+1)%6,(i+1)%6+6,i+6) for i in range(6))
    faces.extend(tuple(base+j for j in f) for f in shell)
    finishes.extend([random.randrange(6)]*len(shell))
   end=(corner_y-side_leg if side else corner_x-rear_leg)-.011
  for j in range(15):
   x=end-.449-j*.46 if exterior else start+j*.46-(row%2)*.23
   left,right=max(start,x),min(end,x+.449)
   if side and top>za and bottom<zb and left<yb and right>ya:
    brick(left,min(right,ya),bottom,top);brick(max(left,yb),right,bottom,top)
    brick(max(left,ya),min(right,yb),bottom,min(top,za))
    brick(max(left,ya),min(right,yb),max(bottom,zb),top)
   else:brick(left,right,bottom,top)
 name=('Street' if exterior else 'Interior')+(' window' if side else ' rear')+' brick courses'
 o=mesh(name,verts,faces,'brick0')
 for i in range(1,6):o.data.materials.append(M['brick'+str(i)])
 o.data.polygons.foreach_set('material_index',finishes)
 bevel(o,.0035,2);o['bake_group']='masonry'

collection('02 Rear brick wall',offset=(0,-.6,.2))
box('Back mortar wall',(0,2.8,1.78),(6.16,.16,3.48),'grout',.006)
masonry(False,False);masonry(False,True)
box('Back wall top coping',(0,2.8,3.54),(6.20,.22,.07),'cream',.012)
collection('03 Right window wall',offset=(-.6,0,.2))
ya,yb,za,zb=-.55,2.08,1.46,3.16
for cy,dy,cz,dz in [(0,5.6,za/2,za),(0,5.6,(3.5+zb)/2,3.5-zb),((-2.8+ya)/2,ya+2.8,(za+zb)/2,zb-za),((yb+2.8)/2,2.8-yb,(za+zb)/2,zb-za)]:
 box('Window wall mortar',(3,cy,cz),(.16,dy,dz),'grout',0)
masonry(True,False);masonry(True,True)
box('Street limestone sill',(3.085,(ya+yb)/2,za-.029),(.18,yb-ya+.16,.065),'stone',.010)
box('Street brick lintel',(3.087,(ya+yb)/2,zb+.055),(.07,yb-ya+.14,.096),'brick1',.005)
for y in [ya,yb]:box('Street steel window jamb',(3.052,y,(za+zb)/2),(.060,.045,zb-za),'charcoal',.005)
for z in [za+.016,zb-.016]:box('Street steel window bead',(3.052,(ya+yb)/2,z),(.060,yb-ya,.032),'charcoal',.004)
box('Window daylight panes',(3.015,(ya+yb)/2,(za+zb)/2),(.012,yb-ya,zb-za),'window',.001)
for y in [ya,ya+(yb-ya)/3,ya+2*(yb-ya)/3,yb]:box('Steel window mullion',(2.87,y,(za+zb)/2),(.10,.035,zb-za+.08),'black',.006)
for z in [za,(za+zb)/2,zb]:box('Steel window crossbar',(2.87,(ya+yb)/2,z),(.10,yb-ya+.08,.04),'black',.006)
box('Oak window sill',(2.81,(ya+yb)/2,za),(.32,yb-ya+.20,.07),'oak3',.012)
box('Side wall top coping',(3,-.05,3.54),(.20,5.50,.07),'cream',.012)
# Cabinet fronts use a recessed inner panel and independent frame rails.
def front(n,x,y,z,w,h,draw=False):
 box(n+' recessed field',(x,y+.014,z),(w-.07,.033,h-.07),'panel',.006)
 for xx in [x-w/2+.025,x+w/2-.025]:box(n+' stile',(xx,y,z),(.05,.055,h),'door',.006)
 for zz in [z-h/2+.025,z+h/2-.025]:box(n+' rail',(x,y,zz),(w-.08,.055,.05),'door',.006)
 ends=(x-w*.20,x+w*.20) if draw else (x+.08,x+w*.32)
 level=z if draw else z+h*.30
 rod(n+' brass pull',(ends[0],y-.064,level),(ends[1],y-.064,level),.012,'brass')
 for xx in ends:rod(n+' pull mounting foot',(xx,y-.062,level),(xx,y+.012,level),.011,'brass',12)
def cabinet(n,x,y,w,sink=False):
 top=.79 if sink else .99
 box(n+' carcass',(x,y,(.13+top)/2),(w,.69,top-.13),'cabinet',.01)
 box(n+' recessed plinth',(x,y+.035,.12),(w-.04,.57,.15),'black',.005)
 front(n+' drawer',x,y-.36,.87,w-.035,.19,True)
 front(n+' door',x,y-.36,.47,w-.035,.57)
collection('04 Back cabinetry and worktop',offset=(0,-.8,.15))
for x,w in [(-1.18,.75),(.60,.80),(1.46,.85),(2.33,.88)]:cabinet('Back kitchen unit',x,2.31,w)
# Continuous stone countertop except range opening x=-.76..+.17.
box('Left stone countertop',(-1.18,2.30,1.02),(.83,.80,.065),'stone',.012)
box('Right stone countertop',(1.51,2.30,1.02),(2.66,.80,.065),'stone',.012)
box('Counter backsplash',(1.49,2.66,1.13),(2.70,.035,.17),'stone',.006)['bake_group']='finishes'
collection('05 Window sink return',offset=(-.7,-.35,.15))
for y in [-.47,.30,1.07,1.84]:
 local_group('Return cabinet',(2.48,y,0),-pi/2,lambda:cabinet('Window return',0,0,.76,sink=y in (.30,1.07)))
# Counter pieces around a genuine inset sink, avoiding an opaque slab across bowl.
for y,dy in [(-.505,.89),(1.45,.90)]:box('Return stone worktop',(2.48,y,1.02),(.80,dy,.065),'stone',.01)
for x in [2.125,2.835]:box('Sink surround stone',(x,.47,1.02),(.09,1.06,.065),'stone',.008)
# Cross-section of one pressed-steel shell, from its underside around
# the overhanging lip and down into the bowl. Every ring shares its edges.
basin_profile=[
 (.51,.96,.035,.831), (.596,1.039,.040,1.048),
 (.652,1.126,.034,1.053), (.652,1.126,.034,1.057),
 (.646,1.120,.032,1.059), (.604,1.062,.034,1.059),
 (.591,1.049,.038,1.053), (.582,1.040,.040,1.043),
 (.545,1.005,.046,.863), (.538,.998,.045,.853),
 (.525,.985,.042,.846), (.501,.961,.036,.8425),
]
basin_verts=[]
for width,length,radius,z in basin_profile:
 basin_verts.extend(rounded_points(2.48,.47,z,width,length,radius))
ring=len(basin_verts)//len(basin_profile)
basin_faces=[tuple(reversed(range(ring)))]
for i in range(len(basin_profile)-1):
 for j in range(ring):
  a=i*ring+j;b=i*ring+(j+1)%ring
  basin_faces.append((a,b,b+ring,a+ring))
basin_faces.append(tuple(range(len(basin_verts)-ring,len(basin_verts))))
basin=smooth(mesh('Pressed stainless sink basin',basin_verts,basin_faces,'steelSoft'))
basin.data.polygons[0].use_smooth=basin.data.polygons[-1].use_smooth=False
cyl('Sink drain',(2.48,.47,.844),.045,.004,'steelDark',32)
torus('Sink drain rolled rim',(2.48,.47,.846),.046,.003,'steel',steps=32)
for i in range(7):
 a=2*pi*i/7
 cyl('Strainer perforation',(2.48+.023*cos(a),.47+.023*sin(a),.8464),.005,.0008,'black',12)
# Deck-mount on the short end of the sink, projecting into the basin. The
# complete faucet stays in front of the sill's inner edge at x=2.65.
faucet_objects=[]
faucet_objects.append(cyl('Faucet deck mounting collar',(2.48,1.09,1.064),.043,.023,'black',40))
faucet_objects.append(curve('Black gooseneck faucet',[(2.48,1.09,1.07),(2.48,1.09,1.45),(2.48,1.01,1.54),(2.48,.79,1.52),(2.48,.74,1.42)],.023,'black'))
faucet_objects.append(cyl('Faucet mixer base',(2.59,1.10,1.067),.025,.026,'black',32))
faucet_objects.append(rod('Faucet mixer lever',(2.59,1.10,1.08),(2.59,1.10,1.22),.014,'black'))
bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get();faucet_x=[]
for faucet in faucet_objects:
 ev=faucet.evaluated_get(dg);me=ev.to_mesh()
 faucet_x.extend((ev.matrix_world@v.co).x for v in me.vertices)
 ev.to_mesh_clear()
sill=bpy.data.objects['Oak window sill'];sill_min_x=min((sill.matrix_world@Vector(v)).x for v in sill.bound_box)
clearance=sill_min_x-max(faucet_x)
assert clearance>.03, 'Faucet enters window sill clearance'
bpy.context.scene['faucet_sill_clearance_m']=clearance
bpy.context.scene['faucet_clearance_checked']=True
collection('06 Stainless refrigerator',offset=(0,-.8,.1))
box('Fridge cabinet',(-2.30,2.28,1.17),(.94,.88,2.20),'cabinet',.045)
for z,h in [(1.48,1.42),(.40,.65)]:box('Separate brushed steel fridge door',(-2.30,1.806,z),(.91,.10,h),'brushed',.025)
box('Fridge leveling base',(-2.30,2.27,.0625),(.845,.755,.048),'charcoal',.01)
for z,h in [(1.43,.64),(.42,.35)]:
 rod('Fridge vertical handle',(-1.94,1.689,z-h/2),(-1.94,1.689,z+h/2),.018,'brushed')
 for zz in [z-h/2+.018,z+h/2-.018]:
  rod('Fridge handle standoff',(-1.94,1.689,zz),(-1.94,1.765,zz),.018,'steelDark',20)
box('Fridge top cupboard',(-2.30,2.31,2.57),(1.0,.74,.53),'cabinet',.012)
front('Fridge top cupboard',-2.30,1.92,2.57,.94,.48)
collection('07 Range and extractor',offset=(0,-.85,.2))
# Open-front oven shell, with a real recess behind the transparent door.
for x in [-.738,.138]:box('Range side casing',(x,2.28,.531),(.044,.77,.98),'brushed',.012)
for z,h in [(.156,.215),(.905,.20)]:box('Range fascia',(-.30,2.28,z),(.89,.77,h),'brushed',.012)
box('Oven recessed back',(-.30,2.57,.534),(.835,.08,.59),'ovenEnamel',.014)
for z in [.266,.794]:box('Oven cavity liner',(-.30,2.22,z),(.84,.65,.028),'ovenEnamel',.008)
for z in [.305,.744]:box('Oven door frame',(-.30,1.866,z),(.86,.065,.095),'charcoal',.015)
for x in [-.688,.088]:box('Oven door stile',(x,1.866,.521),(.085,.065,.40),'charcoal',.012)
box('Oven viewing glass',(-.30,1.865,.522),(.70,.009,.36),'glass',.004)
for z in [.424,.576]:
 for y in [1.975,2.43]:rod('Oven rack crossbar',(-.685,y,z),(.085,y,z),.011,'brushed',12)
 for j in range(11):
  x=-.65+j*.07
  rod('Oven rack wire',(x,1.97,z+.009),(x,2.44,z+.009),.006,'steel',10)
rod('Oven door handle',(-.66,1.79,.79),(.06,1.79,.79),.023,'steel')
for x in [-.63,.03]:rod('Oven pull mount',(x,1.79,.79),(x,1.88,.79),.018,'steelDark')
for x in [-.62,-.40,-.18,.04]:
 o=cyl('Range control knob',(x,1.864,.94),.041,.032,'black',32);o.rotation_euler.x=pi/2
 box('Knob indicator',(x,1.843,.958),(.005,.004,.018),'ivory',.001)
box('Black enamel hob',(-.30,2.28,1.035),(.90,.73,.035),'black',.012)
for x in [-.52,-.08]:
 for y in [2.10,2.46]:
  cyl('Gas burner',(x,y,1.068),.09,.027,'steelDark',32)
  torus('Burner spreader ring',(x,y,1.076),.082,.009,'brushed',steps=32)
  for j in range(4):
   a=j*pi/2+pi/4
   curve('Cast iron grate finger',[(x+r*cos(a),y+r*sin(a),z) for r,z in [(.147,1.052),(.147,1.083),(.12,1.099),(.065,1.099)]],.011,'charcoal')
# Pyramid-frustum range hood.
v=[(-.87,1.92,2.14),(.27,1.92,2.14),(.27,2.70,2.14),(-.87,2.70,2.14),(-.50,2.30,2.63),(-.10,2.30,2.63),(-.10,2.70,2.63),(-.50,2.70,2.63)]
bevel(mesh('Tapered stainless extractor',v,[(0,1,2,3),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0),(4,7,6,5)],'steelSoft'),.009,3)
box('Extractor bottom lip',(-.30,2.31,2.13),(1.16,.82,.055),'steel',.012)
box('Extractor chimney',(-.30,2.49,3.03),(.40,.38,.82),'steelSoft',.012)
for x in [-.54,-.06]:
 box('Extractor grease filter rim',(x,2.32,2.096),(.44,.52,.019),'brushed',.009)
 box('Extractor filter recess',(x,2.32,2.084),(.409,.484,.006),'charcoal',.005)
 for j in range(12):
  y=2.11+j*.037
  o=box('Extractor folded metal baffle',(x,y,2.079),(.39,.018,.013),'steelDark',.002)
  o.rotation_euler.x=.34
 box('Filter release tab',(x+.14,2.09,2.072),(.058,.034,.008),'steel',.003)
collection('08 Front dining peninsula',offset=(0,-.8,.1))
# U return joined to right counter; opening left is 1.4m, interior aisle 2.4m.
box('Peninsula graphite carcass',(.68,-1.05,.54),(3.85,.63,.90),'cabinet',.015)
box('Peninsula recessed plinth',(.68,-1.03,.114),(3.75,.51,.151),'black',.005)
def peninsula_storage():
 for x in [-1.53,-.76,0,.76,1.52]:
  front('Island utensil drawer',x,0,.824,.726,.235,True)
  front('Island cupboard',x,0,.456,.726,.47)
local_group('Cook side storage',(.68,-.716,0),pi,peninsula_storage)
for x in [-.84,-.08,.68,1.44,2.20]:
 box('Oak dining side panel',(x,-1.38,.59),(.744,.045,.77),'oak',.008)
 for dx in [-.32,.32]:box('Panel slim inset edging',(x+dx,-1.410,.59),(.018,.012,.70),'oak2',.003)
rounded_slab('Generous oak dining countertop',(.65,-1.26,1.055),4.05,1.12,.095,.055,'oak3')
for x in [-1.25,2.55]:box('Peninsula black corner frame',(x,-1.70,.52),(.04,.045,.99),'black',.004)
collection('09 Three oak and steel stools',offset=(0,-1.0,.1))
for x in [-.78,.55,1.88]:
 y=-2.18
 cyl('Rounded oak stool seat',(x,y,.76),.245,.075,'oak3',64)
 for a in [pi/4,3*pi/4,5*pi/4,7*pi/4]:rod('Splayed black stool leg',(x+.21*cos(a),y+.21*sin(a),.0398),(x+.14*cos(a),y+.14*sin(a),.73),.019,'black')
 torus('Stool circular footrest',(x,y,.32),.197,.014,'black')
collection('10 Floating oak shelves and kitchenware',offset=(0,-.65,.15))
for z in [2.05,2.68]:
 box('Oak floating shelf',(1.35,2.51,z),(1.88,.37,.065),'oak3',.013)
 for x in [.60,2.10]:
  rod('Shelf steel support',(x,2.68,z-.30),(x,2.68,z),.012,'black');rod('Shelf steel brace',(x,2.68,z-.28),(x,2.35,z-.04),.012,'black')
for i,(name,contents,fill) in enumerate([('ORZO','pasta',.67),('PAPRIKA','rust',.44),('LENTILS','honey',.76),('OREGANO','leafDark',.39)]):
 jar(name,.70+i*.38,2.50,2.7125,contents=contents,r=.103,h=.24+(i%2)*.035,fill=fill)
for x in [.70,1.05]:
 for i in range(4):plate('Stacked dinner plates',x,2.49,2.09+i*.025,.13)
for x in [1.45,1.78,2.02]:bowl('Serving bowl',x,2.49,2.09,.105)
# Copper pans hung under shelves.
rod('Utensil rail',(.62,2.61,1.79),(2.15,2.61,1.79),.013,'black')
for x,r,depth in [(.80,.151,.065),(1.23,.107,.089)]:
 curve('Copper pan rail hook',[(x,2.63,1.77),(x,2.615,1.814),(x,2.58,1.816),(x,2.55,1.766)],.008,'brass')
 torus('Copper hanging eye',(x,2.55,1.755),.021,.006,'brass',(pi/2,0,0),24)
 rod('Riveted walnut pan handle',(x,2.55,1.74),(x,2.55,1.57),.017,'walnut')
 z=1.57-r+.01
 pan=lathe('Spun copper skillet',(0,0,0),[(0,0),(.83*r,0),(r,depth*.8),(r,depth),(.94*r,depth),(.78*r,.009),(0,.009)],'copper',40)
 pan.location=(x,2.55,z);pan.rotation_euler.x=pi/2
 torus('Skillet rolled lip',(x,2.55-depth,z),r-.003,.004,'brushed',(pi/2,0,0),40)
collection('11 Stove cooking pot and counter details',offset=(0,-.7,.30))
x,y=-.52,2.10
lathe('Orange enamel cooking pot',(x,y,1.11),[(0,0),(.15,0),(.17,.04),(.17,.20),(.155,.20),(.15,.03),(0,.03)],'rust',56)
cyl('Pot lid',(x,y,1.32),.174,.025,'rust',48);uv('Lid knob',(x,y,1.355),(.036,.036,.022),'black')
for dx in [-.215,.215]:rod('Pot handle',(x+dx-.035,y,1.24),(x+dx+.035,y,1.24),.018,'black')
for x in [-1.42,-1.10]:
 lathe('Olive oil bottle',(x,2.50,1.055),[(0,0),(.055,0),(.055,.22),(.025,.26),(.025,.34),(0,.34)],'sageDark',32)
 cyl('Bottle cap',(x,2.50,1.40),.026,.035,'brass',24)
box('Oak cutting board on counter',(2.48,1.35,1.067),(.53,.33,.025),'oak',.012)
uv('Ripe prep tomato',(2.60,1.38,1.122),(.051,.049,.044),'tomato')
for i in range(3):
 x=2.39-.036*i;y=1.335+i*.010;z=1.084+i*.006
 cyl('Sliced prep tomato',(x,y,z),.048,.010,'tomato',32)
 for j in range(5):
  a=j*2*pi/5
  uv('Tomato seed chamber',(x+.026*cos(a),y+.026*sin(a),z+.005),(.008,.004,.002),'seed',12,6)
lathe('Utensil crock',(.45,2.48,1.053),[(0,0),(.09,0),(.095,.20),(.08,.20),(.075,.025),(0,.025)],'ceramic',48)
for i,(dx,dy) in enumerate([(-.065,-.02),(-.018,.036),(.054,-.012)]):
 x=.45+dx*1.6;y=2.48+dy*1.7
 rod('Cooking utensil shaft',(.45+dx*.3,2.48+dy*.3,1.14),(x,y,1.42),.008,'oak2')
 if i==0:uv('Carved spoon bowl',(x,y,1.446),(.032,.012,.050),'oak3',20,12)
 elif i==1:box('Beech turner blade',(x,y,1.45),(.058,.011,.081),'oak',.005)
 else:
  for angle in [0,pi/3,2*pi/3]:
   curve('Balloon whisk wire',[(x+r*cos(angle),y+r*sin(angle),z) for r,z in [(0,1.41),(.024,1.456),(.019,1.48),(0,1.487),(-.019,1.48),(-.024,1.456),(0,1.41)]],.002,'steel')
pot('Window basil',2.69,1.72,1.057,.11)
exec(compile((HERE/'dining.py').read_text(),str(HERE/'dining.py'),'exec'))
exec(compile((HERE/'counter_appliances.py').read_text(),str(HERE/'counter_appliances.py'),'exec'))
finish('brick-loft-kitchen','Noms Brick Loft — U-shaped Home Kitchen',scale=9.2,target=(0,0,1.5))
