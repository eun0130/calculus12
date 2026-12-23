/* University prep day 55. Weekly test for week 11: fields, line integrals, Green, flux, Stokes, divergence. */
{
const W=l=>l.map(([a,b])=>[a,b,'']);
/* qq: the right option goes to position ok, the three wrong ones fill the rest */
const qq=(see,skill,en,ok,right,wrong,chk,sol,steps)=>{const o=wrong.map(([v,w])=>[v,w,'']);o.splice(ok,0,[right[0],right[1],'']);return{see,skill:[skill,''],en,ko:'',ok,o,chk,...(sol?{sol}:{}),...(steps?{steps:W(steps)}:{})}};
const H=(say,q,steps,ask,cq,o,why)=>({say:[say,''],q,steps:W(steps),ck:{ask:[ask,''],q:cq,o:o.map(v=>/^#[^#]*#$/.test(v)?v.slice(1,-1):v),why:[why,'']}});
const sc=(id,t,b,more)=>({id,t:[t,''],b,...more});
const say=s=>({say:[s,'']});
const near=(a,b)=>Math.abs(a-b)<1e-3*Math.max(1,Math.abs(b));
/* Simpson's rule */
const S1=(f,a,b,n=100)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const S2=(f,a,b,c,d)=>S1(x=>S1(y=>f(x,y),typeof c==='function'?c(x):c,typeof d==='function'?d(x):d),a,b);
const PI=Math.PI, L=Math.log, h=1e-5;
const rate=(r,t)=>r(t+h).map((v,i)=>(v-r(t-h)[i])/(2*h));
const LI=(F,r,a,b)=>S1(t=>{const v=F(...r(t)),d=rate(r,t);return v[0]*d[0]+v[1]*d[1]},a,b);
const DS=(f,r,a,b)=>S1(t=>f(...r(t))*Math.hypot(...rate(r,t)),a,b);
/* closed polygon, and straight segment */
const seg=(F,[u,v],[x,y])=>LI(F,t=>[u+(x-u)*t,v+(y-v)*t],0,1);
const loop=(F,...P)=>P.reduce((s,q,i)=>s+seg(F,q,P[(i+1)%P.length]),0);
const circle=(F,R)=>LI(F,t=>[R*Math.cos(t),R*Math.sin(t)],0,2*PI);
const part=(F,i,j,P)=>{const a=[...P],b=[...P];a[j]+=h;b[j]-=h;return(F(...a)[i]-F(...b)[i])/(2*h)};
const div=(F,...P)=>P.reduce((s,_,i)=>s+part(F,i,i,P),0);
const curl=(F,x,y)=>part(F,1,0,[x,y])-part(F,0,1,[x,y]);
const grad=(f,x,y)=>[(f(x+h,y)-f(x-h,y))/(2*h),(f(x,y+h)-f(x,y-h))/(2*h)];
const same=(a,b)=>a.every((v,i)=>near(v,b[i]));
const sphere=(F,R)=>S2((t,f)=>{const n=[Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f),Math.cos(t)],v=F(...n.map(k=>R*k));return(v[0]*n[0]+v[1]*n[1]+v[2]*n[2])*R*R*Math.sin(t)},0,PI,0,2*PI);

const table={table:[[['day',''],['idea',''],['key','']],['51',['arrows at points',''],'#∇f = (f_x, f_y)#'],['52',['add along a path',''],'#f(B) − f(A)#'],['53',['edge equals inside',''],'#Q_x − P_y#'],['54',['flow across',''],'#\\t{div} F#']]};

LESSON({id:'u55',min:40,
easy:{
goals:[['Read fields and find their gradient fields',''],['Add work along paths and use potentials',''],['Use Green, divergence and Stokes','']],
idea:[
sc('week','The week on one page',[table,say('A field is an arrow at each point. A line integral adds the push along a path. Green turns a loop into an area integral. Divergence gives flux, curl gives swirl (Stokes).')]),
sc('mistakes','The 3 commonest mistakes',[{vs:[{t:['end arrow times step',''],l:['F(B) · d']},{t:['integrate along C',''],l:['∫ F · r′ dt']}]},{vs:[{t:['curl backwards',''],l:['P_y − Q_x']},{t:['right order',''],l:['Q_x − P_y']}]},{vs:[{t:['F at far face',''],l:['\\t{flux }= F']},{t:['rates, then add up',''],l:['∭ \\t{div} F']}]}])],
mix:[
{v:[
qq('week','Gradient field and length','For #f = x^2 y#, how long is #∇f# at #(1, 4)#?',1,['#\\sqrt{65}#','#∇f = (8, 1)#, and #64 + 1 = 65#.'],[
['9','You added the parts #8 + 1#. The arrow is the long side of a right triangle: #√65#, about 8.06. Rule: length = root of the sum of squares.'],
['4','That is #f(1, 4) = 1 · 4#, the height of the surface, not an arrow. #f#’s rates are 8 and 1. Rule: take the gradient first.'],
['65','You stopped before the root. 65 is the length squared: #8² + 1² = 65#. Rule: take the square root last.']],
()=>near(Math.hypot(...grad((x,y)=>x*x*y,1,4)),Math.sqrt(65)),'∇f = (8, 1), \\t{length }\\sqrt{65}',[['f_x = 2xy = 8','Hold #y# fixed, then put in #x = 1# and #y = 4#.'],['f_y = x^2 = 1','Hold #x# fixed, so #x²# multiplies #y#.'],['\\sqrt{64 + 1}','Pythagoras: square both parts, add, then take the root.']]),
qq('week','Gradient field and length','For #f = x y^2#, how long is #∇f# at #(1, 2)#?',3,['#\\sqrt{32}#','#∇f = (4, 4)#, and #16 + 16 = 32#.'],[
['8','You added #4 + 4#. The straight arrow is shorter: #√32#, about 5.66. Rule: use Pythagoras.'],
['4','That is one part, or the height #f = 4#. Both parts count: #√(16 + 16)#. Rule: square both parts.'],
['#\\sqrt{17}#','You wrote #f_y = 1 · x#, forgetting #y²#. #f_y = 2xy = 4#, not 1. Rule: bring the power down.']],
()=>near(Math.hypot(...grad((x,y)=>x*y*y,1,2)),Math.sqrt(32)),'∇f = (4, 4), \\t{length }\\sqrt{32}',[['f_x = y^2 = 4','Only #x# moves, so #y²# stays as a factor.'],['f_y = 2xy = 4','Only #y# moves, and the power 2 comes down.'],['\\sqrt{32}','Pythagoras: 16 plus 16, then take the root.']])],
help:[H('Find #∇f = (f_x, f_y)# at the point, then take the root of the sum of squares.','f = x^2 + y, (2, 0)',[['∇f = (4, 1)','The #x# rate is #2x = 4# and the #y# rate is 1.'],['\\sqrt{17}','The length is the root of 16 plus 1.']],'Gradient, then length.','f = 3x + 4y',['5','7','25'],'#∇f = (3, 4)#, length 5. 7 adds. 25 skips the root. Rule: #√(a² + b²)#.')]},
{v:[
qq('mistakes','Work from a potential','#F = (2x, 2y)#. Work from #(1, 1)# to #(3, 4)#?',0,['23','#f = x^2 + y^2#: #25 − 2#.'],[
['25','You used only #f# at the end. #f(1, 1) = 2# was there at the start, so subtract it. Rule: #f(B) − f(A)#.'],
['27','You added #25 + 2#. Work is a change, from 2 up to 25. Rule: end minus start.'],
['36','You dotted the end arrow #(6, 8)# with the step #(2, 3)#. The arrow grows along the way. Rule: use the potential.']],
()=>near(seg((x,y)=>[2*x,2*y],[1,1],[3,4]),23),'25 − 2 = 23',[['f = x^2 + y^2','Its gradient gives back #(2x, 2y)#, so it is a potential.'],['f(3, 4) = 25, f(1, 1) = 2','Evaluate the potential at the end and at the start.'],['23','Work is the end value minus the start value.']]),
qq('mistakes','Work from a potential','#F = (y, x)#. Work from #(2, 1)# to #(4, 5)#?',2,['18','#f = xy# is a potential, so work is #f(4, 5) − f(2, 1) = 20 − 2#.'],[
['20','You forgot the start value #f(2, 1) = 2#. Staying still would give work 2 then. Rule: subtract.'],
['22','You added the ends. The change is #20 − 2#. Rule: #f(B) − f(A)#.'],
['26','You used the end arrow #(5, 4)# on the step #(2, 4)#: #10 + 16#. The arrow changes along the path. Rule: use #f#.']],
()=>near(seg((x,y)=>[y,x],[2,1],[4,5]),18),'20 − 2 = 18',[['f = xy','Its gradient is #(y, x)#, so it is a potential.'],['f(4, 5) = 20, f(2, 1) = 2','Evaluate the potential at the end and at the start.'],['18','Work is the end value minus the start value.']])],
help:[H('Find #f# with #∇f = F#, then end value minus start value.','F = (1, 2y), (0, 0) → (2, 3)',[['f = x + y^2','Its gradient is #(1, 2y)#, which is exactly #F#.'],['11','The end value #2 + 9# minus the start value 0.']],'End minus start.','f = xy, (1, 3) → (2, 4)',['5','8','11'],'#8 − 3 = 5#. 8 forgets the start, 11 adds. Rule: #f(B) − f(A)#.')]},
{v:[
qq('mistakes','Green','#∮ (4y dx + 9x dy)# round a region of area 2, counterclockwise?',3,['10','Green: curl #9 − 4 = 5#, times area 2.'],[
['26','You added #9 + 4#. Curl is #Q_x − P_y = 5#. Rule: subtract #P_y#.'],
['−10','You did #P_y − Q_x = −5#. That is the clockwise sign. Rule: #Q_x# first.'],
['5','That is the curl alone. It must be multiplied by the area 2. Rule: loop = curl times area.']],
()=>near(loop((x,y)=>[4*y,9*x],[0,0],[2,0],[2,1],[0,1]),10),'5 · 2 = 10',[['Q_x = 9, P_y = 4','Differentiate #9x# in #x# and #4y# in #y#.'],['\\t{curl }= 5','Subtract #P_y# from #Q_x#, giving #9 − 4#.'],['10','The constant curl 5 times the area 2.']]),
qq('mistakes','Green','#∮ (7y dx + 3x dy)# round a region of area 5, counterclockwise?',0,['−20','Green: curl #3 − 7 = −4#, times area 5.'],[
['20','You subtracted in the wrong order: #7 − 3#. #Q = 3x# goes first. Rule: #Q_x − P_y#.'],
['50','You added #3 + 7#. Green subtracts #P_y#. Rule: curl #= Q_x − P_y#.'],
['−4','That is the curl alone; multiply by the area 5. Rule: loop = curl times area.']],
()=>near(loop((x,y)=>[7*y,3*x],[0,0],[5,0],[5,1],[0,1]),-20),'−4 · 5 = −20',[['Q_x = 3, P_y = 7','Differentiate #3x# in #x# and #7y# in #y#.'],['\\t{curl }= −4','Subtract #P_y# from #Q_x#, giving #3 − 7#.'],['−20','The constant curl #−4# times the area 5.']])],
help:[H('Loop #= (Q_x − P_y)# times area, counterclockwise, when the curl is constant.','∮ (y dx + 5x dy), \\t{ area } 3',[['\\t{curl }= 4','The curl is #Q_x = 5# minus #P_y = 1#.'],['12','The constant curl 4 times the area 3.']],'Curl times area.','∮ (2y dx + 3x dy), \\t{ area 6}',['6','30','−6'],'#(3 − 2) · 6 = 6#. 30 adds #3 + 2#. #−6# reverses the order. Rule: #Q_x − P_y#.')]}],
test:[
{v:[
qq('week','Arrow length','For #F = (x − y, 2y)#, how long is the arrow at #(10, 4)#?',0,['10','The arrow is #(6, 8)#.'],[
['14','You added #6 + 8#. Length is #√(36 + 64) = 10#. Rule: root of the sum of squares.'],
['100','You skipped the root: #6² + 8² = 100# is length squared. Rule: take the root.'],
['#\\sqrt{116}#','You measured the point #(10, 4)#, not the arrow #(6, 8)#. Rule: evaluate #F# first.']],
()=>near(Math.hypot(10-4,2*4),10)),
qq('week','Arrow length','For #F = (2x, x + y)#, which is the arrow at #(−1, 6)#?',1,['#(−2, 5)#','#2 · (−1) = −2# and #−1 + 6 = 5#.'],[
['#(−2, 7)#','You added #1 + 6#, losing the minus. #x = −1# gives #−1 + 6 = 5#. Rule: keep signs.'],
['#(5, −2)#','You swapped the parts. #2x = −2# is the sideways part. Rule: order #(P, Q)#.'],
['#(2, 5)#','You lost the sign in #2 · (−1) = −2#. Two steps of #−1# end at #−2#. Rule: positive times negative is negative.']],
()=>same([2*-1,-1+6],[-2,5]))]},
{v:[
qq('week','Straight work','Work of #F = (x, 1)# from #(0, 0)# straight to #(4, 2)#?',2,['10','#∫_0^1 (16t + 2) dt = 8 + 2#.'],[
['18','You used the end arrow #(4, 1)# on the step: #16 + 2#. The push #x# grows from 0, average 2. Rule: integrate.'],
['3','You integrated #4t + 1# and left out #r′ = (4, 2)#. Rule: dot with the velocity.'],
['8','That is only the sideways part. The upward part #1 · 2# adds 2. Rule: add both products.']],
()=>near(seg((x,y)=>[x,1],[0,0],[4,2]),10)),
qq('week','Straight work','Work of #F = (2, y)# from #(0, 0)# straight to #(3, 4)#?',3,['14','#2 · 3 + \\frac{16}{2}#.'],[
['22','You used the end push #y = 4# all along: #6 + 16#. It averages 2. Rule: integrate along the path.'],
['8','You kept only the upward part #∫ y dy#. The constant part #2 · 3 = 6# also counts. Rule: add both.'],
['6','Only #P dx#. #Q = y# is not zero on the way up. Rule: #F · r′ = P x′ + Q y′#.']],
()=>near(seg((x,y)=>[2,y],[0,0],[3,4]),14))]},
{v:[
qq('week','Gradient test','Which field is conservative?',1,['#(2x, 3)#','It is #∇(x² + 3y)#, and #P_y = 0 = Q_x#.'],[
['#(3y, 2x)#','#P_y = 3# but #Q_x = 2#, so no potential. A loop of area 1 gives #−1#. Rule: need #P_y = Q_x#.'],
['#(y^2, x)#','#P_y = 2y, Q_x = 1#, equal only on the line #y = 0.5#. Rule: everywhere, not at some points.'],
['#(−y, x)#','#P_y = −1# and #Q_x = 1#: it spins. Its unit circle loop is #2π#. Rule: conservative loops are 0.']],
()=>same(grad((x,y)=>x*x+3*y,5,1),[10,3])&&!near(curl((x,y)=>[3*y,2*x],1,1),0)),
qq('week','Gradient test','For which #k# is #F = (k y, 4x)# conservative?',0,['4','#P_y = k# must equal #Q_x = 4#.'],[
['0','Then #P_y = 0# but #Q_x = 4#: a square of area 1 gives loop 4. Rule: #P_y = Q_x#.'],
['#\\frac{1}{4}#','You set #4k = 1#. The test compares the two rates directly: #k = 4#. Rule: #P_y = Q_x#.'],
['−4','Opposite signs spin: curl #4 − (−4) = 8#. Rule: the rates must be equal, sign included.']],
()=>near(curl((x,y)=>[4*y,4*x],2,3),0))]},
{v:[
qq('mistakes','Curl','Find the curl of #F = (x y^2, 3x)#.',2,['#3 − 2xy#','#Q_x = 3#, #P_y = 2xy#.'],[
['#3 + 2xy#','You added. At #(1, 1)# that is 5, but #Q_x − P_y = 3 − 2 = 1#. Rule: subtract.'],
['#2xy − 3#','Wrong order. At #(1, 1)# it gives #−1# instead of 1. Rule: #Q_x# first.'],
['#y^2#','You took #P_x = y²# (and #Q_y = 0#): that is divergence. Rule: curl uses #Q_x# and #P_y#.']],
()=>near(curl((x,y)=>[x*y*y,3*x],2,5),3-2*2*5)),
qq('mistakes','Curl','Find the curl of #F = (5y, x^3)#.',3,['#3x^2 − 5#','#Q_x = 3x^2# minus #P_y = 5#; at #(2, 1)# that is #12 − 5 = 7#.'],[
['#3x^2 + 5#','You added #P_y = 5#. At #x = 1# that is 8, but #3 − 5 = −2#. Rule: subtract #P_y#.'],
['#5 − 3x^2#','Wrong order: at #x = 1# it gives 2, not #−2#. Rule: #Q_x − P_y#.'],
['#x^2 − 5#','You lost the 3 of the power rule. #(x³)′ = 3x²#, at #x = 2# it is 12. Rule: bring the power down.']],
()=>near(curl((x,y)=>[5*y,x**3],2,1),7))]},
{v:[
qq('mistakes','Green area','#∮ x dy# round a 3 by 4 rectangle, counterclockwise?',0,['12','Curl 1, so it is the area.'],[
['14','That is the perimeter. #∮ x dy# adds curl 1 over the inside, not edge length. Rule: #∮ x dy =# area.'],
['−12','That is the clockwise walk. Counterclockwise keeps the plus. Rule: inside on your left.'],
['24','You doubled, as for #∮ (x dy − y dx)#. One term gives just the area. Rule: curl of #(0, x)# is 1.']],
()=>near(loop((x,y)=>[0,x],[0,0],[3,0],[3,4],[0,4]),12)),
qq('mistakes','Green area','#∮ y dx# round a 2 by 7 rectangle, counterclockwise?',2,['−14','Curl #−1#, times area 14.'],[
['14','The curl of #(y, 0)# is #0 − 1 = −1#. Only the top side counts, walked leftward: negative. Rule: #Q_x − P_y#.'],
['18','That is the perimeter. A loop integral of #y dx# is curl times area. Rule: use the area.'],
['0','The bottom has #y = 0#, but the top has #y = 7# going left 2: #−14#. Rule: not every loop cancels.']],
()=>near(loop((x,y)=>[y,0],[0,0],[2,0],[2,7],[0,7]),-14))]},
{v:[
qq('week','Divergence flux','Flux of #F = (2x, y, z)# out of the unit cube?',3,['4','#\\t{div} = 4#, volume 1.'],[
['2','You used #F# on the right face, #x = 1#, only. The #y# and #z# faces give 1 each. Rule: flux = ∭ div.'],
['24','You multiplied 4 by the 6 faces. Volume, not faces, goes in: 1. Rule: div times volume.'],
['3','You counted 1 for each part. #P = 2x# has rate 2. Rule: differentiate each part.']],
()=>near(div((x,y,z)=>[2*x,y,z],1,1,1),4)),
qq('week','Divergence flux','Flux of #F = (x, 5y, 0)# out of a box of volume 3?',1,['18','#\\t{div} F = 1 + 5 = 6#, times volume 3.'],[
['15','You used only #Q_y = 5#. #P_x = 1# counts as well. Rule: div adds all rates.'],
['6','That is div #F#. The volume 3 multiplies it. Rule: integrate over the solid.'],
['9','You added #6 + 3#. Each unit of volume gives out 6. Rule: constant div times volume.']],
()=>near(div((x,y,z)=>[x,5*y,0],2,2,2)*3,18))]},
{v:[
qq('week','Stokes','#∇ × F = (0, 0, 3)#. Loop of #F# round the unit circle, ccw from above?',0,['#3π#','Stokes: the #z# part of the curl, 3, times the disc area #π#.'],[
['#6π#','You used the length #2π#. Stokes uses the disc area #π#. Rule: curl through the surface.'],
['#−3π#','That is clockwise. With #n# up, counterclockwise is positive. Rule: right hand.'],
['3','That is the curl number. Multiply by the area #π#. Rule: flux of curl = curl #· n# times area.']],
()=>near(circle((x,y)=>[-1.5*y,1.5*x],1),3*PI)),
qq('week','Stokes','#F = (−2y, 2x, 0)#. Loop round the circle of radius 3, ccw from above?',2,['#36π#','Curl #z# is 4, area #9π#.'],[
['#18π#','You used curl 2. #Q_x − P_y = 2 − (−2) = 4#. Rule: subtract with signs.'],
['#12π#','You used radius 3 as if area were #3π#. Area is #9π#. Rule: #πr²#.'],
['0','You did #2 − 2#, losing the sign of #P = −2y#. The field spins. Rule: keep the sign.']],
()=>near(circle((x,y)=>[-2*y,2*x],3),36*PI))]}]},

hard:{
goals:[['Connect the four theorems and their conditions',''],['Choose the easiest side of each theorem',''],['Avoid the traps of holes and open surfaces','']],
idea:[
sc('hweek','One pattern',[{table:[['theorem','edge = inside'],['gradient','#f(B) − f(A) = ∫ ∇f · dr#'],['Green','#∮ F · dr = ∬ (Q_x − P_y) dA#'],['Stokes','#∮ F · dr = ∬ (∇ × F) · n dS#'],['divergence','#∯ F · n dS = ∭ \\t{div} F dV#']]},say('Each one says: a derivative added over a region equals the values on its edge.')]),
sc('hmist','The 3 commonest traps',[{vs:[{t:['hole inside',''],l:['∮ = ∬ 0']},{t:['check first',''],l:['F \\t{ smooth on } R']}]},{vs:[{t:['open surface',''],l:['∭ \\t{div} F']},{t:['add the lid',''],l:['∭ − \\t{lid}']}]},{vs:[{t:['ds as dt',''],l:['∫ f dt']},{t:['with speed',''],l:['∫ f |r′| dt']}]}])],
mix:[
{v:[
qq('hweek','Potential and path','#F = (2x y, x^2 + 1)#. Work along any path from #(0, 0)# to #(2, 3)#?',2,['15','#f = x^2 y + y#: #12 + 3#.'],[
['12','You found #f = x² y# and missed #+ y#, whose #y# rate is the 1 in #Q#. Rule: match both parts.'],
['27','You added both integrals, #x² y# and #x² y + y#, counting #x² y# twice. Rule: a shared term once.'],
['39','You dotted the end arrow #(12, 5)# with #(2, 3)#: #24 + 15#. The arrow changes along the path. Rule: use the potential.']],
()=>near(seg((x,y)=>[2*x*y,x*x+1],[0,0],[2,3]),15),'f = x^2 y + y, 15 − 0',[['P_y = 2x = Q_x','The crossed rates agree, so any path gives the same work.'],['f = x^2 y + y','Integrate #P# in #x#, then add #y# to match #Q#.'],['f(2, 3) = 15','The start value at the origin is 0, so subtract nothing.']]),
qq('hweek','Potential and path','#F = (y + 1, x)#. Work along any path from #(0, 0)# to #(4, 2)#?',0,['12','#f = xy + x#: #8 + 4#.'],[
['8','You dropped the #x# coming from the 1 in #P#. #f = xy + x#. Rule: integrate every term.'],
['20','You counted #xy# twice: #(xy + x) + xy#. A potential holds it once. Rule: take shared terms once.'],
['4','You kept only the #x# term of #f#. At #(4, 2)# the part #xy = 8# comes on top of #x = 4#. Rule: #f = xy + x#, keep both terms.']],
()=>near(seg((x,y)=>[y+1,x],[0,0],[4,2]),12),'f = xy + x, 12',[['P_y = 1 = Q_x','The crossed rates agree, so any path gives the same work.'],['f = xy + x','Its gradient is #(y + 1, x)#, which is exactly #F#.'],['8 + 4 = 12','Put #(4, 2)# into #xy + x# and subtract 0 at the start.']])],
help:[H('Test #P_y = Q_x#, integrate #P# in #x#, add #g(y)#, match #Q#.','F = (y, x + 1), (0, 0) → (1, 1)',[['f = xy + y','Integrate #y# in #x#, then #Q = x + 1# gives #g = y#.'],['2','Put #(1, 1)# into #xy + y# and subtract 0 at the start.']],'Find the work.','F = (y, x), (0, 0) → (3, 5)',['15','30','8'],'#f = xy = 15#. 30 counts #xy# twice. 8 adds the coordinates. Rule: one potential.')]},
{v:[
qq('hmist','Green in polar','#∮ (−x^2 y dx + x y^2 dy)# round the circle of radius 2, ccw?',1,['#8π#','#∫_0^{2π} ∫_0^2 r^3 dr dθ#.'],[
['#16π#','You put #r² = 4# everywhere: #4 · 4π#. The curl #r²# is smaller inside. Rule: integrate the curl.'],
['0','You did #y² − x²#, losing the sign of #P = −x²y#. Rule: #Q_x − P_y = y² + x²#.'],
['#\\frac{16π}{3}#','You integrated #r² dr# without the factor #r# of #dA#. Rule: #dA = r dr dθ#.']],
()=>near(circle((x,y)=>[-x*x*y,x*y*y],2),8*PI),'2π · 4 = 8π',[['\\t{curl }= x^2 + y^2 = r^2','#Q_x# is #y²# and #P_y# is #−x²#, so subtracting adds them.'],['∫_0^2 r^3 dr = 4','Include the factor #r# from #dA#, then integrate to #r⁴/4#.'],['8π','Multiply by the full angle #2π#.']]),
qq('hmist','Green in polar','#∮ (−y^3 dx + x^3 dy)# round the circle of radius 3, ccw?',3,['#\\frac{243π}{2}#','#2π · 3 · \\frac{81}{4}#.'],[
['#243π#','You used #r = 3# on the whole disc: #27 · 9π#. The curl #3r²# is smaller inside. Rule: integrate.'],
['#\\frac{81π}{2}#','You dropped the 3 of #3x² + 3y²#. Power rule: #(x³)′ = 3x²#. Rule: keep the factor.'],
['#54π#','You integrated #3r² dr# without the #r# of #dA#: #r³ = 27#, times #2π#. Rule: #dA = r dr dθ#.']],
()=>near(circle((x,y)=>[-(y**3),x**3],3),243*PI/2),'2π · \\frac{243}{4}',[['\\t{curl }= 3r^2','#Q_x# minus #P_y# is #3x² + 3y²#.'],['∫_0^3 3r^3 dr = \\frac{243}{4}','The polar area factor #r# turns #3r²# into #3r³#.'],['\\frac{243π}{2}','Multiply by the full angle #2π#.']])],
help:[H('Find the curl, write it with #r#, multiply by #r#, integrate #r# then #θ#.','\\t{curl } = r^2, r <= 1',[['∫_0^1 r^3 dr = \\frac{1}{4}','Multiply the curl #r²# by the polar factor #r#.'],['\\frac{π}{2}','Multiply #1/4# by the full angle #2π#.']],'Integrate the curl.','\\t{curl } 1, r <= 2',['#4π#','#2π#','#8π#'],'#∫_0^2 r dr = 2#, times #2π#: #4π#. #2π# is #π · 2#, the radius not squared. #8π# wrote #∫ r dr = r²#, losing the half. Rule: #dA = r dr dθ#.')]},
{v:[
qq('hweek','Divergence theorem','Flux of #F = (x^3, y^3, z^3)# out of the sphere of radius 1?',0,['#\\frac{12π}{5}#','Divergence theorem: #\\t{div} = 3r²#, added over shells of volume #4πr² dr#: #∫_0^1 12πr^4 dr = 12π/5#.'],[
['#4π#','You used #r = 1# inside the whole ball: #3 · 4π/3#. div #= 3r²# is smaller near the centre. Rule: integrate it.'],
['#\\frac{4π}{5}#','You dropped the 3 of the power rule. #(x³)′ = 3x²#. Rule: keep the factor.'],
['#3π#','You used #dV = 4πr dr#: #4π ∫_0^1 3r³ dr = 3π#. A shell of radius #r# has volume #4πr² dr#. Rule: integrate #3r² · 4πr²#, that is #r⁴#.']],
()=>near(sphere((x,y,z)=>[x**3,y**3,z**3],1),12*PI/5),'12π ∫_0^1 r^4 dr',[['\\t{div} = 3r^2','The three squared rates add to 3 times #r²#.'],['dV = 4πr^2 dr','Cut the ball into thin shells of radius #r#.'],['\\frac{12π}{5}','Multiply #3r²# by #4πr²#, then integrate #r⁴# to #1/5#.']]),
qq('hweek','Divergence theorem','Flux of #F = (x, y, z^2)# out of the unit cube?',2,['3','#∭ (2 + 2z) dV = 2 + 1#.'],[
['4','You used #2z = 2# at the top face only. #z# runs 0 to 1, average #½#. Rule: integrate.'],
['2','You dropped #R_z = 2z#. It adds 1 over the cube. Rule: three rates.'],
['#\\frac{7}{3}#','You integrated #z²# itself instead of its rate #2z#. Rule: differentiate first.']],
()=>near(S1(z=>2+2*z,0,1),3),'∫_0^1 (2 + 2z) dz = 3',[['\\t{div} = 2 + 2z','The rates are 1 from #x#, 1 from #y# and #2z# from #z²#.'],['∫_0^1','The #x# and #y# sides have length 1, so integrate over #z# only.'],['3','That integral gives 2 from the constant and 1 from #2z#.']])],
help:[H('Differentiate, then integrate div over the solid.','(0, 0, z^2), \\t{ unit cube}',[['\\t{div }= 2z','Only the third part changes, and its rate is #2z#.'],['1','The average of #2z# over the cube is 1.']],'Find the flux.','(x^2, 0, 0), \\t{ unit cube}',['1','2','#\\frac{1}{3}#'],'#∫ 2x = 1#. 2 uses #x = 1#. #1/3# integrates #x²#. Rule: integrate the rate.')]}],
test:[
{v:[
qq('hweek','Path dependence','#F = (0, x y)# from #(0, 0)# to #(2, 2)#: the straight line, work?',1,['#\\frac{8}{3}#','On #r = (t, t)#, #Q y′ = t · t#, so #∫_0^2 t^2 dt = 8/3#.'],[
['4','You went right then up: #x = 2, ∫ 2y dy = 4#. The line #y = x# gives #x = y#. Rule: use the given path.'],
['8','You used the end arrow 4 times the rise 2. The push grows from 0. Rule: integrate.'],
['2','You integrated #t dt#, taking #x = 1#. On #y = x#, #x = t#, so #Q = t²#. Rule: substitute both.']],
()=>near(seg((x,y)=>[0,x*y],[0,0],[2,2]),8/3)),
qq('hweek','Path dependence','#F = (0, x y)# from #(0, 0)# to #(2, 2)#: right to #(2, 0)#, then up. Work?',3,['4','#x = 2#: #∫_0^2 2y dy#.'],[
['#\\frac{8}{3}#','That is the straight line. This field depends on the path: here #x = 2# all the way up. Rule: follow the path.'],
['8','You used #y = 2# at all times on the side. #y# runs from 0 to 2, average 1. Rule: integrate.'],
['0','Only the bottom piece is 0, because #dy = 0# there. The side adds 4. Rule: add all pieces.']],
()=>near(seg((x,y)=>[0,x*y],[0,0],[2,0])+seg((x,y)=>[0,x*y],[2,0],[2,2]),4))]},
{v:[
qq('hmist','Arc length','Find #∫_C x ds# from #(0, 0)# to #(8, 6)#.',0,['40','On the path #x = 8t# and the speed is 10: #∫_0^1 80t dt = 40#.'],[
['4','You left out the speed 10. That averages #x# over #t#, not over length. Rule: #ds = |r′| dt#.'],
['80','That is #x# at the end times length. #x# averages 4. Rule: integrate along #C#.'],
['56','You used length #8 + 6 = 14#. The segment is #√(64 + 36) = 10#. Rule: Pythagoras for speed.']],
()=>near(DS((x,y)=>x,t=>[8*t,6*t],0,1),40)),
qq('hmist','Arc length','Find #∫_C (x^2 + y^2) ds# round the circle of radius 2.',2,['#16π#','#4# times length #4π#.'],[
['#8π#','That is #f = 4# times #2π#, leaving out the radius in #ds = 2 dt#. Rule: #ds = R dθ#.'],
['#4π#','That is the length. #f = 4# on the circle multiplies it. Rule: keep #f#.'],
['#32π#','You used #f = 8#, adding #2² + 2²#. On the circle #x² + y² = 4#. Rule: use the circle equation.']],
()=>near(DS((x,y)=>x*x+y*y,t=>[2*Math.cos(t),2*Math.sin(t)],0,2*PI),16*PI))]},
{v:[
qq('hmist','Hole','#F = 3 (−y, x) ÷ (x^2 + y^2)#. Loop round the unit circle, ccw?',3,['#6π#','On the unit circle #F · r′ = 3# at every point, over a turn of #2π#.'],[
['0','The curl is 0 away from the origin, but the origin is inside, so Green does not apply. Rule: check for holes.'],
['#2π#','You dropped the factor 3. It multiplies the whole integral. Rule: constants stay.'],
['#3π#','That is 3 times the area #π#. No area integral is allowed here. Rule: integrate #F · r′# round #2π#.']],
()=>near(circle((x,y)=>[-3*y/(x*x+y*y),3*x/(x*x+y*y)],1),6*PI)),
qq('hmist','Hole','Same kind: #F = (x, y) ÷ (x^2 + y^2)#. Loop round the unit circle?',1,['0','#F = ∇(ln r)#, and #r = 1# all round, so #ln 1 − ln 1 = 0#.'],[
['#2π#','That is the flux across the circle, or the spin field. Here #F# points outward, #F · r′ = 0#. Rule: dot with the velocity.'],
['#ln 2#','The radius stays 1, so #ln r = 0# all the way. Rule: #f(B) − f(A)# with #B = A#.'],
[['no value',''],'#F# is fine on the circle itself, and it has a potential #ln r# there. The hole only forbids Green. Rule: integrate on #C#.']],
()=>Math.abs(circle((x,y)=>[x/(x*x+y*y),y/(x*x+y*y)],1))<1e-6)]},
{v:[
qq('hweek','Ellipse','#∮ (x dy − y dx)# clockwise on #\\frac{x^2}{16} + \\frac{y^2}{9} = 1#?',0,['#−24π#','Curl 2 times area #π · 4 · 3 = 12π#, and clockwise flips the sign.'],[
['#24π#','That is counterclockwise. Walking clockwise flips the sign. Rule: check direction.'],
['#−12π#','You forgot the curl 2: #(x dy − y dx)# gives twice the area. Rule: #Q_x − P_y = 2#.'],
['#−288π#','You used #a = 16, b = 9#, times 2. The half widths are 4 and 3. Rule: take roots.']],
()=>near(LI((x,y)=>[-y,x],t=>[4*Math.cos(t),-3*Math.sin(t)],0,2*PI),-24*PI)),
qq('hweek','Ellipse','#∮ (x dy − y dx)# ccw on #\\frac{x^2}{25} + \\frac{y^2}{4} = 1#?',2,['#20π#','Curl 2 times the area #π · 5 · 2 = 10π#.'],[
['#10π#','That is the area. This form has curl 2, so double it. Rule: #½ ∮# gives area.'],
['#−20π#','Counterclockwise keeps the plus sign. Rule: inside on the left.'],
['#200π#','You used #a = 25, b = 4#. Half widths are 5 and 2. Rule: take square roots.']],
()=>near(LI((x,y)=>[-y,x],t=>[5*Math.cos(t),2*Math.sin(t)],0,2*PI),20*PI))]},
{v:[
qq('hmist','Open surface','#F = (0, 0, z + 1)#, upper unit hemisphere, no lid, #n# up. Flux?',1,['#\\frac{5π}{3}#','#\\frac{2π}{3}# minus lid flux #−π#.'],[
['#\\frac{2π}{3}#','That is the closed total. The lid #z = 0# has #F · n = −1#, flux #−π#; subtract it. Rule: cap = total − lid.'],
['#−\\frac{π}{3}#','You added the lid flux #−π# instead of subtracting. Rule: total = cap + lid.'],
['#π#','That is the upward flux through the lid disc. The cap also gets the #2π/3# born inside. Rule: div 1 adds flow.']],
()=>near(S2((t,f)=>(Math.cos(t)+1)*Math.cos(t)*Math.sin(t),0,PI/2,0,2*PI),5*PI/3)),
qq('hmist','Open surface','#F = (x, y, 0)#, side of the cylinder #r = 1#, #0 <= z <= 3#, outward. Flux?',3,['#6π#','#F · n = 1# on area #6π#.'],[
['#3π#','That is the volume #π · 3#. div #= 2#, and the lids carry nothing here. Rule: #∭ 2 dV = 6π#.'],
['#12π#','You doubled the side area. #F · n = x² + y² = 1#, not 2. Rule: dot with the normal #(x, y, 0)#.'],
['0','Every arrow points out of the side, so nothing cancels. Rule: outward arrows give positive flux.']],
()=>near(S2((t,z)=>Math.cos(t)**2+Math.sin(t)**2,0,2*PI,0,3),6*PI))]},
{v:[
qq('hweek','Stokes','#F = (z, x, y)#. Loop on #x^2 + y^2 = 4#, #z = 0#, ccw from above?',2,['#4π#','Curl #(1, 1, 1)#, #z# part 1, area #4π#.'],[
['#12π#','You added all three parts of the curl. Only #n = (0, 0, 1)# counts. Rule: #(∇ × F) · n#.'],
['#2π#','You used #2π#, the length of a unit circle. Radius 2 gives area #π · 2² = 4π#, times the #z# part 1. Rule: curl #z# times #πr²#.'],
['0','You took the #z# part as 0. #Q_x = 1# and #P_y = 0#, so it is 1. Rule: third part #Q_x − P_y#.']],
()=>near(circle((x,y)=>[0,x],2),4*PI)),
qq('hweek','Stokes','#F = (3y, −x, z)#. Loop on the unit circle, #z = 0#, ccw from above?',0,['#−4π#','The #z# part of the curl is #−1 − 3 = −4#, times area #π#.'],[
['#4π#','You subtracted in the wrong order. #Q_x = −1# comes first. Rule: #Q_x − P_y#.'],
['#2π#','You did #−1 + 3#. #P_y = 3# is subtracted. Rule: keep the minus.'],
['#−π#','You used only #Q_x = −1#. #P_y = 3# also turns the field. Rule: both rates.']],
()=>near(circle((x,y)=>[3*y,-x],1),-4*PI))]},
{v:[
qq('hmist','Conditions','Which hypothesis does Green’s theorem need?',1,[['smooth on all of #R#',''],'#P# and #Q# need continuous partials inside too: #(−y, x)/r^2# fails at 1 point and gives #2π#, not 0.'],[
[['smooth only on #C#',''],'#(−y, x)/r²# is smooth on the unit circle, yet Green gives 0 and the loop is #2π#. Rule: check inside too.'],
[['#F# conservative',''],'#(−y, x)# is not conservative and Green works: #2π = 2 · π#. Rule: no potential needed.'],
[['#C# a circle',''],'Green works on a square: #(−y, x)# gives 2 on the unit square. Rule: any simple closed curve.']],
()=>near(loop((x,y)=>[-y,x],[0,0],[1,0],[1,1],[0,1]),2)),
qq('hmist','Conditions','When may you pick a flatter surface in Stokes?',3,[['same edge, #F# smooth between',''],'Only the edge matters: cap and disc both give #2π# for #(−y, x, 0)#.'],[
[['any surface at all',''],'The edge must be the same: discs of radius 1 and 2 give #2π# and #8π# for #(−y, x, 0)#. Rule: same edge.'],
[['only if curl is 0',''],'#(−y, x, 0)# has curl 2, yet cap and disc both give #2π#. Rule: curl need not vanish.'],
[['never',''],'The cap and the unit disc share one circle, so both equal the same loop. Rule: swap surfaces freely.']],
()=>near(S2((t,f)=>2*Math.cos(t)*Math.sin(t),0,PI/2,0,2*PI),2*PI))]}]}
});
}
