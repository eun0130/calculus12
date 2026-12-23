/* University prep day 54. Flux, the divergence theorem and Stokes' theorem. */
{
const W=l=>l.map(([a,b])=>[a,b,'']);
/* qq: the right option goes to position ok, the three wrong ones fill the rest */
const qq=(see,skill,en,ok,right,wrong,chk,sol,steps)=>{const o=wrong.map(([v,w])=>[v,w,'']);o.splice(ok,0,[right[0],right[1],'']);return{see,skill:[skill,''],en,ko:'',ok,o,chk,...(sol?{sol}:{}),...(steps?{steps:W(steps)}:{})}};
const H=(say,q,steps,ask,cq,o,why)=>({say:[say,''],q,steps:W(steps),ck:{ask:[ask,''],q:cq,o:o.map(v=>/^#[^#]*#$/.test(v)?v.slice(1,-1):v),why:[why,'']}});
const D=(q,hint,steps,help,chk)=>({q,hint:[hint,''],steps:W(steps),help:[help],chk});
const sc=(id,t,b,more)=>({id,t:[t,''],b,...more});
const say=(s,h)=>h?{say:[s,''],head:[h,'']}:{say:[s,'']};
const p=s=>({p:[s,'']});
const walk=(q,l)=>({q,walk:W(l)});
const near=(a,b)=>Math.abs(a-b)<1e-3*Math.max(1,Math.abs(b));
/* Simpson's rule, also nested */
const S1=(f,a,b,n=60)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const S2=(f,a,b,c,d)=>S1(x=>S1(y=>f(x,y),c,d),a,b);
const PI=Math.PI, h=1e-5;
/* numeric divergence and curl of a field in space */
const part=(F,i,j,P)=>{const a=[...P],b=[...P];a[j]+=h;b[j]-=h;return(F(...a)[i]-F(...b)[i])/(2*h)};
const div=(F,...P)=>P.reduce((s,_,i)=>s+part(F,i,i,P),0);
const curl3=(F,...P)=>[part(F,2,1,P)-part(F,1,2,P),part(F,0,2,P)-part(F,2,0,P),part(F,1,0,P)-part(F,0,1,P)];
const same=(a,b)=>a.every((v,i)=>near(v,b[i]));
/* outward flux through the six faces of the box [0,a]×[0,b]×[0,c] */
const box=(F,a,b,c)=>S2((y,z)=>F(a,y,z)[0]-F(0,y,z)[0],0,b,0,c)+S2((x,z)=>F(x,b,z)[1]-F(x,0,z)[1],0,a,0,c)+S2((x,y)=>F(x,y,c)[2]-F(x,y,0)[2],0,a,0,b);
/* outward flux through a sphere of radius R, and the loop on a circle of radius R in the xy-plane */
const sphere=(F,R)=>S2((t,f)=>{const n=[Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f),Math.cos(t)],v=F(...n.map(k=>R*k));return(v[0]*n[0]+v[1]*n[1]+v[2]*n[2])*R*R*Math.sin(t)},0,PI,0,2*PI);
const loop=(F,R,z=0)=>S1(t=>{const v=F(R*Math.cos(t),R*Math.sin(t),z);return R*(-v[0]*Math.sin(t)+v[1]*Math.cos(t))},0,2*PI,200);

/* a door at x = 1, wind arrow at angle k */
const door=k=>{const[u,v]=[[1,0],[.6,.8],[0,1]][k];return plot({x:[-1.4,2.8],y:[-.3,1.9],h:160,xt:[1,2],yt:[1],items:[['seg',1,0,1,1.4,'ink'],['seg',1,.7,1+u,.7+v,'red'],['dot',1+u,.7+v],['t',.55,1.25,'door'],['seg',1,.25,1.7,.25,'blue'],['t',1.9,.25,'n']]})};

LESSON({id:'u54',min:40,
easy:{
goals:[['Find how much a field flows out',''],['Use divergence to get flux from the inside',''],['Use curl and Stokes for a loop in space','']],
idea:[
sc('why','How much gets through?',[say('Water passes through a net. Only the part of the flow that points **across** the net gets through. That amount is the **flux**.'),{uses:[['Heat','','Heat leaking through the walls of a house.',''],['Charge','','Electric flux tells the charge inside a box.',''],['Weather','','Air flowing out of a storm region.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** [[uflux|Flux]] is #∬_S F · n dS#, with #n# the unit arrow pointing out. For a closed surface around a solid #E# it equals #∭_E \\t{div} F dV#, where #\\t{div} F = P_x + Q_y + R_z#.'),p('**Reason.** Divergence measures what a tiny box gives out. Neighbouring boxes pass flow to each other, which cancels.'),p('**Tiny check.** #F = (x, 0, 0)#, unit cube: right face 1, left face 0. div 1 times volume #1 = 1#.')]),
sc('book2','One full example',[p('**Question.** Find the flux of #F = (x, 2y, 3z)# out of the cube #0 <= x, y, z <= 2#.'),p('**Divergence.** #\\t{div} F = 1 + 2 + 3 = 6#.'),p('**Volume.** #2 · 2 · 2 = 8#.'),p('**Flux.** #6 · 8 = 48#. Six faces would need six integrals; this took one product.')]),
sc('pic','Only the crossing part',[{pick:{v:0,o:[[0,['head on','']],[1,['slanted','']],[2,['along','']]]},live:k=>({fig:door(k),math:'F · n = '+['1','0.6','0'][k],say:['The wind has length 1. #n# points straight through the door.','']})}]),
sc('div','Divergence: spreading',[say('#\\t{div} F# adds how fast #P# grows in #x#, #Q# in #y# and #R# in #z#. Positive means a source, negative a drain.'),walk('F = (x^2, x y, z)',[['P_x = 2x','Power rule: 2 comes down, #x²# becomes #x#.'],['Q_y = x','In #xy# the letter #x# is frozen, and #y# becomes 1.'],['R_z = 1','The third part #z# grows by 1 per step in #z#.'],['\\t{div} F = 3x + 1','Add the three. It is a number at each point, not an arrow.']])]),
sc('curl','Curl in space',[say('In space the [[ucurl|curl]] is an arrow: #∇ × F = (R_y − Q_z, P_z − R_x, Q_x − P_y)#. Its third part is the plane curl.'),walk('F = (−y, x, 0)',[['R_y − Q_z = 0','#R# is 0, and #x# does not change with #z#.'],['P_z − R_x = 0','#−y# does not change with #z#.'],['Q_x − P_y = 1 − (−1) = 2','So the curl is #(0, 0, 2)#: a spin about the #z#-axis.']])]),
sc('stokes','Stokes: edge and surface',[say('[[ustokes|Stokes’ theorem]]: the loop along the edge #C# of a surface #S# equals the flux of the curl through #S#: #∮_C F · dr = ∬_S (∇ × F) · n dS#. Curl the right hand along #C#; the thumb shows #n#.'),p('On a flat surface in the #xy#-plane with #n# upward, this is Green’s theorem.')]),
sc('map','How it connects',[{map:[['uflux','Today: flow across',''],['udiv','Flux from the inside',''],['ustokes','Loop from a surface',''],['ugreen','The flat case','']]}])],
steps:[
sc('s1','Flux through one face',[walk('F = (3, 1, 5), \\t{ face } z = 0 \\t{ to } 2 × 4',[['n = (0, 0, 1)','Straight up out of the face.'],['F · n = 5','Only the upward part crosses.'],['5 · 8 = 40','The face is 2 by 4, area 8, and each unit of area lets 5 through.']])]),
sc('s2','Flux from divergence',[walk('F = (x^2, 0, 0), \\t{ unit cube}',[['\\t{div} F = 2x','Only #P = x²# changes, and the power rule gives #2x#.'],['∫_0^1 2x dx · 1 · 1','The #y# and #z# lengths are 1.'],['= 1','Check: right face #1²#, left face 0.']])]),
sc('s3','Stokes on a disc',[walk('F = (−y, x, 0), \\t{ circle } x^2 + y^2 = 4',[['∇ × F = (0, 0, 2)','The curl screen showed this same field has curl #(0, 0, 2)#.'],['n = (0, 0, 1), (∇ × F) · n = 2','Counterclockwise from above, so #n# is up.'],['2 · 4π = 8π','Radius 2 gives the disc area #π · 2² = 4π#, times the curl 2.']])])],
drill:[
D('\\t{div } (x y, y^2, z^3), \\t{ at } (1, 2, 1)','Differentiate each part in its own letter.',[['y + 2y + 3z^2','These are #P_x, Q_y# and #R_z#, each in its own letter.'],['2 + 4 + 3 = 9','Put in #x = 1#, #y = 2#, #z = 1#: #y = 2#, #2y = 4#, #3z² = 3#.']],
 H('Divergence is the #x# rate of #P# plus the #y# rate of #Q# plus the #z# rate of #R#. Then put in the point.','(x^2, y, z), (3, 0, 0)',[['2x + 1 + 1','Take the rate of each part in its own letter.'],['8','Put #x = 3# into #2x + 2# to get the value.']],'Add the three own-letter rates. Find div.','(x, y^2, 0), \\t{ at } y = 4',['9','8','17'],'#1 + 8 = 9#. The 8 drops #P_x = 1#. The 17 adds #x#-part value 1 to #y² = 16#. Rule: differentiate each part in its own letter.'),()=>near(div((x,y,z)=>[x*y,y*y,z**3],1,2,1),9)),
D('F = (2x, 3y, 4z), \\t{ flux out of the unit cube}','Divergence theorem.',[['\\t{div} = 9','The three rates 2, 3 and 4 add to 9.'],['\\t{volume} = 1','The unit cube has every side equal to 1.'],['9','A constant divergence times the volume is the flux.']],
 H('For a closed box, the flux out equals the divergence added over the inside. A constant divergence just times the volume.','(x, y, z), \\t{ cube side 2}',[['\\t{div} = 3','Each part grows at rate 1 in its own letter.'],['3 · 8 = 24','The cube of side 2 has volume 8.']],'Divergence times volume. Find the flux.','(x, 0, 0), \\t{ cube side 3}',['27','9','3'],'div 1, volume 27. The 9 is one face area. The 3 is the value of #x# on the right face. Rule: flux = ∭ div.'),()=>near(box((x,y,z)=>[2*x,3*y,4*z],1,1,1),9)),
D('\\t{curl of } (y, z, x)','Three pieces, in order.',[['R_y − Q_z = 0 − 1','With #R = x# and #Q = z#, find the first curl slot.'],['P_z − R_x = 0 − 1','With #P = y# and #R = x#, find the middle slot.'],['(−1, −1, −1)','The third slot #Q_x − P_y# is also #0 − 1#.']],
 H('Curl #= (R_y − Q_z, P_z − R_x, Q_x − P_y)#. #P, Q, R# are the three parts of #F#.','(0, x, 0)',[['Q_x = 1','Only the second part changes, and only in #x#.'],['(0, 0, 1)','That rate belongs in the third slot, #Q_x − P_y#.']],'Use the three formulas. Find the curl.','F = (0, 0, y)',['#(1, 0, 0)#','#(0, 1, 0)#','#(−1, 0, 0)#'],'#R_y = 1# goes first. #(0, 1, 0)# used the middle slot, #P_z − R_x = 0#. #−1# reverses the order. Rule: first part #R_y − Q_z#.'),()=>same(curl3((x,y,z)=>[y,z,x],1,2,3),[-1,-1,-1])),
D('F = (−3y, 3x, 0), \\t{ loop on the unit circle}','Stokes: curl through the disc.',[['\\t{curl z} = 6','Subtract #P_y = −3# from #Q_x = 3#.'],['6 · π','The unit disc inside the loop has area #π#.'],['6π','Stokes says the loop equals the curl added over the disc.']],
 H('A loop in the #xy#-plane equals the third part of the curl added over the disc inside.','(0, 2x, 0), r = 1',[['\\t{curl z} = 2','The #x# rate of #2x# is 2, and #P# is zero.'],['2π','The curl 2 times the disc area #π#.']],'Curl times area. Find the loop.','(−y, x, 0), r = 3',['#18π#','#9π#','#6π#'],'#2 · 9π = 18π#. #9π# uses curl 1. #6π# uses the circumference. Rule: curl 2 times #πr²#.'),()=>near(loop((x,y,z)=>[-3*y,3*x,0],1),6*PI))],
memo:{t:['Flux and friends',''],cards:[['#\\t{div} F#',['#P_x + Q_y + R_z#','']],['Flux out',['∭ div #F# over the inside','']],['#∇ × F#',['the spin arrow','']],['Stokes',['edge loop = curl through surface','']]]},
mix:[
{v:[
qq('book2','Box flux','Flux of #F = (3x, y, 0)# out of the box #0 <= x <= 1#, #0 <= y <= 2#, #0 <= z <= 2#?',0,['16','#\\t{div} = 4#, volume 4.'],[
['12','You used only #P_x = 3#: #3 · 4#. #Q_y = 1# also pushes flow out, through the #y# faces. Rule: div adds all three rates.'],
['4','That is the volume. Each unit of volume gives out 4, so 16. Rule: multiply by div #F#.'],
['5','You used the values at the far corner, #3 · 1 + 2#. Flux needs rates and volume. Rule: ∭ div #F dV#.']],
()=>near(box((x,y)=>[3*x,y,0],1,2,2),16),'4 · 4 = 16',[['\\t{div} F = 3 + 1','The rate of #3x# is 3 and of #y# is 1.'],['V = 4','Multiply the three sides of the box: 1, 2 and 2.'],['16','The constant divergence 4 times the volume 4.']]),
qq('book2','Box flux','Flux of #F = (x^2, 0, z)# out of the unit cube?',2,['2','#∭ (2x + 1) dV = 1 + 1#.'],[
['3','You used #2x = 2# everywhere. #x# runs from 0 to 1, so #2x# averages 1. Rule: integrate a changing divergence.'],
['1','You found only one part. #2x# gives 1 and #R_z = 1# gives 1. Rule: add every rate.'],
['#\\frac{5}{6}#','You integrated #F# itself, #x²# and #z#, not the divergence. Rule: differentiate first, then integrate over the cube.']],
()=>near(box((x,y,z)=>[x*x,0,z],1,1,1),2),'∭ (2x + 1) dV = 2',[['\\t{div} = 2x + 1','The rate of #x²# is #2x# and of #z# is 1.'],['∫_0^1 (2x + 1) dx = 2','The #y# and #z# sides have length 1, so only #x# remains.'],['2','That integral over the cube is the outward flux.']])],
help:[H('Find div #F#, then integrate over the box. A constant times the volume.','(x, y, 0), \\t{ cube side 2}',[['\\t{div }= 2','The parts #x# and #y# each have rate 1.'],['16','The divergence 2 times the volume 8.']],'Find the flux.','(0, 0, 4z), \\t{ unit cube}',['4','0','8'],'div 4 times 1. 0 forgets that the top face has #z = 1#. 8 doubles. Rule: flux = ∭ div.')]},
{v:[
qq('curl','Curl in space','Find #∇ × F# for #F = (z, x, y)#.',3,['#(1, 1, 1)#','#R_y = 1#, #P_z = 1#, #Q_x = 1#.'],[
['#(0, 0, 0)#','You took #P_x, Q_y, R_z#, all 0: that is the divergence pieces. Curl uses the crossed rates. Rule: curl mixes different letters.'],
['#(−1, −1, −1)#','You reversed each difference: #Q_z − R_y#. The first part is #R_y − Q_z = 1#. Rule: keep the order.'],
['3','You added #1 + 1 + 1#. The curl is an arrow with three parts; a single number is a divergence. Rule: keep the parts apart.']],
()=>same(curl3((x,y,z)=>[z,x,y],1,2,3),[1,1,1]),'(1, 1, 1)',[['R_y − Q_z = 1','Here #R = y# grows in #y#, and #Q = x# ignores #z#.'],['P_z − R_x = 1','Here #P = z# grows in #z#, and #R = y# ignores #x#.'],['Q_x − P_y = 1','Here #Q = x# grows in #x#, and #P = z# ignores #y#.']]),
qq('curl','Curl in space','Find #∇ × F# for #F = (x y, 0, y z)#.',1,['#(z, 0, −x)#','#R_y = z#, #P_z − R_x = 0#, #Q_x − P_y = −x#; at #(2, 3, 5)#: #(5, 0, −2)#.'],[
['#(z, 0, x)#','You lost the minus: the third part is #Q_x − P_y = 0 − x#. Rule: subtract #P_y#.'],
['#(y, 0, y)#','Those are #P_x# and #R_z#, parts of the divergence #y + y#. Rule: curl uses #R_y, P_y# and so on.'],
['#(−z, 0, x)#','You used the reverse order. At #(1, 1, 1)#, #R_y − Q_z = 1#, not #−1#. Rule: curl #= (R_y − Q_z, P_z − R_x, Q_x − P_y)#.']],
()=>same(curl3((x,y,z)=>[x*y,0,y*z],2,3,5),[5,0,-2]),'(z, 0, −x)',[['R_y = z','Here #R = yz#, so its rate in #y# is #z#.'],['P_z − R_x = 0','Neither #xy# changes with #z# nor #yz# with #x#.'],['−P_y = −x','Here #P = xy# has #y# rate #x#, taken with a minus.']])],
help:[H('Write #P, Q, R#, then fill the three slots one at a time.','(0, 0, x)',[['−R_x = −1','With #R = x#, the middle slot #P_z − R_x# is #−1#.'],['(0, −1, 0)','The other two slots have no rates, so they are 0.']],'Fill the slots.','F = (y, 0, 0)',['#(0, 0, −1)#','#(0, 0, 1)#','#(1, 0, 0)#'],'#Q_x − P_y = 0 − 1#. #(0, 0, 1)# drops the minus. #(1, 0, 0)# uses the wrong slot. Rule: #P_y# sits in the third part with a minus.')]}],
test:[
{v:[
qq('pic','Flux through a face','#F = (2, 3, 4)#. Flux upward through a flat 5 by 1 floor in the plane #z = 0#?',2,['20','Only the part along #n = (0, 0, 1)# crosses: #F · n = 4#, times area 5.'],[
['45','You added all parts, 9, times 5. Sideways flow slides along the floor and does not cross. Rule: use #F · n# only.'],
['10','You used the #x# part 2. The floor faces up, #n = (0, 0, 1)#. Rule: dot with the normal.'],
['4','That is the flow through one unit of area. The floor has area 5. Rule: flux #= F · n# times area.']],
()=>near(S2(()=>4,0,5,0,1),20)),
qq('pic','Flux through a face','#F = (6, −2, 1)#. Flux through a wall of area 3 with #n = (0, 1, 0)#?',0,['−6','Only the #y# part crosses: #F · n = −2#, times area 3 gives #−6#.'],[
['6','You dropped the sign. The flow goes against #n#, inward, so it counts negative. Rule: keep the sign of #F · n#.'],
['18','You used the #x# part 6. #n# points along #y#. Rule: #F · n# picks the part along #n#.'],
['15','You added #6 − 2 + 1 = 5# and times 3. Parts along the wall do not cross. Rule: dot with #n#.']],
()=>near(-2*3,(6*0+-2*1+1*0)*3))]},
{v:[
qq('div','Divergence','#F = (x^3, y^2, x z)#. #\\t{div} F# at #(1, 3, 5)#?',1,['10','#3x^2 + 2y + x = 3 + 6 + 1#.'],[
['14','You used #R_z = z = 5#. The #z# rate of #xz# is #x = 1#. Rule: differentiate #R# in #z#.'],
['9','You forgot #R_z#: #3 + 6#. The third part adds #x = 1#. Rule: three rates.'],
['15','You added the values #1 + 9 + 5#. Divergence adds rates, not values. Rule: differentiate first.']],
()=>near(div((x,y,z)=>[x**3,y*y,x*z],1,3,5),10)),
qq('div','Divergence','#F = (y z, x z, x y)#. #\\t{div} F#?',3,['0','Each rate is 0, for example #(yz)_x = 0#, so #0 + 0 + 0 = 0#.'],[
['#x + y + z#','You differentiated each part in another letter. #P_x# of #yz# is 0. Rule: #P# in #x#, #Q# in #y#, #R# in #z#.'],
['#yz + xz + xy#','You added the parts themselves. At #(1, 1, 1)# that is 3, but no part changes along its own letter. Rule: take rates.'],
['3','You counted 1 for each part. #yz# has #x# rate 0: at #x = 0# or 9 it is the same. Rule: frozen terms vanish.']],
()=>Math.abs(div((x,y,z)=>[y*z,x*z,x*y],2,3,4))<1e-6)]},
{v:[
qq('book1','Sphere flux','Flux of #F = (x, y, z)# out of the sphere of radius 1?',0,['#4π#','#\\t{div} F = 3#, times the ball volume: #3 · \\frac{4}{3}π = 4π#.'],[
['#\\frac{4}{3}π#','That is the volume. div #F = 3#, so three times that. Rule: ∭ div #F#.'],
['#3π#','You used the disc area #π# in place of volume #4π/3#. Rule: a solid has volume.'],
['0','Every arrow points outward, so nothing cancels. #F · n = 1# on the sphere. Rule: outward arrows give positive flux.']],
()=>near(sphere((x,y,z)=>[x,y,z],1),4*PI)),
qq('book1','Sphere flux','Flux of #F = (0, 0, 7)# out of any closed sphere?',2,['0','#\\t{div} F = 0#: what goes in comes out.'],[
[['7 times the area',''],'#F · n# is not 7 everywhere: on the bottom it is negative. In and out cancel. Rule: check the direction of #n#.'],
[['7 times the volume',''],'That would need div #F = 7#. The rates of a constant are 0. Rule: integrate div, not #F#.'],
['7','A constant wind passes through: as much enters below as leaves above. Rule: div 0 gives flux 0.']],
()=>Math.abs(sphere(()=>[0,0,7],2))<1e-3)]},
{v:[
qq('stokes','Stokes','#∇ × F = (0, 0, 5)#. Loop of #F# round #x^2 + y^2 = 4#, ccw from above?',1,['#20π#','Stokes: curl #z# part 5 times disc area #4π#.'],[
['#10π#','You used #r = 2# as area #2π#. The disc area is #π · 2² = 4π#. Rule: area #= πr²#.'],
['#−20π#','That is the clockwise loop. Counterclockwise from above has #n# up. Rule: right hand rule.'],
['#5π#','You used radius 1. #x² + y² = 4# has radius 2. Rule: take the root.']],
()=>near(loop((x,y)=>[-5*y/2,5*x/2,0],2),20*PI)),
qq('stokes','Stokes','#∇ × F = (3, 0, 0)#. Loop of #F# round a circle in the plane #z = 0#?',3,['0','Curl lies along the plane: #(∇ × F) · n = 0#.'],[
['#3π#','You used the length of the curl. #n = (0, 0, 1)#, and #(3, 0, 0) · n = 0#. Rule: dot the curl with #n#.'],
['3','A loop is curl through the surface, not the curl itself. Here nothing passes through. Rule: take the normal part.'],
[['unknown',''],'The radius does not matter, because #(3, 0, 0) · (0, 0, 1) = 0# everywhere. Rule: Stokes needs only the normal part.']],
()=>Math.abs(loop((x,y,z)=>[0,0,3*y],2))<1e-6)]}]},

hard:{
goals:[['State the divergence theorem and Stokes exactly',''],['Choose the easy side of each theorem',''],['Use the identities of curl and divergence','']],
idea:[
sc('hdiv','Divergence theorem',[say('#E# is a solid bounded by a closed piecewise smooth surface #S# with outward normal #n#, and #F# has continuous partials on an open set containing #E#. Then #∯_S F · n dS = ∭_E \\t{div} F dV#.','Theorem'),p('**Trap:** the surface must be closed. An open cap needs a lid added, then the lid’s flux subtracted.')],{easy:'book1'}),
sc('hstokes','Stokes’ theorem',[say('#S# is an oriented piecewise smooth surface whose edge #C# is a closed curve oriented by the right-hand rule, #F# has continuous partials near #S#. Then #∮_C F · dr = ∬_S (∇ × F) · n dS#.','Theorem'),p('Any surface with the same edge gives the same value, so pick the flattest one.')],{easy:'stokes'}),
sc('hwhy','Why, and two identities',[p('**Idea.** For a tiny box, outflow through two opposite #x# faces is about #P_x · dV#. The same in #y# and #z# gives #\\t{div} F dV#. Inner faces cancel.'),p('#\\t{div}(∇ × F) = 0# and #∇ × (∇f) = 0#: mixed partials cancel in pairs.')],{easy:'curl'}),
sc('hplane','Flux in the plane',[walk('∮_C F · n ds = ∮ (P dy − Q dx)',[['= ∬ (P_x + Q_y) dA','Green applied to #(−Q, P)#: the divergence form.'],['F = (x, y), \\t{ disc } r = 2','Test the formula on a field and disc we know well.'],['2 · 4π = 8π','It agrees with #F · n = 2# times the length #4π#.']])],{easy:'div'})],
steps:[
sc('hs1','Sphere, radius R',[walk('F = (x, y, z)',[['\\t{div} F = 3','Each of the three parts has rate 1.'],['3 · \\frac{4}{3}πR^3','Times the volume of the ball.'],['4πR^3','Also #F · n = R# times the area #4πR²#.']])]),
sc('hs2','Close an open surface',[walk('F = (0, 0, z), \\t{ upper hemisphere, } r = 1',[['\\t{add the disc } z = 0','Cap plus disc make a closed surface with half a ball inside.'],['∭ 1 dV = \\frac{2π}{3}','The divergence is 1, so this is the volume of half a ball.'],['\\t{disc flux} = 0','On #z = 0# the field is 0.'],['\\t{cap flux} = \\frac{2π}{3}','The cap carries the total minus the lid: #2π/3 − 0#.']])])],
drill:[
D('\\t{Flux of } (x^3, y^3, z^3), \\t{ sphere } r = 1','#\\t{div} = 3r²#; use spherical shells.',[['\\t{div} = 3r^2','The rates #3x², 3y²# and #3z²# add to #3r²#.'],['∫_0^1 3r^2 · 4πr^2 dr','A thin shell of radius #r# has volume #4πr² dr#.'],['\\frac{12π}{5}','The integral of #r⁴# is #1/5#, multiplied by #12π#.']],
 H('When the divergence depends only on the distance #r#, add thin shells: each has volume #4πr² dr#.','∭ r^2 dV, r <= 1',[['4π ∫_0^1 r^4 dr','Each shell has volume #4πr² dr#, multiplied by #r²#.'],['\\frac{4π}{5}','The power rule backwards gives #r⁵/5# at #r = 1#.']],'Shells: find #∭ 3 dV# on the unit ball.','4π ∫_0^1 3r^2 dr',['#4π#','#12π#','#3π#'],'#4π · 1 = 4π#. #12π# forgets to divide by 3. #3π# uses disc area. Rule: integrate #4πr²# times #f#.'),()=>near(sphere((x,y,z)=>[x**3,y**3,z**3],1),12*PI/5)),
D('F = (y, z, x), \\t{ loop on unit circle, } z = 0','Use the third part of the curl.',[['∇ × F = (−1, −1, −1)','Fill the three curl slots for #P = y, Q = z, R = x#.'],['· (0, 0, 1) = −1','The disc faces up, so keep only the third part.'],['−π','That constant value times the disc area #π#.']],
 H('Stokes on a flat disc needs only the #z# part of the curl.','(2y, 0, 0), r = 1',[['\\t{curl z} = −2','The third slot is #Q_x − P_y#, here #0 − 2#.'],['−2π','The curl #−2# times the unit disc area #π#.']],'Curl #z# times area.','(0, 4x, 0), r = 1',['#4π#','#−4π#','4'],'#Q_x = 4#, times #π#. #−4π# has the wrong sign: #Q_x# is added. 4 omits the area. Rule: #(Q_x − P_y) · πr²#.'),()=>near(loop((x,y,z)=>[y,z,x],1),-PI)),
D('F = (x, y, z), \\t{ flux out of cylinder } r = 2, 0 <= z <= 3','Divergence times volume.',[['\\t{div} = 3','The parts #x, y# and #z# each have rate 1.'],['V = 12π','The volume is #π# times radius squared times height.'],['36π','The divergence 3 times the volume #12π#.']],
 H('A cylinder of radius #r# and height #h# has volume #πr²h#.','(x, y, z), r = 1, h = 2',[['V = 2π','A cylinder has volume #πr²h#, here #π# times 2.'],['6π','The divergence 3 times the volume #2π#.']],'Volume times div.','(0, 0, z), r = 1, h = 5',['#5π#','#15π#','#10π#'],'div #1 · 5π#. #15π# uses div 3, but #P = Q = 0#. #10π# is the side area. Rule: compute div of this field.'),()=>near(S2((t,z)=>2*2,0,2*PI,0,3)+S2((r,t)=>3*r,0,2,0,2*PI),36*PI))],
teach:[
['What is flux?','','The amount of a field crossing a surface each moment: the integral of #F · n#. Only the part along the normal counts. Example: #(0, 0, 4)# through a floor of area 5 gives 20. Trap: state which way #n# points.',''],
['What does the divergence theorem say?','','The outward flux through a closed surface equals the integral of div #F# over the solid inside, for #F# smooth there. Example: #(x, y, z)# on a sphere gives #4πR³#. Trap: an open surface must be closed first.',''],
['What does Stokes’ theorem say?','','The loop of #F# along the edge of a surface equals the flux of the curl through it, with right-hand orientation. On a flat region it is Green. Example: #(−y, x, 0)# on the unit circle gives #2π#. Trap: the direction.',''],
['Why is div of a curl always 0?','','Write out the divergence of the curl: six mixed partials, each pair like #R_{yx} − R_{xy}# with opposite signs. Smooth mixed partials are equal, so all cancel. Example: #(0, x², 0)# has curl #(0, 0, 2x)#, whose div is 0. So #(x, y, z)#, with div 3, is no curl. Trap: #F# must be smooth.','']],
mix:[
{v:[
qq('hs1','Choose the theorem','Flux of #F = (2x + sin y, 3y, −z)# out of the unit cube?',2,['4','#\\t{div} = 2 + 3 − 1#.'],[
['6','You added #2 + 3 + 1#. #R = −z# has #z# rate #−1#. Rule: keep the sign of each rate.'],
['5','You dropped #R_z#, keeping #2 + 3#. The bottom and top faces carry #−1#. Rule: three rates.'],
['#4 + cos 1#','You differentiated #sin y# in #y#. #P# is differentiated in #x# only, and #sin y# is frozen. Rule: #P# in #x#.']],
()=>near(box((x,y,z)=>[2*x+Math.sin(y),3*y,-z],1,1,1),4),'(2 + 3 − 1) · 1 = 4',[['\\t{div} = 4','The term #sin y# is frozen in #x#, leaving #2 + 3 − 1#.'],['V = 1','The unit cube has volume 1 by definition here.'],['4','A constant divergence 4 times volume 1.']]),
qq('hs1','Choose the theorem','Flux of #F = (x + y^2, y + z^2, z + x^2)# out of the sphere of radius 2?',1,['#32π#','#\\t{div} F = 3#, times the ball volume: #3 · \\frac{32π}{3}#.'],[
['#\\frac{32π}{3}#','That is the volume. div #= 3# multiplies it. Rule: flux = ∭ div.'],
['#16π#','You used the area #4πR² = 16π#. Volume is #4πR³/3#. Rule: the theorem integrates over the solid.'],
['#48π#','You used #3 · 16π#, area in place of volume. #R³ = 8#, not #R² = 4#. Rule: volume has #R# cubed.']],
()=>near(sphere((x,y,z)=>[x+y*y,y+z*z,z+x*x],2),32*PI),'3 · \\frac{32π}{3} = 32π',[['\\t{div} = 3','The squared terms use other letters, so their rates are 0.'],['V = \\frac{32π}{3}','The ball of radius 2 has volume #4π · 8 ÷ 3#.'],['32π','The divergence 3 times the ball volume.']])],
help:[H('Differentiate #P# in #x#, #Q# in #y#, #R# in #z#. Other terms vanish.','(x + y, y, z), \\t{ unit cube}',[['\\t{div }= 3','Each of #x, y# and #z# has rate 1.'],['3','The unit cube has volume 1, so the flux is 3.']],'Find the flux.','(z, 2y, x), \\t{ unit cube}',['2','4','0'],'div #= 2#. 4 adds rates of #z# and #x# in the wrong letters. 0 ignores #Q_y = 2#. Rule: each part in its own letter.')]},
{v:[
qq('hs2','Flux of a cap','#F = (x, y, z)#, upper hemisphere #r = 1# (no lid), outward. Flux?',0,['#2π#','Total #3 · \\frac{2π}{3} = 2π#; lid gives 0.'],[
['#4π#','That is the whole sphere. Only the top half is asked. Rule: half the surface, half here.'],
['#\\frac{2π}{3}#','That is the volume of half a ball. div #= 3# multiplies it. Rule: ∭ div.'],
['#π#','That is the lid area. On the lid #z = 0# and #F · n = −z = 0#, so it adds 0. Rule: compute the lid flux.']],
()=>near(S2((t,f)=>Math.sin(t),0,PI/2,0,2*PI),2*PI),'2π − 0 = 2π',[['\\t{close with disc}','Add the flat disc at #z = 0# so the surface has no edge.'],['∭ 3 dV = 2π','Half a ball of radius 1 has volume #2π/3#, times 3.'],['\\t{lid flux } 0','On #z = 0# the outward part of #F# is #−z#, which is 0.']]),
qq('hs2','Flux of a cap','#F = (0, 0, 1)#, upper hemisphere #r = 3# (no lid), normals up. Flux?',3,['#9π#','With div 0 it equals the flow up through the disc: #1 · 9π#.'],[
['#18π#','That is the area of the cap. The wind meets the sides at a slant, only #F · n# counts. Rule: div 0, use the flat disc.'],
['0','Zero is the closed surface total. Without the lid, the cap gets what enters below. Rule: cap = minus lid flux.'],
['#−9π#','That is the lid flux with #n# down. The cap, with #n# up, is its opposite. Rule: total zero, so cap #= +9π#.']],
()=>near(S2((t,f)=>9*Math.cos(t)*Math.sin(t),0,PI/2,0,2*PI),9*PI),'π · 3^2 = 9π',[['\\t{div} = 0','A constant field does not spread, so its rates are 0.'],['\\t{cap + lid} = 0','The closed surface has total flux equal to ∭ 0.'],['\\t{lid} = −9π, \\t{cap }9π','The disc has area #9π#, so the cap carries #9π# upward.']])],
help:[H('With div 0, a cap and the flat disc under it carry the same flow.','(0, 0, 2), \\t{ cap over } r = 1',[['\\t{disc} = 2π','The upward push 2 times the disc area #π#.'],['2π','With divergence 0 the cap carries the same flow as the disc.']],'Use the disc. Find it.','(0, 0, 5), \\t{ cap over } r = 1',['#5π#','#10π#','0'],'#5 · π#. #10π# uses the cap area #2π#. 0 is only for the closed surface. Rule: same edge, same flux.')]},
{v:[
qq('hwhy','Identity','Which is zero for every smooth field?',1,['#\\t{div}(∇ × F)#','The six mixed partials cancel in 3 pairs, leaving 0.'],[
['#\\t{div}(∇f)#','That is #f_xx + f_yy + f_zz#. For #f = x²# it is 2. Rule: a gradient can spread out.'],
['#∇ × (∇ × F)#','For #F = (0, x², 0)# the curl is #(0, 0, 2x)#, and its curl is #(0, −2, 0)#. Rule: two curls need not vanish.'],
['#\\t{div} F#','#F = (x, y, z)# has div 3. Only special fields have div 0. Rule: test one example.']],
()=>Math.abs(div((x,y,z)=>curl3((a,b,c)=>[a*b*c,b*b*a,c*a],x,y,z),1,2,3))<.01,'\\t{div}(∇ × F) = 0',[['∇ × F = (R_y − Q_z, P_z − R_x, Q_x − P_y)','Start by writing the curl of a general field.'],['R_{yx} − Q_{zx} + P_{zy} − R_{xy} + Q_{xz} − P_{yz}','Now differentiate slot one in #x#, two in #y#, three in #z#.'],['= 0','#R_{yx} = R_{xy}#, #Q_{zx} = Q_{xz}#, #P_{zy} = P_{yz}#, so the six terms cancel in pairs.']]),
qq('hwhy','Identity','#F = ∇f#. The loop of #F# round any closed curve is?',2,['0','#∇ × ∇f = 0#, so Stokes gives 0.'],[
['#2π#','That belongs to #(−y, x, 0)#, whose curl is #(0, 0, 2)#. A gradient has curl 0. Rule: curl of gradient is 0.'],
[['the area',''],'Area appears when #(∇ × F) · n = 1#. Here it is 0 everywhere. Rule: Stokes adds curl, not area.'],
[['#f# of the start',''],'A closed loop ends at its start, so #f(B) − f(A) = 0# whatever #f# is there. Rule: subtract end and start.']],
()=>Math.abs(loop((x,y,z)=>[2*x*y,x*x,0],2))<1e-6,'∮ ∇f · dr = 0',[['∇ × ∇f = 0','Each slot is a difference of equal mixed partials, like #f_{yx} − f_{xy} = 0#.'],['∮ F · dr = ∬ 0 · n dS','Stokes turns the loop into the curl over a surface, which is 0.'],['= 0','Also: the loop ends where it starts.']])],
help:[H('#∇ × (∇f) = 0# and #\\t{div}(∇ × F) = 0#, because mixed partials are equal.','∇ × ∇(x y)',[['∇f = (y, x, 0)','First take the gradient of #xy#, a field with three parts.'],['(0, 0, 1 − 1)','The third slot is #Q_x − P_y#, and the two rates cancel.']],'Curl of a gradient is?','∇ × ∇f',['0','1','f'],'Always 0. For #f = xy# the third slot is #1 − 1 = 0#, not 1, and #f# is a number, not an arrow. Each slot is like #f_{xy} − f_{yx} = 0#. Rule: equal mixed partials cancel.')]}],
test:[
{v:[
qq('hplane','Plane flux','Outward flux of #F = (x, 3y)# across the circle of radius 1?',0,['#4π#','Flux in the plane is #∬ (P_x + Q_y) dA#: div #1 + 3 = 4#, times area #π#.'],[
['#2π#','That would be #F = (x, y)#. #Q_y = 3#, so div #= 1 + 3#. Rule: add the two rates.'],
['#8π#','You used the length #2π# in place of area #π#. Rule: divergence is integrated over the area.'],
['0','That is the circulation of this field: #Q_x − P_y = 0#. Flux uses #P_x + Q_y#. Rule: flux is spreading.']],
()=>near(S1(t=>Math.cos(t)**2+3*Math.sin(t)**2,0,2*PI),4*PI)),
qq('hplane','Plane flux','Outward flux of #F = (−y, x)# across the circle of radius 2?',1,['0','Arrows run along the circle: #F · n = 0#.'],[
['#8π#','That is the circulation, curl 2 times area #4π#. Flux uses div #= 0#. Rule: do not mix curl and divergence.'],
['#4π#','You used the area as flux. div #F = 0 + 0#. Rule: compute #P_x + Q_y#.'],
['#2π#','No arrow crosses: #(−y, x) · (x, y) = 0# on every point. Rule: dot with the outward normal.']],
()=>Math.abs(S1(t=>(-2*Math.sin(t)*Math.cos(t)+2*Math.cos(t)*Math.sin(t))*2,0,2*PI))<1e-9)]},
{v:[
qq('hstokes','Other surface','#∮_C F · dr = 6# on the unit circle ccw. Curl flux through the upper hemisphere, #n# up?',2,['6','The cap has the same edge circle, so Stokes gives the same 6.'],[
['12','You doubled because the cap has area #2π#. Stokes depends only on the edge. Rule: same edge, same integral.'],
['−6','That is for #n# down. #n# up matches counterclockwise. Rule: right hand rule.'],
['0','Zero is for a closed surface. The cap has an edge, #C#. Rule: cap plus disc make the closed one.']],
()=>near(S2((t,f)=>(6/PI)*Math.cos(t)*Math.sin(t),0,PI/2,0,2*PI),6)),
qq('hstokes','Closed surface','The flux of a smooth #∇ × F# out of a whole sphere is?',3,['0','With no edge the loop side is empty, and #\\t{div}(∇ × F) = 0#.'],[
['#4π#','That is the flux of #(x, y, z)# on the unit sphere. For a curl, div #= 0# gives 0. Rule: div(curl) #= 0#.'],
[['the area',''],'Area would need curl #· n = 1# everywhere, which no smooth curl can do. Rule: inflow and outflow cancel.'],
[['the loop on the equator',''],'Both halves use the equator with opposite directions, so the two values cancel. Rule: no edge, total 0.']],
()=>Math.abs(sphere((x,y,z)=>curl3((a,b,c)=>[b*c*c,a*a,a*b],x,y,z),1))<.01)]},
{v:[
qq('hdiv','Conditions','For which surface does the divergence theorem apply directly?',1,[['a whole sphere',''],'It is closed with an inside; for #(x, y, z)# it gives #3 · \\frac{4π}{3} = 4π#.'],[
[['a flat disc',''],'A disc has no inside solid: it has an edge. Use a flux integral. Rule: the surface must be closed.'],
[['a cylinder tube, no ends',''],'Two open ends let flow escape. Add both lids, then subtract them. Rule: close the surface first.'],
[['a hemisphere cap',''],'It has a circle edge and no floor. Add the disc to close it. Rule: closed means no edge.']],
()=>near(sphere((x,y,z)=>[x,y,z],1),4*PI)),
qq('hdiv','Conditions','#F = (x, y, z) ÷ r^3# on the unit sphere. Why not use #∭ \\t{div} F = 0#?',0,[['#F# fails at the origin',''],'The origin is inside, where #F# has no value: the flux is #4π#, not 0.'],[
[['div #F# is not 0',''],'Away from the origin div #F# is indeed 0. The trouble is one bad point. Rule: check smoothness inside.'],
[['the sphere is open',''],'A sphere is closed with no edge. The problem is the point #r = 0# inside. Rule: #F# must be smooth in #E#.'],
[['flux must be 0',''],'Here #F · n = 1# on the sphere, so flux is #4π#, not 0. Rule: a bad point can act as a source.']],
()=>near(sphere((x,y,z)=>{const r=Math.hypot(x,y,z)**3;return[x/r,y/r,z/r]},1),4*PI))]}]}
});
}
