def checker(x,y,z,w,c1,c2,t=.151):
    n=round(w/t)
    for j in range(n):
        for k in [0,1]:B(x-w/2+(j+.5)*w/n,y,z+k*t,w/n,.023,t,[c1,c2][(j+k)%2],.002)
def picnic(x,y):
    for j in range(5):B(x,y+(j-2)*.164,.742,1.926,.158,.071,'bf7439')
    for s in [-1,1]:
        B(x,y+s*.67,.452,1.926,.276,.071,'bf7439')
        B(x+s*.657,y,.371,.124,1.525,.125,wood)
        for k in [-1,1]:bar((x+s*.657,y+k*.48,.013),(x+s*.657,y-k*.247,.712),.107,wood)
    boxes(x-.431,y,.78,3)
def style2():
    body('e3be8e','693024','a94026','brick',3.28)
    for x,w in [(-1.526,3.974),(2.715,1.655)]:checker(x,-.142,.408,w,cherry,white,.13)
    # Tall, flared red metal skirt around a recessed flat roof.
    for j in range(9):
        t=j/9
        b=.48-.91*t;l=-.48+1.18*t
        B(0,3.68,2.844+t*1.66,7.18+2*b,7.36-2*l,.237,tone('ba3523',1-.04*(j%2)),.033)
    flat(0,.645,6.26,6.07,4.412,'96291c',cherry)
    B(0,3.68,4.567,5.955,5.776,.08,'62372c')
    B(0,-.49,2.716,8.037,.151,.087,lit)
    B(0,-.329,3.628,5.139,.701,1.311,'732e22',.126)
    B(0,-.715,3.608,4.978,.169,1.16,ivory,.083)
    label('J U S T   O N E   M O R E',0,-.82,3.918,3.345,'8c2819','ExtraBold',.257)
    label('SLICE',0,-.821,3.424,2.855,cherry,'ExtraBoldItalic',.596)
    for k in [-1,1]:pie(1.904*k,-.854,3.546,.329)
    for x in [-3.486,3.53]:
        B(x,-.365,1.381,.222,.222,2.759,'6e3927')
        pot(x,-.815,1.28)
    picnic(-1.762,-1.82);menu(2.467,-1.821,'a92418')
    for x in [-3.004,-1.171,.5,2.311,3.157]:O(x,-.435,2.625,.05,lit)
def upperwin(x,y,z,w,h,c):
    window(x,y,z,w,h,c)
    B(x,y-.147,z+h*.5+.033,w+.213,.189,.114,c)
    B(x,y-.135,z,.056,.053,h,c)
    planter(x,y-.289,z-h*.5+.058,w*.96)
def style3():
    body('ad5440',pine,pine,'brick',3.642)
    wall(0,0,7.144,7.36,2.032,'b75e49','brick',3.654)
    for k in [-1,1]:
        for j in range(10):
            B(k*3.464,-.049,3.762+j*.197,.219+.11*(j%2),.12,.177,'edcb9f')
        B(3.489*k,-.147,1.445,.181,.216,2.886,pine)
    for x in [-2.413,-.819,.819,2.413]:upperwin(x,-.083,4.719,1.077,1.427,ivory)
    for y in [1.41,3.913,5.946]:window(3.605,y,4.709,1.305,1.344,ivory,True)
    flat(0,0,7.201,7.4,5.815,pine,ivory,.19)
    B(0,3.7,5.984,7.148,7.344,.086,'515b57')
    chimney(1.741,3.63,6.55,'96513a',ivory)
    for j in range(26):B(-3.53+j*.282,-.093,5.638,.133,.197,.187,ivory)
    sign(3.147,pine,'ffdc8c','bb8c3b','serif',h=.749,logo=False)
    B(0,-.203,3.622,7.366,.41,.127,ivory)
    awning(-1.46,-.131,2.817,4.21,.906,pine,True,.388)
    awning(2.652,-.131,2.817,1.71,.906,pine,True,.388)
    for x in [.39,1.873]:
        O(x,-.335,2.125,.103,lit,1,1.56)
        B(x,-.202,1.942,.144,.332,.062,brass)
    cafe(-1.781,-1.884,pine);menu(2.914,-1.499,pine)
    for x in [-3.489,.247,2]:pot(x,-.617,1.091,pine)
def star(x,y,z,c,r=.57):
    panel([(x+r*(1 if j%2==0 else .305)*cos(j*pi/8),y,z+r*(1 if j%2==0 else .305)*sin(j*pi/8))for j in range(16)],c,.063)
def style4():
    aqua='18b5ae';tomato='e33225';cream='fff0c4'
    body('eae0cb','354c58',aqua,H=3.22)
    for j in range(6):
        B(-1.523,-.135,.143+j*.091,3.931,.058,.043,'dcd6c5')
        B(2.686,-.135,.143+j*.091,1.615,.058,.043,'dcd6c5')
        B(3.651,3.625,.142+j*.159,.076,7.293,.06,gray)
    flat(0,0,7.24,7.365,3.235,cream,tomato,.294)
    for z,c,h in [(2.548,tomato,.108),(2.72,cream,.27),(2.897,aqua,.103)]:
        B(0,3.014,z,8.107,9.06,h,c,.087)
        for x in [-3.986,3.986]:D(x,-1.398,z,.209,h-.006,c)
    for k in [-1,1]:
        bar((k*3.68,-.62,0),(k*3.92,-1.32,2.563),.136,aqua)
        bar((k*3.68,-.62,0),(k*3.48,-1.32,2.563),.091,tomato)
    for j in range(25):O(-3.78+j*.311,-1.542,2.733,.045,lit)
    panel([(-3.591,-.284,2.968),(1.834,-.284,3.201),(2.273,-.284,4.331),(-3.779,-.284,4.103)],navy,.216)
    label('JUST ONE MORE',-.898,-.417,3.826,3.672,ivory,'ExtraBoldItalic',.262)
    label('SLICE',-.88,-.417,3.458,2.317,glow('ffd849',1.8),'ExtraBoldItalic',.394)
    for k in [-1,1]:
        for j in range(3):B(-.886+k*1.769,-.421,3.341+j*.094,.78+j*.1,.039,.039,aqua)
    B(2.738,-.363,4.6,1.12,.307,3.18,tomato,.158)
    for j,c in enumerate('PIZZA'):label(c,2.738,-.54,5.67-j*.53,.462,lit,'ExtraBoldItalic',.437)
    star(1.896,-.573,5.8,ochre,.721);front(1.896,-.641,5.8,.164,lit)
    cafe(-1.731,-1.953,tomato)
    scooter(2.65,-1.85,aqua)
    rooftop(-2.06,4.343,3.386)
def style5():
    ink='553429';cream='ffe3ab'
    body(cream,ink,'994532','plain',3.32)
    gable(0,0,7.29,7.42,3.361,2.18,'305469',cream,ink,.354)
    chimney(2.439,4.012,5.254,'b65535',ink)
    for x in [-3.51,-2.171,-.831,.479,1.807,3.505]:
        B(x,-.126,1.655,.139,.211,3.314,ink)
    B(0,-.156,3.361,7.378,.198,.165,ink)
    for j in range(-3,4):
        x=j*.858;h=2.07-.6*abs(x)
        B(x,-.117,3.382+h*.5,.106,.172,h,ink)
    for k in [-1,1]:
        bar((k*.81,-.201,3.375),(k*1.789,-.201,4.385),.11,ink)
    front(0,-.228,4.174,.691,ink,.155)
    pie(0,-.327,4.174,.564)
    sign(2.925,ink,lit,'cb8444','serif',-.301,6.74,False,h=.724)
    canopy(7.412,-.119,2.476,ink,'cf9253',d=1.043)
    for x in [-3.448,3.448]:
        B(x,-1.066,1.211,.164,.169,2.422,ink)
        bar((x,-1.066,1.771),(x+(-.615 if x>0 else .615),-1.066,2.396),.099,ink)
        pot(x,-1.322,1.145)
    for x in [-3.34,.081]:fest((x,-1.21,2.39),(x+3.27,-1.21,2.39),11)
    picnic(-1.779,-1.639)
    menu(2.414,-1.598,'703227')
    for y in [3.1,3.29,6.2,6.39]:B(3.65,y,1.656,.145,.132,3.318,ink)
    for j in range(8):
        for k in range(4):D(3.918,3.731+j*.258,.146+k*.241,.122,.58,wood).rotation_euler.y=pi/2
def style6():
    body('f2cd91',navy,cherry,'lap',3.15)
    for j,(x,y,w,c) in enumerate([(-.08,-.43,7.991,cherry),(.102,-.338,7.713,navy),(-.156,-.619,7.94,cherry)]):
        z=2.846+j*.657
        d=w*.994
        B(x,y+d/2,z,w,d,.626,'f6ca86',.048)
        B(x,y+d/2,z+.062,w+.093,d+.1,.473,ivory,.02)
        B(x,y+d/2,z+.293,w+.165,d+.172,.11,c,.025)
        B(x,y+d/2,z-.232,w+.105,d+.113,.081,c)
        for u in [x-3.45,x+3.45]:
            B(u,y-.071,z,.45,.041,.146,'603622',.051)
        for k in range(2):
            B(x+w*.5+.051,y+2+k*3.8,z,.043,.53,.165,coal,.021)
        if j==0:checker(x,y-.065,z-.111,5.904,c,'fff7e6',.145)
        if j==1:label('JUST ONE MORE SLICE',x,y-.083,z+.02,5.876,navy,'ExtraBoldItalic',.359)
        if j==2:label('H O T    •    F R E S H    •    F A S T',x,y-.078,z,4.326,cherry,'ExtraBold',.193)
        label(['FRESH','PIZZA','HOT'][j],x+w/2+.087,y+3.915,z,2.16,c,'ExtraBoldItalic',.313,pi/2)
    for x in [-.6,.6]:B(x,.584,4.884,.072,.061,1,coal)
    sliceart(0,.45,5.426,1.987)
    scooter(-2.28,-1.617,navy)
    for k in range(2):
        boxes(2.481+k*.45,-.624,.581,7-k*3)
    B(2.7,-.627,.52,1.044,.545,.122,navy)
    for x in [2.335,3.072]:B(x,-.627,.236,.13,.434,.475,navy)
    menu(-.36,-1.431,cherry)
def style7():
    global wallcol
    wallcol='354450'
    body(wallcol,'182531','24313a','batten',3.428)
    lean(0,0,7.261,7.445,3.388,-1.47,coal,ochre,.355)
    for j in range(9):
        x=-3.15+j*.79
        h=1.17-.19*(x+3.15)
        if h>.1:B(x,-.107,3.372+h/2,.683,.059,h,'6090a4')
    for y in [2.79,4.171,5.555,6.893]:B(3.639,y,1.739,.168,.149,3.481,'141e24')
    sign(2.996,ochre,'172229','172229','ExtraBoldItalic',-.281,3.68,False,-1.78,.673)
    canopy(4.377,-.145,2.568,coal,ochre,-1.51,1.169)
    for x in [-3.48,.22]:bar((x,-.142,2.18),(x,-1.05,2.52),.045,gray)
    # Yellow entry portal and numbered dispatch tower.
    for x in [.391,1.918]:
        B(x,-.49,1.382,.164,.915,2.764,ochre)
    B(1.154,-.492,3.497,1.691,.945,2.103,ochre)
    B(1.154,-.974,3.732,1.417,.055,1.259,coal)
    label('01',1.154,-1.021,3.743,1.038,lit,'ExtraBoldItalic',.944)
    label('PICKUP',1.154,-.983,2.794,1.275,black,'ExtraBold',.352)
    canopy(1.869,-.167,2.483,ochre,coal,2.824,.915)
    for j in range(4):
        B(2.787,-.133,2.932+j*.095,1.32,.093,.053,ochre)
    scooter(-2.409,-1.866,ochre);scooter(-.461,-1.943,'acb0ab')
    for x in [-3.602,2.322,3.581]:
        D(x,-1.394,.385,.067,.77,ochre);D(x,-1.394,.606,.07,.135,coal)
    label('GO',3.692,3.494,2,1.10,ochre,'ExtraBoldItalic',.72,pi/2)
def style8():
    terr='c3552d';plaster='ffce8a';green='1b5d4a'
    body(plaster,green,'b45331','plain',3.663)
    hip(0,0,7.38,7.426,3.725,1.285,terr,'ad462c',.323)
    chimney(2.611,2.568,4.969,plaster,terr)
    # Stucco arches over the open sidewalk gallery, aligned clear of window signage.
    for x in [-3.58,-1.90,.35,1.95,3.55]:
        B(x,-1.064,1.024,.207,.305,2.049,plaster)
        for z in [.193,1.923]:B(x,-1.064,z,.317,.42,.151,ivory)
    for l,r in [(-3.58,-1.90),(-1.90,.35),(.35,1.95),(1.95,3.55)]:
        x=(r+l)/2;w=(r-l)/2
        pts=[(x+w*cos(j*pi/24),-1.065,1.998+.643*sin(j*pi/24)) for j in range(25)]
        panel(pts+[(l,-1.065,2.748),(r,-1.065,2.748)],plaster,.237)
        path([(u,-1.197,z)for u,v,z in pts],.073,ivory)
        O(x,-.808,2.311,.094,lit,1,1.284)
    for j in range(52):
        x=-3.687+j*.145
        R((x,-1.343,2.733),(x,-.082,2.908),.083,pick([terr,'d76b32','ad4124']))
    B(0,-.398,2.792,7.534,1.645,.103,wood)
    sign(3.291,green,ivory,ivory,'serif',-.244,6.218,False,h=.754)
    for x,y in [(-3.75,-1.45),(4.35,-1.10)]:
        pot(x,y,1.16)
        R((x,y+.009,.557),(x,y+.009,1.595),.053,wood)
        rock(x,y+.009,1.544,.527,'558031',1.215)
        for j in range(11):
            a=j*2.4;O(x+.491*cos(a),y+.009+.49*sin(a),1.539+.223*sin(4*a),.078,'ffba19')
    cafe(-1.12,-2.05,green)
    menu(2.951,-1.82,terr)
    for y in [2.897,3.918,4.939]:

        B(3.625,y,1.815,.167,.526,1.12,green)
        for j in range(7):B(3.732,y,1.385+.134*j,.073,.504,.046,'32735b')
def style9():
    ink='252341';cyan=glow('36edf9',2.5);magenta=glow('ff2978',2.8)
    studio.scene.world.node_tree.nodes['Background'].inputs[1].default_value=.36
    studio.scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.443,.543,1,1)
    bpy.data.lights['Afternoon'].energy=.86
    body('5b4563',ink,'211c44','brick',3.661)
    flat(0,0,7.178,7.473,3.682,ink,cyan,.25)
    B(0,3.736,3.862,7.584,7.81,.086,"35334a")
    for j in range(3):
        w=7.528-j*1.744;z=3.772+j*.358
        B(0,-.07,z,w,.457,.439,ink,.052)
        B(0,-.309,z+.125,w-.08,.041,.053,magenta,.016)
    sign(3.128,ink,cyan,ink,'ExtraBoldItalic',-.43,7.336,False,h=1.129)
    sliceart(0,-.51,4.613,1.775,True)
    for side in [-1,1]:
        for j in range(3):
            path([(side*1.21,-.521,4.699-j*.255),(side*(1.818+.19*j),-.521,5.143-j*.44)],.027,cyan)
    for k in [-1,1]:
        for u in [-.066,.066]:B(k*3.55+u,-.158,1.402,.042,.073,2.72,magenta)
    for z in [.33,.51,2.88,3.126]:
        B(3.645,3.684,z,.072,7.345,.072,cyan if z in [.33,2.88] else magenta)
    canopy(7.57,-.16,2.603,ink,magenta,d=1.198)
    for j in range(33):
        O(-3.644+j*.228,-1.363,2.524,.043,glow('ffdc8d',5))
    for x in [-3.135,3.168]:
        studio.light('Wash',(x,-.733,1.556),33,'ff2c79',.51)
    studio.light('Light spill',(.04,-1.24,2.335),63,'1aaeff',.62)
    studio.light('Neon glow',(0,-.849,4.198),95,'ff4075',.554)
    studio.light('Side wash',(4.043,2.775,2.463),73,'284aff',.617)
    rooftop(1.349,3.952,3.817)
    scooter(-2.162,-1.942,'ef2c69')
    menu(2.94,-1.643,ink)
    for x in [-3.419,.277,2.039,3.549]:pot(x,-.549,.994,ink)
def rail(a,b,z,c):
    n=math.ceil((Vector(b)-Vector(a)).length/.214)
    for k in range(n+1):
        x,y=Vector(a).lerp(Vector(b),k/n)
        B(x,y,z+.487,.04,.042,.982,c)
    for h in [.093,.935]:bar((*a,z+h),(*b,z+h),.068,c)
def style10():
    oak='ad663f';cream='f1ddba';green='27564c'
    body('e0a865',green,oak,'batten',3.408)
    flat(0,0,7.211,7.456,3.45,green,cream,.173)
    B(0,3.682,3.631,7.141,7.137,.105,'cf8b52')
    for x in [-3.49,-3.282,.474,1.841,3.511]:
        B(x,-.155,1.277,.098,.167,2.514,oak)
    sign(2.979,cream,green,cream,'ExtraBold',-.259,7.283,True,h=.843)
    canopy(7.77,-.155,2.482,green,cream,d=1.037)
    for k in range(24):B(-3.72+k*.326,-.673,2.588,.113,1.347,.084,oak)
    for x in [-3.581,3.535]:
        B(x,-1.111,1.264,.137,.164,2.521,oak)
    for x in [-3.521,3.521]:rail((x,.181),(x,7.288),3.666,green)
    rail((-3.548,.181),(3.538,.181),3.666,green)
    rail((-3.546,7.273),(3.542,7.273),3.666,green)
    for x in [-2.748,-.959,.976,2.706]:planter(x,.094,4.205,1.467)
    # Upper lunch terrace reached through a rooftop stair enclosure.
    wall(-1.74,5.212,2.752,1.844,1.869,cream,'batten',3.666)
    flat(-1.74,5.181,2.899,1.847,5.627,green,green,.089)
    B(-1.688,5.143,4.592,1.102,.083,1.832,green)
    B(-1.688,5.088,4.739,.926,.046,1.258,glass)
    for x,y,c in [(-1.845,2.2,'c64d28'),(1.436,2.766,'d84a24')]:
        coll=studio.group('Rooftop tables')
        cafe(x,y,c,True)
        for ob in coll.objects:ob.location.z+=3.687
    studio.group('Sidewalk')
    for x in [-3.532,-.186,2.208,3.587]:pot(x,-1.224,1.21,green)
    cafe(-1.903,-1.78,green)
    menu(2.814,-1.94,green)
