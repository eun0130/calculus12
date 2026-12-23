/* University prep day 47. Swapping the order of integration. */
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
/* Simpson's rule. I2: upright strips, f(x, y). J2: flat strips, x from c(y) to d(y), then y from a to b */
const S1=(f,a,b,n=200)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const val=(c,t)=>typeof c==='function'?c(t):c;
const I2=(f,a,b,c,d)=>S1(x=>S1(y=>f(x,y),val(c,x),val(d,x)),a,b);
const J2=(f,a,b,c,d)=>S1(y=>S1(x=>f(x,y),val(c,y),val(d,y)),a,b);
const near=(a,b,t=2e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b));
const F=(x,y)=>1+x+3*x*y*y, R=Math.sqrt, E=Math.exp;

/* the triangle above y = x, cut upright (v) or flat (h) at k */
const tri=(mode,k=1,h=170)=>plot({x:[-.4,3],y:[-.4,2.6],h,xt:[1,2],yt:[1,2],items:[['seg',0,0,2,2,'red'],['seg',0,2,2,2,'red'],['seg',0,0,0,2,'red'],mode==='v'?['seg',k,k,k,2,'blue']:['seg',0,k,k,k,'blue'],['dot',k,k],['t',2.5,1.5,'y = x']]});

LESSON({id:'u47',min:40,
easy:{
goals:[['Read the floor region from the limits',''],['Write the same region the other way',''],['Use a swap to finish a hard integral','']],
idea:[
sc('why','Why change the order?',[say('A [[udouble]] can be cut into upright strips or flat strips. One way can be easy while the other is stuck. Choosing the order is a free move.'),{uses:[['Hard integrals','','Some have no formula one way and an easy one the other way.',''],['Probability','','Two random times, added in the handier order.',''],['Physics','','Mass of a plate, whichever edge is simpler.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** For continuous f, adding upright strips (#dy dx#) or flat strips (#dx dy#) over the same region gives the same value: [[uorder]].'),p('**Reason.** It is the same set of tiny pieces. A table 1, 2 over 3, 4 gives rows #3 + 7 = 10# and columns #4 + 6 = 10#.'),p('**Catch.** The new limits come from the picture, not from moving the symbols.')]),
sc('book2','One full example',[p('**Question.** Rewrite #∫_0^2 ∫_x^2 f dy dx# with #dx# inside.'),p('**Read.** x runs 0 to 2, and y from x up to 2: the triangle above #y = x#.'),p('**Flat strip.** At height y, x starts at 0 and stops at the line, where #x = y#. So #∫_0^2 ∫_0^y f dx dy#.'),p('**Check.** With f = 1 both give area 2.')]),
sc('live','Upright or flat',[{pick:{v:0,o:[[0,['Upright strips','']],[1,['Flat strips','']]]},live:m=>({fig:tri(m?'h':'v',1),math:m?'∫_0^2 ∫_0^y f dx dy':'∫_0^2 ∫_x^2 f dy dx',say:[m?'Flat strip at height y = 1: x runs from 0 to y.':'Upright strip at x = 1: y runs from x to 2.','']})}]),
sc('recipe','Four moves',[{table:[[['move',''],['what to do','']],['1',['Read both pairs of limits','']],['2',['Draw the region','']],['3',['Draw a strip the other way','']],['4',['Its two ends are inside limits','']]]},say('The new outer limits are the lowest and highest value of the outer letter, always plain numbers.')]),
sc('mist','The common mistake',[{vs:[{t:['Only swap symbols',''],l:['∫_0^2 ∫_x^2','∫_x^2 ∫_0^2']},{t:['Redraw first',''],l:['∫_0^2 ∫_x^2','∫_0^2 ∫_0^y']}]},say('An outer limit holding x would leave x in the answer, so the first line cannot be right.')]),
sc('map','How it connects',[{map:[['uorder','Today: swapping the order',''],['udouble','Double integrals',''],['integ','One-letter integrals',''],['upolar','Next: polar coordinates','']]}])],
steps:[
sc('s1','A triangle',[walk('∫_0^1 ∫_x^1 f dy dx',[['0 <= x <= 1, x <= y <= 1','Read the limits: this is the triangle above y = x.'],['\\t{flat strip}: 0 <= x <= y','At height y it starts on the y-axis and ends on the line.'],['∫_0^1 ∫_0^y f dx dy','y runs from 0 to 1, the whole height of the triangle.']])]),
sc('s2','An integral that was stuck',[walk('∫_0^1 ∫_y^1 e^{x^2} dx dy',[['e^{x^2} \\t{ has no formula in x}','So the inner dx integral cannot be done.'],['∫_0^1 ∫_0^x e^{x^2} dy dx','Same triangle below y = x, now with upright strips.'],['= ∫_0^1 x e^{x^2} dx','The inside is a constant in y, over length x.'],['= \\frac{e − 1}{2}','Substitute u = x², so du = 2x dx.']])]),
sc('s3','A curved edge',[walk('∫_0^4 ∫_{\\sqrt{x}}^2 f dy dx',[['\\sqrt{x} <= y <= 2','Above the curve y = √x and below y = 2.'],['y = \\sqrt{x} → x = y^2','Solve the curve for x: flat strips need x.'],['∫_0^2 ∫_0^{y^2} f dx dy','y goes from 0 to 2; x from the axis to the curve.']])])],
drill:[
D('∫_0^3 ∫_0^x f dy dx = ?','Draw the triangle below y = x.',[['0 <= y <= x <= 3','The limits say y lies below x, and x stops at 3.'],['\\t{flat strip}: y <= x <= 3','It starts at the line and ends at x = 3.'],['∫_0^3 ∫_y^3 f dx dy','y runs from 0 to 3.']],
 H('To swap, draw the region, then lay a flat strip across it. Its left end and right end are the inner limits.','∫_0^1 ∫_0^x f dy dx',[['0 <= y <= x <= 1','The limits say y is below the line y = x, with x up to 1.'],['x \\t{ from } y \\t{ to } 1','A flat strip at height y starts on the line x = y and ends at x = 1.']],'Under y = x with x up to 2: a flat strip at height y has x…?','∫_0^2 ∫_0^x f dy dx',['#y <= x <= 2#','#0 <= x <= y#','#0 <= x <= 2#'],'The strip starts on the line x = y and ends at x = 2. Test (1.5, 1): it is below the line, and 1 ≤ 1.5 ≤ 2. 0 to y keeps x ≤ y, above the line; 0 to 2 is the whole square. Rule: the ends of the strip are the limits.'),()=>near(I2(F,0,3,0,x=>x),J2(F,0,3,y=>y,3))),
D('∫_0^2 ∫_{2y}^4 f dx dy = ?','Which side of the line x = 2y is it?',[['2y <= x <= 4, 0 <= y <= 2','Right of the line x = 2y.'],['y <= \\frac{x}{2}','Solve the line for y.'],['∫_0^4 ∫_0^{x/2} f dy dx','x runs from 0 to 4.']],
 H('For upright strips, solve every edge for y. The bottom edge is the lower inner limit, the top edge the upper one.','x = 3y',[['x = 3y','The edge is written with x alone; upright strips need y alone.'],['y = \\frac{x}{3}','Divide both sides by 3.'],['x = 6 → y = 2','Check on the edge: 3 · 2 = 6.']],'Solve the edge x = 5y for y.','x = 5y',['#y = \\frac{x}{5}#','#y = 5x#','#y = x − 5#'],'Divide both sides by 5. The 5x multiplies, x − 5 subtracts: at x = 10 only y = 2 gives 5 · 2 = 10. Rule: undo × with ÷.'),()=>near(J2(F,0,2,y=>2*y,4),I2(F,0,4,0,x=>x/2))),
D('∫_0^1 ∫_x^1 3y dy dx','Swap first, or do it directly.',[['= ∫_0^1 ∫_0^y 3y dx dy','Flat strips of the same triangle.'],['= ∫_0^1 3y^2 dy','3y is constant along the strip of length y.'],['= 1','y³ from 0 to 1.']],
 H('When the inside has only the outer letter, the inner integral is that value times the strip length.','∫_0^2 ∫_0^y 1 dx dy',[['\\t{inner} = y','The flat strip runs from x = 0 to x = y.'],['∫_0^2 y dy = 2','Add the strip lengths over y; this is the triangle area.']],'Inner value times length. Find it.','∫_0^y 4 dx',['4y','4','#4x#'],'4 times the length y is 4y. The 4 drops the length, 4x keeps the inner letter. Rule: put the limits in for the inner letter.'),()=>near(I2((x,y)=>3*y,0,1,x=>x,1),1)),
D('∫_0^4 ∫_0^{\\sqrt{x}} f dy dx = ?','Solve y = √x for x.',[['0 <= y <= \\sqrt{x}, x <= 4','Under the root curve.'],['x >= y^2','Squaring both sides removes the root and gives x in terms of y.'],['∫_0^2 ∫_{y^2}^4 f dx dy','The top height is √4 = 2.']],
 H('A flat strip enters at one edge and leaves at another. Solve a curve y = g(x) for x first.','y = \\sqrt{x}',[['y = \\sqrt{x}, y >= 0','The edge gives y; flat strips need x alone.'],['x = y^2','Square both sides: the square undoes the root.'],['y = 3 → x = 9','Check: the root of 9 is 3.']],'Solve y = x² for x, x >= 0.','y = x^2',['#x = \\sqrt{y}#','#x = y^2#','#x = \\frac{y}{2}#'],'Take the root: x = √y. y² squares again, y/2 treats the square as × 2: at y = 9, x = 3. Rule: undo a square with a root.'),()=>near(I2(F,0,4,0,x=>R(x)),J2(F,0,2,y=>y*y,4)))],
memo:{t:['Swapping order',''],cards:[['#∫_a^b ∫_c^d f dy dx#',['box: just trade both pairs','']],['Slanted or curved',['draw the region first','']],['Flat strip',['solve edges for x','']],['Outer limits',['always numbers','']]]},
mix:[
{v:[
qq('s1','Swap a triangle','Which equals #∫_0^2 ∫_x^2 f dy dx#?',0,['#∫_0^2 ∫_0^y f dx dy#','At height y the strip runs from 0 to the line x = y.'],[
['#∫_x^2 ∫_0^2 f dx dy#','You traded the integral signs only. The outer limit x stays in the answer, but a definite integral over a region is one number. With f = 1 the area 2 cannot come out as an expression in x. Rule: redraw, then read limits.'],
['#∫_0^2 ∫_y^2 f dx dy#','That is the triangle below y = x. The point (0.5, 1.5) is in the first region, but 0.5 is not between 1.5 and 2. Rule: test one point after swapping.'],
['#∫_0^2 ∫_0^2 f dx dy#','This is the whole square, area 4. The region is a triangle of area 2: the strip must stop at the line. Rule: the slanted edge must appear in a limit.']],
()=>near(I2(F,0,2,x=>x,2),J2(F,0,2,0,y=>y)),'0 <= x <= y <= 2',[['x <= y <= 2','The region lies between the line y = x and the top y = 2.'],['0 <= x <= y','At height y the strip goes from the y-axis to the line x = y.'],['0 <= y <= 2','The heights in the triangle go from the corner up to 2.']]),
qq('s1','Swap a triangle','Which equals #∫_0^3 ∫_0^y f dx dy#?',2,['#∫_0^3 ∫_x^3 f dy dx#','At x the strip runs from the line y = x up to 3.'],[
['#∫_0^3 ∫_0^x f dy dx#','You kept the pattern “0 to the other letter”. That is below y = x: (2, 1) is there, but the first region needs x ≤ y. Rule: find where the upright strip starts.'],
['#∫_0^y ∫_0^3 f dy dx#','You traded the signs and left y as an outer limit. Try f = 1: inner 3, outer #∫_0^y 3 dx = 3y#, not the area 4.5. Outer limits are numbers, here 0 and 3. Rule: redraw, then read.'],
['#∫_0^3 ∫_0^3 f dy dx#','That is the square of area 9. The region 0 ≤ x ≤ y ≤ 3 has area 4.5. Rule: a slanted edge must show up in the limits.']],
()=>near(J2(F,0,3,0,y=>y),I2(F,0,3,x=>x,3)),'0 <= x <= 3, x <= y <= 3',[['0 <= x <= y','Turn the old limits into inequalities that describe the region.'],['x <= y <= 3','At position x the upright strip goes from the line up to 3.'],['0 <= x <= 3','The region reaches from the y-axis across to x = 3.']])],
help:[H('Swapping means: same region, new strips. Draw it. The inner limits are where the new strip starts and ends.','∫_0^1 ∫_x^1 f dy dx',[['x <= y <= 1','The limits say the region is above the line y = x.'],['x \\t{ from } 0 \\t{ to } y','A flat strip at height y starts on the y-axis and stops at the line.']],'Above y = x with y up to 5: x runs…?','\\t{flat strip}',[['0 to y',''],['y to 5',''],['0 to 5','']],'From the y-axis to the line: 0 to y. Test (1, 3): above the line, and 0 ≤ 1 ≤ 3. y to 5 is below the line, where (3, 1) lies. 0 to 5 is the whole square. Rule: read the ends of the strip.')]},
{v:[
qq('s2','Swap and integrate','Find #∫_0^2 ∫_y^2 e^{x^2} dx dy# by swapping.',3,['#\\frac{e^4 − 1}{2}#','Swapped, the strip at x has length x: #∫_0^2 x e^{x^2} dx#, then u = x².'],[
['#e^4 − 1#','You lost the ½ from substitution: with u = x², x dx = du/2. Check: #(e^{x^2})′ = 2x e^{x^2}#, twice the integrand. Rule: divide by the inside rate.'],
['#\\frac{e^4}{2}#','You dropped the bottom value: e⁰ = 1, not 0. An integral from 0 to 0 must be 0, so subtract ½. Rule: value at top minus value at bottom.'],
['#\\frac{e^2 − 1}{2}#','You read #e^{x^2}# at x = 2 as #e^2#. The square acts on 2 first: 2² = 4, so the top value is #e^4#. Rule: put the number into the inner function before e.']],
()=>near(J2(x=>E(x*x),0,2,y=>y,2),(E(4)-1)/2),'∫_0^2 x e^{x^2} dx = \\frac{e^4 − 1}{2}',[['∫_0^2 ∫_0^x e^{x^2} dy dx','Upright strips below y = x.'],['∫_0^2 x e^{x^2} dx','The integrand is constant in y, so it is multiplied by length x.'],['\\frac{e^4 − 1}{2}','u = x² runs from 0 to 4.']]),
qq('s2','Swap and integrate','Find #∫_0^1 ∫_x^1 cos (y^2) dy dx# by swapping.',1,['#\\frac{sin 1}{2}#','Swapped, the strip at y has length y: #∫_0^1 y cos (y^2) dy#, then u = y².'],[
['#sin 1#','You lost the ½: with u = y², y dy = du/2. Check: (sin y²)′ = 2y cos y², twice what we have. Rule: divide by the inside rate.'],
['#\\frac{cos 1}{2}#','You put y = 1 into cos(y²)/2 without integrating. At y = 0 that gives ½, not 0. The antiderivative of cos is sin. Rule: integrate before using limits.'],
['#\\frac{1 − cos 1}{2}#','You integrated cos as −cos, the rule for sin. (sin u)′ = cos u, so ∫ cos u du = sin u. Rule: check by differentiating your antiderivative.']],
()=>near(I2((x,y)=>Math.cos(y*y),0,1,x=>x,1),Math.sin(1)/2),'∫_0^1 y cos (y^2) dy = \\frac{sin 1}{2}',[['∫_0^1 ∫_0^y cos (y^2) dx dy','Flat strips make the inner integral easy, because y is fixed.'],['∫_0^1 y cos (y^2) dy','cos of #y^2# is constant along the strip, whose length is y.'],['\\frac{sin 1}{2}','With u = #y^2# the integral is half of sin u from 0 to 1.']])],
help:[H('If the inner integral has no formula, swap. The strip length then supplies the extra factor that makes substitution work.','∫_0^1 ∫_0^x 2 e^{x^2} dy dx',[['\\t{inner} = 2x e^{x^2}','#2e^{x^2}# does not change in y, and the strip has length x.'],['e^1 − 1','The derivative of #e^{x^2}# is 2x #e^{x^2}#, so use #e^{x^2}# at 1 and 0.']],'Strip length x. Find the value.','∫_0^1 2x e^{x^2} dx',['#e − 1#','#e#','#2e − 2#'],'#e^{x^2}# from 0 to 1 is e − 1. The e drops the bottom value #e^0 = 1#. The 2e − 2 doubles again, but #(e^{x^2})′ = 2x e^{x^2}# already holds the 2. Rule: F(1) − F(0).')]}],
test:[
{v:[
qq('s3','Flat strips','Region: #0 <= x <= 1#, #x^2 <= y <= 1#. At height y, x runs…',1,['#0 <= x <= \\sqrt{y}#','x² ≤ y means x ≤ √y.'],[
['#0 <= x <= y^2#','You squared y instead of undoing the square. At y = ¼ the edge is x = ½ since (½)² = ¼, not x = 1/16. Rule: solve y = x² as x = √y.'],
['#\\sqrt{y} <= x <= 1#','That is below the curve. The point (0.1, 0.9) is in the region, but 0.1 is less than √0.9. Rule: test one point of the region.'],
['#0 <= x <= y#','You used a straight edge. At y = ¼ the curve is at x = ½, not ¼. Rule: solve the real edge equation for x.']],
()=>near(I2(F,0,1,x=>x*x,1),J2(F,0,1,0,y=>R(y)))),
qq('s3','Flat strips','Region: #0 <= x <= 4#, #0 <= y <= \\sqrt{x}#. At height y, x runs…',3,['#y^2 <= x <= 4#','y ≤ √x means x ≥ y².'],[
['#0 <= x <= y^2#','That is the other side of the curve. The point (4, 1) is in the region, but 4 is more than 1². Rule: under the curve means right of it here.'],
['#\\sqrt{y} <= x <= 4#','You took a root again. y = √x is undone by squaring: at y = 2, x = 4, not √2. Rule: inverse of a root is a square.'],
['#0 <= x <= 4#','This gives a rectangle. The point (1, 2) has √1 = 1 < 2, so it is outside. Rule: the curved edge must appear.']],
()=>near(I2(F,0,4,0,x=>R(x)),J2(F,0,2,y=>y*y,4)))]},
{v:[
qq('recipe','Outer limits','Region: #0 <= y <= 2#, #0 <= x <= 3y#. With #dx# outside, x runs from…',0,['0 to 6','The largest 3y is 3 · 2 = 6.'],[
['0 to 3y','You kept the old inner limit. An outer limit cannot hold a letter; take the largest 3y, at y = 2. Rule: outer limits are numbers.'],
['0 to 2','That is the range of y, moved over unchanged. The point (5, 2) has 5 ≤ 3 · 2, so x goes past 2. Rule: find the range of the new outer letter.'],
[['0 to 3',''],'You used y = 1. The top of the region is y = 2, where x reaches 6. Rule: use the extreme corner of the drawing.']],
()=>near(J2(F,0,2,0,y=>3*y),I2(F,0,6,x=>x/3,2))),
qq('recipe','Outer limits','Region: #0 <= x <= 2#, #0 <= y <= x^2#. With #dy# outside, y runs from…',2,['0 to 4','The largest x² is 2² = 4.'],[
['#0 \\t{ to } x^2#','You kept the old inner limit as the outer one, so x stays in the answer. The highest point is (2, 4), since 2² = 4. Take that largest value, 4. Rule: outer limits are numbers.'],
['0 to 2','That is the range of x copied over. The point (2, 3) is in the region since 3 ≤ 4. Rule: find the range of the new outer letter.'],
['#0 \\t{ to } \\frac{8}{3}#','That is the area of the region, not a height. The highest point is (2, 4). Rule: the limits are positions on the axis.']],
()=>near(I2(F,0,2,0,x=>x*x),J2(F,0,4,y=>R(y),2)))]},
{v:[
qq('book1','Box swap','Which equals #∫_0^2 ∫_0^3 f dy dx#?',2,['#∫_0^3 ∫_0^2 f dx dy#','On a box each letter keeps its own limits.'],[
['#∫_0^2 ∫_0^3 f dx dy#','You swapped dx and dy but left the numbers. Now x reaches 3 and y only 2: (2.5, 1) sneaks in. Rule: limits travel with their letter.'],
['#∫_0^3 ∫_0^2 f dy dx#','You moved the integral signs and left the d letters, so y gets 0 to 2 and x gets 0 to 3. The point (2.5, 1) sneaks in, yet x stops at 2. Rule: move each sign together with its d.'],
['#∫_0^3 ∫_0^x f dx dy#','You made x a limit of its own dx integral, so x would run up to itself. On a box x runs 0 to 2 at every height, and with f = 1 the value is the area 2 · 3 = 6. Rule: box limits stay plain numbers.']],
()=>near(I2(F,0,2,0,3),J2(F,0,3,0,2))),
qq('book1','Box swap','Which equals #∫_1^2 ∫_4^6 f dx dy#?',0,['#∫_4^6 ∫_1^2 f dy dx#','x keeps 4 to 6 and y keeps 1 to 2.'],[
['#∫_1^2 ∫_4^6 f dy dx#','You changed only the d letters: now y runs 4 to 6 and x 1 to 2. The point (5, 1.5) is in the region, but x = 5 is past 2. Rule: each pair of limits stays with its letter.'],
['#∫_4^6 ∫_1^2 f dx dy#','You swapped the signs but not the d letters, so x gets 1 to 2 and y 4 to 6. The point (5, 1.5) is in the region, but y = 1.5 is below 4. Rule: move sign and d together.'],
['#∫_1^6 ∫_2^4 f dy dx#','You mixed the four numbers by size. The region is x from 4 to 6, y from 1 to 2. Rule: keep the pairs together.']],
()=>near(J2(F,1,2,4,6),I2(F,4,6,1,2)))]},
{v:[
qq('s2','Compute after swap','Find #∫_0^1 ∫_y^1 6x dx dy#.',1,['2','#3 − 3y^2# integrates to 2.'],[
['3','You used x from 0 to 1, the square: 3 · 1 = 3. The strip starts at x = y, so the slice is 3 − 3y². Rule: keep the slanted edge.'],
['1','You ran x from 0 to y, the other triangle: ∫ 3y² dy = 1. Here y ≤ x ≤ 1. Rule: the lower limit is where the strip starts.'],
['4','You wrote ∫ 6x dx = 6x², giving 6 − 6y² and then 4. It is 3x². Rule: divide by the new power.']],
()=>near(J2(x=>6*x,0,1,y=>y,1),2)),
qq('s2','Compute after swap','Find #∫_0^2 ∫_x^2 2y dy dx#.',3,['#\\frac{16}{3}#','Inner #y^2# from x to 2 is #4 − x^2#, and #∫_0^2 (4 − x^2) dx = 16/3#.'],[
['#\\frac{8}{3}#','You ran y from 0 to x: ∫ x² dx = 8/3. The strip runs from x up to 2, so it is 4 − x². Rule: bottom limit is subtracted.'],
['8','You ran y from 0 to 2, the square: ∫ 4 dx = 8. The lower limit x removes the part below the line. Rule: use both limits.'],
['6','You wrote 4 − x instead of 4 − x², giving 8 − 2. The antiderivative y² at y = x is x². Rule: put the limit into the whole antiderivative.']],
()=>near(I2((x,y)=>2*y,0,2,x=>x,2),16/3))]}]},

hard:{
goals:[['Describe a region both ways',''],['Split a region when one strip is not enough',''],['Swap to make an integral possible','']],
idea:[
sc('hstmt','The theorem and its limit',[say('If f is continuous on a closed bounded region R, both iterated integrals exist and equal #∬_R f dA#.','Fubini'),p('Also true when #f >= 0#, or when #∬ |f| dA# is finite.'),p('**Warning.** Without that, orders can differ: #\\frac{x^2 − y^2}{(x^2 + y^2)^2}# on the unit square gives #\\frac{π}{4}# one way and #−\\frac{π}{4}# the other.')],{easy:'book1'}),
sc('htypes','Two ways to describe R',[{fig:()=>plot({x:[-.6,5],y:[-1.6,2.6],h:150,xt:[2,4],yt:[-1,2],items:[['f',x=>R(x),'red',0,4.4],['f',x=>-R(x),'red',0,2.4],['f',x=>x-2,'blue',.6,4.3],['seg',.25,.5,2.5,.5,'ink'],['dot',4,2],['dot',1,-1]]})},say('Between #x = y^2# and #y = x − 2#: a flat strip always goes from the parabola to the line, so one integral in #dx dy#.')],{easy:'recipe'}),
sc('hsplit','When to split',[say('Split when an end of the strip jumps from one edge to another. Cut at the corner where it jumps.'),p('For #dy dx# here: for #0 <= x <= 1# the strip runs between #−\\sqrt{x}# and #\\sqrt{x}#. For #1 <= x <= 4# it runs from #x − 2# to #\\sqrt{x}#.'),p('**Tip.** Count the pieces both ways and take the smaller.')],{easy:'live'}),
sc('hwhy','Why swapping helps',[p('#∫ e^{x^2} dx# has no elementary formula. Over a triangle, swapping first integrates the constant along a strip of length x.'),p('That makes #x e^{x^2}#, and x is half the rate of #x^2#, so substitution works.'),p('**Sign to swap:** the inner integrand is #e^{x^2}#, #sin (y^3)#, #\\frac{sin y}{y}# or similar.')],{easy:'book2'})],
steps:[
sc('hs1','Parabola and line',[walk('\\t{area between } x = y^2 \\t{ and } y = x − 2',[['y^2 = y + 2 → y = −1, 2','Meet where both give the same x.'],['∫_{−1}^2 ∫_{y^2}^{y+2} 1 dx dy','At y = 0 the line x = 2 is right of x = 0.'],['∫_{−1}^2 (y + 2 − y^2) dy','Right end minus left end.'],['= \\frac{10}{3} + \\frac{7}{6} = \\frac{9}{2}','Value at 2 minus value at −1.']])]),
sc('hs2','Swap a sine of a cube',[walk('∫_0^1 ∫_{\\sqrt{x}}^1 sin (y^3) dy dx',[['\\sqrt{x} <= y <= 1 → 0 <= x <= y^2','Same region, solved for x.'],['∫_0^1 y^2 sin (y^3) dy','Constant in x, strip length y².'],['= \\frac{1 − cos 1}{3}','u = y³, so y² dy = du ÷ 3.']])]),
sc('hs3','Join two pieces',[walk('∫_0^1 ∫_0^x f dy dx + ∫_1^2 ∫_0^{2−x} f dy dx',[['\\t{triangle } (0, 0), (2, 0), (1, 1)','Draw both pieces: they share the side x = 1.'],['y <= x <= 2 − y','Left edge y = x, right edge y = 2 − x.'],['∫_0^1 ∫_y^{2−y} f dx dy','One integral, heights 0 to 1.']])])],
drill:[
D('∫_0^4 ∫_{\\sqrt{x}}^2 \\frac{1}{1 + y^3} dy dx','Swap so that x is inside.',[['0 <= x <= y^2, 0 <= y <= 2','Under y = 2 and above the root curve means x is at most #y^2#.'],['∫_0^2 \\frac{y^2}{1 + y^3} dy','The integrand has no x, so multiply it by the strip length #y^2#.'],['= \\frac{ln 9}{3}','The bottom’s rate is 3y², and the top y² is a third of it: (ln 9 − ln 1) ÷ 3.']],
 H('If the top of a fraction is the derivative of the bottom divided by k, the integral is ln of the bottom divided by k.','∫_0^1 \\frac{2y}{1 + y^2} dy',[['(1 + y^2)′ = 2y','The top is exactly the rate of the bottom, so this is ∫ u′/u.'],['ln 2 − ln 1 = ln 2','ln of the bottom 1 + y², at y = 1 minus at y = 0.']],'Find the value.','∫_0^1 \\frac{3y^2}{1 + y^3} dy',['#ln 2#','#\\frac{ln 2}{3}#','#ln 3#'],'#(1 + y^3)′ = 3y^2#, the top exactly, so ln 2 − ln 1 = ln 2. Dividing by 3 counts the 3 twice: #(ln(1 + y^3))′# already equals the integrand. The ln 3 puts 3 at the top end instead of 1 + 1³ = 2. Rule: ∫ u′/u = ln u.'),()=>near(I2((x,y)=>1/(1+y**3),0,4,x=>R(x),2),Math.log(9)/3)),
D('∫_0^1 ∫_{3y}^3 e^{x^2} dx dy','The line x = 3y becomes y = x/3.',[['0 <= y <= \\frac{x}{3}, 0 <= x <= 3','Solve the line for y, so strips can stand upright from the x-axis.'],['∫_0^3 \\frac{x}{3} e^{x^2} dx','The integrand is constant in y, and the strip has height x/3.'],['= \\frac{e^9 − 1}{6}','u = x², x dx = du/2.']],
 H('After swapping, the strip length is the top edge minus the bottom edge. A number factor comes outside.','∫_0^2 \\frac{x}{2} dx',[['\\frac{x}{2} = \\frac{1}{2} · x','The number ½ comes outside the integral.'],['\\frac{1}{2} · \\frac{2^2}{2} = 1','#∫_0^2 x dx = 2#, then halve it.']],'Find the value.','∫_0^3 \\frac{x}{3} dx',['#\\frac{3}{2}#','#\\frac{9}{2}#','#\\frac{1}{3}#'],'⅓ · #∫_0^3 x dx# = ⅓ · 9/2 = 3/2. The 9/2 forgets the ⅓: check #(x^2/6)′ = x/3#, and 9/6 = 3/2. The ⅓ differentiates x/3 instead of integrating it. Rule: constants stay in front.'),()=>near(J2(x=>E(x*x),0,1,y=>3*y,3),(E(9)-1)/6)),
D('∫_0^1 ∫_{y−1}^{1−y} 1 dx dy \\t{ as } dy dx','Where does the top edge change?',[['\\t{triangle } (−1, 0), (1, 0), (0, 1)','Read the edges x = y − 1 and x = 1 − y.'],['∫_{−1}^0 ∫_0^{1+x} dy dx + ∫_0^1 ∫_0^{1−x} dy dx','The top edge changes at x = 0.'],['= \\frac{1}{2} + \\frac{1}{2} = 1','Each piece is a triangle of area one half, so add them.']],
 H('For upright strips, if the top edge changes at a corner, write one integral on each side of that x.','\\t{roof } y = x \\t{, then } y = 4 − x',[['x <= 2: \\t{ top is } y = x','Left of the corner x = 2 the top edge is the line y = x.'],['∫_0^2 ∫_0^x f dy dx + ∫_2^4 ∫_0^{4−x} f dy dx','Right of it the top is y = 4 − x, so split at x = 2.']],'A roof has its peak at x = 1 on [0, 3]. Split where?','\\t{split at}',['x = 1','x = 1.5','x = 3'],'The top edge changes formula at the peak, x = 1: strips at x = 0.5 and x = 2 end on different lines. 1.5 is only the middle of [0, 3], not a corner; at 3 the region just ends. Rule: split at corners of the edge.'),()=>near(J2(()=>1,0,1,y=>y-1,y=>1-y),1))],
teach:[
['How do you swap the order?','','Read the limits as inequalities and draw the region. Lay a strip in the new direction; where it enters and leaves gives the inner limits. The outer limits are the full range of the other letter. Test one point to check.',''],
['Why is the value unchanged?','','Both orders add the same small pieces f ΔA over the same region, grouped by columns or by rows. Fubini says the limits agree when f is continuous on a closed bounded region.',''],
['When must you split?','','When the edge where the strip enters or leaves changes formula, as at a corner. Between x = y² and y = x − 2, upright strips change their bottom edge at x = 1, so dy dx needs two integrals and dx dy needs one.',''],
['Can swapping make the impossible possible?','','Yes. e^{x²} has no elementary antiderivative, but over 0 ≤ y ≤ x the swapped form integrates along y first, giving x e^{x²}. That is a substitution: the answer on 0 to 1 is (e − 1)/2.','']],
mix:[
{v:[
qq('htypes','Swap between curves','Which equals #∫_0^1 ∫_x^{\\sqrt{x}} f dy dx#?',1,['#∫_0^1 ∫_{y^2}^y f dx dy#','From #x <= y <= \\sqrt{x}#: x ≤ y and #y^2 <= x#, so #y^2 <= x <= y#.'],[
['#∫_0^1 ∫_y^{y^2} f dx dy#','Ends reversed: for 0 < y < 1, y² is smaller than y. At y = ½ the strip goes from ¼ to ½. This gives minus the answer. Rule: left end is the lower limit.'],
['#∫_0^1 ∫_{\\sqrt{y}}^y f dx dy#','You wrote √y for the curve. y = √x solved for x is y². At y = ½ the curve is x = ¼. Rule: invert the edge equation before using it.'],
['#∫_x^{\\sqrt{x}} ∫_0^1 f dx dy#','You traded signs only, leaving x outside. Try f = 1: inner 1, outer gives #\\sqrt{x} − x#, still holding x, not the area 1/6. Rule: outer limits are constants from the drawing.']],
()=>near(I2(F,0,1,x=>x,x=>R(x)),J2(F,0,1,y=>y*y,y=>y)),'y^2 <= x <= y',[['x <= y <= \\sqrt{x}','Turn the limits into inequalities to see the two edge curves.'],['y^2 <= x, x <= y','Solve both for x.'],['0 <= y <= 1','The curves meet at 0 and 1.']]),
qq('htypes','Swap with a log','Which equals #∫_0^1 ∫_{e^x}^e f dy dx#?',2,['#∫_1^e ∫_0^{ln y} f dx dy#','#e^x <= y# means #x <= ln y#, and y runs from #e^0 = 1# to e.'],[
['#∫_0^e ∫_0^{ln y} f dx dy#','y was started at 0. The lowest point is y = e⁰ = 1, and ln y is negative below 1. Rule: outer limits are the real range of y.'],
['#∫_1^e ∫_{ln y}^1 f dx dy#','That is under the curve. At y = 2, x = 0.1 is in the region since #e^{0.1} ≈ 1.1# ≤ 2, but 0.1 < ln 2. Rule: test a point.'],
['#∫_1^e ∫_0^{e^y} f dx dy#','You kept the exponential. Solving #y = e^x# for x uses the inverse, ln y: at y = e, x = 1, not #e^e#. Rule: invert the edge.']],
()=>near(I2(F,0,1,x=>E(x),Math.E),J2(F,1,Math.E,0,y=>Math.log(y))),'0 <= x <= ln y',[['e^x <= y <= e','The inner limits say y is between the exponential and the line y = e.'],['x <= ln y','Taking ln of both sides of #e^x# <= y keeps the direction.'],['1 <= y <= e','The lowest point of the region has y = 1 and the highest y = e.']])],
help:[H('Solve each edge for x before writing flat strips. The inverse of e to the x is ln, and of a root is a square.','y = 2^x',[['ln y = x ln 2','Take ln of both sides; the log law brings the power x down.'],['x = \\frac{ln y}{ln 2}','Divide by ln 2. Check y = 8: ln 8 ÷ ln 2 = 3.']],'Solve #y = e^{2x}# for x.','y = e^{2x}',['#x = \\frac{ln y}{2}#','#x = ln (2y)#','#x = e^{y/2}#'],'ln y = 2x, so x = ln y ÷ 2. Check y = #e^4#: x = 2, and #e^{2 · 2} = e^4#. ln(2y) puts the 2 inside the log. #e^{y/2}# uses e again instead of undoing it. Rule: apply ln, then solve.')]},
{v:[
qq('hwhy','Hard integral','Find #∫_0^2 ∫_{x^2}^4 x e^{y^2} dy dx#.',0,['#\\frac{e^{16} − 1}{4}#','#∫_0^4 \\frac{y}{2} e^{y^2} dy#.'],[
['#\\frac{e^{16} − 1}{2}#','You lost the ½ from ∫ x dx over 0 to √y, which is y/2. Strip check at y = 4: #∫_0^2 x dx = 2#, not 4. Rule: integrate x to x²/2.'],
['#\\frac{e^{16}}{4}#','You dropped e⁰ = 1 at the bottom. The integral from 0 to 0 must be 0. Rule: F(top) − F(bottom).'],
['#\\frac{e^4 − 1}{4}#','You read #e^{y^2}# at y = 4 as #e^4#. First square: 4² = 16. Rule: evaluate the inner function first.']],
()=>near(S1(y=>y/2*E(y*y),0,4,2000),(E(16)-1)/4,1e-5),'\\frac{e^{16} − 1}{4}',[['0 <= x <= \\sqrt{y}, 0 <= y <= 4','y at least #x^2# means x is at most the root of y.'],['∫_0^{\\sqrt{y}} x dx = \\frac{y}{2}','#x^2# over 2 at the root of y gives y over 2.'],['∫_0^4 \\frac{y}{2} e^{y^2} dy','u = y² gives #(e^{16} − 1)/4#.']]),
qq('hwhy','Hard integral','Find #∫_0^1 ∫_x^1 \\frac{sin y}{y} dy dx#.',3,['#1 − cos 1#','Swapped it is #∫_0^1 sin y dy#.'],[
['#cos 1 − 1#','Sign lost: ∫ sin y dy = −cos y, so the value is −cos 1 + cos 0. The integrand is positive, so the answer cannot be negative. Rule: (−cos)′ = sin.'],
['#sin 1#','You put y = 1 into sin y and skipped the last integral. The antiderivative of sin is −cos. Rule: integrate, then use limits.'],
['#1 − sin 1#','You put sin where cos belongs at the end. Check: (−cos y)′ = sin y, so the value is −cos 1 + cos 0 ≈ 0.46, while 1 − sin 1 ≈ 0.16. Rule: differentiate your antiderivative to test it.']],
()=>near(I2((x,y)=>y?Math.sin(y)/y:1,0,1,x=>x,1),1-Math.cos(1)),'∫_0^1 sin y dy = 1 − cos 1',[['0 <= x <= y','The same triangle, read with x running from the y-axis to the line.'],['y · \\frac{sin y}{y} = sin y','Strip length y cancels.'],['1 − cos 1','The antiderivative of sin y is minus cos y, taken from 0 to 1.']])],
help:[H('Swapping turns the strip length into a new factor. Often it cancels the awkward part.','∫_0^2 ∫_0^y \\frac{1}{y} dx dy',[['\\t{inner} = 1','Length y over y.'],['∫_0^2 1 dy = 2','After the inner step only the constant 1 is left to add over y.']],'Inner over x, length y. Find the value.','∫_0^y \\frac{5}{y} dx',['5','#\\frac{5}{y}#','#5y#'],'5/y times length y is 5. 5/y forgets the length, 5y forgets the division. Rule: constant × length.')]},
{v:[
qq('hsplit','Area with one strip','Area between #x = y^2# and #x = y + 2#?',1,['#\\frac{9}{2}#','#∫_{−1}^2 (y + 2 − y^2) dy#.'],[
['#\\frac{10}{3}#','You started at y = 0 and missed the part below the axis. The curves meet at y = −1 and 2. Rule: solve for both meeting points.'],
['#−\\frac{9}{2}#','You took left minus right. At y = 0 the length must be 2 − 0 = 2, not −2. Rule: right curve minus left curve.'],
['#\\frac{15}{2}#','You integrated y + 2 only, leaving out the parabola. At y = 1 the strip is 3 − 1 = 2 long, not 3. Rule: subtract the left edge.']],
()=>near(J2(()=>1,-1,2,y=>y*y,y=>y+2),4.5),'∫_{−1}^2 (y + 2 − y^2) dy = \\frac{9}{2}',[['y = −1, 2','Setting #y^2# = y + 2 gives where the two edges cross.'],['y + 2 − y^2','A flat strip is the right edge x = y + 2 minus the left edge x = #y^2#.'],['\\frac{9}{2}','Integrate the strip length from y = −1 to y = 2 and subtract.']]),
qq('hsplit','Area with one strip','Area between #x = y^2# and #x = 4#?',2,['#\\frac{32}{3}#','Flat strips from #x = y^2# to x = 4, for y from −2 to 2.'],[
['#\\frac{16}{3}#','You counted only y from 0 to 2. y² = 4 also gives y = −2, so double it. Rule: take both roots.'],
['16','That is the box 0 to 4 by −2 to 2. The part left of the parabola is not in the region. Rule: integrate right edge minus left edge.'],
['8','You drew a triangle with base 4 and height 4. The edge is a curve: the region holds 32/3, more than 8. Rule: integrate the real strip length.']],
()=>near(J2(()=>1,-2,2,y=>y*y,4),32/3),'∫_{−2}^2 (4 − y^2) dy = \\frac{32}{3}',[['y = −2, 2','The parabola reaches x = 4 when #y^2# = 4.'],['4 − y^2','A flat strip runs from the parabola to the line x = 4.'],['16 − \\frac{16}{3} = \\frac{32}{3}','The antiderivative 4y − #y^3/3# is taken at 2 and at −2.']])],
help:[H('With flat strips the length is right x minus left x. Outer limits are the heights where the edges meet.','x = y^2, x = 1',[['y = −1, 1','The parabola reaches x = 1 when #y^2# = 1.'],['∫ (1 − y^2) dy = \\frac{4}{3}','Add the strip lengths 1 − #y^2# over all heights.']],'Where do #x = y^2# and x = 9 meet?','y^2 = 9',['#y = ±3#','y = 3','y = 81'],'Both 3 and −3 square to 9: 3 · 3 = 9 and (−3)(−3) = 9. Only 3 loses the lower half of the region. 81 squares 9 instead of taking its root. Rule: a square equation has two roots.')]}],
test:[
{v:[
qq('hsplit','Count pieces','Region between #y = x − 2# and #x = y^2#. Integrals needed?',0,['#dx dy#: 1, #dy dx#: 2','Flat strips keep the same two edges.'],[
['#dx dy#: 2, #dy dx#: 1','Reversed. Upright strips at x = 0.5 end on the parabola twice, at x = 2 on the line below. Flat strips never change edges. Rule: split where an edge changes.'],
['#dx dy#: 1, #dy dx#: 1','Upright strips change their lower edge at x = 1, from −√x to x − 2. Two formulas need two integrals. Rule: watch each end of the strip.'],
['#dx dy#: 2, #dy dx#: 2','Every flat strip from y = −1 to 2 runs parabola to line, so one integral. Rule: draw a strip at a low and a high position.']],
()=>near(J2(F,-1,2,y=>y*y,y=>y+2),I2(F,0,1,x=>-R(x),x=>R(x))+I2(F,1,4,x=>x-2,x=>R(x)),5e-3)),
qq('hsplit','Count pieces','Triangle #(0, 0)#, #(1, 1)#, #(2, 0)#. Integrals needed?',2,['#dx dy#: 1, #dy dx#: 2','Flat strips go from x = y to x = 2 − y.'],[
['#dx dy#: 2, #dy dx#: 1','Upright strips hit the edge y = x left of 1 and y = 2 − x right of 1, so dy dx splits. Rule: a corner in an edge forces a split.'],
['#dx dy#: 1, #dy dx#: 1','The top edge has a corner at x = 1 and two formulas. One upright integral cannot use both. Rule: split at that corner.'],
['#dx dy#: 2, #dy dx#: 2','At every height the flat strip runs between the same two lines. Rule: check whether the strip ends change.']],
()=>near(J2(F,0,1,y=>y,y=>2-y),I2(F,0,1,0,x=>x)+I2(F,1,2,0,x=>2-x)))]},
{v:[
qq('hwhy','Swap and evaluate','Find #∫_0^1 ∫_x^1 e^{y^2} dy dx#.',3,['#\\frac{e − 1}{2}#','Swapped, the strip at y has length y: #∫_0^1 y e^{y^2} dy#.'],[
['#e − 1#','The ½ is missing: #(e^{y^2})′ = 2y e^{y^2}#, double the integrand #y e^{y^2}#. Rule: divide by the inside rate.'],
['#\\frac{e}{2}#','e⁰ = 1 was dropped at the bottom. Value at 0 is ½, so subtract it. Rule: F(1) − F(0).'],
['#\\frac{e^2 − 1}{2}#','y² at y = 1 is 1, not 2, so the top value is e/2. Rule: compute the exponent first.']],
()=>near(I2((x,y)=>E(y*y),0,1,x=>x,1),(E(1)-1)/2)),
qq('hwhy','Swap and evaluate','Find #∫_0^9 ∫_{\\sqrt{x}}^3 e^{y^3} dy dx#.',1,['#\\frac{e^{27} − 1}{3}#','Swapped, the strip at y has length #y^2#: #∫_0^3 y^2 e^{y^3} dy#.'],[
['#e^{27} − 1#','The ⅓ is missing: #(e^{y^3})′ = 3y^2 e^{y^3}#, three times the integrand. Rule: divide by the inside rate.'],
['#\\frac{e^{27}}{3}#','The bottom value #e^0/3# = ⅓ was not subtracted. An integral from 0 to 0 must be 0, and #e^0/3# is not. Rule: F(3) − F(0).'],
['#\\frac{e^9 − 1}{3}#','3³ is 27, not 9. Rule: the cube multiplies three threes, 3 · 3 · 3.']],
()=>near(S1(y=>y*y*E(y**3),0,3,4000),(E(27)-1)/3,1e-5))]},
{v:[
qq('htypes','Swap under a parabola','Which equals #∫_{−1}^1 ∫_0^{1−x^2} f dy dx#?',2,['#∫_0^1 ∫_{−r}^r f dx dy#, #r = \\sqrt{1 − y}#','#y <= 1 − x^2# means #x^2 <= 1 − y#, so x lies between −r and r.'],[
['#∫_0^1 ∫_0^r f dx dy#, #r = \\sqrt{1 − y}#','Only the right half: x ran from 0. The region also has x < 0, such as (−0.5, 0.5). Rule: x² ≤ k means −√k ≤ x ≤ √k.'],
['#∫_{−1}^1 ∫_{−r}^r f dx dy#, #r = \\sqrt{1 − y}#','y was given the old x limits. Heights run from 0 to 1; no point has y < 0. Rule: outer limits are the range of y.'],
['#∫_0^1 ∫_{−r}^r f dx dy#, #r = \\sqrt{y}#','The edge y = 1 − x² gives x² = 1 − y. At y = 0 the width must be from −1 to 1, not zero. Rule: check the new limits at one height.']],
()=>near(I2(F,-1,1,0,x=>1-x*x),J2(F,0,1,y=>-R(1-y),y=>R(1-y)),5e-3)),
qq('htypes','Swap under a root','Which equals #∫_0^4 ∫_{y/2}^{\\sqrt{y}} f dx dy#?',0,['#∫_0^2 ∫_{x^2}^{2x} f dy dx#','x ≤ √y gives y ≥ x², and y/2 ≤ x gives y ≤ 2x.'],[
['#∫_0^4 ∫_{x^2}^{2x} f dy dx#','x was run to 4. The curves meet where x² = 2x, at x = 2. Rule: the outer range comes from the meeting points.'],
['#∫_0^2 ∫_{2x}^{x^2} f dy dx#','Limits upside down: at x = 1, x² = 1 is below 2x = 2. Rule: lower curve goes at the bottom.'],
['#∫_0^2 ∫_{x/2}^{\\sqrt{x}} f dy dx#','You renamed y to x and kept the shapes. At x = 1 the strip must run from y = 1 to 2, not from ½ to 1. The edges solved for y are x² and 2x. Rule: invert each edge.']],
()=>near(J2(F,0,4,y=>y/2,y=>R(y)),I2(F,0,2,x=>x*x,x=>2*x),5e-3))]}]}
});
}
