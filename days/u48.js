/* University prep day 48. Polar coordinates: circles become simple limits, and dA = r dr dθ. */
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
/* Simpson's rule, and a sum in polar form: ∫ from t0 to t1 ∫ from 0 (or r0) to r1(θ) of f(x, y) r dr dθ */
const S1=(f,a,b,n=200)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const val=(c,t)=>typeof c==='function'?c(t):c;
const P=(f,r0,r1,t0,t1)=>S1(t=>S1(r=>f(r*Math.cos(t),r*Math.sin(t))*r,val(r0,t),val(r1,t)),t0,t1);
const near=(a,b)=>Math.abs(a-b)<1e-5*Math.max(1,Math.abs(b));
const PI=Math.PI, R=Math.sqrt, E=Math.exp, one=()=>1;

const arc=(r,k='red',a=-r,b=r)=>['f',x=>R(Math.max(0,r*r-x*x)),k,a,b];
/* one polar cell: between radii 1.7 and 2.4, angles 30° and 55° */
const cell=()=>{const c=t=>Math.cos(t*PI/180),s=t=>Math.sin(t*PI/180),ray=t=>['seg',0,0,2.8*c(t),2.8*s(t),'dim'];return plot({x:[-1,5],y:[-.3,2.8],h:200,xt:[1,2,3],yt:[1,2],items:[ray(30),ray(55),arc(1.7,'blue',.5,1.65),arc(2.4,'blue',.9,2.3),['seg',1.7*c(30),1.7*s(30),2.4*c(30),2.4*s(30),'red'],['seg',1.7*c(55),1.7*s(55),2.4*c(55),2.4*s(55),'red'],['t',3,1.6,'side Δr'],['t',2.7,2.4,'side r Δθ']]})};
/* quarter circle of radius r */
const quarter=(r,h=190)=>plot({x:[-1,5.2],y:[-.3,3.2],h,xt:[1,2,3],yt:[1,2,3],items:[arc(r,'red',0,r),['seg',0,0,r,0,'blue'],['seg',0,0,0,r,'blue'],['t',3.8,2.2,'r = '+r]]});

LESSON({id:'u48',min:40,
easy:{
goals:[['Name a point by distance and angle',''],['Use the area piece r dr dθ',''],['Find areas and volumes over discs','']],
idea:[
sc('why','Round things need round names',[say('A disc is awkward with x and y: the edges are square roots. With distance from the centre **r** and angle **θ**, a disc is just a box of limits.'),{uses:[['Antennas','','Signal strength around a tower.',''],['Pipes','','Flow through a round cross-section.',''],['Statistics','','The area under the bell curve.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** A point has [[upolar|polar coordinates]] #(r, θ)#: #x = r cos θ#, #y = r sin θ#, and #x^2 + y^2 = r^2#. θ is in [[radian|radians]].'),p('**Reason.** Drop a height to the x-axis: a right triangle with slant side r. Cosine gives the base and sine the height.'),p('**Tiny check.** #r = 2#, #θ = \\frac{π}{2}#: #x = 2 · 0 = 0#, #y = 2 · 1 = 2#. Straight up, 2 away.')]),
sc('book2','The area piece',[p('**Statement.** In polar coordinates #dA = r dr dθ#.'),p('**Reason.** A tiny cell is almost a rectangle. One side is Δr. The other is an arc of length #r Δθ#. So its area is about #r Δr Δθ#.'),p('**Worked check.** Disc of radius 2: #∫_0^{2π} ∫_0^2 r dr dθ = 2π · 2 = 4π#, which is #π · 2^2#.')]),
sc('cell','The picture of one cell',[{fig:cell},say('The blue sides are arcs, the red sides go straight out. Far from the centre the same angle covers a longer arc, so the cell is bigger: that is the factor r.')]),
sc('arc','Arc length grows with r',[{slide:{min:1,max:3,step:1,v:2,t:['Radius r','']},live:r=>({fig:quarter(r,180),math:'\\t{arc} = r · \\frac{π}{2} = '+['\\frac{π}{2}','π','\\frac{3π}{2}'][r-1],say:['A quarter turn at radius '+r+' is '+r+' times as long as at radius 1.','']})}]),
sc('limits','Common regions',[{table:[[['region',''],['r','r'],['θ','θ']],[['disc, radius a',''],'0 to a','#0 \\t{ to } 2π#'],[['upper half',''],'0 to a','#0 \\t{ to } π#'],[['quarter',''],'0 to a','#0 \\t{ to } \\frac{π}{2}#'],[['ring a to b',''],'a to b','#0 \\t{ to } 2π#']]},say('Also rewrite the function: #x^2 + y^2# becomes #r^2#.')]),
sc('mist','Do not forget r',[{vs:[{t:['r missing',''],l:['∫∫ 1 dr dθ','= 6π']},{t:['r included',''],l:['∫∫ r dr dθ','= 9π']}]},say('Disc of radius 3. The area is #π · 3^2 = 9π#. Without r you only get #3 · 2π = 6π#.')]),
sc('map','How it connects',[{map:[['upolar','Today: polar coordinates',''],['udouble','Double integrals',''],['circle','Circles and angles',''],['utriple','Next: three dimensions','']]}])],
steps:[
sc('s1','From x, y to r, θ',[walk('(x, y) = (1, \\sqrt{3})',[['r = \\sqrt{1 + 3} = 2','Distance from the centre, by Pythagoras.'],['cos θ = \\frac{1}{2}','Base over slant side.'],['θ = \\frac{π}{3}','The point is in the first quadrant, so this angle fits.']])]),
sc('s2','Over a disc',[walk('∬ (x^2 + y^2) dA, \\t{disc of radius } 2',[['= ∫_0^{2π} ∫_0^2 r^2 · r dr dθ','x² + y² is r², and dA brings one more r.'],['∫_0^2 r^3 dr = 4','The antiderivative of #r^3# is #r^4# over 4, which is 16 over 4.'],['∫_0^{2π} 4 dθ = 8π','The inner result does not depend on θ.']])]),
sc('s3','A quarter ring',[walk('\\t{area}, 1 <= r <= 3, 0 <= θ <= \\frac{π}{2}',[['∫_0^{π/2} ∫_1^3 r dr dθ','Height 1 gives area, with dA = r dr dθ.'],['∫_1^3 r dr = \\frac{9 − 1}{2} = 4','#r^2# over 2 at the outer radius minus its value at the inner radius.'],['4 · \\frac{π}{2} = 2π','Times the angle range.']])])],
drill:[
D('\\t{area of the upper half disc of radius } 3','Which θ values cover the upper half?',[['0 <= r <= 3, 0 <= θ <= π','The radius goes out to 3 and the angle turns half a circle.'],['∫_0^3 r dr = \\frac{9}{2}','This is the area swept per radian of angle.'],['\\frac{9}{2} · π = \\frac{9π}{2}','Multiply by the angle range of the upper half, which is π.']],
 H('Area = ∫ over θ ∫ over r of r dr dθ. The r-part is a²/2 for radius a.','∫_0^{2π} ∫_0^1 r dr dθ',[['∫_0^1 r dr = \\frac{1}{2}','#r^2# over 2 at the radius 1.'],['\\frac{1}{2} · 2π = π','The inner value one half is added over a full turn. Check: π · 1² = π.']],'Area of a half disc of radius 2?','\\t{area}',['#2π#','#4π#','#π#'],'2²/2 · π = 2π, half of the disc π · 2² = 4π. The 4π is the full disc: θ ran to 2π, not π. The π stops θ at π/2, a quarter. Rule: area = (a²/2) · angle.'),()=>near(P(one,0,3,0,PI),9*PI/2)),
D('r = 4, θ = \\frac{π}{6}: (x, y) = ?','x uses cosine, y uses sine.',[['x = 4 cos (π/6) = 2\\sqrt{3}','x uses cosine, and cos of 30 degrees is half the root of 3.'],['y = 4 sin (π/6) = 2','y uses sine, and sin of 30 degrees is one half.'],['(2\\sqrt{3}, 2)','Check: 12 + 4 = 16 = r².']],
 H('x = r cos θ and y = r sin θ. At θ = 0 the point is on the x-axis; at θ = π/2 it is on the y-axis.','r = 3, θ = π',[['x = 3 · (−1) = −3','The x value uses cos, and cos π = −1.'],['y = 0','The height y uses sin, and sin π = 0.']],'Where is r = 5, θ = π/2?','(x, y)',['(0, 5)','(5, 0)','(0, −5)'],'cos(π/2) = 0 and sin(π/2) = 1, so (0, 5), straight up. (5, 0) swaps sine and cosine: that point is at θ = 0. (0, −5) needs sin θ = −1, true at θ = 3π/2, pointing down. Rule: x = r cos θ, y = r sin θ.'),()=>near(4*Math.cos(PI/6),2*R(3))&&near(4*Math.sin(PI/6),2)),
D('∬ \\sqrt{x^2 + y^2} dA, \\t{unit disc}','Rewrite the root first.',[['\\sqrt{x^2 + y^2} = r','The root of #x^2# + #y^2# is the distance from the centre, which is r.'],['∫_0^1 r · r dr = \\frac{1}{3}','Extra r from dA.'],['\\frac{1}{3} · 2π = \\frac{2π}{3}','The inner value does not depend on θ, so multiply by 2π.']],
 H('Replace x² + y² by r², then multiply by the r from dA.','x^2 + y^2 = r^2',[['x^2 + y^2 = r^2','Pythagoras: the point is r from the centre.'],['\\sqrt{r^2} = r','r is a distance, never negative. Check (3, 4): the root of 25 is 5.']],'Write the integrand with dA: f = x² + y².','(x^2 + y^2) dA',['#r^3 dr dθ#','#r^2 dr dθ#','#r dr dθ#'],'f = r² times dA = r dr dθ gives #r^3 dr dθ#. The #r^2# forgets the r of dA: on the unit disc it gives 2π/3 instead of π/2. The r alone forgets f and gives just the area π. Rule: convert both f and dA.'),()=>near(P((x,y)=>R(x*x+y*y),0,1,0,2*PI),2*PI/3)),
D('\\t{area of the ring } 1 <= r <= 2','Outer disc minus inner disc.',[['∫_1^2 r dr = \\frac{3}{2}','#r^2# over 2 at 2 minus its value at 1 gives 3 over 2.'],['\\frac{3}{2} · 2π = 3π','Also 4π − π.']],
 H('For a ring the r limits are the inner and outer radius. Take the value at the outer one minus the inner one.','∫_2^3 r dr',[['\\frac{r^2}{2} \\t{ from } 2 \\t{ to } 3','The antiderivative of r is #r^2# over 2.'],['\\frac{9 − 4}{2} = \\frac{5}{2}','Value at the outer radius minus value at the inner one.']],'Area of the ring 3 ≤ r ≤ 5?','\\t{area}',['#16π#','#4π#','#25π#'],'25π − 9π = 16π. The 4π squares the width, π(5 − 3)²; but the ring 0 to 1 has area π and the ring 1 to 2 has 3π, so width alone fails. The 25π keeps the hole of 9π. Rule: π(b² − a²).'),()=>near(P(one,1,2,0,2*PI),3*PI))],
memo:{t:['Polar',''],cards:[['x, y',['#x = r cos θ#, #y = r sin θ#','']],['#x^2 + y^2#','#r^2#'],['#dA#','#r dr dθ#'],['Full disc',['#0 <= r <= a#, #0 <= θ <= 2π#','']]]},
mix:[
{v:[
qq('limits','Area in polar','Area of the quarter disc of radius 4?',2,['#4π#','#\\frac{16}{2} · \\frac{π}{2} = 4π#.'],[
['#2π#','You left out r and integrated 1 dr: 4 · π/2. A far cell is bigger than a near one; a quarter of π · 16 is 4π. Rule: dA = r dr dθ.'],
['#8π#','That is the half disc: θ ran to π. A quarter turn is π/2, giving 8 · π/2 = 4π. Rule: match θ to the picture.'],
['#16π#','That is the whole disc. Quarter disc means θ from 0 to π/2, a fourth of 2π: 16π ÷ 4 = 4π. Rule: check the angle range.']],
()=>near(P(one,0,4,0,PI/2),4*PI),'\\frac{16}{2} · \\frac{π}{2} = 4π',[['∫_0^4 r dr = 8','The antiderivative #r^2# over 2 at 4 is 16 over 2.'],['∫_0^{π/2} 8 dθ = 4π','The inner value 8 is the same for every angle in the quarter turn.']]),
qq('limits','Area in polar','Area of the ring #2 <= r <= 3#?',0,['#5π#','#\\frac{9 − 4}{2} · 2π = 5π#.'],[
['#2π#','You left out r: width 1 times 2π. The ring is π · 9 − π · 4 = 5π, since its cells lie at radius 2 to 3. Rule: keep the r in dA.'],
['#9π#','That is the whole disc of radius 3; the hole of area 4π was not removed. Rule: lower limit of r is the inner radius.'],
['#π#','You squared the width: π(3 − 2)². Compare radius 0 to 1 (area π) with 2 to 3 (bigger). Rule: π(b² − a²), not π(b − a)².']],
()=>near(P(one,2,3,0,2*PI),5*PI),'\\frac{9 − 4}{2} · 2π = 5π',[['∫_2^3 r dr = \\frac{5}{2}','#r^2# over 2 at 3 minus its value at 2 gives 5 over 2.'],['\\frac{5}{2} · 2π = 5π','The ring goes all the way round, so multiply by 2π.']])],
help:[H('For a disc or ring, area = (b² − a²)/2 times the angle. a and b are the inner and outer radius.','\\t{half disc, radius } 2',[['∫_0^2 r dr = \\frac{4}{2} = 2','The inner radius is 0, so only the outer radius term remains.'],['2 · π = 2π','The half disc turns θ from 0 to π. Check: half of π · 2² = 4π.']],'Area of a quarter disc of radius 2?','\\t{area}',['#π#','#2π#','#4π#'],'4/2 · π/2 = π, a fourth of π · 2² = 4π. The 2π lets θ run to π, the half disc. The 4π lets θ run to 2π, the whole disc. Rule: multiply by the angle swept.')]},
{v:[
qq('s2','Integral over a disc','Find #∬ (x^2 + y^2) dA# over the unit disc.',1,['#\\frac{π}{2}#','#∫ r^3 dr = \\frac{1}{4}#, times 2π.'],[
['#\\frac{2π}{3}#','You wrote r² dr without the r of dA: ⅓ · 2π. With f = 1 that habit gives 2π for the unit disc, not π. Rule: dA = r dr dθ.'],
['#π#','You used f = 1, the area of the disc. Inside the disc x² + y² is less than 1, so the value is below π. Rule: integrate f, not 1.'],
['#2π#','You wrote ∫ r³ dr as r⁴ = 1 without dividing by 4. (r⁴)′ = 4r³. Rule: divide by the new power.']],
()=>near(P((x,y)=>x*x+y*y,0,1,0,2*PI),PI/2),'\\frac{1}{4} · 2π = \\frac{π}{2}',[['r^2 · r = r^3','The function #r^2# is multiplied by the r that comes with dA.'],['∫_0^1 r^3 dr = \\frac{1}{4}','The antiderivative of #r^3# is #r^4# over 4, which is 1/4 at r = 1.'],['\\frac{1}{4} · 2π = \\frac{π}{2}','The disc needs a full turn, so multiply by 2π.']]),
qq('s2','Integral over a disc','Find #∬ \\sqrt{x^2 + y^2} dA# over the disc of radius 3.',3,['#18π#','#∫_0^3 r^2 dr = 9#, times 2π.'],[
['#9π#','You forgot the r of dA: ∫ r dr = 9/2, times 2π. The integrand r and the area factor r make r². Rule: dA = r dr dθ.'],
['#54π#','You wrote r³ = 27 without dividing by 3. (r³)′ = 3r², so ∫ r² = 9. Rule: divide by the new power.'],
['#27π#','You multiplied the edge value 3 by the area 9π. Most points are closer than 3, so the true value 18π is less. Rule: integrate, do not use the largest value.']],
()=>near(P((x,y)=>R(x*x+y*y),0,3,0,2*PI),18*PI),'9 · 2π = 18π',[['r · r = r^2','The function r is multiplied by the r that comes with dA.'],['∫_0^3 r^2 dr = 9','The antiderivative of #r^2# is #r^3# over 3, taken at 3.'],['9 · 2π = 18π','Nothing depends on θ, so multiply by the full turn 2π.']])],
help:[H('Change x² + y² to r², add the factor r from dA, integrate in r, then multiply by the angle.','∬ 1 dA, r <= 2',[['∫_0^2 r dr = 2','This is the inner integral in r, up to the radius 2.'],['2 · 2π = 4π','Multiply by the angle range of a full disc, 2π.']],'Over radius 2: ∫ r³ dr from 0 to 2?','∫_0^2 r^3 dr',['4','16','#\\frac{8}{3}#'],'2⁴/4 = 16/4 = 4. The 16 does not divide by 4: #(r^4)′ = 4r^3#, four times too big. The 8/3 integrates r² instead of r³. Rule: ∫ rⁿ = rⁿ⁺¹/(n + 1).')]}],
test:[
{v:[
qq('book1','Convert a point','The point #r = 2#, #θ = \\frac{π}{2}# is…',0,['(0, 2)','x = 2 cos(π/2) = 0 and y = 2 sin(π/2) = 2.'],[
['(2, 0)','You swapped sine and cosine. At θ = π/2 the ray points straight up, so x = r cos θ = 0. Rule: x goes with cosine.'],
['#(2, \\frac{π}{2})#','These are the polar numbers read as x and y. The pair (r, θ) must be converted: (r cos θ, r sin θ) = (0, 2). Rule: convert first.'],
['(0, −2)','This is θ = 3π/2, pointing down. A quarter turn counterclockwise from the positive x-axis points up. Rule: θ turns counterclockwise.']],
()=>near(2*Math.cos(PI/2),0)&&near(2*Math.sin(PI/2),2)),
qq('book1','Convert a point','The point #(3, 3)# in polar form is…',2,['#r = 3\\sqrt{2}, θ = \\frac{π}{4}#','r² = 18 and the angle is 45°.'],[
['#r = 6, θ = \\frac{π}{4}#','You added x + y. Distance uses Pythagoras: √(9 + 9) ≈ 4.24, shorter than the walk of 6. Rule: r = √(x² + y²).'],
['#r = 3, θ = \\frac{π}{4}#','r was taken as x alone. The point is 3 across and 3 up, so it is farther than 3. Rule: r² = x² + y².'],
['#r = 3\\sqrt{2}, θ = \\frac{π}{2}#','π/2 points straight up, where x = 0. Here tan θ = 3/3 = 1, so θ = π/4. Rule: tan θ = y/x, then check the quadrant.']],
()=>near(3*R(2)*Math.cos(PI/4),3)&&near(3*R(2)*Math.sin(PI/4),3))]},
{v:[
qq('book2','Area piece','In polar coordinates, #dx dy# becomes…',3,['#r dr dθ#','A cell has sides dr and r dθ.'],[
['#dr dθ#','The factor r is missing. Then a disc of radius 3 would get area 3 · 2π = 6π instead of 9π. Rule: dA = r dr dθ.'],
['#r^2 dr dθ#','One r too many: that is a length times a length times r. A disc of radius 3 would give 18π. Rule: the arc side is r dθ.'],
['#θ dr dθ#','The arc length is radius times angle, r Δθ. The angle θ only says where the cell is, not how long it is. Rule: dA = r dr dθ.']],
()=>near(P(one,0,3,0,2*PI),9*PI)),
qq('book2','Area piece','A polar cell has #r = 5#, #Δr = 0.1#, #Δθ = 0.2#. Area about…',1,['0.1','#r Δr Δθ = 5 · 0.1 · 0.2#.'],[
['0.02','You multiplied Δr · Δθ only. The arc side is r Δθ = 5 · 0.2 = 1, and 1 · 0.1 = 0.1. Rule: area ≈ r Δr Δθ.'],
['0.5','That is r · Δr, a side times a radius. The angle step 0.2 still counts. Rule: multiply all three.'],
['1','That is the arc side r Δθ alone. Area needs the other side Δr = 0.1 too: 1 · 0.1 = 0.1. Rule: two sides make an area.']],
()=>near(S1(r=>r*.2,4.95,5.05),.1))]},
{v:[
qq('limits','Set limits','Upper half of the disc of radius 2?',1,['#0 <= r <= 2, 0 <= θ <= π#','Out to 2, turning half way.'],[
['#0 <= r <= 2, 0 <= θ <= 2π#','This is the whole disc, area 4π. The upper half has area 2π, so θ stops at π. Rule: θ covers only the angles in the picture.'],
['#−2 <= r <= 2, 0 <= θ <= π#','r is a distance, never negative here. The left side comes from angles above π/2. Rule: 0 ≤ r.'],
['#0 <= r <= 4, 0 <= θ <= π#','4 is r², not the radius. The point (0, 3) would be inside, but it is 3 from the centre. Rule: r runs to the radius.']],
()=>near(P(one,0,2,0,PI),2*PI)),
qq('limits','Set limits','First quadrant part of the ring between radii 1 and 3?',3,['#1 <= r <= 3, 0 <= θ <= \\frac{π}{2}#','From radius 1 to 3, a quarter turn.'],[
['#1 <= r <= 3, 0 <= θ <= π#','θ up to π adds the second quadrant, where x is negative. A quadrant is a quarter turn. Rule: quadrant I is 0 to π/2.'],
['#1 <= r <= 9, 0 <= θ <= \\frac{π}{2}#','9 is the square of the outer radius. The point (5, 0) is outside the ring. Rule: r limits are radii, not squares.'],
['#0 <= r <= 3, 0 <= θ <= \\frac{π}{2}#','This keeps the hole: (0.5, 0) is inside radius 1. Rule: a ring starts r at the inner radius.']],
()=>near(P(one,1,3,0,PI/2),2*PI))]},
{v:[
qq('s3','Polar integral','Find #∫_0^π ∫_0^2 r · r dr dθ#.',0,['#\\frac{8π}{3}#','r · r = r², #∫_0^2 r^2 dr = 8/3#, times the angle range π.'],[
['#2π#','You integrated r only once: ∫ r dr = 2. The integrand is r · r = r². Rule: combine the powers before integrating.'],
['#8π#','You wrote r³ = 8 and did not divide by 3. (r³)′ = 3r². Rule: divide by the new power.'],
['#\\frac{16π}{3}#','You ran θ to 2π. The limits say π: 8/3 · π. Rule: use the θ limits given.']],
()=>near(S1(t=>S1(r=>r*r,0,2),0,PI),8*PI/3)),
qq('s3','Polar integral','Find #∫_0^{π/2} ∫_0^2 r^3 dr dθ#.',2,['#2π#','#∫_0^2 r^3 dr = 16/4 = 4#, times the angle range π/2.'],[
['#\\frac{4π}{3}#','You integrated r² instead of r³: 8/3 · π/2. The power in the question is already 3. Rule: add 1 to the power, divide by it.'],
['#8π#','You wrote r⁴ = 16 without dividing by 4: 16 · π/2. The r-part is 16/4 = 4. Rule: divide by the new power.'],
['4','The θ integral was skipped. The inner value 4 is for each angle; multiply by the angle range π/2. Rule: finish both integrals.']],
()=>near(S1(t=>S1(r=>r**3,0,2),0,PI/2),2*PI))]}]},

hard:{
goals:[['State the change to polar and why r appears',''],['Use circles that are not centred at the origin',''],['Compute the Gaussian integral','']],
idea:[
sc('hstmt','The theorem',[say('If R is #α <= θ <= β#, #h_1(θ) <= r <= h_2(θ)# (with #β − α <= 2π#, #h_1 >= 0#) and f is continuous, then #∬_R f dA = ∫_α^β ∫_{h_1}^{h_2} f(r cos θ, r sin θ) r dr dθ#.','Theorem'),{fig:cell},p('The exact cell between #r_1, r_2# has area #\\frac{r_2^2 − r_1^2}{2} Δθ = r Δr Δθ# with r the middle radius.')],{easy:'cell'}),
sc('hjac','r is a determinant',[p('The map #(r, θ) → (r cos θ, r sin θ)# has derivative matrix with rows #(cos θ, −r sin θ)# and #(sin θ, r cos θ)#.'),p('Its [[udet|determinant]] is #r cos^2 θ + r sin^2 θ = r#. That is the area stretch of a tiny piece.'),say('For any change of variables, #dA# picks up #|det|# of this matrix, the **Jacobian**.')],{easy:'book2'}),
sc('hcurves','Shifted circles',[p('#r = 2 cos θ# means #r^2 = 2r cos θ#, so #x^2 + y^2 = 2x#, that is #(x − 1)^2 + y^2 = 1#.'),say('It is drawn once for #−\\frac{π}{2} <= θ <= \\frac{π}{2}#. Likewise #r = 2 sin θ# is centred at (0, 1), drawn once for #0 <= θ <= π#.')],{easy:'limits'}),
sc('hgauss','The bell curve integral',[p('Let #I = ∫_{−∞}^{∞} e^{−x^2} dx#. Then #I^2 = ∬ e^{−(x^2 + y^2)} dA# over the whole plane.'),p('In polar form: #∫_0^{2π} ∫_0^∞ e^{−r^2} r dr dθ = 2π · \\frac{1}{2} = π#.'),say('So #I = \\sqrt{π}#. The factor r is what makes it solvable.')],{easy:'why'})],
steps:[
sc('hs1','A disc of radius R',[walk('∬ e^{−(x^2 + y^2)} dA, r <= R',[['∫_0^{2π} ∫_0^R e^{−r^2} r dr dθ','The extra r is half the rate of r².'],['∫_0^R r e^{−r^2} dr = \\frac{1 − e^{−R^2}}{2}','u = r², du = 2r dr.'],['= π(1 − e^{−R^2})','Times 2π. As R grows it tends to π.']])]),
sc('hs2','Area of r = 2 cos θ',[walk('∫_{−π/2}^{π/2} ∫_0^{2 cos θ} r dr dθ',[['∫_0^{2 cos θ} r dr = 2 cos^2 θ','(2 cos θ)² ÷ 2.'],['2 cos^2 θ = 1 + cos 2θ','Half-angle identity, so it can be integrated.'],['= π + 0 = π','A circle of radius 1: correct.']])]),
sc('hs3','Volume of a paraboloid cap',[walk('z = 4 − x^2 − y^2 \\t{ above } z = 0',[['4 − r^2 >= 0 → r <= 2','The floor is where the surface meets z = 0.'],['∫_0^2 (4 − r^2) r dr = 8 − 4 = 4','2r² and r⁴/4 at 2.'],['4 · 2π = 8π','Times the full turn.']])])],
drill:[
D('∬ e^{x^2 + y^2} dA, r <= 1','Which substitution does the extra r allow?',[['∫_0^{2π} ∫_0^1 e^{r^2} r dr dθ','Write #x^2# + #y^2# as #r^2# and dA as r dr dθ.'],['∫_0^1 r e^{r^2} dr = \\frac{e − 1}{2}','With u = #r^2# we get half of #e^u# from 0 to 1.'],['= π(e − 1)','The inner value is multiplied by the full turn 2π.']],
 H('When the inside is r², the factor r from dA is half of its rate, so u = r² works.','∫_0^2 r e^{r^2} dr',[['u = r^2, du = 2r dr','So r dr is half of du, and u runs from 0 to 4.'],['\\frac{e^4 − 1}{2}','Half of #e^u# from 0 to 4.']],'Find #∫_0^1 2r e^{r^2} dr#.','∫_0^1 2r e^{r^2} dr',['#e − 1#','#\\frac{e − 1}{2}#','#e#'],'2r is the full rate of r², so #e^1 − e^0 = e − 1#. The half is for r alone: #(e^{r^2}/2)′ = r e^{r^2}#, not 2r. The e forgets the bottom value #e^0 = 1#. Rule: ∫ u′ eᵘ = eᵘ.'),()=>near(P((x,y)=>E(x*x+y*y),0,1,0,2*PI),PI*(E(1)-1))),
D('\\t{area inside } r = 2 sin θ','Which angles draw it once?',[['0 <= θ <= π','sin θ must be at least 0.'],['∫_0^π 2 sin^2 θ dθ','The inner integral of r dr is #r^2# over 2 at the curve.'],['= π','Average of sin² is ½.']],
 H('The area inside r = g(θ) is ∫ g²/2 dθ over the angles that draw the curve once.','\\t{inside } r = 3',[['∫_0^3 r dr = \\frac{9}{2}','The inner integral is #r^2# over 2 at the curve r = 3.'],['∫_0^{2π} \\frac{9}{2} dθ = 9π','The same at every angle; check π · 3² = 9π.']],'Area inside r = 5?','∫_0^{2π} \\frac{25}{2} dθ',['#25π#','#10π#','#50π#'],'25/2 · 2π = 25π = π · 5². The 10π is the circumference 2π · 5, a length, not an area. The 50π drops the ½ of #r^2/2#. Rule: area = ∫ r²/2 dθ.'),()=>near(P(one,0,t=>2*Math.sin(t),0,PI),PI)),
D('\\t{volume under } z = 9 − x^2 − y^2, z >= 0','Where does it meet the floor?',[['r <= 3','The roof stays above the floor while 9 − r² ≥ 0, so up to r = 3.'],['∫_0^3 (9r − r^3) dr = \\frac{81}{4}','The antiderivative #9r^2/2# − #r^4/4# is taken at 3.'],['\\frac{81}{4} · 2π = \\frac{81π}{2}','The disc is complete, so multiply by 2π.']],
 H('For a surface z = g(r) above the floor, volume = 2π ∫ g(r) r dr up to where g = 0.','z = 1 − x^2 − y^2',[['1 − r^2 = 0 → r = 1','The roof meets the floor at r = 1.'],['∫_0^1 (r − r^3) dr = \\frac{1}{4}','Height times r. Times the full turn 2π this gives the volume π/2.']],'Where does z = 16 − r² meet z = 0?','16 − r^2 = 0',['r = 4','r = 16','r = 8'],'r² = 16, so r = 4: check 16 − 4² = 0. The 16 is r², not r: 16 − 16² is far below 0. The 8 halves 16, but 16 − 8² = −48. Rule: solve g(r) = 0 for r.'),()=>near(P((x,y)=>9-x*x-y*y,0,3,0,2*PI),81*PI/2))],
teach:[
['Why is there an extra r?','','A polar cell is bounded by two rays and two arcs. Its sides are Δr and r Δθ, so its area is about r Δr Δθ. The same angle gives a longer arc farther out. The determinant of the coordinate change is exactly r.',''],
['When should you use polar?','','When the region is a disc, ring or sector, or the function depends on x² + y². Example: e^{−(x² + y²)} over a disc becomes e^{−r²} r, which substitution solves.',''],
['How is ∫ e^{−x²} dx found?','','Square it to get a double integral of e^{−(x² + y²)} over the plane. In polar coordinates this is 2π times ∫ r e^{−r²} dr = ½, giving π. So the integral is √π. Trap: there is no elementary antiderivative.',''],
['How do you get limits for r = 2 cos θ?','','Multiply by r: r² = 2x, a circle centred (1, 0). The curve is traced once for θ from −π/2 to π/2, with r from 0 to 2 cos θ. Using 0 to 2π would count it twice.','']],
mix:[
{v:[
qq('hs1','Exponential in polar','Find #∬ e^{−r^2} dA# over the unit disc.',3,['#π(1 − \\frac{1}{e})#','#2π · \\frac{1 − e^{−1}}{2}#.'],[
['#π(\\frac{1}{e} − 1)#','The minus from u = −r² was lost. The integrand is positive, so the value cannot be negative, yet π(1/e − 1) ≈ −1.99. Rule: #(e^{−r^2})′ = −2r e^{−r^2}#.'],
['#2π(1 − \\frac{1}{e})#','The ½ from du = 2r dr is missing. A check: the value must be below the disc area π, but this is about 3.97. Rule: divide by the inside rate.'],
['#\\frac{π}{e}#','That is the edge value #e^{−1}# times the area π. Inside, the function is larger, 1 at the centre, so π/e ≈ 1.16 is too small; the true value is about 1.99. Rule: integrate over r.']],
()=>near(P((x,y)=>E(-x*x-y*y),0,1,0,2*PI),PI*(1-1/Math.E)),'π(1 − e^{−1})',[['∫_0^1 r e^{−r^2} dr = \\frac{1 − e^{−1}}{2}','With u = #r^2# we get half of minus #e^{−u}# from 0 to 1.'],['× 2π','The r result is the same in every direction, so multiply by 2π.'],['π(1 − \\frac{1}{e})','The one half and the 2π combine into π.']]),
qq('hs1','Log in polar','Find #∬ \\frac{1}{1 + r^2} dA# over the disc #r <= \\sqrt{3}#.',1,['#π ln 4#','With the r of dA: #∫_0^{\\sqrt{3}} \\frac{r}{1 + r^2} dr = \\frac{ln 4}{2}#, times 2π.'],[
['#2π ln 4#','The ½ is missing: the rate of 1 + r² is 2r, and we only have r. Rule: divide by the inside rate.'],
['#\\frac{ln 4}{2}#','You did the r integral but not the θ integral. ln 4/2 ≈ 0.69 is the share of one radian; a full turn has 2π radians: π ln 4 ≈ 4.36. Rule: a disc needs both integrals.'],
['#\\frac{2π^2}{3}#','You left out r and got arctan √3 = π/3. With dA = r dr dθ the integrand is r/(1 + r²), giving a log. Rule: keep the r.']],
()=>near(P((x,y)=>1/(1+x*x+y*y),0,R(3),0,2*PI),PI*Math.log(4)),'π ln 4',[['∫_0^{\\sqrt{3}} \\frac{r}{1 + r^2} dr = \\frac{ln 4}{2}','Top is half the bottom’s rate.'],['× 2π','The r result is the same in every direction, so multiply by 2π.'],['π ln 4','The one half and the 2π combine into π.']])],
help:[H('With r² inside, use u = r². The r from dA supplies half of du.','∫_0^1 \\frac{r}{1 + r^2} dr',[['u = 1 + r^2, du = 2r dr','r dr is half of du, and u runs from 1 to 2.'],['\\frac{1}{2}(ln 2 − ln 1) = \\frac{ln 2}{2}','Half of ln u between its two ends.']],'Find #∫_0^1 r e^{r^2} dr#.','∫_0^1 r e^{r^2} dr',['#\\frac{e − 1}{2}#','#e − 1#','#\\frac{e}{2}#'],'u = r², r dr = du/2, so (e − 1)/2. The e − 1 forgets the ½: #(e^{r^2})′ = 2r e^{r^2}#, twice the integrand. The e/2 forgets the bottom value #e^0/2# = ½. Rule: du = 2r dr.')]},
{v:[
qq('hs3','Volume in polar','Volume between #z = 1 − x^2 − y^2# and #z = 0#?',0,['#\\frac{π}{2}#','#2π · (\\frac{1}{2} − \\frac{1}{4})#.'],[
['#π#','That is the floor area. The height is below 1 except at the centre, so the volume is less than π. Rule: integrate the height.'],
['#\\frac{4π}{3}#','You left out r: ∫(1 − r²) dr = ⅔, times 2π. The result is bigger than the floor area times height 1, impossible. Rule: dA = r dr dθ.'],
['#\\frac{3π}{2}#','You added r³ instead of subtracting: ∫(r + r³) = ¾. The height 1 − r² times r is r − r³. Rule: distribute with the sign.']],
()=>near(P((x,y)=>1-x*x-y*y,0,1,0,2*PI),PI/2),'2π · \\frac{1}{4} = \\frac{π}{2}',[['r <= 1','The surface meets z = 0 where #r^2# = 1, giving the floor disc.'],['∫_0^1 (r − r^3) dr = \\frac{1}{4}','The height 1 − #r^2# times the r of dA gives r − #r^3#.'],['× 2π','The solid is round, so multiply by the full turn.']]),
qq('hs3','Volume in polar','Volume between #z = 4 − x^2 − y^2# and #z = 0#?',2,['#8π#','Height times r: #∫_0^2 (4r − r^3) dr = 8 − 4#, times 2π.'],[
['#4π#','That is the area of the floor disc r ≤ 2. Volume needs height: ∬(4 − r²) = 8π. Rule: integrate the height.'],
['#\\frac{32π}{3}#','You left out r: #∫_0^2 (4 − r^2) dr# = 16/3. With r it is ∫(4r − r³) = 4. Rule: dA = r dr dθ.'],
['#16π#','You took the top height 4 times the floor 4π, a cylinder. The roof falls to 0 at the rim: half of it. Rule: integrate, do not use the peak.']],
()=>near(P((x,y)=>4-x*x-y*y,0,2,0,2*PI),8*PI),'2π · 4 = 8π',[['r <= 2','The surface meets z = 0 where #r^2# = 4.'],['∫_0^2 (4r − r^3) dr = 4','The antiderivative #2r^2# − #r^4/4# at 2 is 8 − 4.'],['× 2π','The solid is round, so multiply by the full turn.']])],
help:[H('Volume = integral of the height times r, over r and θ. The floor edge is where the height is 0.','z = 2, r <= 1',[['∫_0^1 2r dr = 1','Height 2 times the r of dA, up to the radius 1.'],['2π · 1 = 2π','A cylinder of radius 1 and height 2 has volume 2π, so this agrees.']],'Cylinder z = 3, r ≤ 2. Volume?','∬ 3 dA',['#12π#','#6π#','#4π#'],'3 · π · 2² = 12π. The 6π uses the radius once, 3 · π · 2, but the floor area is π · 2² = 4π. The 4π is the floor alone, as if the height were 1. Rule: height × πr².')]},
{v:[
qq('hs2','Shifted circle','Area inside #r = 4 cos θ#?',1,['#4π#','r² = 4x gives #(x − 2)^2 + y^2 = 4#, radius 2: π · 2² = 4π.'],[
['#8π#','θ ran from 0 to 2π, which traces the circle twice: 8π = 2 · 4π. For π/2 < θ < 3π/2, 4 cos θ < 0 and the points repeat. Use −π/2 to π/2. Rule: count each curve once.'],
['8','You integrated r as ∫ 4 cos θ dθ, dropping the area factor. The inner integral is r²/2 = 8 cos² θ. Rule: dA = r dr dθ.'],
['#16π#','You took 4 as the radius. r² = 4x gives (x − 2)² + y² = 4, radius 2. Rule: 4 cos θ has diameter 4.']],
()=>near(P(one,0,t=>4*Math.cos(t),-PI/2,PI/2),4*PI),'π · 2^2 = 4π',[['∫_0^{4 cos θ} r dr = 8 cos^2 θ','The inner integral #r^2# over 2 is taken at r = 4 cos θ.'],['∫_{−π/2}^{π/2} 8 cos^2 θ dθ','The circle is drawn once between minus and plus a quarter turn.'],['= 8 · \\frac{π}{2} = 4π','Average of cos² is ½.']]),
qq('hs2','Shifted circle','Area inside #r = 6 sin θ#?',3,['#9π#','r² = 6y gives #x^2 + (y − 3)^2 = 9#, radius 3: π · 3² = 9π.'],[
['#18π#','θ from 0 to 2π draws the circle twice: 18π = 2 · 9π. After π, 6 sin θ < 0 and the points repeat. Use 0 to π. Rule: trace each curve once.'],
['12','You integrated 6 sin θ without r dr: #∫_0^π 6 sin θ dθ = 12#. The inner integral gives #r^2/2 = 18 sin^2 θ#. Rule: dA = r dr dθ.'],
['#36π#','6 was used as the radius. r² = 6y gives x² + (y − 3)² = 9. Rule: 6 is the diameter.']],
()=>near(P(one,0,t=>6*Math.sin(t),0,PI),9*PI),'π · 3^2 = 9π',[['∫_0^{6 sin θ} r dr = 18 sin^2 θ','The inner integral #r^2# over 2 is taken at r = 6 sin θ.'],['∫_0^π 18 sin^2 θ dθ','The circle is drawn once while θ goes from 0 to π.'],['= 18 · \\frac{π}{2} = 9π','Average of sin² is ½.']])],
help:[H('r = a cos θ is a circle of diameter a touching the origin, centred on the x-axis.','r = 2 cos θ',[['r^2 = 2r cos θ → x^2 + y^2 = 2x','Multiply by r, then use #r^2 = x^2 + y^2# and #r cos θ = x#.'],['(x − 1)^2 + y^2 = 1','Completing the square shows the centre (1, 0) and radius 1.']],'Radius of r = 10 cos θ?','r = 10 cos θ',['5','10','100'],'r² = 10x gives #(x − 5)^2 + y^2 = 25#: radius 5. The 10 is the diameter, from (0, 0) to (10, 0). The 100 squares 10 instead of halving it. Rule: radius is a/2.')]}],
test:[
{v:[
qq('hcurves','Limits for a circle','Disc #(x − 1)^2 + y^2 <= 1# in polar?',2,['#r <= 2 cos θ#, #|θ| <= \\frac{π}{2}#','x² + y² = 2x gives r = 2 cos θ.'],[
['#r <= 2 cos θ#, #0 <= θ <= 2π#','For π/2 < θ < 3π/2 the cosine is negative, and the circle is traced a second time. Rule: need r ≥ 0.'],
['#r <= 1#, #0 <= θ <= 2π#','This disc is centred at the origin. The point (2, 0) is in our disc but has r = 2. Rule: convert the whole equation.'],
['#r <= 2 sin θ#, #0 <= θ <= π#','That circle is centred at (0, 1). Ours is centred on the x-axis. Rule: cos for x-centres, sin for y-centres.']],
()=>near(P((x,y)=>x,0,t=>2*Math.cos(t),-PI/2,PI/2),PI)),
qq('hcurves','Limits for a circle','Disc #x^2 + (y − 2)^2 <= 4# in polar?',0,['#r <= 4 sin θ#, #0 <= θ <= π#','x² + y² = 4y gives r = 4 sin θ.'],[
['#r <= 4 sin θ#, #0 <= θ <= 2π#','Past π the sine is negative and the circle repeats. Rule: use the angles with r ≥ 0.'],
['#r <= 2#, #0 <= θ <= π#','A half disc at the origin. The point (0, 4) is in our disc but has r = 4. Rule: expand and convert.'],
['#r <= 4 cos θ#, #|θ| <= \\frac{π}{2}#','That disc is centred (2, 0), on the x-axis. Ours is centred (0, 2). Rule: y-centre uses sine.']],
()=>near(P((x,y)=>y,0,t=>4*Math.sin(t),0,PI),8*PI))]},
{v:[
qq('hjac','Jacobian','For #x = r cos θ#, #y = r sin θ#, the Jacobian determinant is…',3,['r','det = cos θ · r cos θ − (−r sin θ) · sin θ = r(cos² θ + sin² θ) = r.'],[
['1','You dropped the column factor r. The θ column is (−r sin θ, r cos θ), so the determinant is r. Rule: differentiate both variables.'],
['#r^2#','Only the θ column carries r, not both. At r = 3 the area stretch is 3, not 9. Rule: det = ad − bc.'],
['#cos θ#','That is one entry of the matrix. The determinant uses all four: cos θ · r cos θ + r sin θ · sin θ. Rule: det = ad − bc.']],
()=>{const r=3,t=.7,h=1e-5,X=(r,t)=>r*Math.cos(t),Y=(r,t)=>r*Math.sin(t),d=(F,i)=>i?(F(r,t+h)-F(r,t-h))/(2*h):(F(r+h,t)-F(r-h,t))/(2*h);return Math.abs(d(X,0)*d(Y,1)-d(X,1)*d(Y,0)-r)<1e-6}),
qq('hjac','Jacobian','If #x = 2u#, #y = 3v#, then #dx dy = k du dv#. k = ?',1,['6','A unit square becomes 2 by 3, so areas grow by det = 2 · 3 = 6.'],[
['5','You added the two stretches. A unit square becomes 2 wide and 3 tall, area 6. Rule: k = |det|, a product here.'],
['1','That ignores the change of size. A u-step of 1 moves x by 2. Rule: multiply by the Jacobian.'],
['36','You squared the determinant. The unit square becomes a 2 by 3 rectangle, area 6, not 36. Rule: k = |det|, used once.']],
()=>{const h=1e-5,X=(u,v)=>2*u,Y=(u,v)=>3*v,d=(F,i)=>i?(F(1,1+h)-F(1,1-h))/(2*h):(F(1+h,1)-F(1-h,1))/(2*h),J=d(X,0)*d(Y,1)-d(X,1)*d(Y,0);return Math.abs(J-6)<1e-6&&Math.abs(J-5)>.5&&Math.abs(J-36)>.5})]},
{v:[
qq('hs2','x over a sector','Find #∬ x dA# over the quarter disc #r <= 2#, first quadrant.',0,['#\\frac{8}{3}#','#∫ cos θ dθ · ∫ r^2 dr = 1 · \\frac{8}{3}#.'],[
['#\\frac{4π}{3}#','You dropped cos θ from x = r cos θ: 8/3 · π/2. On the y-axis, at θ = π/2, x = 0 but r = 2, so r is not x. Rule: convert the integrand too.'],
['2','Only one r: ∫ r dr = 2. The integrand r cos θ and dA give r². Rule: x brings one r, dA another.'],
['#\\frac{16}{3}#','θ ran from −π/2 to π/2, adding the fourth quadrant. Quadrant I is 0 to π/2. Rule: match θ to the region.']],
()=>near(P((x,y)=>x,0,2,0,PI/2),8/3)),
qq('hs2','y over a half disc','Find #∬ y dA# over the upper half disc #r <= 3#.',2,['18','#∫_0^π sin θ dθ · ∫_0^3 r^2 dr = 2 · 9#.'],[
['9','Only one r: ∫ r dr = 9/2, times 2. Rule: y = r sin θ and dA = r dr dθ give r².'],
['0','You used symmetry on the wrong variable. y is positive on the whole upper half. Odd cancels only when the region mirrors in that variable. Rule: check the region.'],
['#9π#','You replaced ∫ sin θ dθ by π. That integral from 0 to π is 2, not π. Rule: integrate the angle part too.']],
()=>near(P((x,y)=>y,0,3,0,PI),18))]}]}
});
}
