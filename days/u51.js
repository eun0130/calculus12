/* University prep day 51. Vector fields: an arrow at every point. */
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
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>near(v,b[i]));
/* numeric gradient and partial derivatives */
const grad=(f,x,y,h=1e-5)=>[(f(x+h,y)-f(x-h,y))/(2*h),(f(x,y+h)-f(x,y-h))/(2*h)];
const len=v=>Math.hypot(...v), L=Math.log;

/* one arrow from (x, y) along (u, v), as plot items */
const arrow=(x,y,u,v,c='blue')=>{const n=Math.hypot(u,v);if(n<1e-9)return[['seg',x-.05,y,x+.05,y,c]];const a=u/n,b=v/n,h=Math.min(.18,n*.45),X=x+u,Y=y+v;return[['seg',x,y,X,Y,c],['seg',X,Y,X-h*a+h*.6*b,Y-h*b-h*.6*a,c],['seg',X,Y,X-h*a-h*.6*b,Y-h*b+h*.6*a,c]]};
/* the field F drawn on a small grid, each arrow shrunk by s */
const field=(F,s,h=190,more=[])=>plot({x:[-3.86,3.86],y:[-2,2],h,xt:[-2,2],yt:[-1,1],items:[...[-2,-1,0,1,2].flatMap(x=>[-1,0,1].flatMap(y=>{const[u,v]=F(x,y);return arrow(x,y,u*s,v*s)})),...more]});
const spin=(x,y)=>[-y,x], out=(x,y)=>[x,y];

LESSON({id:'u51',min:40,
easy:{
goals:[['Read the arrow of a field at any point',''],['Find the length of an arrow and picture a field',''],['Build the gradient field of a height function','']],
idea:[
sc('why','Numbers became arrows',[say('In week 9 the [[ugrad|gradient]] gave one arrow at each point of a hill. A **vector field** is any rule like that: every point gets its own arrow.'),{uses:[['Wind','','A weather map shows speed and direction at each town.',''],['Water','','A river flows faster in the middle than at the bank.',''],['Force','','Gravity pulls every point toward the Earth.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** A [[uvfield]] in the plane is #F(x, y) = (P, Q)#. #P# is the sideways part, #Q# the upward part. The length of the arrow is #\\sqrt{P^2 + Q^2}#.'),p('**Reason.** An arrow is two moves, across then up. They form a right triangle, so Pythagoras gives the length.'),p('**Tiny check.** #F = (−y, x)# at #(3, 4)# is #(−4, 3)#, and #\\sqrt{16 + 9} = 5#.')]),
sc('book2','One full example',[p('**Question.** For #F = (x + y, 2x)#, find the arrow at #(1, 3)# and its length.'),p('**First part.** #P = x + y = 1 + 3 = 4#.'),p('**Second part.** #Q = 2x = 2 · 1 = 2#.'),p('**Answer.** The arrow is #(4, 2)#: 4 right and 2 up. Its length is #\\sqrt{16 + 4} = \\sqrt{20}#, about 4.47.')]),
sc('pic','Pick a point',[{pick:{v:0,o:[[0,'(2, 0)'],[1,'(0, 1)'],[2,'(−2, 0)']]},live:k=>{const[x,y]=[[2,0],[0,1],[-2,0]][k],[u,v]=spin(x,y);return{fig:field(spin,.35,180,[...arrow(x,y,u*.5,v*.5,'red'),['dot',x,y]]),math:'F = (−y, x) = ('+neg(0-y)+', '+neg(x)+')',say:['Put #x# and #y# into both parts. The red arrow is the result, drawn shorter to fit.','']}}}]),
sc('spread','Two patterns to know',[{fig:()=>field(out,.3,150)},say('#F = (x, y)# points **away** from the middle: a spreading field.'),{fig:()=>field(spin,.3,150)},say('#F = (−y, x)# turns **around** the middle: a spinning field.')]),
sc('gfield','Arrows from a hill',[say('A height function #f# gives a field: its gradient #∇f = (f_x, f_y)#. For #f_x# freeze #y#, for #f_y# freeze #x#. Power rule: bring the power down, then lower it by 1.'),walk('f = x^2 y^3',[['f_x = 2x · y^3','#y³# is a fixed number here. Power 2 comes down, and #x²# becomes #x#.'],['f_y = x^2 · 3y^2','Now #x²# is fixed. Power 3 comes down, and #y³# becomes #y²#.'],['∇f = (2xy^3, 3x^2 y^2)','First part sideways, second part upward.']])]),
sc('map','How it connects',[{map:[['uvfield','Today: an arrow at each point',''],['ugrad','Gradient: one kind of field',''],['upartial','One letter moves at a time',''],['power','The rule used in gradients','']]}])],
steps:[
sc('s1','Read one arrow',[walk('F = (xy, x − y), \\t{ at } (3, 2)',[['P = 3 · 2 = 6','The first part is the sideways move.'],['Q = 3 − 2 = 1','The second part is the upward move.'],['F = (6, 1)','Start at #(3, 2)#, go 6 right and 1 up.']])]),
sc('s2','Length of an arrow',[walk('F = (2x, −y), \\t{ at } (3, 8)',[['F = (6, −8)','#2 · 3 = 6#, and minus 8 means 8 down.'],['6^2 + (−8)^2 = 100','A square is never negative: #(−8)² = 64#.'],['\\t{length} = \\sqrt{100} = 10','Pythagoras: the length is the root of the sum of the two squares.']])]),
sc('s3','Where is there no wind?',[walk('F = (x − 2, y + 1)',[['x − 2 = 0 → x = 2','A zero arrow needs the sideways part 0.'],['y + 1 = 0 → y = −1','And also the upward part 0, at the same point.'],['(2, −1)','Check by putting it back in: #(2 − 2, −1 + 1) = (0, 0)#.']])])],
drill:[
D('F = (x + 2y, x), \\t{ at } (1, 2)','Put #x = 1# and #y = 2# into each part.',[['P = 1 + 2 · 2 = 5','Put in #x = 1# and #y = 2#, and multiply before you add.'],['Q = 1','The second part is #x#.'],['F = (5, 1)','Write the sideways part first and the upward part second.']],
 H('A field has two formulas, #P# for the sideways move and #Q# for the upward move. Put the point into each one.','F = (x + y, y), (2, 3)',[['P = 2 + 3 = 5','Here #x# stands for 2 and #y# for 3, so add them.'],['Q = 3','The second part is #y#. Your problem works the same way.']],'Put #x# and #y# into both parts. Find the arrow.','F = (x − y, x), (5, 1)',['#(4, 5)#','#(6, 5)#','#(5, 4)#'],'#P = 5 − 1 = 4# and #Q = 5#. #(6, 5)# added, #5 + 1 = 6#. #(5, 4)# swapped the parts. Rule: first formula is sideways, second is upward.'),()=>same([1+2*2,1],[5,1])),
D('\\t{length of } (5, 12)','Square each part, add, take the root.',[['25 + 144 = 169','Squares of the two moves.'],['\\sqrt{169} = 13','Take the root last, because 13 times 13 is 169.']],
 H('The two parts of an arrow are the legs of a right triangle. The arrow is the long side, so square, add, and take the square root.','\\t{length of } (3, 4)',[['9 + 16 = 25','Square each leg of the triangle first: #3 · 3# and #4 · 4#.'],['\\sqrt{25} = 5','The root turns the squared length back into a length.']],'Square, add, root. Find the length.','(8, 6)',['10','14','100'],'#64 + 36 = 100#, root 10. The 14 adds 8 and 6, the straight arrow is shorter. The 100 skips the root. Rule: length = root of the sum of squares.'),()=>near(len([5,12]),13)),
D('f = x^2 + 3y, \\t{ find } ∇f','Freeze the other letter.',[['f_x = 2x','#3y# is a constant: its rate is 0.'],['f_y = 3','The term #x²# does not move with #y#, and #3y# grows 3 per step.'],['∇f = (2x, 3)','Put the #x# rate first and the #y# rate second to form the field.']],
 H('The gradient has two parts: the rate of #f# in #x# with #y# frozen, and the rate in #y# with #x# frozen. A frozen term alone has rate 0.','f = x^3 + y',[['f_x = 3x^2','Power rule; #y# is frozen.'],['f_y = 1','The term #x³# is frozen, and #y# alone grows at rate 1.']],'Differentiate once in #x#, once in #y#.','f = x^2 + 5y',['#(2x, 5)#','#(2x, 5y)#','#(x, 5)#'],'#(2x, 5)#. #(2x, 5y)# kept #y#: the rate of #5y# is 5, from #y = 1# to 2 it grows by 5. #(x, 5)# lost the 2 of the power rule. Rule: #(xⁿ)′ = n xⁿ⁻¹#.'),()=>same(grad((x,y)=>x*x+3*y,4,7),[8,3])),
D('F = (x − 3, 2y − 8), \\t{ when is it } (0, 0)?','Set both parts to 0.',[['x − 3 = 0 → x = 3','No sideways push means the first formula equals 0.'],['2y − 8 = 0 → y = 4','No upward push means the second formula equals 0.'],['(3, 4)','Both parts must be 0 at the same point, so join the answers.']],
 H('The zero arrow means no move at all. So each of the two formulas must equal 0 at the same point. Solve each one.','F = (x − 1, y − 5)',[['x = 1','The first part #x − 1# is zero only when #x# is 1.'],['y = 5','The second part #y − 5# is zero only when #y# is 5.']],'Make both parts 0. Find the point.','F = (x + 2, y − 3)',['#(−2, 3)#','#(2, −3)#','#(3, −2)#'],'#x = −2, y = 3#. #(2, −3)# kept the signs: #2 + 2 = 4#, not 0. #(3, −2)# swapped #x# and #y#. Rule: solve each part for its own letter and check by putting it back.'),()=>same([3-3,2*4-8],[0,0]))],
memo:{t:['Vector fields',''],cards:[['#F = (P, Q)#',['one arrow at each point','']],['#\\sqrt{P^2 + Q^2}#',['length of the arrow','']],['#∇f = (f_x, f_y)#',['gradient field','']],['#(−y, x)#',['spins around the middle','']]]},
mix:[
{v:[
qq('book2','Arrow at a point','For #F = (2x − y, xy)#, find the arrow at #(3, 1)#.',0,['#(5, 3)#','#2 · 3 − 1 = 5# and #3 · 1 = 3#.'],[
['#(3, 5)#','You swapped the parts. The first formula #2x − y = 5# is the sideways move: from #x = 3# the tip is at 8, not 6. Rule: keep the order #(P, Q)#.'],
['#(7, 3)#','You added: #2 · 3 + 1 = 7#. The formula is #2x − y#, and #6 − 1 = 5#. Rule: keep the sign that stands in the formula.'],
['#(5, 4)#','You added #x + y = 4# for the second part. #xy# means #x# times #y#: #3 · 1 = 3#. Rule: letters side by side are multiplied.']],
()=>same([2*3-1,3*1],[5,3]),'F(3, 1) = (5, 3)',[['P = 6 − 1 = 5','The first formula #2x − y# gives the sideways part at #(3, 1)#.'],['Q = 3 · 1 = 3','The second formula #xy# gives the upward part: #x# times #y#.']]),
qq('s2','Length','For #F = (y, x − 1)#, how long is the arrow at #(4, 4)#?',2,['5','The arrow is #(4, 3)#, and #\\sqrt{16 + 9} = 5#.'],[
['7','You added the parts: #4 + 3#. Walking 4 then 3 is 7, but the straight arrow is #√(16 + 9) = 5#. Rule: length = root of the sum of squares.'],
['25','You stopped before the root. #4² + 3² = 25# is the length squared, and #5² = 25#. Rule: take the square root last.'],
['#\\sqrt{32}#','You measured the point #(4, 4)#, not the arrow. #F# there is #(y, x − 1) = (4, 3)#, of length 5. Rule: first find the arrow, then measure it.']],
()=>near(len([4,4-1]),5),'\\sqrt{4^2 + 3^2} = 5',[['F = (4, 3)','Put #x = 4# and #y = 4# into #(y, x − 1)# before measuring.'],['\\sqrt{25} = 5','Pythagoras: 16 plus 9 is 25, and the root is the length.']])],
help:[H('First put the point into both formulas to get the arrow. If a length is asked, then square both parts, add, and take the root.','F = (x, y − 1), (3, 5)',[['F = (3, 4)','Put #x = 3# and #y = 5# into both formulas to get the arrow.'],['\\sqrt{9 + 16} = 5','The arrow is the long side of a triangle with legs 3 and 4.']],'Find the arrow first, then its length.','F = (x, 2y), (6, 4)',['10','14','#\\sqrt{52}#'],'#F = (6, 8)#, length 10. The 14 adds 6 and 8. #√52# measures the point #(6, 4)#, not the arrow. Rule: evaluate #F# first, then use Pythagoras.')]},
{v:[
qq('gfield','Gradient field','Find the gradient field of #f = x^3 y#.',1,['#(3x^2 y, x^3)#','#y# frozen gives #3x^2 y#; #x# frozen gives #x^3#.'],[
['#(3x^2, 1)#','You dropped the frozen letter. It multiplies, so it stays: at #y = 5, f = 5x³# and the rate is #15x²#, not #3x²#. Rule: a constant factor survives differentiation.'],
['#(x^3, 3x^2 y)#','You swapped the parts. The first is the #x# rate: at #(1, 2)#, moving #x# changes #f# at rate #3 · 2 = 6#, not 1. Rule: #∇f = (f_x, f_y)# in that order.'],
['#(3x^2 y, 0)#','You called the #y# rate 0. #f = x³ · y# grows with #y#: at #x = 2# it is #8y#, rate 8. Rule: only a term without #y# has #y# rate 0.']],
()=>same(grad((x,y)=>x**3*y,2,5),[3*4*5,8]),'∇f = (3x^2 y, x^3)',[['f_x = 3x^2 y','Hold #y# fixed and use the power rule on #x³#.'],['f_y = x^3','Hold #x# fixed, so #x³# is a number multiplying #y#.']]),
qq('gfield','Gradient field','Find the gradient field of #f = x^2 + y^4#.',3,['#(2x, 4y^3)#','Power rule in each letter: #2x# and #4y^3#.'],[
['#(2x + y^4, x^2 + 4y^3)#','You kept the frozen term. A term without #x# does not move when #x# moves: at #x = 0# or 9, #y⁴# is the same. Rule: the rate of a frozen term is 0.'],
['#(x, y^3)#','You lowered the powers but did not bring them down. At #x = 3# the rate of #x²# is 6, not 3. Rule: #(xⁿ)′ = n xⁿ⁻¹#.'],
['#(2x^2, 4y^4)#','You brought the power down but kept it. At #x = 3# that gives 18, but #x²# from 3 to 3.01 rises only 0.0601, rate 6. Rule: lower the power by 1.']],
()=>same(grad((x,y)=>x*x+y**4,3,2),[6,32]),'∇f = (2x, 4y^3)',[['f_x = 2x','The term #y⁴# is frozen, so only #x²# changes.'],['f_y = 4y^3','The term #x²# is frozen, and the power 4 comes down on #y#.']])],
help:[H('#f_x#: treat #y# as a fixed number. #f_y#: treat #x# as a fixed number. A fixed factor stays; a fixed term on its own disappears.','f = x^2 y',[['f_x = 2xy','Only #x# moves, so #y# stays in front as a fixed factor.'],['f_y = x^2','Only #y# moves, so #x²# stays in front as a fixed factor.']],'Freeze one letter at a time. Find #∇f#.','f = x y^2',['#(y^2, 2xy)#','#(1, 2y)#','#(2xy, y^2)#'],'#(y², 2xy)#. #(1, 2y)# dropped the factors: at #y = 3, f = 9x# has rate 9, not 1. #(2xy, y²)# swapped the order. Rule: first part is the #x# rate.')]}],
test:[
{v:[
qq('book1','Read an arrow','For #F = (x^2, x + y)#, what is the arrow at #(−2, 5)#?',2,['#(4, 3)#','#(−2)^2 = 4# and #−2 + 5 = 3#.'],[
['#(−4, 3)#','You wrote #(−2)² = −4#. A negative times a negative is positive: #(−2)(−2) = 4#. Rule: a square is never negative.'],
['#(4, 7)#','You added #2 + 5#, losing the minus of #x#. #−2 + 5 = 3#: start at #−2# and go 5 up the number line. Rule: put negative numbers in with brackets.'],
['#(3, 4)#','You swapped the parts. #x² = 4# belongs to the first, sideways slot. Rule: #F = (P, Q)# keeps its order.']],
()=>same([(-2)**2,-2+5],[4,3])),
qq('book1','Read an arrow','For #F = (3y, x − y)#, what is the arrow at #(4, −1)#?',0,['#(−3, 5)#','#3 · (−1) = −3# and #4 − (−1) = 5#.'],[
['#(−3, 3)#','You did #4 − 1 = 3#. Here #y = −1#, so #x − y = 4 − (−1) = 5#. Rule: subtracting a negative adds.'],
['#(12, 5)#','You used #x# in the first part: #3 · 4#. The formula is #3y = 3 · (−1) = −3#. Rule: read which letter each part uses.'],
['#(3, 5)#','You lost the sign of #3 · (−1)#. Three steps of #−1# end at #−3#. Rule: positive times negative is negative.']],
()=>same([3*-1,4-(-1)],[-3,5]))]},
{v:[
qq('s2','Length','How long is the arrow #(−9, 12)#?',1,['15','#\\sqrt{81 + 144} = \\sqrt{225} = 15#.'],[
['3','You added #−9 + 12#. A move 9 left does not cancel a move 12 up. Squares are 81 and 144, sum 225. Rule: square first, then add.'],
['21','You added #9 + 12#, the walk around the corner. The straight line is shorter: #√225 = 15#. Rule: use Pythagoras.'],
['#\\sqrt{63}#','You did #144 − 81#, using #(−9)² = −81#. It is #+81#, so the sum is 225. Rule: squares are never negative.']],
()=>near(len([-9,12]),15)),
qq('s2','Length','#F = (x, y)#. Which point has an arrow of length 13?',3,['#(−5, 12)#','#\\sqrt{25 + 144} = 13#.'],[
['#(6, 7)#','You looked for parts that add to 13. Here #√(36 + 49) = √85#, about 9.2. Rule: length is not the sum of the parts.'],
['#(13, 13)#','Each part alone is 13, so the arrow is #√338#, about 18.4. The long side beats each leg. Rule: combine both parts by Pythagoras.'],
['#(9, 4)#','#81 − 16# gives 65 and #81 + 16# gives 97; neither is 169. You need #x² + y² = 13²#. Rule: check the sum of squares.']],
()=>near(len([-5,12]),13)&&[[6,7],[13,13],[9,4]].every(v=>!near(len(v),13)))]},
{v:[
qq('spread','Name the pattern','Which field turns around the origin?',0,['#(−y, x)#','At #(1, 0)# it points up, at #(0, 1)# left: a turn.'],[
['#(x, y)#','This spreads out: at #(1, 0)# it is #(1, 0)#, straight away from the middle, and at #(0, 1)# straight up. Rule: a spin is sideways to the line from the centre.'],
['#(1, 0)#','This is the same arrow everywhere: a steady wind to the right. At #(0, 1)# and #(0, −1)# it still points right. Rule: a spin changes direction around the circle.'],
['#(−x, −y)#','This pulls inward: at #(1, 0)# it is #(−1, 0)#, toward the middle. Rule: a spin has #x · P + y · Q = 0#, here it is #−1#.']],
()=>[[1,0],[0,1],[2,3]].every(([x,y])=>x*-y+y*x===0)),
qq('spread','Name the pattern','Which field points straight toward the origin at every other point?',2,['#(−x, −y)#','At #(2, 3)# it is #(−2, −3)#, back to #(0, 0)#.'],[
['#(x, y)#','This points away: at #(2, 3)# the arrow #(2, 3)# ends at #(4, 6)#, farther out. Rule: toward the centre means minus the position.'],
['#(−y, x)#','This turns: at #(2, 0)# it points up, not left toward the middle. Rule: inward arrows are opposite to the position #(x, y)#.'],
['#(−1, −1)#','This is one fixed direction. At #(−2, −2)# it points farther away from the origin. Rule: the direction must depend on where you stand.']],
()=>[[2,3],[-2,-2]].every(([x,y])=>(2+-x===2-x)&&x*-x+y*-y<0&&x*-y-y*-x===0))]},
{v:[
qq('gfield','Gradient field','Find #∇f# at #(1, 2)# for #f = x^2 y + y#.',3,['#(4, 2)#','#2xy = 4# and #x^2 + 1 = 2#.'],[
['#(4, 1)#','You forgot #x² y# in the #y# rate. It is #x² + 1#, at #x = 1# that is 2. Rule: differentiate every term that holds the moving letter.'],
['#(6, 2)#','You kept the lone #y# in the #x# rate: #2xy + y#. That term does not move with #x#, so its rate is 0, giving 4. Rule: frozen terms vanish.'],
['#(2, 4)#','You swapped the parts. The #x# rate #2xy = 4# comes first. Rule: #∇f = (f_x, f_y)#.']],
()=>same(grad((x,y)=>x*x*y+y,1,2),[4,2])),
qq('gfield','Gradient field','Find #∇f# at #(2, 1)# for #f = x y^3 − x^2#.',1,['#(−3, 6)#','#y^3 − 2x = −3# and #3x y^2 = 6#.'],[
['#(1, 6)#','You dropped #−x²# from the #x# rate, leaving #y³ = 1#. Its rate is #−2x = −4#, so #1 − 4 = −3#. Rule: differentiate every term.'],
['#(5, 6)#','You lost the minus: #1 + 4#. The term is #−x²#, which falls as #x# grows. Rule: keep the sign of each term.'],
['#(−3, 2)#','You did not bring down the 3: #x · y² = 2#. The rate of #2y³# at #y = 1# is 6. Rule: #(yⁿ)′ = n yⁿ⁻¹#.']],
()=>same(grad((x,y)=>x*y**3-x*x,2,1),[-3,6]))]}]},

hard:{
goals:[['Define vector fields, gradient fields and potentials',''],['Test whether a field is a gradient and find #f#',''],['Describe the flow lines of a field','']],
idea:[
sc('hdef','Exact definitions',[say('A vector field on a region #D# is a function that gives each point of #D# a vector: #F = (P, Q)#, or #(P, Q, R)# in space. It is continuous when every part is.','Definition'),p('#F# is **conservative** (a [[ugrad|gradient]] field) if #F = ∇f# on #D# for some function #f#, called a **potential**. Potentials differ by a constant on a connected region.')],{easy:'book1'}),
sc('htest','The mixed-partials test',[say('If #F = ∇f# and #P, Q# have continuous partials, then #P_y = Q_x#.','Theorem'),p('**Proof.** #P_y = f_{xy}# and #Q_x = f_{yx}#, and mixed partials agree when continuous.'),p('**Converse** needs #D# with no holes (simply connected). #(−y, x) ÷ (x^2 + y^2)# passes the test away from the origin but has no potential there.')],{easy:'gfield'}),
sc('hflow','Flow lines',[{fig:()=>field(spin,.3,130)},say('A flow line is a path whose velocity is the field: #x′ = P#, #y′ = Q#. Where #P != 0#, its slope is #\\frac{dy}{dx} = \\frac{Q}{P}#.'),p('For #(−y, x)#: #dy/dx = −x/y#, so #x^2 + y^2 = C#, circles.')],{easy:'spread'}),
sc('hln','A gradient with ln',[walk('f = ln(x^2 + y^2)',[['f_x = \\frac{1}{x^2 + y^2} · 2x','Chain rule: #ln# of a box gives 1 over the box, times the box rate. #y²# is frozen, so the box rate is #2x#.'],['f_y = \\frac{2y}{x^2 + y^2}','Same steps with #y# moving.'],['\\t{length of } ∇f = \\frac{2}{r}','#r = √(x² + y²)#: the parts are #2x/r²# and #2y/r²#.']])],{easy:'gfield'})],
steps:[
sc('hs1','Find a potential',[walk('F = (2xy, x^2 + 3y^2)',[['P_y = 2x = Q_x','Test passes on the whole plane.'],['f = x^2 y + g(y)','Integrate #P# in #x#. The constant may depend on #y#.'],['f_y = x^2 + g′(y) = Q','Match this with #Q#: then #g′ = 3y²#, so #g = y³#.'],['f = x^2 y + y^3','Check the answer: its gradient gives both parts of #F# back.']])]),
sc('hs2','A flow line through a point',[walk('F = (x, −y), \\t{ through } (2, 3)',[['\\frac{dy}{dx} = −\\frac{y}{x}','A flow line has slope #Q# over #P#, here #−y# divided by #x#.'],['ln |y| = −ln |x| + c','Separate the letters, #dy/y = −dx/x#, then integrate both sides.'],['xy = 6','So #xy# is constant; put in #(2, 3)#.']])])],
drill:[
D('F = (y + 2x, x), \\t{ find } f','Integrate #P# in #x# first.',[['P_y = 1 = Q_x','The two crossed rates agree, so a potential exists.'],['f = xy + x^2 + g(y)','Integrate #y + 2x# in #x#, leaving an unknown function of #y#.'],['x + g′(y) = x → g = 0','The #y# rate already equals #Q#, so nothing is left to add.']],
 H('To find a potential #f#, integrate the first part #P# in #x#. Add an unknown #g(y)#, then make the #y# rate equal #Q#.','F = (y, x)',[['f = xy + g(y)','Integrate the first part #y# in #x#, and keep a #g(y)# for later.'],['x + g′ = x','The #y# rate of #f# must equal #Q = x#, so #g# is constant.']],'Which #f# has #∇f = F#?','F = (2x, 1)',['#x^2 + y#','#x^2 + x#','#2 + y#'],'#∇(x² + y) = (2x, 1)#. #x² + x# has #y# rate 0, not 1. #2 + y# has #x# rate 0, not #2x#. Rule: check both partials of your #f#.'),()=>same(grad((x,y)=>x*y+x*x,2,3),[3+4,2])),
D('F = (3x^2 y, x^3 + k y), \\t{ potential with } k = 4','Integrate, then match #Q#.',[['P_y = 3x^2 = Q_x','The crossed rates match for every #k#, so a potential exists.'],['f = x^3 y + g(y)','Integrate #P = 3x²y# in #x# and keep a #g(y)#.'],['g′ = 4y → f = x^3 y + 2y^2','Match the #y# rate with #Q#, then integrate #4y# in #y#.']],
 H('After integrating #P# in #x#, the leftover #g(y)# is found from #Q#. Its derivative is the part of #Q# that #f# does not yet give.','F = (y, x + 2y)',[['f = xy + g(y)','Integrating the first part in #x# gives everything that holds #x#.'],['g′ = 2y, g = y^2','#Q# asks for #x + 2y#, so #g# supplies the missing #2y#.']],'Find #f# for this field.','F = (1, 6y)',['#x + 3y^2#','#x + 6y^2#','#x + 6#'],'#x + 3y²#. #6y²# has #y# rate #12y#, twice #Q#. #x + 6# differentiated #6y#. Rule: integrate #g′#, dividing by the new power.'),()=>same(grad((x,y)=>x**3*y+2*y*y,2,3),[36,20])),
D('F = (ky, 3x), \\t{ which } k \\t{ gives a gradient?}','Compare #P_y# and #Q_x#.',[['P_y = k','The first part #ky# grows by #k# for each step in #y#.'],['Q_x = 3','Now take the second part #3x# and find its rate in #x#.'],['k = 3','Setting #P_y# equal to #Q_x# makes the field a gradient.']],
 H('A gradient field must have the #y# rate of #P# equal to the #x# rate of #Q#.','F = (2y, kx)',[['P_y = 2','The first part #2y# grows by 2 for each step in #y#.'],['Q_x = k, \\t{so }k = 2','The rate of #kx# in #x# is #k#, and it must equal 2.']],'Make #P_y = Q_x#. Find #k#.','F = (ky, 5x)',['5','0','#\\frac{1}{5}#'],'#k = 5#. With #k = 0, P_y = 0# but #Q_x = 5#. #k = 1/5# gives 0.2, not 5. Rule: set #P_y# equal to #Q_x#.'),()=>same(grad((x,y)=>3*x*y,2,5),[15,6]))],
teach:[
['What is a vector field?','','A rule that puts a vector at every point of a region, such as #F(x, y) = (P, Q)#. Wind velocity on a map is one. Example: #(−y, x)# at #(3, 4)# is #(−4, 3)#, length 5. Trap: the arrow starts at the point; the numbers are the move, not the end point.',''],
['What is a potential function?','','A function #f# with #∇f = F#. Then #F# is called conservative. Example: #f = x²y + y³# for #F = (2xy, x² + 3y²)#. On a connected region two potentials differ only by a constant. Trap: not every field has one.',''],
['Why does a gradient field satisfy #P_y = Q_x#?','','#P# is #f_x# and #Q# is #f_y#. So #P_y# and #Q_x# are the two mixed partials of #f#, equal when continuous. Example: #(y, −x)# has #P_y = 1, Q_x = −1#, so no #f# exists. Trap: the converse needs a region without holes.',''],
['What is a flow line?','','A path a leaf would follow: its velocity equals the field at each point. Solve #dy/dx = Q/P#. Example: for #(−y, x)# the slope is #−x/y#, giving circles. Trap: the curve alone does not show the direction or speed.','']],
mix:[
{v:[
qq('hs1','Potential value','#F = (2x + y, x + 2)# equals #∇f# with #f(0, 0) = 0#. Find #f(1, 3)#.',2,['10','#f = x^2 + xy + 2y#, so #1 + 3 + 6 = 10#.'],[
['4','You stopped at #x² + xy = 4# and dropped #g(y) = 2y#, whose #y# rate supplies the 2 in #Q = x + 2#. Rule: match both parts before you stop.'],
['13','You added both full integrals, so #xy# was counted twice: #(1 + 3) + (3 + 6)#. Its #y# rate would be #2x + 2#, not #x + 2#. Rule: a shared term appears once.'],
['8','You evaluated #F#: #(5, 3)#, then added. A potential is a function whose rates are #F#, here #x² + xy + 2y = 10#. Rule: integrate, do not substitute into #F#.']],
()=>{const f=(x,y)=>x*x+x*y+2*y;return same(grad(f,1,3),[5,3])&&f(1,3)-f(0,0)===10},'f = x^2 + xy + 2y',[['f = x^2 + xy + g(y)','Integrate the first part #2x + y# in #x#, keeping a #g(y)#.'],['g′ = 2','The #y# rate #x + g′# must equal #Q = x + 2#.'],['f(1, 3) = 10','With #f(0, 0) = 0#, put the point in: #1 + 3 + 6#.']]),
qq('hs1','Potential value','#F = (y^2, 2xy − 1)# equals #∇f# with #f(0, 0) = 0#. Find #f(3, 2)#.',1,['10','#f = x y^2 − y#, so #12 − 2 = 10#.'],[
['12','You found only #x y²# and missed #g(y) = −y#. Its #y# rate is #−1#, the last part of #Q#. Rule: after integrating #P#, check #Q# and add what is missing.'],
['22','You added both integrals, #x y²# from #P# and #x y² − y# from #Q#, counting #x y²# twice. Its #x# rate is then #2y²#, not #y²#. Rule: take a shared term once.'],
['14','You wrote #g = +y#: #12 + 2#. Then #f_y = 2xy + 1#, but #Q# has #−1#. Rule: keep the sign of #g′# when integrating.']],
()=>{const f=(x,y)=>x*y*y-y;return same(grad(f,3,2),[4,11])&&f(3,2)===10},'f = x y^2 − y',[['f = x y^2 + g(y)','Integrate the first part #y²# in #x#, keeping a #g(y)#.'],['g′ = −1','The #y# rate #2xy + g′# must equal #Q = 2xy − 1#.'],['f(3, 2) = 10','With #f(0, 0) = 0#, put the point in: #12 − 2#.']])],
help:[H('Integrate #P# in #x#, add #g(y)#, match #Q# to find #g#, then put the point in.','F = (y, x + 1)',[['f = xy + y','Integrating #y# gives #xy#, and #Q = x + 1# forces #g = y#.'],['f(2, 3) = 9','Put the point into the potential: 6 plus 3.']],'#f(0, 0) = 0#. Find #f(2, 5)#.','F = (y, x)',['10','7','20'],'#f = xy = 10#. The 7 adds the components at the point. The 20 counts #xy# twice. Rule: the potential appears once from #P#.')]},
{v:[
qq('htest','Gradient test','Which field is a gradient field on the plane?',0,['#(y^2, 2xy)#','#P_y = 2y = Q_x#; #f = x y^2#.'],[
['#(2xy, y^2)#','You matched the wrong pair: #P_y = 2x# but #Q_x = 0#. At #x = 1# that is 2 against 0. Rule: differentiate #P# in #y# and #Q# in #x#.'],
['#(−y, x)#','#P_y = −1# and #Q_x = 1#, opposite signs. Around the unit circle this field always pushes forward. Rule: #P_y# must equal #Q_x#, sign included.'],
['#(x^2 y, x)#','#P_y = x²# but #Q_x = 1#. At #x = 2# that is 4 against 1; agreeing only at #x = ±1# is not enough. Rule: the equality must hold everywhere.']],
()=>same(grad((x,y)=>x*y*y,2,3),[9,12]),'P_y = Q_x = 2y',[['P_y = 2y','Differentiate the first part #y²# with respect to #y#.'],['Q_x = 2y','Differentiate the second part #2xy# with respect to #x#, and they match.'],['f = x y^2','Integrating #y²# in #x# gives a function whose #y# rate is #2xy#.']]),
qq('htest','Gradient test','#F = (e^x y, e^x + 2y)#. Which statement is true?',3,['#f = y e^x + y^2#','#∇f = (y e^x, e^x + 2y)#.'],[
[['No potential',''],'You saw two different formulas and gave up. Test: #P_y = eˣ# and #Q_x = eˣ#, equal; at #x = 0# both are 1. Rule: compare #P_y# with #Q_x#, not #P# with #Q#.'],
['#f = y e^x + e^x#','You wrote #e^x# for #g(y)#. Its #x# rate then adds #eˣ# to #P#: at #(0, 0), f_x = 1# but #P = 0#. Rule: #g# may depend only on #y#.'],
['#f = 2y e^x + y^2#','You counted #y eˣ# twice, once from #P# and once from #Q#. Then #f_x = 2y eˣ#, at #(0, 1)# that is 2, not 1. Rule: take a shared term once.']],
()=>same(grad((x,y)=>y*Math.exp(x)+y*y,1,2),[2*Math.E,Math.E+4]),'f = y e^x + y^2',[['P_y = Q_x = e^x','Both crossed rates equal #eˣ#, so the field passes the test.'],['f = y e^x + g(y)','Integrate #P = y eˣ# in #x# and keep a #g(y)#.'],['g′ = 2y','The #y# rate #eˣ + g′# must equal #Q#, so #g = y²#.']])],
help:[H('Differentiate #P# in #y# and #Q# in #x#. Equal everywhere means a potential exists on the plane.','(3y, 3x)',[['P_y = 3, Q_x = 3','The two crossed rates are equal, so the field passes the test.'],['f = 3xy','Its #x# rate is #3y# and its #y# rate is #3x#, as needed.']],'Which has #P_y = Q_x#?','\\t{pick the gradient field}',['#(x, y)#','#(y, −x)#','#(y, y)#'],'#(x, y)#: both rates are 0. #(y, −x)# gives 1 and #−1#. #(y, y)# gives 1 and 0. Rule: compare #P_y# with #Q_x#.')]},
{v:[
qq('hflow','Flow line','Which curve is a flow line of #F = (1, 2x)# through #(1, 3)#?',1,['#y = x^2 + 2#','Slope #2x#, and #1 + 2 = 3#.'],[
['#y = x^2#','You forgot the constant: at #x = 1# this gives 1, not 3. Every #y = x² + C# follows the field, the point picks #C = 2#. Rule: use the point to fix #C#.'],
['#y = 2x + 1#','You froze the slope at its start value 2. At #x = 2# the field has slope 4, this line keeps 2. Rule: the slope #Q/P# changes from point to point.'],
['#y = 2x^2 + 1#','You wrote #∫ 2x dx = 2x²#. Its slope #4x# is 4 at #x = 1#, but the field says 2. Rule: divide by the new power.']],
()=>{const y=x=>x*x+2;return y(1)===3&&near((y(2.00001)-y(1.99999))/2e-5,4)},'\\frac{dy}{dx} = 2x → y = x^2 + 2',[['\\frac{dy}{dx} = \\frac{2x}{1}','The slope of a flow line is #Q# divided by #P#.'],['y = x^2 + C','Integrate the slope #2x#, and remember the constant.'],['C = 2','The line must pass through #(1, 3)#, so #1 + C = 3#.']]),
qq('hflow','Flow line','The flow line of #F = (x, 2y)# through #(1, 5)#, for #x > 0#, is?',2,['#y = 5x^2#','#dy/dx = 2y/x#, and at #x = 1# it gives 5.'],[
['#y = 2x + 3#','You used slope 2 everywhere. At #(1, 5)# the slope is #2 · 5 / 1 = 10#. Rule: put the point into #Q/P# before judging a slope.'],
['#y = x^2 + 4#','You added the constant. Its slope at #(1, 5)# is 2, but #Q/P = 10#. From #ln y = 2 ln x + c#, undoing ln turns #+ c# into a factor. Rule: the constant multiplies, #y = C x²#.'],
['#y = 5e^{2x − 2}#','You solved #y′ = 2y#, forgetting #P = x#. At #x = 2# this has slope #2y#, but the field wants #2y/x = y#. Rule: divide #Q# by #P#.']],
()=>{const y=x=>5*x*x;return y(1)===5&&near((y(3.00001)-y(2.99999))/2e-5,2*y(3)/3)},'ln y = 2 ln x + c → y = 5x^2',[['\\frac{dy}{y} = \\frac{2 dx}{x}','Put all #y# on one side and all #x# on the other.'],['ln y = 2 ln x + c','Integrate both sides, each giving a logarithm.'],['y = 5x^2','Undo the logs to get #y = C x²#, and #y = 5# at #x = 1#.']])],
help:[H('A flow line has slope #Q# divided by #P#. Integrate that slope and use the point for the constant.','F = (1, 1), (0, 2)',[['\\frac{dy}{dx} = 1','The slope of a flow line is #Q# over #P#, here 1 over 1.'],['y = x + 2','Integrate slope 1, then the point #(0, 2)# fixes the constant.']],'Slope #Q/P#, then integrate.','F = (1, 3), (0, 1)',['#y = 3x + 1#','#y = 3x#','#y = x + 3#'],'#y = 3x + 1#. #3x# misses the point, at 0 it is 0 not 1. #x + 3# swapped slope and constant. Rule: check slope and point.')]}],
test:[
{v:[
qq('htest','Find the constant','For which #k# is #F = (k x y, x^2)# a gradient field?',1,['2','#P_y = kx# equals #Q_x = 2x#.'],[
['1','Then #P_y = x# but #Q_x = 2x#, at #x = 3# that is 3 against 6. Rule: the two rates must match exactly.'],
['#\\frac{1}{2}#','You set #k · 2 = 1#. Compare rates: #kx = 2x#, so #k = 2#, not #1/2#. Rule: write both rates first, then solve.'],
['0','Then #P = 0# and #P_y = 0#, while #Q_x = 2x#, at #x = 1# that is 2. Rule: #P_y# must equal #Q_x# everywhere.']],
()=>same(grad((x,y)=>x*x*y,3,4),[2*12,9])),
qq('htest','Find the constant','For which #k# is #F = (3x^2 y^2, k x^3 y)# a gradient field?',3,['2','#P_y = 6x^2 y# and #Q_x = 3k x^2 y#.'],[
['6','You read #k# straight from #P_y = 6x²y#. But #Q_x# already brings a 3: #3k = 6#, so #k = 2#. Rule: differentiate both sides before comparing.'],
['1','Then #Q_x = 3x²y#, half of #P_y = 6x²y#; at #(1, 1)# that is 3 against 6. Rule: the two rates must be equal.'],
['3','Then #Q_x = 9x²y# against #P_y = 6x²y#; at (1, 1) 9 is not 6. Rule: solve #3k = 6#.']],
()=>same(grad((x,y)=>x**3*y*y,2,3),[3*4*9,2*8*3]))]},
{v:[
qq('hln','Gradient with #ln#','For #f = ln(x^2 + y^2)#, find #∇f# at #(3, 4)#.',0,['#(\\frac{6}{25}, \\frac{8}{25})#','#\\frac{2x}{25}# and #\\frac{2y}{25}#.'],[
['#(\\frac{1}{25}, \\frac{1}{25})#','You stopped at 1 over the box. The chain rule multiplies by the box rates #2x = 6# and #2y = 8#. Rule: #(ln u)′ = u′/u#.'],
['#(\\frac{1}{6}, \\frac{1}{8})#','You put the box rate under the 1: #1/(2x)#. It goes on top: #2x/(x² + y²) = 6/25#. Rule: inside rate over inside.'],
['#(\\frac{2}{3}, \\frac{1}{2})#','You split #ln(x² + y²)# into #ln x² + ln y²#. Logs split products, not sums: #ln 25# is not #ln 9 + ln 16#. Rule: keep a sum inside ln.']],
()=>same(grad((x,y)=>L(x*x+y*y),3,4),[6/25,8/25])),
qq('hln','Gradient with #ln#','For #f = ln(x^2 + 3y)#, find #∇f# at #(1, 1)#.',2,['#(\\frac{1}{2}, \\frac{3}{4})#','Box 4: #\\frac{2x}{4}# and #\\frac{3}{4}#.'],[
['#(\\frac{1}{4}, \\frac{1}{4})#','You forgot the box rates #2x = 2# and 3. Chain rule: rate of #ln u# is #u′# over #u#. Rule: always multiply by the inside rate.'],
['#(2, 3)#','These are only the box rates. They must be divided by the box, #1 + 3 = 4#. Rule: the outside rate of #ln u# is #1/u#.'],
['#(\\frac{1}{2}, \\frac{1}{3})#','For #y# you used #1/(3y)#, as if ln held only #3y#, and lost its rate 3. The inside is the whole sum #x² + 3y = 4#, rate 3, giving #3/4#. Rule: rate of #ln u# is #u′/u# with the whole #u#.']],
()=>same(grad((x,y)=>L(x*x+3*y),1,1),[.5,.75]))]},
{v:[
qq('hflow','Flow shape','The flow lines of #F = (y, x)# satisfy which equation?',3,['#y^2 − x^2 = C#','#dy/dx = x/y# gives #y dy = x dx#; through #(1, 2)# that is #y^2 − x^2 = 3#.'],[
['#x^2 + y^2 = C#','Those belong to #(−y, x)#. On them the slope is #−x/y#, but here it is #+x/y#: at #(1, 2)# that is 0.5, not #−0.5#. Rule: keep the sign of #Q/P#.'],
['#xy = C#','That has slope #−y/x#, at #(1, 2)# it is #−2#, while #Q/P = x/y = 0.5#. Rule: separate #dy/dx = Q/P# carefully.'],
['#y − x = C#','A slope of 1 only fits where #x = y#. At #(1, 2)# the field slope is 0.5. Rule: the slope #x/y# changes with the point.']],
()=>{const y=x=>Math.sqrt(3+x*x);return near((y(1.00001)-y(.99999))/2e-5,1/y(1))}),
qq('hflow','Flow shape','The flow lines of #F = (2y, −2x)# are?',0,[['circles',''],'#dy/dx = −x/y#, so #x^2 + y^2 = C#.'],[
[['hyperbolas',''],'You lost the minus: #y dy = x dx#. Here #y dy = −x dx#, so #x² + y²# is constant, for example #(1, 0)# and #(0, −1)# share it. Rule: keep the sign of #Q#.'],
[['straight lines',''],'Straight lines from the centre need #Q/P = y/x#. Here it is #−x/y#, at #(1, 1)# that is #−1# against 1. Rule: compare slope with the field.'],
[['parabolas',''],'You integrated only the right side, #y = −x²/2 + C#, treating #y# as fixed. Both sides integrate: #y²/2 = −x²/2 + C#, so #x² + y² = C#, for example #(1, 0)# and #(0, 1)#. Rule: integrate both sides after separating.']],
()=>{const y=x=>Math.sqrt(4-x*x);return near((y(1.00001)-y(.99999))/2e-5,(-2*1)/(2*y(1)))})]}]}
});
}
