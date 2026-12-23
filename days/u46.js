/* University prep day 46. Double integrals: volume under a surface, one slice at a time. */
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
/* Simpson's rule, then once inside another for two variables */
const S1=(f,a,b,n=200)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const I2=(f,a,b,c,d)=>S1(x=>S1(y=>f(x,y),typeof c==='function'?c(x):c,typeof d==='function'?d(x):d),a,b);
const near=(a,b)=>Math.abs(a-b)<1e-5*Math.max(1,Math.abs(b));

/* the floor region under the line y = x, with one upright strip at x = k */
const tri=(k,h=170)=>plot({x:[-.4,3],y:[-.4,2.6],h,xt:[1,2],yt:[1,2],items:[['area',x=>x,0,2],['seg',0,0,2,2,'red'],['seg',2,0,2,2,'red'],['seg',k,0,k,k,'blue'],['dot',k,k],['t',2.5,1.5,'y = x']]});
/* the slice at a fixed x of the height x + 2y */
const slice=(k,h=165)=>plot({x:[-.2,1.4],y:[-.5,4.6],h,xt:[1],yt:[2,4],items:[['area',y=>k+2*y,0,1],['f',y=>k+2*y,'red',0,1],['seg',1,0,1,k+2,'red'],['t',.5,4.1,'x = '+k]]});

LESSON({id:'u46',min:40,
easy:{
goals:[['Read a double integral as a volume',''],['Work it out one letter at a time',''],['Handle a floor with a slanted or curved edge','']],
idea:[
sc('why','Area became volume',[say('In Calculus 12 you added thin strips to get the **area** under a curve. Now the height depends on two numbers, #x# and #y#. Adding thin pieces gives the **volume** under a surface.'),{uses:[['Rain','','Total water on a field when rain differs from place to place.',''],['Mass','','Weight of a plate that is thicker in some places.',''],['Average','','Mean temperature over a province.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** The [[udouble]] #∬_R f dA# is the volume between the floor region R and the surface #z = f(x, y) >= 0#. On a rectangle #a <= x <= b#, #c <= y <= d# it is #∫_a^b ∫_c^d f dy dx#.'),p('**Reason.** Fix x. The slice has area #A(x) = ∫_c^d f dy#. Adding slices #A(x) dx# gives the volume.'),p('**Tiny check.** Height 3 over a 2 by 4 floor is a box of 24. #∫_0^2 ∫_0^4 3 dy dx = ∫_0^2 12 dx = 24#.')]),
sc('book2','One full example',[p('**Question.** Find #∫_0^2 ∫_0^1 (x + 2y) dy dx#.'),p('**Inner, x held still.** #∫_0^1 (x + 2y) dy = x · 1 + 1^2 = x + 1#.'),p('**Outer.** #∫_0^2 (x + 1) dx = \\frac{2^2}{2} + 2 = 4#.'),p('**Sense check.** Average x is 1 and average 2y is 1, so the average height is 2. The floor area is 2, and #2 · 2 = 4#.')]),
sc('pic','One slice at a time',[{slide:{min:0,max:2,step:.5,v:1,t:['Where you cut, x','']},live:k=>({fig:slice(k),math:'A(x) = x + 1 = '+(k+1),say:['The slice at this x runs over y from 0 to 1. Its area is the inner integral.','']})}]),
sc('inner','Hold one letter still',[say('The inner integral uses only its own letter. In #dy#, treat x like an ordinary number, as you did for a [[upartial|partial derivative]].'),{vs:[{t:['x treated as y',''],l:['∫_0^1 x dy','= \\frac{1}{2}']},{t:['x is a number',''],l:['∫_0^1 x dy','= x · 1 = x']}]}]),
sc('region','A slanted floor',[{fig:()=>tri(1.4)},say('Below #y = x#, from x = 0 to 2. The blue strip at x runs from y = 0 up to y = x, so the inner limits are 0 and x: #∫_0^2 ∫_0^x f dy dx#.')]),
sc('map','How it connects',[{map:[['udouble','Today: volume by slices',''],['integ','The one-letter integral',''],['riemann','Thin pieces added up',''],['uorder','Next: the other order','']]}])],
steps:[
sc('s1','Rectangle floor',[walk('∫_0^1 ∫_0^2 6xy dy dx',[['∫_0^2 6xy dy = 6x · \\frac{2^2}{2}','Only y is changing, so 6x stays in front.'],['= 12x','This is the area of the slice at x.'],['∫_0^1 12x dx = 6','Now add the slices: 12 · 1 ÷ 2.']])]),
sc('s2','Two terms',[walk('∫_0^3 ∫_0^2 (x^2 + y) dy dx',[['\\t{inner} = x^2 · 2 + \\frac{2^2}{2}','x² is a constant here, so it is multiplied by the length 2.'],['= 2x^2 + 2','This is the area of one slice at x, still depending on x.'],['∫_0^3 (2x^2 + 2) dx = 18 + 6','2 · 27 ÷ 3 = 18 and 2 · 3 = 6.'],['= 24','Add the two parts.']])]),
sc('s3','Under the line y = x',[walk('∫_0^2 ∫_0^x 2y dy dx',[['∫_0^x 2y dy = x^2','The top limit is x, so x goes where y was.'],['∫_0^2 x^2 dx','The outer limits must be plain numbers.'],['= \\frac{8}{3}','The antiderivative of #x^2# is #x^3# divided by 3, taken at 2.']])])],
drill:[
D('∫_0^2 ∫_0^3 4 dy dx','Inside first: how long is the y range?',[['∫_0^3 4 dy = 12','Height 4 times length 3.'],['∫_0^2 12 dx = 24','Slice 12 times width 2.']],
 H('A double integral of a constant is a box: the height times the floor area. Work the inner integral first, then the outer.','∫_0^2 ∫_0^1 5 dy dx',[['\\t{inner} = 5 · 1 = 5','Length of y is 1.'],['\\t{outer} = 5 · 2 = 10','Width of x is 2. Do the same in your problem.']],'A constant gives height × width × depth. Find it.','∫_0^3 ∫_0^2 2 dy dx',['12','7','6'],'Height 2 times floor 2 · 3 = 6 gives 12. The 7 adds 2 + 2 + 3, but the 6 floor squares each hold 2 cubes: 6 · 2 = 12. The 6 is the floor alone, as if the height were 1. Rule: constant integral = height × floor area.'),()=>near(I2(()=>4,0,2,0,3),24)),
D('∫_0^1 ∫_0^2 (x + y) dy dx','In the inner integral x is a number.',[['\\t{inner} = 2x + 2','x times length 2, plus 2² ÷ 2.'],['∫_0^1 (2x + 2) dx = 1 + 2','x² at 1 and 2x at 1.'],['= 3','Add the two parts, 1 from #x^2# and 2 from 2x.']],
 H('Inside a dy integral, a term with only x is a constant: multiply it by the length of the y range. Then integrate the result in x.','∫_0^2 ∫_0^1 (x + y) dy dx',[['\\t{inner} = x + \\frac{1}{2}','The y range has length 1, so x is multiplied by 1.'],['\\t{outer} = 2 + 1 = 3','x²/2 gives 2, and ½ · 2 = 1.']],'Find the inner integral, x held still.','∫_0^2 x dy',['2x','2','#\\frac{x}{2}#'],'x is a constant over length 2: 2x. Try x = 3: #∫_0^2 3 dy = 6#, and 2 · 3 = 6. The 2 integrates x in x instead. The x/2 divides by the length, giving 1.5, not 6. Rule: in a dy integral an x term is constant × length.'),()=>near(I2((x,y)=>x+y,0,1,0,2),3)),
D('∫_0^2 ∫_1^3 xy dy dx','The y limits start at 1, not 0.',[['\\t{inner} = x · \\frac{9 − 1}{2}','Top value minus bottom value of y²/2.'],['= 4x','This is the slice area: only x is left to integrate.'],['∫_0^2 4x dx = 8','2x² at x = 2.']],
 H('When a limit is not 0, take the value at the top minus the value at the bottom. Keep the other letter in front.','∫_1^2 2y dy',[['y^2 \\t{ from 1 to 2}','Raise the power of y by one and divide by 2, so 2y becomes #y^2#.'],['4 − 1 = 3','Subtract the value at the lower limit from the value at the top.']],'Top minus bottom. Find the value.','∫_1^3 2y dy',['8','9','4'],'#y^2# at 3 minus at 1: 9 − 1 = 8. The 9 forgets the bottom value; #∫_0^1 2y dy = 1# is the piece you must take off. The 4 squares the gap 3 − 1 = 2, but 9 − 1 = 8 is not 2² = 4. Rule: F(top) − F(bottom).'),()=>near(I2((x,y)=>x*y,0,2,1,3),8)),
D('∫_0^3 ∫_0^x 1 dy dx','What shape is the floor?',[['\\t{inner} = x','The strip at x has length x.'],['∫_0^3 x dx = \\frac{9}{2}','Also the area of the triangle: 3 · 3 ÷ 2.']],
 H('With height 1 the double integral is the floor area. The inner integral is the length of one strip.','∫_0^2 ∫_0^x 1 dy dx',[['\\t{inner} = x','The strip goes from y = 0 to y = x, so its length is x.'],['∫_0^2 x dx = 2','Triangle: 2 · 2 ÷ 2.']],'Height 1 gives the floor area. Find it.','∫_0^4 ∫_0^x 1 dy dx',['8','16','4'],'Add the strip lengths: #∫_0^4 x dx = 16 ÷ 2 = 8#, a triangle 4 · 4 ÷ 2. The 16 is the whole 4 by 4 square, but at x = 1 the strip is 1 long, not 4. The 4 is only the longest strip, at x = 4. Rule: add all the strip lengths.'),()=>near(I2(()=>1,0,3,0,x=>x),4.5))],
memo:{t:['Double integrals',''],cards:[['#∬_R f dA#',['volume under f over R','']],['#∫_a^b ∫_c^d f dy dx#',['inside first, other letter fixed','']],['#∬_R 1 dA#',['area of R','']],['Slanted floor',['inner limits may hold x','']]]},
mix:[
{v:[
qq('s1','Iterated integral','Find #∫_0^2 ∫_0^3 2x dy dx#.',0,['12','Inner: 2x over length 3 is 6x. Outer: #3x^2# at 2 is 12.'],[
['4','You skipped the inner integral and did ∫ 2x dx from 0 to 2 = 4. The strip has length 3: at x = 1 the slice is 2 · 3 = 6, not 2. Rule: integrate inside first, over its own limits.'],
['18','You integrated 2x in x over the y limits 0 to 3, giving 9, then times 2. In dy, x stands still: at x = 1 the slice is 2 · 3 = 6. Rule: the inner letter is the one after the first d.'],
['24','You wrote ∫ 6x dx = 6x² = 24. The antiderivative is 3x², since (3x²)′ = 6x, giving 3 · 4 = 12. Rule: raise the power, then divide by the new power.']],
()=>near(I2(x=>2*x,0,2,0,3),12),'∫_0^2 6x dx = 12',[['\\t{inner} = 2x · 3 = 6x','x is a constant in dy.'],['∫_0^2 6x dx = 3 · 4 = 12','Now the slices are added over x, using the antiderivative #3x^2#.']]),
qq('s1','Iterated integral','Find #∫_0^1 ∫_0^4 3x^2 dy dx#.',2,['4','Inner: #12x^2#. Outer: #4x^3# at 1 is 4.'],[
['1','You did only ∫ 3x² dx from 0 to 1 = 1. The y range has length 4, so each slice is 12x², and the total is 4. Rule: a term without y is multiplied by the length of the y range.'],
['12','You stopped at the slice 12x² and put in x = 1. A slice is not the volume: the slices must still be added, ∫ 12x² dx = 4. Rule: a double integral needs two integrations.'],
['64','You integrated 3x² with the y limits 0 and 4: x³ gives 64. The limits 0 to 4 belong to y. At x = 1 the slice is 3 · 4 = 12. Rule: match each limit pair to its own d.']],
()=>near(I2(x=>3*x*x,0,1,0,4),4),'∫_0^1 12x^2 dx = 4',[['\\t{inner} = 3x^2 · 4 = 12x^2','There is no y here, so it is multiplied by the y length 4.'],['∫_0^1 12x^2 dx = 4','The antiderivative of #12x^2# is #4x^3#, which is 4 at x = 1.']])],
help:[H('Do the inner integral first. Treat the other letter as a fixed number. A term without y is just multiplied by the length of the y range.','∫_0^1 ∫_0^2 x dy dx',[['\\t{inner} = 2x','x over length 2.'],['∫_0^1 2x dx = 1','The antiderivative of 2x is #x^2#, which is 1 at x = 1.']],'Do inside first. Find the total.','∫_0^2 ∫_0^2 x dy dx',['4','2','8'],'Inner 2x, outer #x^2# at 2 = 4. The 2 skips the inner step: #∫_0^2 x dx = 2# loses the y length 2. The 8 forgets to halve, #2x^2# at 2; check #(x^2)′ = 2x#, so #x^2# is right. Rule: inside first, then outside.')]},
{v:[
qq('region','Triangle floor','Find #∫_0^2 ∫_0^x 6x dy dx#.',1,['16','Inner: #6x · x = 6x^2#. Outer: #2x^3# at 2 is 16.'],[
['24','You ran y up to 2 everywhere, a square floor: ∫ 12x dx = 24. The floor stops at y = x: at x = 1 the strip has length 1, not 2. Rule: inner limits are the ends of the strip at x.'],
['12','You did ∫ 6x dx = 12 and dropped the inner integral. At x = 2 the strip has length 2, so the slice is 12 · 2 = 24, not 12. Rule: multiply by the strip length x first.'],
['48','You wrote ∫ 6x² dx = 6x³ = 48. The derivative of 6x³ is 18x², three times too big. 2x³ = 16 is right. Rule: divide by the new power.']],
()=>near(I2(x=>6*x,0,2,0,x=>x),16),'∫_0^2 6x^2 dx = 16',[['\\t{inner} = 6x · x','Strip length is x.'],['∫_0^2 6x^2 dx = 2 · 8','The antiderivative of #6x^2# is #2x^3#, and #2x^3# at 2 is 16.'],['= 16','This number is the volume under the surface over the triangle.']]),
qq('region','Triangle floor','Find #∫_0^1 ∫_0^{2x} y dy dx#.',3,['#\\frac{2}{3}#','Inner: #(2x)^2 ÷ 2 = 2x^2#. Outer: #\\frac{2}{3}#.'],[
['2','You wrote ∫ 2x² dx = 2x³ = 2. The derivative of 2x³ is 6x², so divide by 3: 2/3. Check x² on 0 to 1: its integral is 1/3, not 1. Rule: divide by the new power.'],
['#\\frac{1}{2}#','You let y run from 0 to 1, a square floor: inner ½, total ½. The top is y = 2x: at x = 1 it is 2, at x = 0 it is 0. Rule: put the curve in as the inner limit.'],
['#\\frac{1}{3}#','You squared only x: (2x)² became 2x², so the slice was x². In fact (2x)² = 4x², as at x = 1: 2² = 4. The slice is 2x². Rule: put the whole limit in brackets before squaring.']],
()=>near(I2((x,y)=>y,0,1,0,x=>2*x),2/3),'∫_0^1 2x^2 dx = \\frac{2}{3}',[['\\t{inner} = \\frac{(2x)^2}{2}','The top limit goes in for y.'],['= 2x^2','The inner antiderivative is #y^2# over 2, so #4x^2# is halved.'],['∫_0^1 2x^2 dx = \\frac{2}{3}','The antiderivative of #x^2# is #x^3# over 3, so 2 is divided by 3.']])],
help:[H('When the top limit holds x, put that whole expression where y stood. The outer limits are numbers, and the answer is a number.','∫_0^1 ∫_0^x 2 dy dx',[['\\t{inner} = 2x','Height 2 times strip length x.'],['∫_0^1 2x dx = 1','Half of the square box.']],'The strip has length x. Find the total.','∫_0^2 ∫_0^x 2 dy dx',['4','8','2'],'Inner 2x, then #∫_0^2 2x dx = 4#. The 8 runs every strip to y = 2, a 2 by 2 square times 2; but at x = 1 the strip is only 1 long. The 2 drops the height 2: #∫_0^2 x dx = 2#. Rule: inner limits follow the region.')]}],
test:[
{v:[
qq('book1','Box volume','A roof has constant height 5 over #0 <= x <= 2#, #0 <= y <= 3#. What is the volume?',0,['30','Height 5 times floor area #2 · 3 = 6#.'],[
['10','You added 5 + 2 + 3. Volume counts unit cubes: each of the 6 floor squares holds 5 cubes, so 6 · 5 = 30. Rule: constant height times floor area.'],
['25','You used 5 · (2 + 3), adding the floor sides. A 2 by 3 floor has 6 squares, not 5. So 5 · 6 = 30. Rule: floor area is a product.'],
['6','That is the floor area 2 · 3, the integral of 1. The height 5 is missing: one floor square alone already holds 5 cubes. Rule: integrate the height, not 1.']],
()=>near(I2(()=>5,0,2,0,3),30)),
qq('book1','Integral of 1','Find #∫_0^4 ∫_0^2 1 dy dx#.',2,['8','With height 1 the integral is the floor area, #4 · 2 = 8#.'],[
['6','You added the sides 4 + 2. Inner gives 2, and #∫_0^4 2 dx = 8#: four strips of length 2. Rule: height 1 gives the floor area.'],
['2','You stopped after the inner integral. 2 is the length of one strip; the outer integral adds strips over width 4, giving 8. Rule: do both integrals.'],
['1','You copied the integrand. The integral of 1 is the length of the range: #∫_0^2 1 dy = 2#, then #∫_0^4 2 dx = 8#. Rule: ∫ 1 over a region is its size.']],
()=>near(I2(()=>1,0,4,0,2),8))]},
{v:[
qq('inner','Inner integral','Find the inner integral #∫_0^2 3x y^2 dy#.',1,['#8x#','#3x · \\frac{2^3}{3} = 8x#.'],[
['#24x#','You wrote y³ without dividing by 3: 3x · 8. The derivative of y³ is 3y², so 3xy² comes from xy³, giving 8x. Rule: divide by the new power.'],
['#12x#','You differentiated in y: 6xy, then put y = 2. Integration goes the other way: (xy³)′ in y is 3xy². At y = 2 it gives 8x. Rule: integrate, do not differentiate.'],
['#6y^2#','You integrated in x: #∫_0^2 3x y^2 dx = 6y^2#. The dy says y moves and x stays still. Try x = 1: #∫_0^2 3y^2 dy = 8#, which is 8x with no y left. Rule: the letter after d is the one that moves.']],
()=>near(S1(y=>3*1.5*y*y,0,2),12)),
qq('inner','Inner integral','Find the inner integral #∫_1^2 (2x + y) dy#.',3,['#2x + \\frac{3}{2}#','#2x · 1 + \\frac{4 − 1}{2}#.'],[
['#4x + 2#','You used only the top limit y = 2. Subtract the value at y = 1: (4x + 2) − (2x + ½) = 2x + 3/2. Rule: value at top minus value at bottom.'],
['#2x + 3#','You wrote y² without halving: 4 − 1 = 3. The derivative of y² is 2y, so y comes from y²/2, giving 3/2. Rule: ∫ y dy = y²/2.'],
['#2x + 1#','You turned y into 1, as in differentiation. On 1 to 2 the term y averages 1.5, so its integral over length 1 is 3/2. Rule: integrate each term in y.']],
()=>near(S1(y=>2*.7+y,1,2),2*.7+1.5))]},
{v:[
qq('s1','Rectangle','Find #∫_0^2 ∫_0^1 8xy dy dx#.',2,['8','Inner: #4x#. Outer: #2x^2# at 2 is 8.'],[
['16','You skipped the ½ inside: 8xy² at y = 1 gave 8x, then 4x² = 16. ∫ y dy = y²/2, so the slice is 4x, not 8x. Rule: divide by the new power in each integral.'],
['32','You skipped both halves: 8x, then 8x² = 32. Check: height 8xy is at most 16 and averages 4 over a floor of area 2, so about 8. Rule: ∫ t dt = t²/2 each time.'],
['2','You ran x from 0 to 1: 2x² = 2. The outer limits are 0 and 2: 2 · 2² = 8. Rule: the outer limits belong to the last d.']],
()=>near(I2((x,y)=>8*x*y,0,2,0,1),8)),
qq('s2','Rectangle','Find #∫_0^1 ∫_0^2 (3x^2 + 2y) dy dx#.',0,['6','Inner: #6x^2 + 4#. Outer: #2 + 4 = 6#.'],[
['5','You did not multiply 3x² by the y length 2: slice 3x² + 4, total 1 + 4 = 5. A constant in y over length 2 is 6x². Rule: every term is integrated over y.'],
['10','You wrote ∫ 6x² dx = 6x³ = 6, total 10. It is 2x³ = 2 at x = 1, total 6. Rule: divide by the new power.'],
['4','You dropped 3x² because it has no y, leaving ∫∫ 2y = 4. No y does not mean zero: #∫_0^2 3x^2 dy = 6x^2#. Rule: a constant integrates to constant × length.']],
()=>near(I2((x,y)=>3*x*x+2*y,0,1,0,2),6))]},
{v:[
qq('region','Area between','Find the area #∫_0^1 ∫_{x^2}^x 1 dy dx#.',1,['#\\frac{1}{6}#','#\\frac{1}{2} − \\frac{1}{3} = \\frac{1}{6}#.'],[
['#\\frac{5}{6}#','You added the two curves: ½ + ⅓. A strip between them has length x − x²: at x = ½ that is ¼, not ¾. Rule: strip length = top − bottom.'],
['#\\frac{1}{2}#','That is the area under y = x alone. The part under x² is outside the region: ½ − ⅓ = ⅙. Rule: subtract the bottom limit.'],
['#−\\frac{1}{6}#','You took bottom minus top: x² − x. At x = ½ that is −¼, but a length is positive. Top is x. Rule: the upper curve is the upper limit.']],
()=>near(I2(()=>1,0,1,x=>x*x,x=>x),1/6)),
qq('region','Curved floor','Find the area #∫_0^2 ∫_0^{x^2} 1 dy dx#.',3,['#\\frac{8}{3}#','Strip length #x^2#, and #∫_0^2 x^2 dx = \\frac{8}{3}#.'],[
['8','You took the rectangle 2 by 4. The top is the curve: at x = 1 the strip is only 1 long, not 4. Rule: put the curve as the inner limit.'],
['4','You differentiated x² to 2x and integrated that: 4. The inner integral of 1 from 0 to x² is simply x². At x = 2 it is 4 long. Rule: #∫_0^g 1 dy# = g.'],
['#\\frac{4}{3}#','You halved 8/3 as for a triangle. The inner integral already gives the exact strip length x², and its integral is 8/3. Rule: no extra half for curved floors.']],
()=>near(I2(()=>1,0,2,0,x=>x*x),8/3))]}]},

hard:{
goals:[['State the definition and Fubini’s theorem',''],['Set limits for regions between curves',''],['Use products, symmetry and average value','']],
idea:[
sc('hdef','Definition by sums',[say('Cut R into small rectangles of area ΔA, pick a point in each, and add #f · ΔA#. The limit, as all pieces shrink, is #∬_R f dA#.','Definition'),{fig:()=>plot({x:[-.3,3.3],y:[-.3,2.3],h:140,xt:[1,2,3],yt:[1,2],items:[['box',1,0,2,1],...[0,1,2,3].map(k=>['seg',k,0,k,2,'blue']),...[0,1,2].map(k=>['seg',0,k,3,k,'blue']),['dot',1.5,.5]]})},p('For continuous f on a closed bounded region with a piecewise smooth edge, the limit exists.')],{easy:'book1'}),
sc('hfub','Fubini’s theorem',[say('If f is continuous on the region, the double integral equals either iterated integral.','Theorem'),p('**Type I:** #a <= x <= b#, #g_1(x) <= y <= g_2(x)#: #∫_a^b ∫_{g_1}^{g_2} f dy dx#.'),p('**Type II:** #c <= y <= d#, #h_1(y) <= x <= h_2(y)#: #∫_c^d ∫_{h_1}^{h_2} f dx dy#.'),p('**Trap.** The outer limits are always constants.')],{easy:'region'}),
sc('hprops','Four tools',[{table:[['tool','statement'],['linear','#∬ (af + bg) = a ∬ f + b ∬ g#'],['area','#∬_R 1 dA = area(R)#'],['average','#\\frac{1}{area} ∬_R f dA#'],['symmetry','f odd in x, R mirrored: 0']]},p('**Product rule for boxes only:** if #f = g(x) h(y)# on a rectangle, then #∬ f = ∫ g dx · ∫ h dy#.')],{easy:'s2'}),
sc('hwhy','Why slicing works',[p('**Slices.** At a fixed x the solid has a flat cross-section of area #A(x) = ∫ f dy#. A thin slab has volume about #A(x) Δx#, and their sum tends to #∫ A(x) dx#.'),p('**Products.** In #∫∫ g(x) h(y) dy dx#, g(x) is a constant inside, so it comes out; then #∫ h dy# is one number and it comes out too.'),p('**Limit of the theorem.** For unbounded or wildly oscillating f the two orders can differ.')],{easy:'pic'})],
steps:[
sc('hs1','A product splits',[walk('∫_0^1 ∫_0^{ln 2} x e^y dy dx',[['= ∫_0^1 x dx · ∫_0^{ln 2} e^y dy','Rectangle floor and a product, so it splits.'],['= \\frac{1}{2} · (e^{ln 2} − e^0)','e to the ln 2 is 2, and e⁰ is 1.'],['= \\frac{1}{2} · 1 = \\frac{1}{2}','2 − 1 = 1.']])]),
sc('hs2','Between two curves',[walk('∬_R x dA, \\t{between } y = x^2 \\t{ and } y = 2x',[['x^2 = 2x → x = 0, 2','The curves meet here: outer limits.'],['∫_0^2 ∫_{x^2}^{2x} x dy dx','At x = 1: 2x = 2 is above x² = 1.'],['∫_0^2 (2x^2 − x^3) dx','x times the strip length 2x − x².'],['\\frac{16}{3} − 4 = \\frac{4}{3}','2 · 8 ÷ 3 minus 16 ÷ 4.']])]),
sc('hs3','Average value',[walk('f = xy, \\t{ on } [0, 2] × [0, 4]',[['∬ f = ∫_0^2 x dx · ∫_0^4 y dy','Product on a rectangle.'],['= 2 · 8 = 16','x²/2 at 2 and y²/2 at 4.'],['\\t{average} = \\frac{16}{8} = 2','Divide by the floor area 2 · 4.']])])],
drill:[
D('∫_0^π ∫_0^1 y sin x dy dx','Does it split into two integrals?',[['= ∫_0^π sin x dx · ∫_0^1 y dy','A product on a rectangle.'],['= 2 · \\frac{1}{2}','−cos π + cos 0 = 2.'],['= 1','The floor is a rectangle, so the two single results multiply.']],
 H('On a rectangle, a function g(x) times h(y) integrates to the product of two single integrals.','∫_0^2 ∫_0^1 xy dy dx',[['∫_0^2 x dx · ∫_0^1 y dy','A product on a rectangle splits into two one-letter integrals.'],['= 2 · \\frac{1}{2} = 1','#x^2/2# at 2 is 2 and #y^2/2# at 1 is ½; multiply them.']],'Split and multiply. Find the value.','∫_0^2 ∫_0^2 xy dy dx',['4','8','2'],'Each part is #∫_0^2 t dt = 2#, and 2 · 2 = 4. The 8 halves only one part, 2 · 4; but #(t^2/2)′ = t#, so each part needs the half. The 2 keeps one part and drops the other. Rule: multiply the two single integrals.'),()=>near(I2((x,y)=>y*Math.sin(x),0,Math.PI,0,1),1)),
D('∫_0^1 ∫_{x^2}^1 x dy dx','Top is 1, bottom is x².',[['\\t{inner} = x(1 − x^2)','x times the strip length.'],['∫_0^1 (x − x^3) dx','Multiply x into the strip length so each power integrates alone.'],['\\frac{1}{2} − \\frac{1}{4} = \\frac{1}{4}','Each power of x is raised by one and divided by the new power.']],
 H('The strip length is the top limit minus the bottom limit. A factor with only x multiplies that length.','∫_0^1 ∫_x^1 1 dy dx',[['\\t{inner} = 1 − x','A strip runs from the lower edge y = x up to y = 1.'],['∫_0^1 (1 − x) dx = \\frac{1}{2}','This is the area of a triangle with base 1 and height 1.']],'Strip length is top minus bottom. Find it.','∫_0^1 ∫_{x^3}^1 1 dy dx',['#\\frac{3}{4}#','#\\frac{1}{4}#','#\\frac{5}{4}#'],'Strip length #1 − x^3#, so 1 − ¼ = ¾. The ¼ is the part under #y = x^3#, outside R. The 5/4 adds it, but at x = 1 the strip is 1 − 1 = 0 long, not 2. Rule: integrate top − bottom.'),()=>near(I2(x=>x,0,1,x=>x*x,1),.25)),
D('\\t{average of } x + y \\t{ on } [0, 2] × [0, 2]','Integral divided by area.',[['∬ x = 4','2 (from x) times length 2.'],['∬ (x + y) = 8','y gives the same 4.'],['\\frac{8}{4} = 2','The average is the integral divided by the floor area, 2 by 2.']],
 H('Average value = the double integral divided by the floor area. For a straight-line height it is the height at the centre.','\\t{average of } x \\t{ on } [0, 4] × [0, 1]',[['∬ x = 8','#x^2# over 2 at 4 is 8, and the y length is 1.'],['8 ÷ 4 = 2','Divide the integral by the floor area, 4 times 1.']],'Find the average.','\\t{of } x \\t{ on } [0, 6] × [0, 1]',['3','18','6'],'#∫_0^6 x dx = 18# and the area is 6 · 1, so 18 ÷ 6 = 3. The 18 is not divided by the area: an average cannot pass the largest value 6. The 6 is that largest value, reached only at x = 6. Rule: average = integral ÷ area.'),()=>near(I2((x,y)=>x+y,0,2,0,2)/4,2))],
teach:[
['What is a double integral?','','It is the limit of sums of f times a small floor area. For f ≥ 0 that is the volume under the surface. Where f is negative the volume counts as negative. Example: f = 3 on a 2 by 4 floor gives 24.',''],
['Why can we integrate one letter at a time?','','Fix x and the solid has a cross-section of area A(x), the integral in y. Stacking thin slabs A(x) Δx gives the volume. Fubini says this is exact for continuous f, in either order.',''],
['How do you choose the limits?','','Draw the region. For dy dx, an upright strip at x enters at the bottom curve and leaves at the top one: those are inner limits. The outer limits are the smallest and largest x. Trap: outer limits never contain a letter.',''],
['When is an integral zero by symmetry?','','If the region mirrors across the y-axis and f(−x, y) = −f(x, y), the two halves cancel. Example: x³ on [−1, 1] × [0, 2] gives 0. Trap: check both the region and the function.','']],
mix:[
{v:[
qq('hs1','Product on a box','Find #∫_0^2 ∫_0^3 x^2 y dy dx#.',1,['12','#\\frac{8}{3} · \\frac{9}{2} = 12#.'],[
['#\\frac{43}{6}#','You added the two single integrals, 8/3 + 9/2. For a product they multiply: f = 1 on 2 by 3 gives area 6, not 2 + 3. Rule: product function, product of integrals.'],
['72','You wrote x³ · y² = 8 · 9 with no divisions. The pieces are x³/3 and y²/2: (8/3)(9/2) = 12. Rule: divide by the new power.'],
['36','You halved the y part but not the x part: 8 · 9/2. (x³)′ = 3x², so ∫ x² = x³/3 and 8/3 · 9/2 = 12. Rule: ∫ xⁿ = xⁿ⁺¹ ÷ (n + 1).']],
()=>near(I2((x,y)=>x*x*y,0,2,0,3),12),'\\frac{8}{3} · \\frac{9}{2} = 12',[['∫_0^2 x^2 dx = \\frac{8}{3}','This is the x factor: #x^3# over 3 evaluated at 2.'],['∫_0^3 y dy = \\frac{9}{2}','This is the y factor: #y^2# over 2 evaluated at 3.'],['\\t{product} = 12','A product on a rectangle means the two factors multiply.']]),
qq('hs1','Product on a box','Find #∫_0^1 ∫_0^{ln 3} x^3 e^y dy dx#.',3,['#\\frac{1}{2}#','#\\frac{1}{4} · (3 − 1) = \\frac{1}{2}#.'],[
['#\\frac{3}{4}#','You forgot the bottom value e⁰ = 1: ¼ · 3. Over y from 0 to ln 3 the integral is 3 − 1 = 2. Rule: subtract the value at the lower limit, even at 0.'],
['2','You used ∫ x³ dx = 1 by not dividing by 4: 1 · 2. (x⁴)′ = 4x³, so the x part is ¼. Rule: divide by the new power.'],
['#\\frac{9}{4}#','You added ¼ + 2. The two parts of a product multiply: ¼ · 2 = ½. Rule: ∬ g(x)h(y) = ∫ g · ∫ h.']],
()=>near(I2((x,y)=>x**3*Math.exp(y),0,1,0,Math.log(3)),.5),'\\frac{1}{4} · 2 = \\frac{1}{2}',[['∫_0^1 x^3 dx = \\frac{1}{4}','This is the x factor: #x^4# over 4 evaluated at 1.'],['∫_0^{ln 3} e^y dy = 2','#e^y# at ln 3 is 3, and at 0 it is 1, so subtract.'],['\\frac{1}{4} · 2 = \\frac{1}{2}','The two separate factors of the product are now multiplied.']])],
help:[H('On a rectangle, a product g(x) h(y) becomes two single integrals multiplied together.','∫_0^1 ∫_0^2 x y dy dx',[['∫_0^1 x dx = \\frac{1}{2}, ∫_0^2 y dy = 2','Each letter is integrated alone over its own limits.'],['\\frac{1}{2} · 2 = 1','The two parts of a product multiply.']],'Multiply the two parts.','∫_0^2 ∫_0^1 x^2 dy dx',['#\\frac{8}{3}#','#\\frac{11}{3}#','8'],'x part 8/3, y part #∫_0^1 1 dy = 1#: 8/3 · 1 = 8/3. The 11/3 adds them; with f = 1 on a 2 by 3 box adding gives 5, not the area 6. The 8 forgets to divide #x^3# by 3. Rule: multiply, and divide by the new power.')]},
{v:[
qq('hs2','Between curves','Find #∬_R y dA#, where #R# lies between #y = x^2# and #y = x#, #0 <= x <= 1#.',0,['#\\frac{1}{15}#','#∫_0^1 \\frac{x^2 − x^4}{2} dx = \\frac{1}{15}#.'],[
['#\\frac{2}{15}#','You forgot the ½ from ∫ y dy, leaving ∫(x² − x⁴) = 2/15. Over a strip from 0 to 1, y averages ½, so its integral is ½. Rule: ∫ y dy = y²/2.'],
['#\\frac{1}{60}#','You squared the difference: (x − x²)²/2. Limits go in separately: (x² − x⁴)/2. Check on 1 to 2: (4 − 1)/2 = 1.5, but (2 − 1)²/2 = 0.5. Rule: F(top) − F(bottom).'],
['#\\frac{1}{6}#','That is the area of R, the integral of 1. The integrand y is at most 1 here, so the answer is smaller than the area. Rule: integrate f, not 1.']],
()=>near(I2((x,y)=>y,0,1,x=>x*x,x=>x),1/15),'\\frac{1}{2}(\\frac{1}{3} − \\frac{1}{5}) = \\frac{1}{15}',[['\\t{inner} = \\frac{x^2 − x^4}{2}','Top squared minus bottom squared, halved.'],['∫_0^1 = \\frac{1}{2}(\\frac{1}{3} − \\frac{1}{5})','Both powers come from the halved strip value, so keep the one half.'],['= \\frac{1}{15}','One third minus one fifth is two fifteenths, and half of it is this.']]),
qq('hs2','Between curves','Find #∬_R 2x dA#, #R#: #x^2 <= y <= 4#, #0 <= x <= 2#.',2,['8','#∫_0^2 2x(4 − x^2) dx = 16 − 8 = 8#.'],[
['16','You used the whole rectangle 0 ≤ y ≤ 4: ∫ 8x = 16. The part under y = x² is outside R. At x = 1 the strip is 3 long, not 4. Rule: the bottom curve is the lower limit.'],
['#\\frac{16}{3}#','That is the area of R: ∫(4 − x²) = 16/3. The integrand 2x is missing. At x = 1 the slice is 2 · 3 = 6, not 3. Rule: multiply strip length by f.'],
['−8','You subtracted top from bottom: x² − 4. At x = 1 that length is −3. Lengths are positive: 4 − x² = 3. Rule: upper limit = upper curve.']],
()=>near(I2(x=>2*x,0,2,x=>x*x,4),8),'∫_0^2 (8x − 2x^3) dx = 8',[['\\t{inner} = 2x(4 − x^2)','f times strip length.'],['= 8x − 2x^3','Multiply 2x into the bracket before integrating term by term.'],['16 − 8 = 8','4x² and x⁴/2 at 2.']])],
help:[H('The inner integral runs from the lower curve to the upper curve. Put each curve in for y and subtract.','∫_0^1 ∫_x^1 2y dy dx',[['\\t{inner} = 1 − x^2','y² at top minus bottom.'],['∫_0^1 = \\frac{2}{3}','The antiderivative is x minus #x^3# over 3, taken at 1.']],'Top minus bottom. Find the value.','∫_0^1 ∫_0^x 2y dy dx',['#\\frac{1}{3}#','1','#\\frac{1}{2}#'],'Inner #x^2#, then #∫_0^1 x^2 dx = 1/3#. The 1 does not divide #x^3# by 3; check #(x^3/3)′ = x^2#. The ½ is the floor area, the integral of 1, not of 2y. Rule: integrate the inner result, x in place of y.')]},
{v:[
qq('hs3','Average value','Find the average of #x^2# over #[0, 3] × [0, 2]#.',2,['3','#∬ x^2 dA = 9 · 2 = 18#, divided by the area 6.'],[
['18','You gave the integral 9 · 2 = 18 without dividing by the floor area 6. An average of x² cannot exceed its largest value 9. Rule: average = integral ÷ area.'],
['9','You divided 18 by the y length 2 only. The floor area is 3 · 2 = 6, so 18 ÷ 6 = 3. Rule: divide by the whole area.'],
['4.5','You averaged the end values (0 + 9) ÷ 2. That works only for straight lines: at x = 1.5, x² is 2.25, not 4.5. Rule: integrate, then divide by the area.']],
()=>near(I2(x=>x*x,0,3,0,2)/6,3),'\\frac{18}{6} = 3',[['∬ = 9 · 2 = 18','∫ x² = 9, length 2.'],['\\t{area} = 6','The floor is a 3 by 2 rectangle, needed for the average.'],['18 ÷ 6 = 3','Average height is total volume divided by floor area.']]),
qq('hs3','Average value','Find the average of #6xy# over #[0, 2] × [0, 1]#.',0,['3','Integral #6 · 2 · \\frac{1}{2} = 6#, area 2.'],[
['6','You stopped at the integral 6. The floor area is 2, so the average height is 6 ÷ 2 = 3. Rule: divide the integral by the area.'],
['12','That is f at the far corner, 6 · 2 · 1: the largest value. An average lies below it, since f is 0 along two edges. Rule: average = ∬ f ÷ area.'],
['1','You divided by the perimeter, 6. Averaging over a region uses its area 2 · 1 = 2: 6 ÷ 2 = 3. Rule: divide by area.']],
()=>near(I2((x,y)=>6*x*y,0,2,0,1)/2,3),'\\frac{6}{2} = 3',[['∬ 6xy = 6 · 2 · \\frac{1}{2}','On a rectangle the x and y factors integrate separately.'],['\\t{area} = 2','The floor rectangle is 2 wide and 1 deep.'],['6 ÷ 2 = 3','Divide the integral by the area to get the average height.']])],
help:[H('The average is the double integral divided by the area of the floor: the flat roof height giving the same volume.','\\t{average of 5 on a 2 by 3 floor}',[['∬ 5 dA = 5 · 6 = 30','A constant height times the floor area 2 · 3.'],['30 ÷ 6 = 5','Divide by the area: a constant averages to itself.']],'Integral 40, area 8. Average?','40 ÷ 8',['5','320','40'],'40 ÷ 8 = 5. The 320 multiplies: a flat roof 5 high on area 8 holds 40, so its average is 5, not 320. The 40 forgets to divide by the area. Rule: average = integral ÷ area.')]}],
test:[
{v:[
qq('hprops','Symmetry','Find #∬_R x^3 dA#, #R = [−1, 1] × [0, 2]#.',3,['0','x³ is odd and R mirrors in the y-axis.'],[
['1','You added both halves as positive: 2 · ¼ · 2 = 1. For x < 0, x³ is negative: (−1)³ = −1. The halves ½ and −½ cancel. Rule: odd in x on a mirrored region gives 0.'],
['#\\frac{1}{2}#','You integrated x from 0 to 1 only: ¼ · 2. The left half gives −½, so the total is 0. Rule: use both limits, −1 and 1.'],
['4','That is the area of R, the integral of 1. The height x³ is between −1 and 1 and averages 0. Rule: integrate f, then use symmetry.']],
()=>near(I2(x=>x**3,-1,1,0,2),0)),
qq('hprops','Symmetry','Find #∬_R (y + 5) dA#, #R = [0, 1] × [−2, 2]#.',1,['20','The y part cancels; 5 times area 4 is 20.'],[
['0','You let the odd term y kill the whole integral. Only y cancels; the 5 stays: 5 · 4 = 20. Rule: symmetry applies term by term.'],
['24','You counted y as positive on both halves, adding 4. At y = −1 it is −1, so halves cancel. Rule: an odd term on a mirrored region gives 0.'],
['5','You gave the constant 5 without the floor area 1 · 4 = 4. Each unit square holds volume 5. Rule: ∬ c dA = c × area.']],
()=>near(I2((x,y)=>y+5,0,1,-2,2),20))]},
{v:[
qq('hfub','Limits','The triangle with corners #(0, 0)#, #(2, 0)#, #(2, 4)#. Which is #∬ f dA#?',2,['#∫_0^2 ∫_0^{2x} f dy dx#','The strip at x runs from 0 to the line 2x.'],[
['#∫_0^2 ∫_{2x}^4 f dy dx#','This is the part above the line y = 2x. The point (2, 1) is in the triangle but has 1 < 2x = 4. Rule: test one point in your limits.'],
['#∫_0^4 ∫_0^{2x} f dy dx#','x was run to 4, the largest y. The triangle ends at x = 2: the point (3, 1) is outside. Rule: outer limits are the range of the outer letter.'],
['#∫_0^{2x} ∫_0^2 f dy dx#','The outer limit holds x, so x stays in the answer. Try f = 1: inner #∫_0^2 1 dy = 2#, outer #∫_0^{2x} 2 dx = 4x#, not the area 4. Rule: outer limits are constants.']],
()=>near(I2(()=>1,0,2,0,x=>2*x),4)),
qq('hfub','Limits','The triangle with corners #(0, 0)#, #(0, 3)#, #(3, 3)#. Which is #∬ f dA#?',0,['#∫_0^3 ∫_x^3 f dy dx#','The strip goes from the line y = x up to y = 3.'],[
['#∫_0^3 ∫_0^x f dy dx#','That is the triangle below y = x. The corner (0, 3) has 3 > x = 0, so it is left out. Rule: check each corner against the limits.'],
['#∫_0^3 ∫_0^3 f dy dx#','This is the whole square, area 9. The triangle has area 4.5: the strip must start at y = x. Rule: use the slanted edge as a limit.'],
['#∫_x^3 ∫_0^3 f dy dx#','The x sits on the outer integral. Try f = 1: inner 3, outer #∫_x^3 3 dx = 9 − 3x#, not the area 4.5. Put the letter limit inside: y from x to 3. Rule: outer limits are numbers.']],
()=>near(I2(()=>1,0,3,x=>x,3),4.5))]},
{v:[
qq('hs3','Volume','Volume under #z = 4 − x − y# over #[0, 1] × [0, 2]#?',1,['5','#∬ 4 dA = 8#, minus #∬ x dA = 1# and #∬ y dA = 2#.'],[
['8','You used height 4 everywhere. The roof drops: at (1, 2) it is only 1. Subtract ∬ x = 1 and ∬ y = 2. Rule: integrate every term of f.'],
['2','You used the height at the far corner, 1, times area 2. That is the lowest point. Height at the centre is 2.5, and 2.5 · 2 = 5. Rule: integrate, do not sample a corner.'],
['7','You subtracted the x term but not the y term: 8 − 1. ∬ y = 1 · 2²/2 = 2, so 8 − 1 − 2 = 5. Rule: linearity covers all terms.']],
()=>near(I2((x,y)=>4-x-y,0,1,0,2),5)),
qq('hs3','Volume','Volume under #z = x^2 + y^2# over #[0, 1] × [0, 1]#?',3,['#\\frac{2}{3}#','#\\frac{1}{3} + \\frac{1}{3}#.'],[
['2','You used the corner height f(1, 1) = 2 times area 1. Most of the floor is lower: at the centre f = ½. Rule: integrate f over the floor.'],
['#\\frac{1}{3}#','You counted only the x² term. The y² term adds another ⅓. Check at (0, 1): the height is 1, not 0. Rule: each term is integrated.'],
['#\\frac{1}{9}#','You multiplied ∫x² and ∫y², which is right for x²y², not a sum. For a sum, add: ⅓ + ⅓. Rule: sums add, products split into products.']],
()=>near(I2((x,y)=>x*x+y*y,0,1,0,1),2/3))]}]}
});
}
