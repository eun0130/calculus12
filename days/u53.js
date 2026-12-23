/* University prep day 53. Green's theorem: a loop around the edge equals an integral over the inside. */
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
const near=(a,b)=>Math.abs(a-b)<1e-4*Math.max(1,Math.abs(b));
/* Simpson's rule */
const S1=(f,a,b,n=200)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const LI=(F,r,a,b)=>S1(t=>{const h=1e-5,v=F(...r(t)),u=r(t+h),w=r(t-h);return(v[0]*(u[0]-w[0])+v[1]*(u[1]-w[1]))/(2*h)},a,b);
/* closed polygon through the points, in the order given */
const loop=(F,...P)=>P.reduce((s,[u,v],i)=>{const[x,y]=P[(i+1)%P.length];return s+LI(F,t=>[u+(x-u)*t,v+(y-v)*t],0,1)},0);
const rect=(F,a,b)=>loop(F,[0,0],[a,0],[a,b],[0,b]);
const circle=(F,R)=>LI(F,t=>[R*Math.cos(t),R*Math.sin(t)],0,2*Math.PI);
const curl=(F,x,y,h=1e-5)=>(F(x+h,y)[1]-F(x-h,y)[1])/(2*h)-(F(x,y+h)[0]-F(x,y-h)[0])/(2*h);
const PI=Math.PI;

/* the unit square walked counterclockwise; k = the side lit */
const square=(k,h=165)=>plot({x:[-1,2.4],y:[-.35,1.35],h,xt:[1],yt:[1],items:[...[[0,0,1,0],[1,0,1,1],[1,1,0,1],[0,1,0,0]].map(([a,b,c,d],i)=>['seg',a,b,c,d,i===k?'red':'blue']),['t',.5,.08,'→'],['t',1.12,.5,'↑'],['t',.5,.9,'←'],['t',-.12,.5,'↓']]});
/* a 2 by 2 block of small loops */
const cells=()=>plot({x:[-.6,2.6],y:[-.25,2.25],h:150,xt:[1,2],yt:[1,2],items:[...[0,1].flatMap(i=>[0,1].map(j=>['t',i+.5,j+.5,'↺'])),['seg',1,0,1,2,'dim'],['seg',0,1,2,1,'dim'],['seg',0,0,2,0,'red'],['seg',2,0,2,2,'red'],['seg',2,2,0,2,'red'],['seg',0,2,0,0,'red']]});

LESSON({id:'u53',min:40,
easy:{
goals:[['Find the curl of a field in the plane',''],['Turn a loop integral into an area integral',''],['Keep the direction rule and measure area from the edge','']],
idea:[
sc('why','Four sides or one area',[say('Yesterday a loop around a square meant four [[ulineint|line integrals]]. **Green’s theorem** swaps them for one [[udouble|double integral]] over the inside.'),{uses:[['Swirl','','Total turning of water in a pond.',''],['Area','','A tool traces the edge of a map and gets the area.',''],['Checks','','Two ways to one number catch mistakes.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** For a closed curve #C# walked **counterclockwise** (inside on your left): #∮_C P dx + Q dy = ∬_R (Q_x − P_y) dA#. See [[ugreen|Green’s theorem]].'),p('**Reason.** Around one tiny square the loop is about #(Q_x − P_y)# times its area. Shared sides cancel.'),p('**Tiny check.** #F = (−y, x)#, unit square: sides give #0 + 1 + 1 + 0 = 2#. And #Q_x − P_y = 2#, area 1.')]),
sc('book2','One full example',[p('**Question.** Find #∮_C (y^2 dx + 3x dy)# round the square #0 <= x <= 1#, #0 <= y <= 1#.'),p('**Here** #P = y^2#, #Q = 3x#, so #Q_x = 3# and #P_y = 2y#.'),p('**Area integral.** #∫_0^1 ∫_0^1 (3 − 2y) dy dx#.'),p('**Inner:** #3 − 1^2 = 2#. **Outer:** #∫_0^1 2 dx = 2#.')]),
sc('pic','Walk the four sides',[{pick:{v:0,o:[[0,['bottom','']],[1,['right','']],[2,['top','']],[3,['left','']]]},live:k=>({fig:square(k),say:[['Bottom: #y = 0#, so #F = (0, x)#. Moving right, no upward step: 0.','Right: #x = 1, F = (−y, 1)#. Moving up 1: work 1.','Top: #y = 1, F = (−1, x)#. Moving left 1: #(−1)(−1) = 1#.','Left: #x = 0, F = (−y, 0)#. Moving down, no sideways push: 0.'][k],'']})}]),
sc('curl','Curl: how much it turns',[say('#Q_x − P_y# is the [[ucurl|curl]]. #Q_x#: how fast the upward part grows as you go right. #P_y#: how fast the sideways part grows as you go up.'),walk('F = (x^2 y, x y^2)',[['Q_x = y^2','#y²# is frozen, and #x# becomes 1.'],['P_y = x^2','#x²# is frozen, and #y# becomes 1.'],['\\t{curl} = y^2 − x^2','Always #Q_x# first, then subtract #P_y#.']])]),
sc('cancel','Why the inside cancels',[{fig:()=>cells()},say('Each inner side is walked twice, once each way, so the two pieces add to 0. Only the red outer edge is left.')]),
sc('dir','Direction and area',[{vs:[{t:['counterclockwise',''],l:['∮ = +∬ \\t{curl}']},{t:['clockwise',''],l:['∮ = −∬ \\t{curl}']}]},say('Area from the edge: take #Q = x#, #P = 0#. The curl is 1, so #∮ x dy# is the area.')]),
sc('map','How it connects',[{map:[['ugreen','Today: edge equals inside',''],['ulineint','The edge side',''],['udouble','The inside side',''],['ucurl','What is added inside','']]}])],
steps:[
sc('s1','A rectangle',[walk('∮ (−2y dx + x dy), \\t{ 3 by 2 rectangle}',[['Q_x = 1, P_y = −2','Read #P = −2y# and #Q = x#, then take the crossed rates.'],['Q_x − P_y = 1 + 2 = 3','Subtracting a negative number is the same as adding it.'],['3 · 6 = 18','A constant curl times the area.']])]),
sc('s2','A circle',[walk('F = (−y, x), \\t{ circle of radius 3}',[['Q_x − P_y = 2','The curl is 1 minus #−1#, the same at every point.'],['∬ 2 dA = 2 · 9π','Area of the disc is #πr²#.'],['18π','Same as the line integral: push 3 times length #6π#.']])]),
sc('s3','A curl that changes',[walk('∮ (x^2 dy), 0 <= x <= 2, 0 <= y <= 1',[['Q_x = 2x, P_y = 0','Power rule: 2 comes down, #x²# becomes #x#.'],['∫_0^2 ∫_0^1 2x dy dx','Now the curl must be integrated.'],['∫_0^2 2x dx = 4','Integrate #2x# to get #x²#, which is 4 at #x = 2#.']])])],
drill:[
D('F = (3y, 7x), \\t{ find the curl}','#Q_x# first, then subtract #P_y#.',[['Q_x = 7','The second part #7x# grows by 7 for each step in #x#.'],['P_y = 3','The first part #3y# grows by 3 for each step in #y#.'],['7 − 3 = 4','Subtract #P_y# from #Q_x# to get the curl.']],
 H('The curl of #(P, Q)# is the #x# rate of the second part minus the #y# rate of the first part.','F = (y, 4x)',[['4 − 1','Take #Q_x = 4# and subtract #P_y = 1#.'],['3','That difference is the curl of this field.']],'Second part in #x# minus first part in #y#. Find it.','F = (2y, 9x)',['7','11','−7'],'#9 − 2 = 7#. The 11 adds. #−7# subtracts in the wrong order. Rule: curl #= Q_x − P_y#.'),()=>near(curl((x,y)=>[3*y,7*x],1,2),4)),
D('∮ (y dx + 4x dy), \\t{ square of side 2}','Constant curl times area.',[['\\t{curl }= 4 − 1 = 3','The curl is #Q_x# minus #P_y#, a constant here.'],['\\t{area }= 4','A square of side 2 covers 2 times 2 square units.'],['3 · 4 = 12','A constant curl times the area gives the loop.']],
 H('If the curl is the same number everywhere, the loop integral is that number times the area inside.','∮ x dy, \\t{ square of side 3}',[['\\t{curl }= 1','Here #Q = x# and #P = 0#, so #Q_x − P_y# is 1.'],['1 · 9 = 9','The curl times the area 3 by 3 gives the loop.']],'Curl times area. Find the loop.','∮ 2x dy, \\t{ square side 3}',['18','6','12'],'#2 · 9 = 18#. The 6 uses the side 3, not the area. The 12 uses the perimeter times 1. Rule: multiply by area.'),()=>near(rect((x,y)=>[y,4*x],2,2),12)),
D('∮ (5y dx + 2x dy), \\t{ clockwise, area 4}','Watch the direction.',[['\\t{curl }= 2 − 5 = −3','The curl is #Q_x = 2# minus #P_y = 5#.'],['\\t{counterclockwise}: −3 · 4 = −12','Green gives this value for the counterclockwise walk.'],['\\t{clockwise}: +12','Walking the other way flips the sign of the answer.']],
 H('Green is for counterclockwise. Walking the other way changes the sign of the answer.','∮ x dy, \\t{ clockwise, area 5}',[['\\t{ccw}: 5','The curl is 1, so the loop equals the area 5.'],['\\t{cw}: −5','Clockwise reverses every step, so the sign flips.']],'Flip the sign for clockwise. Find it.','∮ 3x dy, \\t{ clockwise, area 2}',['−6','6','−3'],'ccw is #3 · 2 = 6#, clockwise #−6#. The 6 ignores direction. #−3# leaves out the area. Rule: clockwise gives minus.'),()=>near(loop((x,y)=>[5*y,2*x],[0,0],[0,2],[2,2],[2,0]),12)),
D('∮ xy dy, 0 <= x <= 1, 0 <= y <= 2','Curl depends on #y#.',[['Q_x = y, P_y = 0','Here #Q = xy#, so its #x# rate is #y#.'],['∫_0^1 ∫_0^2 y dy dx','The curl is not constant, so integrate it over the region.'],['∫_0^1 2 dx = 2','The inner integral #y²/2# equals 2 at #y = 2#.']],
 H('When the curl holds a letter, do a real double integral of it.','∮ xy dy, \\t{ unit square}',[['\\t{curl }= y','Here #Q = xy# and #P = 0#, so the curl is #y#.'],['∫∫ y = \\frac{1}{2}','The average height #y# over the unit square is one half.']],'Integrate the curl over the unit square.','∮ x^2 dy, 0 <= x, y <= 1',['1','2','#\\frac{1}{3}#'],'Curl #2x#, average 1: 1. The 2 uses #x = 1# everywhere. The #1/3# integrates #x²# itself. Rule: integrate #Q_x − P_y#.'),()=>near(rect((x,y)=>[0,x*y],1,2),2))],
memo:{t:['Green’s theorem',''],cards:[['#∮ P dx + Q dy#',['equals ∬ curl over the inside','']],['#Q_x − P_y#',['curl in the plane','']],['Counterclockwise',['the plus direction','']],['#∮ x dy#',['area inside #C#','']]]},
mix:[
{v:[
qq('s1','Green on a rectangle','Find #∮ (x y dx + 5x dy)# round #0 <= x <= 2#, #0 <= y <= 1#, counterclockwise.',0,['8','Curl #5 − x#, and #∫_0^2 (5 − x) dx · 1 = 10 − 2#.'],[
['10','You kept only #Q_x = 5#: #5 · 2#. #P = xy# has #y# rate #x#, which must be subtracted. Over the region that is 2. Rule: curl #= Q_x − P_y#.'],
['12','You added #P_y#: #∫ (5 + x) = 10 + 2#. Green subtracts it. Rule: #Q_x# minus #P_y#.'],
['6','You put #x = 2# into #5 − x = 3# and times area 2. #x# runs from 0 to 2 with average 1, curl 4. Rule: integrate a changing curl.']],
()=>near(rect((x,y)=>[x*y,5*x],2,1),8),'∫_0^2 (5 − x) dx = 8',[['Q_x = 5, P_y = x','Differentiate #Q = 5x# in #x# and #P = xy# in #y#.'],['∫_0^2 ∫_0^1 (5 − x) dy dx','Put the curl inside the area integral over the rectangle.'],['10 − 2 = 8','The term 5 gives 10 and the term #x# gives 2.']]),
qq('s1','Green on a rectangle','Find #∮ (y^2 dx + x dy)# round #0 <= x <= 3#, #0 <= y <= 1#, counterclockwise.',2,['0','Curl #1 − 2y#, average 0 on #0 <= y <= 1#.'],[
['3','You kept only #Q_x = 1#, giving the area 3. #P = y²# changes with #y#, and #2y# averages 1. Rule: subtract #P_y#.'],
['6','You added: #∫∫ (1 + 2y) = 3 + 3#. Green subtracts #P_y#. Rule: #Q_x − P_y#.'],
['−3','You put #y = 1# everywhere: #1 − 2 = −1#, times 3. #y# runs from 0 to 1. Rule: integrate the curl over the region.']],
()=>near(rect((x,y)=>[y*y,x],3,1),0),'3 · ∫_0^1 (1 − 2y) dy = 0',[['Q_x = 1, P_y = 2y','Differentiate #Q = x# in #x# and #P = y²# in #y#.'],['∫_0^1 (1 − 2y) dy = 0','The integral of 1 is 1 and of #2y# is also 1.'],['0','The curl averages to zero, so the loop is zero.']])],
help:[H('Find #Q_x − P_y#, then integrate it over the region. If it is a number, multiply by the area.','∮ (y dx + 3x dy), \\t{ unit square}',[['\\t{curl }= 3 − 1','Take #Q_x = 3# and subtract #P_y = 1#.'],['2 · 1 = 2','The constant curl 2 is multiplied by the area 1.']],'Curl times area. Find it.','∮ (2y dx + 7x dy), \\t{ unit square}',['5','9','7'],'#7 − 2 = 5#. The 9 adds. The 7 drops #P_y = 2#. Rule: #Q_x − P_y#.')]},
{v:[
qq('s2','Green on a disc','Find #∮ (−3y dx + 3x dy)# on the circle of radius 2, counterclockwise.',3,['#24π#','Curl 6 times area #4π#.'],[
['#12π#','You kept only #Q_x = 3#. #P = −3y# gives #P_y = −3#, and #3 − (−3) = 6#. Rule: subtracting a negative adds.'],
['0','You did #3 − 3#, losing the sign of #P = −3y#. The field spins, so the loop is not 0. Rule: keep the sign in #P_y#.'],
['#6π#','You used area #π# for radius 1. Radius 2 has area #4π#. Rule: area #= πr²#.']],
()=>near(circle((x,y)=>[-3*y,3*x],2),24*PI),'6 · 4π = 24π',[['\\t{curl }= 3 − (−3) = 6','Here #Q_x = 3# and #P_y = −3#, so subtract with signs.'],['\\t{area }= 4π','A disc of radius 2 has area #π# times 2 squared.'],['24π','The constant curl 6 times the area #4π#.']]),
qq('s2','Green on a disc','Find #∮ (x dx + 4x dy)# on the circle of radius 3, counterclockwise.',1,['#36π#','Curl 4 times area #9π#.'],[
['#45π#','You added #P_x = 1# to the curl. #P# is #x#, and only its #y# rate counts: 0. Rule: curl #= Q_x − P_y#.'],
['#24π#','You used the length #6π# in place of the area #9π#. Green integrates over the inside. Rule: area #= πr²#.'],
['#12π#','You multiplied by #πr# with #r = 3#. Area is #πr² = 9π#. Rule: square the radius.']],
()=>near(circle((x,y)=>[x,4*x],3),36*PI),'4 · 9π = 36π',[['\\t{curl }= 4 − 0','#Q_x# is 4, and #P = x# does not change with #y#.'],['\\t{area }= 9π','A disc of radius 3 has area #π# times 3 squared.'],['36π','The constant curl 4 times the area #9π#.']])],
help:[H('On a disc of radius #r#, a constant curl #c# gives #c · πr²#.','F = (−y, x), r = 1',[['\\t{curl }= 2','The curl is 1 minus #−1# for this spinning field.'],['2π','Multiply the curl 2 by the disc area #π#.']],'Curl times disc area. Find it.','F = (0, x), r = 4',['#16π#','#8π#','#4π#'],'Curl 1, area #16π#. #8π# is the length. #4π# does not square #r#. Rule: #c# times #πr²#.')]}],
test:[
{v:[
qq('curl','Curl','Find the curl of #F = (x y, x^2)#.',2,['#x#','#Q = x²# gives #Q_x = 2x#, #P = xy# gives #P_y = x#: #2x − x = x#.'],[
['#3x#','You added #2x + x#. The curl subtracts: going up, a growing sideways part turns things the other way. Rule: #Q_x − P_y#.'],
['#−x#','You did #P_y − Q_x#. At #x = 1# that is #−1#, but the order is #Q_x# first: #2 − 1#. Rule: second part in #x# comes first.'],
['#y#','You took #P_x = y# and #Q_y = 0#: that measures spreading, not turning. Rule: curl uses the crossed rates #Q_x# and #P_y#.']],
()=>near(curl((x,y)=>[x*y,x*x],3,5),3)),
qq('curl','Curl','Find the curl of #F = (y^3, x y)#.',0,['#y − 3y^2#','#Q_x = y# and #P_y = 3y^2#.'],[
['#y + 3y^2#','You added. At #y = 1# that gives 4, but #Q_x − P_y = 1 − 3 = −2#. Rule: subtract #P_y#.'],
['#3y^2 − y#','You swapped the order: at #y = 1# it gives #+2# instead of #−2#. Rule: #Q_x − P_y#.'],
['#y − y^2#','You lowered the power but lost the 3. #(y³)′ = 3y²#, at #y = 2# it is 12. Rule: bring the power down.']],
()=>near(curl((x,y)=>[y**3,x*y],2,3),3-27))]},
{v:[
qq('book1','Green directly','#Q_x − P_y = 5# everywhere and #C# encloses area 6, counterclockwise. #∮ P dx + Q dy#?',1,['30','A constant curl times the area: #5 · 6 = 30#.'],[
['11','You added #5 + 6#. Each unit of area carries curl 5, so six of them carry 30. Rule: constant curl times area.'],
['−30','That is the clockwise walk. Counterclockwise keeps the plus sign. Rule: inside on the left is positive.'],
['#\\frac{6}{5}#','You divided. Doubling the curl must double the loop. Rule: multiply curl by area.']],
()=>near(loop((x,y)=>[0,5*x],[0,0],[3,0],[3,2],[0,2]),30)),
qq('book1','Green directly','#Q_x − P_y = 0# inside #C#, with #P, Q# smooth there. The loop integral is?',3,['0','The area integral of 0 is 0.'],[
['1','Nothing is added inside: every tiny square gives 0, so the total is 0, not 1. Rule: integral of 0 is 0.'],
[['the area',''],'That is the case curl #= 1#. With curl 0, a square of area 4 still gives #0 · 4 = 0#. Rule: multiply area by curl.'],
[['the length',''],'Length enters for push times distance. Here #F = (y, x)# has curl 0 and pushes cancel. Rule: use the curl over the area.']],
()=>near(rect((x,y)=>[y,x],2,2),0))]},
{v:[
qq('dir','Area from the edge','Which loop integral gives the area inside #C# (counterclockwise)?',0,['#∮ x dy#','Curl of #(0, x)# is 1.'],[
['#∮ y dx#','Its curl is #0 − 1 = −1#, so it gives minus the area: unit square gives #−1#. Rule: the curl must be #+1#.'],
['#∮ x dx#','#P = x# has #y# rate 0, so the curl is 0 and every loop gives 0. Rule: the letter of #d# must differ.'],
['#∮ (x dy + y dx)#','This is #∇(xy)#: curl #1 − 1 = 0#, so it gives 0, not 6 on a 2 by 3 rectangle. Rule: check #Q_x − P_y = 1#.']],
()=>near(rect((x,y)=>[0,x],2,3),6)),
qq('dir','Area from the edge','#∮_C x dy = 7# with #C# counterclockwise. What is #∮_C y dx#?',2,['−7','Curl #−1#, so minus the area 7.'],[
['7','You treated both the same. #y dx# has #P = y#, curl #= −P_y = −1#. Unit square: the top side gives #−1#. Rule: curl of #(y, 0)# is #−1#.'],
['0','That is their sum, #∮ d(xy)#. Each alone is not 0: they cancel. Rule: #∮ x dy = −∮ y dx#.'],
['−14','You doubled the area. The curl of #(y, 0)# is #−1#, not #−2#; #−2# belongs to #(y, −x)#. Rule: find the curl first.']],
()=>near(rect((x,y)=>[y,0],7,1),-7))]},
{v:[
qq('dir','Direction','Counterclockwise the loop gives 9. Clockwise gives?',1,['−9','Every step reverses, so 9 becomes #−9# and the two walks add to 0.'],[
['9','You kept the sign. Each step #dx, dy# flips when you walk back, so the total flips. Rule: clockwise = minus.'],
['#\\frac{1}{9}#','Reversing does not invert a number. A walk and its return add to #9 + (−9) = 0#. Rule: change only the sign.'],
['0','That is the two walks added together. One clockwise walk is #−9#. Rule: reverse means negative.']],
()=>near(loop((x,y)=>[0,9*x],[0,0],[0,1],[1,1],[1,0]),-9)),
qq('dir','Direction','#F = (−y, x)# clockwise round the circle of radius 1?',3,['#−2π#','Green gives #2π# counterclockwise; flip.'],[
['#2π#','That is counterclockwise. Clockwise you walk against the spin, work is negative. Rule: flip the sign.'],
['#−π#','You used curl 1. The curl is #1 − (−1) = 2#, area #π#. Rule: compute #Q_x − P_y#.'],
['0','The field pushes against you all the way, never helping, so it cannot cancel to 0. Rule: curl 2 means a nonzero loop.']],
()=>near(LI((x,y)=>[-y,x],t=>[Math.cos(t),-Math.sin(t)],0,2*PI),-2*PI))]}]},

hard:{
goals:[['State Green’s theorem with its conditions',''],['Prove it for a simple region',''],['Use it for areas and spot the hole trap','']],
idea:[
sc('hdef','The exact theorem',[say('#C# is a simple closed, piecewise smooth curve, counterclockwise, bounding #R#. #P# and #Q# have continuous partials on an open set containing #R#. Then #∮_C P dx + Q dy = ∬_R (Q_x − P_y) dA#.','Green'),p('**Simple** means it does not cross itself. With holes, add every boundary, inner ones walked clockwise.')],{easy:'book1'}),
sc('hproof','Why it is true',[p('Let #R# be #a <= x <= b#, #g_1(x) <= y <= g_2(x)#. Then #∬ P_y dA = ∫_a^b [P(x, g_2) − P(x, g_1)] dx#.'),p('On #C# the bottom goes right and the top goes left, so #∮ P dx = ∫_a^b [P(x, g_1) − P(x, g_2)] dx#. Hence #∮ P dx = −∬ P_y dA#. The same in #x# gives #∮ Q dy = ∬ Q_x dA#.')],{easy:'cancel'}),
sc('harea','Area formulas',[say('#A = ∮ x dy = −∮ y dx = \\frac{1}{2} ∮ (x dy − y dx)#.'),walk('x = a cos t, y = b sin t',[['x dy − y dx = ab dt','#x dy = ab cos² t dt# and #−y dx = ab sin² t dt#, and #cos² t + sin² t = 1#.'],['A = \\frac{1}{2} ∫_0^{2π} ab dt = πab','Half of #ab# over a full turn #2π# gives the ellipse area #πab#.']])],{easy:'dir'}),
sc('hhole','The hole trap',[say('#F = (\\frac{−y}{x^2 + y^2}, \\frac{x}{x^2 + y^2})# has curl 0 away from the origin, yet its loop on the unit circle is #2π#.'),p('#F# is not defined at #(0, 0)#, so Green does not apply to the disc. On a loop that does **not** surround the origin the integral is 0.')],{easy:'curl'})],
steps:[
sc('hs1','A triangle',[walk('∮ x y dy, \\t{ corners } (0, 0), (2, 0), (2, 2)',[['\\t{curl }= y','With #Q = xy# and #P = 0#, the curl is #Q_x = y#.'],['∫_0^2 ∫_0^x y dy dx','The triangle lies under #y = x#, for #x# from 0 to 2.'],['∫_0^2 \\frac{x^2}{2} dx = \\frac{4}{3}','The inner integral is #y²/2# taken up to #x#.']])]),
sc('hs2','Polar inside',[walk('∮ (−y^3 dx + x^3 dy), x^2 + y^2 = 1',[['\\t{curl }= 3x^2 + 3y^2','#Q_x# minus #P_y# is #3x²# minus a negative #3y²#.'],['= 3r^2','On the disc #x² + y²# equals #r²#, which suits polar coordinates.'],['∫_0^{2π} ∫_0^1 3r^2 · r dr dθ','A polar piece of area is #r dr dθ#, so add the factor #r#.'],['2π · \\frac{3}{4} = \\frac{3π}{2}','The #r# integral gives #3/4#, and the angle gives #2π#.']])])],
drill:[
D('∮ (x^2 y dy), [0, 2] × [0, 3]','#Q_x = 2xy#.',[['\\t{curl }= 2xy','Differentiate #Q = x²y# in #x#, and #y# stays fixed.'],['∫_0^2 2x dx · ∫_0^3 y dy','On a rectangle a product splits into two single integrals.'],['4 · \\frac{9}{2} = 18','Multiply the #x# part 4 by the #y# part #9/2#.']],
 H('Curl first, then the double integral. On a rectangle a product splits.','∮ x^2 y dy, \\t{ unit square}',[['\\t{curl }= 2xy','The #x# rate of #x²y# is #2xy#, and #P# is zero.'],['1 · \\frac{1}{2}','The #x# integral of #2x# is 1 and the #y# integral of #y# is #1/2#.']],'Integrate the curl over the unit square.','∮ x y^2 dy, \\t{ unit square}',['#\\frac{1}{3}#','1','#\\frac{1}{2}#'],'Curl #y²#, integral #1/3#. The 1 uses #y = 1# everywhere. The #1/2# integrates #y#. Rule: integrate #Q_x − P_y#.'),()=>near(rect((x,y)=>[0,x*x*y],2,3),18)),
D('\\t{Area of } \\frac{x^2}{9} + \\frac{y^2}{4} = 1','Ellipse area #πab#.',[['a = 3, b = 2','The half widths are the square roots of 9 and 4.'],['πab = 6π','An ellipse has area #π# times the two half widths.']],
 H('The ellipse #x²/a² + y²/b² = 1# has area #πab#, where #a# and #b# are the half widths.','\\frac{x^2}{25} + \\frac{y^2}{4} = 1',[['a = 5, b = 2','Take the square roots of 25 and 4 for the half widths.'],['10π','Multiply #π# by the half widths 5 and 2.']],'#π# times the half widths. Find it.','\\frac{x^2}{16} + y^2 = 1',['#4π#','#16π#','#8π#'],'#a = 4, b = 1#: #4π#. #16π# uses #a² = 16#, and #8π# doubles. Rule: take roots of the denominators.'),()=>near(LI((x,y)=>[0,x],t=>[3*Math.cos(t),2*Math.sin(t)],0,2*PI),6*PI)),
D('∮ (y dx − x dy), \\t{ circle radius 2}','Find the curl.',[['\\t{curl }= −1 − 1 = −2','Here #Q = −x# and #P = y#, so subtract #P_y# from #Q_x#.'],['−2 · 4π = −8π','The constant curl times the disc area of radius 2.']],
 H('#Q# is the term in front of #dy# and keeps its sign.','∮ (y dx − x dy), r = 1',[['\\t{curl }= −2','The #x# rate of #−x# is #−1#, minus the #y# rate 1.'],['−2π','The curl #−2# times the area #π# of the unit disc.']],'Curl times area. Find it.','∮ (2y dx − x dy), r = 1',['#−3π#','#−π#','#3π#'],'#−1 − 2 = −3#, times #π#. #−π# kept only #Q_x = −1# and forgot #P_y = 2#. #3π# loses the minus. Rule: #Q_x − P_y# with signs.'),()=>near(circle((x,y)=>[y,-x],2),-8*PI))],
teach:[
['What does Green’s theorem say?','','For a simple closed curve walked counterclockwise, the loop integral of #P dx + Q dy# equals the double integral of #Q_x − P_y# inside, when #P# and #Q# have continuous partials there. Example: #(−y, x)# on the unit circle gives #2π#. Trap: direction and smoothness.',''],
['Why is it true?','','Cut the region into tiny squares. Around each, the loop is about the curl times the area. Sides shared by two squares are walked in opposite directions and cancel, leaving the outer edge. Summing gives the theorem. Trap: a missing point breaks it.',''],
['How can an edge walk give an area?','','Choose a field with curl 1, such as #(0, x)#. Then Green says the loop of #x dy# is the area. Example: an ellipse gives #πab#. Surveying tools use this. Trap: clockwise gives minus the area.',''],
['Why does curl 0 not always mean loop 0?','','The field must be smooth on the whole inside. #(−y, x)/(x² + y²)# has curl 0 but blows up at the origin, and its loop there is #2π#. Trap: check for holes before using Green.','']],
mix:[
{v:[
qq('hs1','Triangle','Find #∮ (x y dy)# round the triangle #(0, 0)#, #(1, 0)#, #(1, 1)#, counterclockwise.',0,['#\\frac{1}{6}#','#∫_0^1 ∫_0^x y dy dx = \\frac{1}{6}#.'],[
['#\\frac{1}{2}#','You integrated #y# over the whole square. The triangle lies under #y = x#. Rule: the slanted side is the inner limit.'],
['#\\frac{1}{3}#','You forgot the half from #∫ y dy#, leaving #∫ x² = 1/3#. Rule: #∫ y dy = y²/2#.'],
['#\\frac{1}{4}#','You used strip length #x# times average height #½#. The average height of the strip is #x/2#. Rule: integrate inside from 0 to #x#.']],
()=>near(loop((x,y)=>[0,x*y],[0,0],[1,0],[1,1]),1/6),'\\frac{1}{6}',[['\\t{curl }= y','The second part #xy# has #x# rate #y#, and #P# is zero.'],['∫_0^x y dy = \\frac{x^2}{2}','First add along one upright strip from 0 to #x#.'],['∫_0^1 \\frac{x^2}{2} dx = \\frac{1}{6}','Then add the strips for #x# from 0 to 1.']]),
qq('hs1','Triangle','Find #∮ (x^2 dy)# round the triangle #(0, 0)#, #(3, 0)#, #(3, 3)#, counterclockwise.',2,['18','#∫_0^3 2x · x dx = 18#.'],[
['54','You used the square: #∫∫ 2x# over 3 by #3 = 27#, then doubled. The triangle has strip length #x#. Rule: inner limit #y = x#.'],
['27','That is the square, not the triangle. At #x = 1# the strip is 1 long, not 3. Rule: follow the region.'],
['9','You integrated #x²# over the strip, not the curl #2x#: #∫ x · x = 9#. Green uses #Q_x#. Rule: differentiate #Q# first.']],
()=>near(loop((x,y)=>[0,x*x],[0,0],[3,0],[3,3]),18),'∫_0^3 2x^2 dx = 18',[['\\t{curl }= 2x','The second part #x²# has #x# rate #2x#, and #P# is zero.'],['∫_0^x 2x dy = 2x^2','On one strip #2x# is fixed, and the strip has length #x#.'],['\\frac{2 · 27}{3} = 18','Integrate #2x²# to get #2x³/3# at #x = 3#.']])],
help:[H('Under #y = x# the inner limits are 0 and #x#.','∮ x dy, \\t{ triangle to } (2, 2)',[['∫_0^2 x dx','The curl is 1, so add the strip length #x#.'],['2','The integral #x²/2# at 2 is the area of the triangle.']],'Curl 1: find the area.','(0, 0), (4, 0), (4, 4)',['8','16','4'],'#4 · 4 ÷ 2 = 8#. The 16 is the square. The 4 is one side. Rule: the triangle is half.')]},
{v:[
qq('harea','Ellipse','Find #∮ (−y dx + x dy)# on #x = 3 cos t#, #y = 2 sin t#, #0 <= t <= 2π#.',3,['#12π#','Curl 2 times area #6π#.'],[
['#6π#','That is the area. The curl of #(−y, x)# is 2, so the loop is twice the area. Rule: curl times area.'],
['#18π#','You used #a = b = 3#: #2 · 9π#. The half widths are 3 and 2. Rule: ellipse area is #πab#.'],
['#10π#','You added #a + b# and doubled. Area is a product: #π · 3 · 2#. Rule: area #= πab#.']],
()=>near(LI((x,y)=>[-y,x],t=>[3*Math.cos(t),2*Math.sin(t)],0,2*PI),12*PI),'2 · 6π = 12π',[['\\t{curl }= 2','The field #(−y, x)# has curl 1 minus #−1#.'],['\\t{area }= 6π','Multiply #π# by the half widths 3 and 2.'],['12π','The curl 2 times the ellipse area #6π#.']]),
qq('harea','Ellipse','Find #∮ x dy# on #x = 5 cos t#, #y = sin t#, #0 <= t <= 2π#.',1,['#5π#','#∮ x dy# is the area, and the ellipse has half widths 5 and 1: #π · 5 · 1#.'],[
['#25π#','You used a circle of radius 5. The height is only 1. Rule: ellipse area is #πab#.'],
['#10π#','You doubled, as for #x dy − y dx#. #x dy# alone is already the area. Rule: curl of #(0, x)# is 1.'],
['#\\frac{5π}{2}#','You kept the #½# of the symmetric formula with only one term. #∮ x dy# needs no half. Rule: #½# goes with two terms.']],
()=>near(LI((x,y)=>[0,x],t=>[5*Math.cos(t),Math.sin(t)],0,2*PI),5*PI),'π · 5 · 1 = 5π',[['∮ x dy = \\t{area}','The curl of #(0, x)# is 1 everywhere inside.'],['a = 5, b = 1','Read the half widths from #x = 5 cos t# and #y = sin t#.'],['5π','The area #πab# is #π# times 5 times 1.']])],
help:[H('Find the curl, then times the ellipse area #πab#.','x = 2 cos t, y = sin t',[['\\t{area }= 2π','The ellipse has half widths 2 and 1, so area is #πab#.'],['∮ x dy = 2π','The curl of #(0, x)# is 1, so the loop is the area.']],'Area #πab#. Find #∮ x dy#.','x = 4 cos t, y = 3 sin t',['#12π#','#7π#','#24π#'],'#π · 4 · 3#. #7π# adds. #24π# doubles. Rule: curl 1 gives exactly the area.')]},
{v:[
qq('hhole','Hole trap','#F = (−y, x) ÷ (x^2 + y^2)#. Loop round the circle of radius 3, counterclockwise?',0,['#2π#','#F · r′ = 1# for every radius.'],[
['0','Green cannot be used: #F# has no value at the origin inside. On the circle #F · r′ = 1#. Rule: check the whole inside first.'],
['#6π#','That is the circumference. #F# has length #1/3# there, so push times length is #2π#. Rule: use #F# on the circle.'],
['#18π#','You used #(−y, x)# without the denominator: #9 · 2π#. Divide by #r² = 9#. Rule: keep the whole formula.']],
()=>near(circle((x,y)=>[-y/(x*x+y*y),x/(x*x+y*y)],3),2*PI),'∫_0^{2π} 1 dt = 2π',[['r′ = (−3 sin t, 3 cos t)','Differentiate the circle #(3 cos t, 3 sin t)# to get its velocity.'],['F · r′ = \\frac{9}{9} = 1','On the circle the denominator #x² + y²# equals 9.'],['2π','Adding a push of 1 over one turn of #t# gives #2π#.']]),
qq('hhole','Hole trap','Same #F = (−y, x) ÷ (x^2 + y^2)#, round a small circle centred at #(5, 0)# with radius 1?',2,['0','The disc runs from #x = 4# to 6, so Green applies and curl 0 gives 0.'],[
['#2π#','That needs the origin inside. Here the disc runs from #x = 4# to 6 and #F# is smooth on it. Rule: curl 0 and no hole gives 0.'],
['#π#','That is the disc area, but the curl to be integrated is 0, and #0 · π = 0#. Rule: multiply by the curl.'],
[['no answer',''],'#F# fails only at #(0, 0)#, which is not on or inside this circle. Rule: only points in the region matter.']],
()=>Math.abs(LI((x,y)=>[-y/(x*x+y*y),x/(x*x+y*y)],t=>[5+Math.cos(t),Math.sin(t)],0,2*PI))<1e-6,'∬ 0 dA = 0',[['\\t{origin outside}','#F# is smooth on the whole disc, so Green may be used.'],['\\t{curl }= 0','The curl vanishes at every point away from the origin.'],['0','The area integral of zero curl is zero.']])],
help:[H('Ask first: is the bad point inside the loop? If not, curl 0 gives 0.','(−y, x) ÷ r^2, \\t{ unit circle}',[['\\t{origin inside}','#F# has no value at the centre, so compute the loop directly.'],['2π','The push #F · r′# is 1 over one full turn.']],'Loop not around the origin, curl 0. Value?','\\t{circle at } (10, 10), r = 1',['0','2π','1'],'Green applies: 0. #2π# needs the origin inside. 1 is the push on the unit circle, not an area integral. Rule: locate the hole.')]}],
test:[
{v:[
qq('hs2','Curl then polar','Find #∮ (−y^3 dx + x^3 dy)# on the circle of radius 2.',3,['#24π#','#∫_0^{2π} ∫_0^2 3r^3 dr dθ#.'],[
['#48π#','You put #r = 2# everywhere: #3 · 4 = 12# times area #4π#. The curl is #3r²#, which varies. Rule: integrate it in polar.'],
['#8π#','You dropped the 3s and used curl #r^2#: #2π · 4 = 8π#. #(x^3)′ = 3x^2#, so the curl is #3r^2#. Rule: keep the 3 of the power rule.'],
['0','You did #3x² − 3y²#. #Q_x − P_y = 3x² − (−3y²)#. Rule: minus a negative adds.']],
()=>near(circle((x,y)=>[-(y**3),x**3],2),24*PI)),
qq('hs2','Curl then polar','Find #∮ (−x^2 y dx + x y^2 dy)# on the unit circle.',1,['#\\frac{π}{2}#','Curl #y^2 + x^2 = r^2#.'],[
['#π#','You used curl #= 1# on the edge, times area #π#. Inside, #r²# is smaller than 1. Rule: integrate the curl over the disc.'],
['0','You wrote #y² − x²#, losing the sign of #P = −x²y#. #P_y = −x²#. Rule: keep the sign in #P_y#.'],
['#\\frac{2π}{3}#','You integrated #r² dr# without the #r# of #dA#. It is #r³#, giving #1/4#. Rule: #dA = r dr dθ#.']],
()=>near(circle((x,y)=>[-x*x*y,x*y*y],1),PI/2))]},
{v:[
qq('hdef','Ring region','#Q_x − P_y = 1# between circles of radius 1 and 2. Outer loop ccw plus inner loop cw equals?',0,['#3π#','Curl 1 makes the loops equal the ring area: #4π − π = 3π#.'],[
['#5π#','You added the discs. The inner disc is a hole, so subtract it. Rule: area of ring = outer − inner.'],
['#4π#','You ignored the hole. The theorem covers only the region between. Rule: integrate over #R#, not the hole.'],
['#π#','You used #(2 − 1)² π#. Ring area is #π(R² − r²) = 3π#. Rule: square first, then subtract.']],
()=>near(circle((x,y)=>[0,x],2)-circle((x,y)=>[0,x],1),3*PI)),
qq('hdef','Ring region','Curl is 0 in a ring. The outer ccw loop is 7. What is the inner loop, also ccw?',2,['7','Green on the ring: outer minus inner is 0, so the inner loop is also 7.'],[
['0','There is a hole, so the inner loop need not be 0. Green on the ring gives outer − inner #= 0#. Rule: both loops matter.'],
['−7','That is the inner loop walked clockwise. Counterclockwise it equals the outer. Rule: with curl 0, equal loops.'],
[['unknown',''],'The ring has curl 0 and Green links the edges: outer − inner #= 0#, so it is known. Rule: apply Green to the ring.']],
()=>{const F=(x,y)=>[-7*y/(2*PI*(x*x+y*y)),7*x/(2*PI*(x*x+y*y))];return near(circle(F,2),7)&&near(circle(F,1),7)})]},
{v:[
qq('harea','Which formula','The area formula with both letters is?',3,['#\\frac{1}{2} ∮ (x dy − y dx)#','The curl of #(−y, x)# is 2, so half of the loop is the area.'],[
['#∮ (x dy − y dx)#','Its curl is 2, so this gives twice the area: unit square 2. Rule: divide by the curl.'],
['#\\frac{1}{2} ∮ (x dy + y dx)#','This is half of #∮ d(xy)#: curl 0, always 0. Rule: the two terms need a minus.'],
['#\\frac{1}{2} ∮ (x dx − y dy)#','Each term has curl 0, so every loop gives 0. Rule: mix the letters: #x# with #dy#.']],
()=>near(rect((x,y)=>[-y/2,x/2],2,3),6)),
qq('harea','Which formula','Using #A = −∮ y dx#, the area of #0 <= x <= 4#, #0 <= y <= 5# comes from which side?',1,[['top side',''],'On top #y = 5#, #x# goes 4 to 0: #−∮ = 20#.'],[
[['bottom side',''],'On the bottom #y = 0#, so #y dx = 0# and nothing comes from it. Rule: put the side’s #y# into #y dx#.'],
[['right side',''],'There #x# is fixed, so #dx = 0# and the side gives 0. Rule: #dx# needs sideways motion.'],
[['left side',''],'#x = 0# is fixed there, #dx = 0#, so it adds 0. Rule: only sides with changing #x# count.']],
()=>near(-LI((x,y)=>[y,0],t=>[4-4*t,5],0,1),20))]}]}
});
}
