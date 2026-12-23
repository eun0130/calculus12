/* University prep day 50. Weekly test for week 10: double integrals, swapping the order, polar, triple integrals. */
{
const W=l=>l.map(([a,b])=>[a,b,'']);
/* qq: the right option goes to position ok, the three wrong ones fill the rest */
const qq=(see,skill,en,ok,right,wrong,chk,sol,steps)=>{const o=wrong.map(([v,w])=>[v,w,'']);o.splice(ok,0,[right[0],right[1],'']);return{see,skill:[skill,''],en,ko:'',ok,o,chk,...(sol?{sol}:{}),...(steps?{steps:W(steps)}:{})}};
const H=(say,q,steps,ask,cq,o,why)=>({say:[say,''],q,steps:W(steps),ck:{ask:[ask,''],q:cq,o:o.map(v=>/^#[^#]*#$/.test(v)?v.slice(1,-1):v),why:[why,'']}});
const sc=(id,t,b,more)=>({id,t:[t,''],b,...more});
const say=s=>({say:[s,'']});
/* Simpson's rule. I2: upright strips. J2: flat strips. P: polar. I3: three deep */
const S1=(f,a,b,n=200)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const val=(c,...t)=>typeof c==='function'?c(...t):c;
const I2=(f,a,b,c,d)=>S1(x=>S1(y=>f(x,y),val(c,x),val(d,x)),a,b);
const J2=(f,a,b,c,d)=>S1(y=>S1(x=>f(x,y),val(c,y),val(d,y)),a,b);
const P=(f,r0,r1,t0,t1)=>S1(t=>S1(r=>f(r*Math.cos(t),r*Math.sin(t))*r,val(r0,t),val(r1,t)),t0,t1);
const I3=(f,a,b,c,d,e,g)=>S1(x=>S1(y=>S1(z=>f(x,y,z),val(e,x,y),val(g,x,y),40),val(c,x),val(d,x),40),a,b,40);
const near=(a,b,t=2e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b));
const F=(x,y)=>1+x+3*x*y*y, R=Math.sqrt, E=Math.exp, L=Math.log, PI=Math.PI, one=()=>1;

const table={table:[[['day',''],['idea',''],['key','']],['46',['slice by slice',''],'#∫∫ f dy dx#'],['47',['draw, then swap',''],'#dx dy#'],['48',['round regions',''],'#r dr dθ#'],['49',['three deep',''],'#∭ f dV#']]};

LESSON({id:'u50',min:40,
easy:{
goals:[['Do double and triple integrals step by step',''],['Swap the order with a drawing',''],['Use r dr dθ on round regions','']],
idea:[
sc('week','The week on one page',[table,say('Inside first. Limits describe the region: draw it. Round region: use polar and keep the extra r. Three letters: three integrals.')]),
sc('mistakes','The 3 commonest mistakes',[{vs:[{t:['Signs swapped only',''],l:['∫_x^1 ∫_0^1']},{t:['Redraw the region',''],l:['∫_0^1 ∫_0^y']}]},{vs:[{t:['No r',''],l:['∫∫ dr dθ']},{t:['With r',''],l:['∫∫ r dr dθ']}]},{vs:[{t:['No dividing',''],l:['∫ y dy = y^2']},{t:['Divide',''],l:['∫ y dy = \\frac{y^2}{2}']}]}])],
mix:[
{v:[
qq('week','Iterated integral','Find #∫_0^1 ∫_0^2 4xy dy dx#.',1,['4','Inner #8x#, outer #4x^2# at 1 is 4.'],[
['2','You did ∫ 4x dx = 2 and skipped the y integral. The inner integral of y from 0 to 2 is 2, so the slice is 8x. Rule: inside first.'],
['8','You wrote ∫ 8x dx = 8x. It is 4x², since (4x²)′ = 8x. Rule: divide by the new power.'],
['16','You never halved: 4xy² = 16x, then 16x². ∫ t dt = t²/2 in both steps: 4. Rule: divide by the new power each time.']],
()=>near(I2((x,y)=>4*x*y,0,1,0,2),4),'∫_0^1 8x dx = 4',[['\\t{inner} = 4x · 2 = 8x','y²/2 at 2 is 2.'],['∫_0^1 8x dx = 4','The antiderivative of 8x is #4x^2#, which is 4 at x = 1.']]),
qq('week','Iterated integral','Find #∫_0^3 ∫_0^1 (2x + 1) dy dx#.',2,['12','Inner #2x + 1#, outer #9 + 3 = 12#.'],[
['10','You integrated 2x to x² but left the 1 as 1: 9 + 1. The 1 runs over x from 0 to 3 and gives 3. Rule: integrate every term.'],
['21','You wrote ∫ 2x dx = 2x² = 18. It is x², since (x²)′ = 2x. Rule: divide by the new power.'],
['7','You put x = 3 into 2x + 1 and did not integrate over x. The slices run from 1 at x = 0 to 7 at x = 3, average 4, over width 3: 12. Rule: finish both integrals.']],
()=>near(I2(x=>2*x+1,0,3,0,1),12),'9 + 3 = 12',[['\\t{inner} = 2x + 1','2x + 1 does not change with y, and the y length is 1.'],['∫_0^3 (2x + 1) dx = 12','The antiderivative x² + x at 3 is 9 + 3.']])],
help:[H('Do the inside integral with the other letter fixed, then the outside one.','∫_0^1 ∫_0^1 2x dy dx',[['\\t{inner} = 2x','2x does not change with y, and the y length is 1.'],['∫_0^1 2x dx = 1','The antiderivative of 2x is #x^2#, which is 1 at x = 1.']],'Find the value.','∫_0^2 ∫_0^1 2x dy dx',['4','2','8'],'Inner 2x, outer #x^2# at 2 = 4. The 2 integrates x instead of 2x: #∫_0^2 x dx = 2#. The 8 does not halve, #2x^2# at 2; but #(x^2)′ = 2x#. Rule: inside first, divide by the new power.')]},
{v:[
qq('mistakes','Swap a triangle','Which equals #∫_0^4 ∫_0^x f dy dx#?',0,['#∫_0^4 ∫_y^4 f dx dy#','At height y, x runs from the line to 4.'],[
['#∫_0^4 ∫_0^y f dx dy#','That is above y = x. The point (3, 1) is in the region, but 3 is not between 0 and 1. Rule: test a point.'],
['#∫_0^x ∫_0^4 f dx dy#','You only traded signs, so x stays outside. Try f = 1: inner 4, outer #∫_0^x 4 dy = 4x#, not the area 8. Outer limits are numbers. Rule: redraw first.'],
['#∫_0^4 ∫_0^4 f dx dy#','This is the square, area 16. The triangle has area 8. Rule: the slanted edge must appear.']],
()=>near(I2(F,0,4,0,x=>x),J2(F,0,4,y=>y,4)),'y <= x <= 4',[['0 <= y <= x <= 4','Turn the old limits into inequalities that describe the triangle.'],['y <= x <= 4','At height y the strip goes from the line x = y to x = 4.'],['0 <= y <= 4','The heights in the triangle run from the x-axis up to 4.']]),
qq('mistakes','Swap a triangle','Which equals #∫_0^2 ∫_y^2 f dx dy#?',3,['#∫_0^2 ∫_0^x f dy dx#','At x, y runs from 0 up to the line.'],[
['#∫_0^2 ∫_x^2 f dy dx#','That is above y = x. The point (1.5, 0.5) is in the region, yet 0.5 is below 1.5. Rule: test a point.'],
['#∫_y^2 ∫_0^2 f dy dx#','The letter limit stayed outside. Try f = 1: inner 2, outer #∫_y^2 2 dx = 4 − 2y#, still holding y, not the area 2. Rule: outer limits are numbers.'],
['#∫_0^2 ∫_0^2 f dy dx#','That is the whole square, area 4, but the triangle has area 2. Rule: the line must be a limit.']],
()=>near(J2(F,0,2,y=>y,2),I2(F,0,2,0,x=>x)),'0 <= y <= x',[['y <= x <= 2','Turn the old limits into inequalities that describe the triangle.'],['0 <= y <= x','At position x the strip goes from the x-axis up to the line.'],['0 <= x <= 2','The triangle reaches across from the origin to x = 2.']])],
help:[H('Draw the region, then lay the new strip across it. Its ends are the inner limits.','∫_0^1 ∫_0^x f dy dx',[['0 <= y <= x <= 1','The limits say y lies under the line y = x.'],['y <= x <= 1','At height y the strip goes from the line x = y to x = 1.']],'Under y = x, x up to 3. Flat strip: x from…','∫_0^3 ∫_0^x f dy dx',[['y to 3',''],['0 to y',''],['0 to 3','']],'It starts at the line x = y and ends at 3. Test (2, 1): under the line, and 1 ≤ 2 ≤ 3. 0 to y keeps x ≤ y, above the line, where (2, 1) fails. 0 to 3 is the whole square. Rule: read the ends of the strip.')]},
{v:[
qq('week','Half disc','Area of the upper half disc of radius 4?',1,['#8π#','#∫_0^4 r dr = 16/2 = 8#, times the half turn π.'],[
['#4π#','You left out r: ∫ dr = 4, times π. Half of π · 16 is 8π. Rule: dA = r dr dθ.'],
['#16π#','That is the whole disc: θ went to 2π. The upper half is 0 to π. Rule: match θ to the picture.'],
['#\\frac{64π}{3}#','You integrated r² instead of r. Area uses 1 times r dr. Rule: f = 1 gives only the r from dA.']],
()=>near(P(one,0,4,0,PI),8*PI),'8 · π = 8π',[['∫_0^4 r dr = 8','The antiderivative #r^2# over 2 at 4 is 16 over 2.'],['8 · π = 8π','The upper half turns through the angle π.']]),
qq('week','Half disc','Find #∬ (x^2 + y^2) dA# over the upper half disc of radius 2.',2,['#4π#','#∫_0^2 r^3 dr = 4#, times π.'],[
['#8π#','θ ran to 2π, the whole disc. The upper half stops at π. Rule: check the angle.'],
['#\\frac{8π}{3}#','You used r² dr, leaving out the r of dA. The integrand r² times r is r³. Rule: dA = r dr dθ.'],
['#16π#','You wrote r⁴ = 16 without dividing by 4. ∫ r³ = r⁴/4 = 4. Rule: divide by the new power.']],
()=>near(P((x,y)=>x*x+y*y,0,2,0,PI),4*PI),'4 · π = 4π',[['r^2 · r = r^3','The function #r^2# is multiplied by the r from dA.'],['∫_0^2 r^3 dr = 4','The antiderivative of #r^3# is #r^4# over 4, which is 16 over 4.'],['4π','The upper half turns through the angle π, so multiply by it.']])],
help:[H('Polar: replace x² + y² by r², multiply by r, integrate r then θ.','∬ 1 dA, r <= 1',[['∫_0^1 r dr = \\frac{1}{2}','f = 1, so only the r of dA is integrated.'],['\\frac{1}{2} · 2π = π','The inner value one half is added over a full turn.']],'Area of a disc of radius 5?','π r^2',['#25π#','#10π#','#5π#'],'#∫_0^5 r dr = 25/2#, times 2π: 25π. The 10π is the circumference 2π · 5, a length. The 5π does not square: radius 1 gives area π but radius 2 gives 4π, not 2π. Rule: area = πr².')]}],
test:[
{v:[
qq('week','Area by strips','Find #∫_0^2 ∫_0^{3x} 1 dy dx#.',0,['6','Strip length 3x: #∫_0^2 3x dx = 6#, a triangle 2 · 6 ÷ 2.'],[
['12','You used the rectangle 2 by 6. The top is the line y = 3x, a triangle: half of that. Rule: the curve is the inner limit.'],
['2','You dropped the 3: ∫ x dx = 2. The strip at x has length 3x. Rule: keep the whole limit.'],
['3','That is one strip length at x = 1. Strips must still be added over x. Rule: finish the outer integral.']],
()=>near(I2(one,0,2,0,x=>3*x),6)),
qq('week','Volume by strips','Find #∫_0^1 ∫_0^{x^2} 6 dy dx#.',3,['2','Height 6 times strip length #x^2#: #∫_0^1 6x^2 dx = 2#.'],[
['6','That is height 6 over the whole unit square. The floor is only under y = x². Rule: use the curve as a limit.'],
['3','You used the strip length x instead of x²: ∫ 6x = 3. Rule: put in the curve as written.'],
['#\\frac{1}{3}#','That is the floor area. The height 6 was left out: 6 · ⅓ = 2. Rule: integrate f.']],
()=>near(I2(()=>6,0,1,0,x=>x*x),2))]},
{v:[
qq('week','Average value','Average of #x + 2y# on #[0, 2] × [0, 2]#?',1,['3','#∬ (x + 2y) dA = 4 + 8 = 12#, divided by the area 4.'],[
['12','That is the integral. An average cannot pass the largest value, 2 + 4 = 6. Divide by the floor area 4: 12 ÷ 4 = 3. Rule: average = integral ÷ area.'],
['6','That is the value at the far corner (2, 2), the largest. The average is the centre value 3. Rule: integrate, then divide.'],
['#\\frac{3}{2}#','You divided 12 by 8. The floor area is 2 · 2 = 4. Rule: divide by area only.']],
()=>near(I2((x,y)=>x+2*y,0,2,0,2)/4,3)),
qq('week','Average value','Average of #y^2# on #[0, 1] × [0, 3]#?',2,['3','#∫_0^3 y^2 dy = 9#, times x length 1, divided by the area 3.'],[
['9','You stopped at the integral 9. y² reaches 9 only at y = 3, so it cannot average 9. Divide by the floor area 3: 9 ÷ 3 = 3. Rule: average = integral ÷ area.'],
['#\\frac{9}{2}#','You averaged the end values 0 and 9. That works for straight lines only; y² stays low longer. Rule: integrate.'],
['1','You divided 9 by 9, using y² at the end. Divide by the area 1 · 3. Rule: area of the floor.']],
()=>near(I2((x,y)=>y*y,0,1,0,3)/3,3))]},
{v:[
qq('mistakes','Swap to solve','Find #∫_0^3 ∫_y^3 e^{x^2} dx dy#.',2,['#\\frac{e^9 − 1}{2}#','Swapped: #∫_0^3 x e^{x^2} dx#.'],[
['#e^9 − 1#','The ½ is missing: #(e^{x^2})′ = 2x e^{x^2}#, twice the integrand #x e^{x^2}#. Rule: divide by the inside rate.'],
['#\\frac{e^9}{2}#','#e^0/2# = ½ was not subtracted at the bottom. An integral from 0 to 0 must be 0, and #e^0/2# is not. Rule: F(top) − F(bottom).'],
['#\\frac{e^6 − 1}{2}#','3² is 9, not 6. Rule: square means the number times itself.']],
()=>near(S1(x=>x*E(x*x),0,3,4000),(E(9)-1)/2,1e-5)),
qq('mistakes','Swap to solve','Find #∫_0^1 ∫_x^1 4 e^{y^2} dy dx#.',0,['#2e − 2#','Swapped: #∫_0^1 4y e^{y^2} dy#.'],[
['#4e − 4#','The ½ from du = 2y dy is missing: #(4e^{y^2})′ = 8y e^{y^2}#, twice the integrand #4y e^{y^2}#. Rule: divide by the inside rate.'],
['#e − 1#','You halved twice: 4y is twice the rate 2y, so the factor is 2, not 1. Rule: compare with the inside rate.'],
['#2e#','The lower value #2e^0 = 2# was dropped. At y = 0 the antiderivative #2e^{y^2}# is 2, not 0. Rule: F(1) − F(0).']],
()=>near(I2((x,y)=>4*E(y*y),0,1,x=>x,1),2*E(1)-2))]},
{v:[
qq('mistakes','Strip ends','Region #0 <= y <= x <= 1#. With #dy dx#, y runs…',3,['#0 <= y <= x#','From the x-axis to the line.'],[
['#x <= y <= 1#','That is above the line. The point (0.5, 0.2) is in the region, but 0.2 is below x = 0.5. Here y is at most x. Rule: read the inequality.'],
['#0 <= y <= 1#','That is the square. At x = 0.2, y = 0.5 is not allowed. Rule: the line is a limit.'],
['#0 <= x <= y#','These limits are for x, and on the wrong side: they say x ≤ y, but (0.5, 0.2) in the region has x > y. With dy dx the inner letter is y. Rule: inner limits are for the inner letter.']],
()=>near(I2(F,0,1,0,x=>x),J2(F,0,1,y=>y,1))),
qq('mistakes','Strip ends','Region #0 <= x <= 1#, #0 <= y <= x^3#. With #dx dy#, x runs…',1,['#\\root{3}{y} <= x <= 1#','y ≤ x³ means x ≥ ∛y.'],[
['#0 <= x <= \\root{3}{y}#','That is left of the curve, above it. At y = 0 the whole strip from 0 to 1 is in the region. Rule: test a height.'],
['#y^3 <= x <= 1#','You cubed instead of taking the cube root. y = x³ gives x = ∛y. Rule: undo the power.'],
['#0 <= x <= 1#','That is the box. (0.5, 0.5) has 0.5 > 0.125, so it is out. Rule: the curve must appear.']],
()=>near(I2(F,0,1,0,x=>x**3),J2(F,0,1,y=>Math.cbrt(y),1),5e-3))]},
{v:[
qq('week','Polar point','The point #(0, −3)# in polar form is…',0,['#r = 3, θ = \\frac{3π}{2}#','3 from the centre, pointing down.'],[
['#r = −3, θ = \\frac{π}{2}#','Here r is a distance, kept positive. Turn θ to point down instead: r = 3, θ = 3π/2 gives y = 3 sin(3π/2) = −3 directly. Rule: r ≥ 0.'],
['#r = 3, θ = \\frac{π}{2}#','π/2 points up, to (0, 3). Down is three quarter turns. Rule: check with r sin θ.'],
['#r = 9, θ = \\frac{3π}{2}#','9 is r². The distance is 3. Rule: r = √(x² + y²).']],
()=>near(3*Math.cos(3*PI/2),0)&&near(3*Math.sin(3*PI/2),-3)),
qq('week','Polar point','The point #r = 4, θ = \\frac{π}{3}# is…',2,['#(2, 2\\sqrt{3})#','4 cos 60° = 2 and 4 sin 60° = 2√3.'],[
['#(2\\sqrt{3}, 2)#','Sine and cosine were swapped. At 60° the ray is steep, so y is the larger one. Rule: x = r cos θ.'],
['#(4, \\frac{π}{3})#','These are the polar numbers themselves. Convert them: 4 cos(π/3) = 4 · ½ = 2 and 4 sin(π/3) = 2√3. Rule: (r cos θ, r sin θ).'],
['(2, 2)','y is 4 sin 60° = 2√3, not 2. Check 2² + 2² = 8, not 16. Rule: x² + y² = r².']],
()=>near(4*Math.cos(PI/3),2)&&near(4*Math.sin(PI/3),2*R(3)))]},
{v:[
qq('week','Polar integral','Find #∫_0^{2π} ∫_0^1 5r dr dθ#.',3,['#5π#','#∫_0^1 5r dr = 5/2#, times the full turn 2π.'],[
['#10π#','You did not halve: #∫_0^1 5r dr = 5/2#, not 5, since #(r^2/2)′ = r#. So 5 · 2π = 10π is twice too big. Rule: ∫ r = r²/2.'],
['#\\frac{5}{2}#','The θ integral was skipped. 5/2 is the share of one radian; the full turn has 2π: 5/2 · 2π = 5π. Rule: do both integrals.'],
['#\\frac{5π}{2}#','θ was taken to π: 5/2 · π = 5π/2. The limits say 2π, so 5/2 · 2π = 5π. Rule: use the given limits.']],
()=>near(S1(t=>S1(r=>5*r,0,1),0,2*PI),5*PI)),
qq('week','Polar integral','Find #∫_0^π ∫_0^3 r dr dθ#.',1,['#\\frac{9π}{2}#','#∫_0^3 r dr = 9/2#, times the angle range π.'],[
['#9π#','r² was not halved: 9 · π. But #(r^2/2)′ = r#, so #∫_0^3 r dr = 9/2#. Rule: divide by the new power.'],
['#3π#','That is ∫ 1 dr = 3 times π; the r was dropped. #∫_0^3 r dr = 9/2#, not 3. Rule: integrate r to r²/2.'],
['#\\frac{9}{2}#','The angle integral is missing: 9/2 is for one radian, and θ runs over π radians: 9/2 · π. Rule: finish both integrals.']],
()=>near(S1(t=>S1(r=>r,0,3),0,PI),9*PI/2))]},
{v:[
qq('week','Triple integral','Find #∫_0^2 ∫_0^2 ∫_0^2 z dz dy dx#.',2,['8','Inner 2, then times 2 and 2.'],[
['16','z² = 4 was not halved: 4 · 2 · 2 = 16. But #(z^2/2)′ = z#, so the inner value is 2, and 2 · 2 · 2 = 8. Rule: ∫ z = z²/2.'],
['2','That is the inner integral only. Two lengths of 2 remain: 2 · 2 · 2 = 8. Rule: all three integrals.'],
['4','You multiplied by one length only. The inner 2 is times 2 and times 2. Rule: every integral counts.']],
()=>near(I3((x,y,z)=>z,0,2,0,2,0,2),8)),
qq('week','Triple integral','Find #∫_0^1 ∫_0^3 ∫_0^y 2 dz dy dx#.',0,['9','Pole height y, value 2: #∫_0^3 2y dy = 9#, times x length 1.'],[
['18','You used z from 0 to 3, a box: 2 · 3 · 3 = 18. The top is z = y: at y = 1 the pole is 1 tall, not 3. Rule: keep the moving limit.'],
['6','You used a pole height of 1 everywhere: 2 · 3 = 6. The height is y: at y = 3 the pole is 3 tall, not 1. Rule: inner limit as written.'],
['#\\frac{9}{2}#','The value 2 was lost: that is the volume. 2 · 9/2 = 9. Rule: integrate f.']],
()=>near(I3(()=>2,0,1,0,3,0,(x,y)=>y),9))]}]},

hard:{
goals:[['Choose the order or coordinates that work',''],['Set limits for curved regions and solids',''],['Use the r and ρ² sin φ factors correctly','']],
idea:[
sc('hweek','The week on one page',[table,say('Fubini lets you choose the order. Polar: dA = r dr dθ. Cylindrical: r dz dr dθ. Spherical: ρ² sin φ dρ dφ dθ. Draw first.')],{easy:'week'}),
sc('hmist','The 3 commonest traps',[{vs:[{t:['Letter outside',''],l:['∫_0^x ∫_0^1']},{t:['Numbers outside',''],l:['∫_0^1 ∫_0^x']}]},{vs:[{t:['Traced twice',''],l:['r = 2 cos θ','0 <= θ <= 2π']},{t:['Once',''],l:['r = 2 cos θ','|θ| <= \\frac{π}{2}']}]},{vs:[{t:['No sine',''],l:['ρ^2 dρ dφ dθ']},{t:['With sine',''],l:['ρ^2 sin φ dρ dφ dθ']}]}],{easy:'mistakes'})],
mix:[
{v:[
qq('hweek','Between curves','Find #∬ xy dA# between #y = x^2# and #y = \\sqrt{x}#.',1,['#\\frac{1}{12}#','#∫_0^1 \\frac{x(x − x^4)}{2} dx#.'],[
['#\\frac{1}{6}#','The ½ from ∫ y dy is missing: ∫(x² − x⁵) = 1/6. Rule: ∫ y = y²/2.'],
['#\\frac{1}{4}#','That is over the whole unit square. At x = ¼ the strip runs only from y = 1/16 to y = ½, not 0 to 1. Rule: curves are the inner limits.'],
['#\\frac{1}{3}#','That is the area between the curves. The integrand xy is missing. Rule: integrate f.']],
()=>near(I2((x,y)=>x*y,0,1,x=>x*x,x=>R(x)),1/12),'\\frac{1}{2}(\\frac{1}{3} − \\frac{1}{6}) = \\frac{1}{12}',[['\\t{inner} = \\frac{x(x − x^4)}{2}','Top squared minus bottom squared.'],['∫_0^1 (x^2 − x^5) dx = \\frac{1}{6}','One third from #x^2# minus one sixth from #x^5#.'],['\\frac{1}{2} · \\frac{1}{6} = \\frac{1}{12}','The one half came from the inner integral of y.']]),
qq('hweek','Between curves','Find #∬ x dA# between #y = x# and #y = 4x − x^2#.',3,['#\\frac{27}{4}#','x times the strip length #(4x − x^2) − x#: #∫_0^3 x(3x − x^2) dx = 27/4#.'],[
['#\\frac{9}{2}#','That is the area of the region, without the integrand x. At x = 2 the strip is 2 long and the slice is 2 · 2 = 4, not 2. Rule: integrate f times strip length.'],
['#−\\frac{27}{4}#','You did bottom minus top. At x = 1 the top is 3, the bottom 1. Rule: upper curve minus lower.'],
['#\\frac{99}{4}#','You added the curves. The strip length is (4x − x²) − x = 3x − x². Rule: subtract the lower curve.']],
()=>near(I2(x=>x,0,3,x=>x,x=>4*x-x*x),27/4),'27 − \\frac{81}{4} = \\frac{27}{4}',[['x = 4x − x^2 → x = 0, 3','Setting the two curves equal gives where the region starts and ends.'],['x(3x − x^2)','The integrand x times the strip length, top minus bottom.'],['27 − \\frac{81}{4} = \\frac{27}{4}','The antiderivative #x^3# − #x^4/4# is taken at 3.']])],
help:[H('Find where the curves meet, take top minus bottom, then integrate.','y = x, y = x^2',[['x = x^2 → x = 0, 1','The curves meet at 0 and 1; between them the line is on top.'],['∫_0^1 (x − x^2) dx = \\frac{1}{6}','Top minus bottom, added over x: ½ − ⅓.']],'Area between y = 2x and y = x²?','∫_0^2 (2x − x^2) dx',['#\\frac{4}{3}#','#\\frac{20}{3}#','4'],'The curves meet at x = 0 and 2, and 4 − 8/3 = 4/3. The 20/3 adds the curves: at x = 1 the strip is 2 − 1 = 1, not 3. The 4 is the area under the line alone. Rule: top minus bottom.')]},
{v:[
qq('hweek','Swap and solve','Find #∫_0^8 ∫_{\\root{3}{y}}^2 e^{x^4} dx dy#.',0,['#\\frac{e^{16} − 1}{4}#','Swapped: #∫_0^2 x^3 e^{x^4} dx#.'],[
['#e^{16} − 1#','You lost the ¼: #(e^{x^4})′ = 4x^3 e^{x^4}#, four times the integrand #x^3 e^{x^4}#. Rule: divide by the inside rate.'],
['#\\frac{e^{16}}{4}#','The value at 0, #e^0/4# = ¼, was not subtracted. An integral from 0 to 0 must be 0. Rule: F(top) − F(bottom).'],
['#\\frac{e^8 − 1}{4}#','2⁴ is 16, not 8. Rule: the power repeats the factor, 2 · 2 · 2 · 2.']],
()=>near(S1(x=>x**3*E(x**4),0,2,6000),(E(16)-1)/4,1e-5),'\\frac{e^{16} − 1}{4}',[['0 <= y <= x^3, 0 <= x <= 2','Read the old limits as a region and solve the curve for x.'],['∫_0^2 x^3 e^{x^4} dx','The integrand has no y, so multiply it by the strip length #x^3#.'],['\\frac{e^{16} − 1}{4}','With u = #x^4# we have du = #4x^3# dx.']]),
qq('hweek','Swap and solve','Find #∫_0^1 ∫_x^1 \\frac{x}{1 + y^3} dy dx#.',2,['#\\frac{ln 2}{6}#','Swapped: #∫_0^1 \\frac{y^2}{2(1 + y^3)} dy#.'],[
['#\\frac{ln 2}{3}#','The ½ from ∫ x dx = x²/2 is missing: at y = 1 the strip gives #∫_0^1 x dx = 1/2#, not 1. Rule: divide by the new power.'],
['#\\frac{ln 2}{2}#','The ⅓ is missing: y² is one third of the rate #(1 + y^3)′ = 3y^2#, so #∫_0^1 \\frac{y^2}{1 + y^3} dy = \\frac{ln 2}{3}#, and half of it is ln 2/6. Rule: match the top to the bottom’s rate.'],
['#ln 2#','Both factors are missing: ½ from #∫_0^y x dx = y^2/2# and ⅓ because #(1 + y^3)′ = 3y^2#. So ln 2 is six times too big. Rule: carry every constant.']],
()=>near(I2((x,y)=>x/(1+y**3),0,1,x=>x,1),L(2)/6),'\\frac{ln 2}{6}',[['0 <= x <= y','The same triangle, with x running from the y-axis to the line.'],['∫_0^y x dx = \\frac{y^2}{2}','x is integrated while y stays fixed.'],['\\frac{1}{2} · \\frac{ln 2}{3} = \\frac{ln 2}{6}','The one half from x meets the one third from the y substitution.']])],
help:[H('If the inner integral is stuck, swap. The new strip length gives the factor substitution needs.','∫_0^1 \\frac{y^2}{1 + y^3} dy',[['(1 + y^3)′ = 3y^2','The top y² is one third of the bottom’s rate.'],['\\frac{1}{3}(ln 2 − ln 1) = \\frac{ln 2}{3}','A third of ln of the bottom, at 1 minus at 0.']],'Find the value.','∫_0^1 x^3 e^{x^4} dx',['#\\frac{e − 1}{4}#','#e − 1#','#\\frac{e}{4}#'],'#(e^{x^4})′ = 4x^3 e^{x^4}#, so the value is (e − 1)/4. The e − 1 skips the ¼, four times too big. The e/4 forgets the bottom value #e^0/4# = ¼. Rule: divide by the inside rate.')]},
{v:[
qq('hweek','Between surfaces','Volume between #z = r^2# and #z = 2 − r^2#?',2,['π','#2π ∫_0^1 (2 − 2r^2) r dr#.'],[
['#2π#','That is the cylinder r ≤ 1, height 2. Both bowls cut space away. Rule: height is top minus bottom.'],
['#\\frac{8π}{3}#','The r of dV is missing: ∫(2 − 2r²) = 4/3. Rule: dV = r dz dr dθ.'],
['#\\frac{π}{2}#','That is the part under z = 1 only, using 1 − r² as height. The height is 2 − 2r². Rule: subtract the two surfaces.']],
()=>near(2*PI*S1(r=>(2-2*r*r)*r,0,1),PI),'2π · \\frac{1}{2} = π',[['r^2 = 2 − r^2 → r = 1','The two surfaces meet at r = 1, which bounds the floor.'],['∫_0^1 (2r − 2r^3) dr = \\frac{1}{2}','Pole height 2 − #2r^2# times the r of dV.'],['× 2π = π','The solid is round, so multiply by the full turn.']]),
qq('hweek','xy in polar','Find #∬ xy dA# over #r <= 2#, first quadrant.',0,['2','#∫ cos θ sin θ dθ · ∫ r^3 dr = \\frac{1}{2} · 4#.'],[
['#2π#','You dropped cos θ sin θ from xy, leaving 4 · π/2 = 2π. On the y-axis x = 0, so xy = 0 there, yet r² is not 0. Rule: convert the whole integrand.'],
['4','The angle integral of sin θ cos θ is ½, not 1: sin² θ/2. Rule: substitute u = sin θ.'],
['#\\frac{4}{3}#','Only r² was integrated: the r of dA is missing. Rule: xy gives r², dA another r.']],
()=>near(P((x,y)=>x*y,0,2,0,PI/2),2),'\\frac{1}{2} · 4 = 2',[['xy = r^2 cos θ sin θ','x is r cos θ and y is r sin θ.'],['∫_0^2 r^3 dr = 4','The #r^2# from xy and the r from dA make #r^3#.'],['4 · \\frac{1}{2} = 2','The angle integral of cos θ sin θ is one half.']])],
help:[H('Convert f and dA, then separate the r part from the θ part.','∫_0^{π/2} sin θ cos θ dθ',[['u = sin θ, du = cos θ dθ','u runs from sin 0 = 0 to sin(π/2) = 1.'],['∫_0^1 u du = \\frac{1}{2}','The antiderivative #u^2/2# at 1.']],'Find #∫_0^1 r^3 dr#.','∫_0^1 r^3 dr',['#\\frac{1}{4}#','1','#\\frac{1}{3}#'],'#r^4/4# at 1 is 1/4. The 1 does not divide by 4: #(r^4)′ = 4r^3#, four times too big. The 1/3 integrates r² instead of r³. Rule: ∫ rⁿ = rⁿ⁺¹/(n + 1).')]}],
test:[
{v:[
qq('hweek','Symmetry','Find #∬ y sin x dA# on #[−π, π] × [0, 1]#.',1,['0','sin x is odd and x runs symmetrically.'],[
['2','You counted |sin x|. The left half is negative and cancels the right. Rule: keep the sign.'],
['#2π#','That is the area of the region, 2π · 1, the integral of 1. The height y sin x is negative for x < 0 and cancels the right half. Rule: integrate f.'],
['1','Only x from 0 to π was used: 2 · ½ = 1. The other half gives −1. Rule: use both limits.']],
()=>near(I2((x,y)=>y*Math.sin(x),-PI,PI,0,1),0)),
qq('hweek','Symmetry','Find #∬ (x + 3) dA# over the disc #r <= 2#.',3,['#12π#','x cancels; 3 · 4π remains.'],[
['0','Only the x term cancels: x is 1 at (1, 0) and −1 at (−1, 0). The 3 stays: 3 · 4π = 12π. Rule: symmetry works term by term.'],
['3','3 is the average value, not the integral. Multiply by the area 4π. Rule: integral = average × area.'],
['#4π#','That is the area. The constant 3 is missing. Rule: ∬ c = c × area.']],
()=>near(P((x,y)=>x+3,0,2,0,2*PI),12*PI))]},
{v:[
qq('hmist','Split region','Area bounded by #y = x^2#, #y = 2 − x#, #y = 0#, #x >= 0#?',2,['#\\frac{5}{6}#','#∫_0^1 (2 − y − \\sqrt{y}) dy#.'],[
['#\\frac{7}{6}#','That is above the parabola, under the line. Ours has the x-axis as floor: (0.5, 0.1) is in ours, below the parabola height 0.25. Rule: draw all the edges.'],
['#\\frac{1}{3}#','Only the part under the parabola, up to x = 1. The piece under the line from 1 to 2 adds ½. Rule: split at the corner.'],
['2','That is the whole triangle under the line. The parabola cuts part off: at x = ½ the region is only ¼ tall, not 1.5. Rule: use every edge.']],
()=>near(J2(one,0,1,y=>R(y),y=>2-y),5/6,5e-3)),
qq('hmist','Split region','Area bounded by #y = \\sqrt{x}#, #y = 2 − x#, #y = 0#?',0,['#\\frac{7}{6}#','#∫_0^1 (2 − y − y^2) dy#.'],[
['#\\frac{5}{6}#','That is the region above the root curve, under the line. Ours rests on y = 0: (1, 0.5) is in ours, under the root height √1 = 1. Rule: draw all the edges.'],
['#\\frac{2}{3}#','Only the part under the root, up to x = 1. Add the triangle ½. Rule: split at the corner.'],
['2','That is the whole triangle under the line. At x = ¼ our region is only √¼ = ½ tall, not 1.75. Rule: the curve cuts part off.']],
()=>near(J2(one,0,1,y=>y*y,y=>2-y),7/6))]},
{v:[
qq('hmist','Swap and solve','Find #∫_0^{π/2} ∫_x^{π/2} \\frac{sin y}{y} dy dx#.',3,['1','Swapped: #∫_0^{π/2} sin y dy#.'],[
['−1','Sign lost: ∫ sin = −cos, so −cos(π/2) + cos 0 = 0 + 1 = 1. The integrand sin y is positive here, so the answer cannot be −1. Rule: (−cos)′ = sin.'],
['#\\frac{π}{2}#','You used 1 as the integrand after the swap: #∫_0^{π/2} 1 dy = π/2#. The strip length y times sin y / y leaves sin y, and #∫_0^{π/2} sin y dy = 1#. Rule: strip length y cancels the y below.'],
['0','You took cos(π/2) as the answer and dropped cos 0 = 1. Rule: F(top) − F(bottom).']],
()=>near(I2((x,y)=>y?Math.sin(y)/y:1,0,PI/2,x=>x,PI/2),1)),
qq('hmist','Swap and solve','Find #∫_0^4 ∫_{\\sqrt{x}}^2 \\sqrt{1 + y^3} dy dx#.',1,['#\\frac{52}{9}#','Swapped: #∫_0^2 y^2 \\sqrt{1 + y^3} dy#.'],[
['#\\frac{52}{3}#','The ⅓ from du = 3y² dy is missing: ⅔ · 26 = 52/3, three times 52/9. Rule: divide by the inside rate.'],
['#\\frac{26}{3}#','You divided by 3 but forgot #∫ \\sqrt{u} du = \\frac{2}{3} u^{3/2}#: ⅓ · 26 = 26/3. Check #(u^{3/2})′ = \\frac{3}{2} \\sqrt{u}#. Rule: divide by the new power 3/2.'],
['6','The lower value was dropped: at y = 0, u = 1, so subtract 2/9. Rule: F(2) − F(0).']],
()=>near(I2((x,y)=>R(1+y**3),0,4,x=>R(x),2),52/9))]},
{v:[
qq('hmist','Cardioid','Area inside #r = 1 + cos θ#?',0,['#\\frac{3π}{2}#','#∫_0^{2π} \\frac{(1 + cos θ)^2}{2} dθ#.'],[
['#2π#','You integrated r = 1 + cos θ itself: ∫(1 + cos θ) dθ = 2π. Area needs the inner #∫ r dr = r^2/2#; the unit circle would get 2π, not π. Rule: dA = r dr dθ.'],
['#3π#','The ½ from ∫ r dr was lost: ∫(1 + cos θ)² dθ = 3π, twice the area. Check the unit circle: ∫ 1² dθ = 2π, but its area is π. Rule: area = ∫ r²/2 dθ.'],
['#4π#','That is a disc of radius 2, the largest r. The curve comes in to 0 at θ = π. Rule: integrate r²/2.']],
()=>near(P(one,0,t=>1+Math.cos(t),0,2*PI),3*PI/2)),
qq('hmist','Cardioid','Area inside #r = 2 + 2 cos θ#?',2,['#6π#','Four times the area of r = 1 + cos θ.'],[
['#4π#','You integrated r itself: ∫(2 + 2 cos θ) dθ = 4π. Area needs the inner #∫ r dr = r^2/2#; the circle r = 1 would get 2π, not π. Rule: dA = r dr dθ.'],
['#12π#','The ½ from ∫ r dr is missing: ∫(2 + 2 cos θ)² dθ = 12π, twice the area 6π. Rule: area = ∫ r²/2 dθ.'],
['#16π#','That is the disc of radius 4, the largest r. Rule: the radius changes with θ.']],
()=>near(P(one,0,t=>2+2*Math.cos(t),0,2*PI),6*PI))]},
{v:[
qq('hweek','Gaussian','Find #∫_0^{∞} e^{−x^2} dx#.',1,['#\\frac{\\sqrt{π}}{2}#','Half of the whole line, which is √π.'],[
['#\\sqrt{π}#','That is the whole line, −∞ to ∞. By symmetry half of it is wanted. Rule: check the limits.'],
['#\\frac{π}{4}#','That is the double integral over the quadrant, I². Take its root. Rule: I = √(I²).'],
['#\\frac{π}{2}#','That forgets both the root and the quadrant angle. I² = π/4 so I = √π/2. Rule: take the square root.']],
()=>near(S1(x=>E(-x*x),0,8,1000),R(PI)/2)),
qq('hweek','Gaussian','Find #∫_{−∞}^{∞} e^{−x^2/2} dx#.',3,['#\\sqrt{2π}#','Put #x = \\sqrt{2} u#, so dx = √2 du: √2 · √π.'],[
['#\\sqrt{π}#','That is for #e^{−x^2}#. The ½ widens the bell, factor √2. Rule: substitute u = x/√2.'],
['#2π#','That is I², the plane integral. Take the square root. Rule: I = √(I²).'],
['#\\sqrt{\\frac{π}{2}}#','You divided by √2: √π/√2 ≈ 1.25. With x = √2 u, dx = √2 du, so the area is √2 · √π ≈ 2.51. Widening multiplies. Rule: dx = √2 du.']],
()=>near(S1(x=>E(-x*x/2),-12,12,2000),R(2*PI)))]},
{v:[
qq('hweek','Cone volume','Volume above #z = r# and below #z = 2#?',2,['#\\frac{8π}{3}#','Poles from z = r to 2: #2π ∫_0^2 (2 − r) r dr = 8π/3#.'],[
['#8π#','That is the cylinder r ≤ 2 of height 2. The cone fills a third. Rule: pole from z = r to 2.'],
['#4π#','The r of dV is missing: ∫(2 − r) = 2. Rule: dV = r dz dr dθ.'],
['#\\frac{16π}{3}#','That is the part below the cone, height r. Ours is above it. Rule: top minus bottom.']],
()=>near(2*PI*S1(r=>(2-r)*r,0,2),8*PI/3)),
qq('hweek','Weighted paraboloid','Find #∭ z dV# above #z = r^2#, below #z = 1#.',0,['#\\frac{π}{3}#','At height z the slice is the disc r² ≤ z, area πz: #∫_0^1 z · πz dz#.'],[
['#\\frac{π}{2}#','That is the volume. The integrand z is missing. Rule: integrate f.'],
['π','That is the cylinder volume. The bowl holds less, and z weighs it. Rule: use the slice area πz.'],
['#\\frac{π}{6}#','That is the region under the bowl. Ours is inside it, above r². Rule: check which side.']],
()=>near(2*PI*S1(r=>(1-r**4)/2*r,0,1),PI/3))]},
{v:[
qq('hmist','Spherical','Find #∭ z dV# over the upper half of the unit ball.',3,['#\\frac{π}{4}#','#2π · \\frac{1}{4} · \\frac{1}{2}#.'],[
['#\\frac{2π}{3}#','That is the volume. The integrand z = ρ cos φ is missing. Rule: integrate f.'],
['#\\frac{π}{2}#','∫ sin φ cos φ from 0 to π/2 is ½, not 1. Rule: use u = sin φ.'],
['0','φ was run to π, adding the lower half, which cancels. The upper half is 0 to π/2. Rule: φ from the z-axis.']],
()=>near(2*PI*S1(f=>Math.sin(f)*Math.cos(f),0,PI/2)*S1(r=>r**3,0,1),PI/4)),
qq('hmist','Spherical','Find #∭ ρ^2 dV# over the upper half of the unit ball.',1,['#\\frac{2π}{5}#','#∫_0^1 ρ^4 dρ = 1/5#, the sine part over the upper half is 1, times 2π.'],[
['#\\frac{4π}{5}#','That is the whole ball. The upper half is φ from 0 to π/2. Rule: match the angle to the solid.'],
['#\\frac{2π}{3}#','That is the volume of the half ball. f = ρ² is missing. Rule: f times ρ² gives ρ⁴.'],
['#\\frac{π}{5}#','The θ range is 2π, not π: the half is taken by φ. Rule: θ goes all round.']],
()=>near(2*PI*S1(f=>Math.sin(f),0,PI/2)*S1(r=>r**4,0,1),2*PI/5))]}]}
});
}
