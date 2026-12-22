/* Day 44. The Newton method: tangent-line steps, a table of iterations, when it fails. */
{
const ap=(a,b)=>Math.abs(a-b)<=1e-3*Math.max(1,Math.abs(b));
const P=e=>[e,''], o=(t,w)=>[t,w,''], s=(m,w)=>[m,w,''];
const X=(see,skill,en,ok,sol,chk,steps,opts)=>({see,skill,en,ko:'',ok,sol,chk,steps,o:opts});
const nw=(f,df,x,n)=>{for(let i=0;i<n;i++)x=x-f(x)/df(x);return x};
const F2=x=>x*x-2, D2=x=>2*x, F3=x=>x**3-10, D3=x=>3*x*x, FC=x=>x**3-2*x+2, DC=x=>3*x*x-2;
/* iterates of x^2-2 from 1 */
const xs=n=>{const a=[1];for(let i=0;i<n;i++)a.push(nw(F2,D2,a[i],1));return a};
const fx=v=>v.toFixed(6);
const newt=n=>{const a=xs(n),it=[['f',F2,'red']];
 for(let k=0;k<n;k++){it.push(['seg',a[k],F2(a[k]),a[k+1],0,'blue']);it.push(['seg',a[k+1],0,a[k+1],F2(a[k+1]),'ink'])}
 it.push(['dot',a[0],F2(a[0])]);for(let k=1;k<=n;k++)it.push(['dot',a[k],0]);
 return plot({x:[0,2.2],y:[-2.5,3],h:150,xt:[1,2],yt:[-2,2],items:it})};
const newtLive=v=>{const a=xs(v),x=a[v];return {fig:newt(v),read:[['Steps taken','',String(v)],['Guess x','',fx(x)],['f(x)','',fx(F2(x))]],say:[v===0?'The first guess is x = 1. The curve is below the axis there: f = −1.':v===1?'The tangent at 1 hits the axis at 1.5. Better, but f(1.5) = 0.25 is not 0 yet.':v===2?'A second tangent lands at 1.41667. Now f is only 0.007.':'Three steps: 1.41422, and f is 0.000006. The true root is 1.41421...','']}};
const svg=(h,b,alt)=>`<svg viewBox="0 0 360 ${h}" role="img" aria-label="${alt}">${b}</svg>`;
const cyc=()=>plot({x:[-2.2,1.6],y:[-4.5,4],h:150,xt:[-2,-1,1],yt:[-4,4],items:[['f',FC,'red'],['seg',0,2,1,0,'blue'],['seg',1,1,0,0,'blue'],['dot',0,2],['dot',1,1],['dot',1,0],['dot',0,0]]});
const flatFig=()=>plot({x:[-2,2],y:[-3,3],h:130,xt:[-1,1],yt:[-2,2],items:[['f',F2,'red'],['seg',-1,-2,1,-2,'blue'],['dot',0,-2]]});

LESSON({id:'d44',min:40,
easy:{
goals:[['Take one Newton step with the tangent line',''],['Build a table of better and better guesses',''],['Spot when the method fails','']],
idea:[
{id:'why',t:['Solving f = 0',''],b:[{say:['We want x so that #x^2 − 2 = 0#, the number #\\sqrt{2}#. Some equations have no formula at all. The Newton method gets as close as we like with tangent lines.','']},{uses:[['Calculator','','Square roots and cube roots are found with steps like this.',''],['AI','','Training uses the same idea: improve a guess using the slope.','']]}]},
{id:'book1',t:['Definition: a root, a step',''],b:[{p:['A **root** of #f# is a number #r# with #f(r) = 0#: the curve crosses the x-axis there. Newton method starts from a guess #x_0# and builds better guesses one at a time. If #f′(x_n) ≠ 0#, the next guess is:','']},{math:'x_{n+1} = x_n − \\frac{f(x_n)}{f′(x_n)}'},{p:['Example: #f(x) = x^2 − 2#, guess #x_0 = 1#. Then #f(1) = −1# and #f′(1) = 2#, so #x_1 = 1 − \\frac{−1}{2} = 1.5#. The small number #n# only counts the guesses: #x_0#, #x_1#, #x_2#.','']}]},
{id:'tan',t:['A tangent as a guide',''],b:[{fig:()=>newt(1)},{p:['Start at x = 1, where f = −1. The tangent line there crosses the axis at 1.5. Use that as the next guess: it is closer to the root. See [[tangent]].','']}]},
{id:'formula',t:['The step formula',''],b:[{say:['At guess #x#, the tangent is #y = f + f′(x_{new} − x)#. Set y = 0 and solve:','']},{math:'x_{new} = x − \\frac{f}{f′}'},{p:['Here #f# and #f′# are both found at the old guess. For #x^2 − 2# at x = 1: f = −1 and f′ = 2, so #x_{new} = 1 + 0.5 = 1.5#.','']}]},
{id:'book2',t:['Why the step works',''],b:[{say:['Near the guess, the curve and its tangent line are almost the same. We cannot solve #f = 0# for the curve, but a straight line is easy. The tangent at #x_n# is #y = f(x_n) + f′(x_n)(x − x_n)#. Set #y = 0# and solve for #x#: that is the step formula.','']},{p:['Check with numbers: #f = x^2 − 2# at #x_n = 1#. The tangent is #y = −1 + 2(x − 1)#. At #x = 1.5# it gives −1 + 2(0.5) = 0, so the line hits the axis at 1.5. And f(1.5) = 0.25 is much closer to 0 than f(1) = −1.','']}]},
{id:'table',t:['A table of guesses',''],b:[{table:[['n','Guess','f'],['0','1','−1'],['1','1.5','0.25'],['2','1.41667','0.00694'],['3','1.41422','0.000006']]},{say:['Each row uses only the row above. The f column heads to 0, so the guesses head to the root.','']}]},
{id:'live',t:['Watch the steps',''],b:[{pick:{v:0,o:[[0,'start'],[1,'1 step'],[2,'2 steps'],[3,'3 steps']]},live:newtLive}]},
{id:'fail',t:['When it fails',''],b:[{fig:flatFig},{say:['If #f′ = 0# at the guess, the tangent is flat: it never reaches the axis and the formula divides by 0. For #x^2 − 2# this happens at #x = 0#. See [[root]].','']},{p:['Also a bad start can jump far away or loop. We check each new guess by looking at f.','']}]}],
steps:[
{id:'one',t:['One step, line by line',''],b:[{fig:()=>newt(1)},{q:'x^2 − 2, \\t{start at } x = 2',walk:[['f(2) = 2, f′ = 2x, f′(2) = 4','Find f and the slope at the guess. The slope of #x^2# is #2x#, by the [[power]] rule.',''],['x_{new} = 2 − \\frac{2}{4}','Put both numbers in the formula.',''],['x_{new} = 1.5','The curve is above the axis at 2, so the guess moves left. Check: f(1.5) = 0.25, smaller than f(2) = 2.','']]}]},
{id:'cube',t:['A cube root by table',''],b:[{q:'x^3 − 10 = 0, \\t{start } x = 2',walk:[['f′ = 3x^2, f(2) = −2, f′(2) = 12','The root is the cube root of 10. At 2: 8 − 10 = −2.',''],['x_1 = 2 + \\frac{2}{12} = 2.1667','Subtracting a negative: the guess moves right.',''],['f(2.1667) = 0.171, f′ = 14.08','Next row: 10.171 − 10, and 3 times 4.694.',''],['x_2 = 2.1667 − 0.0122 = 2.1545','The cube root of 10 is 2.15443..., so we are close after two steps.','']]}]},
{id:'loop',t:['A loop',''],b:[{fig:cyc},{q:'x^3 − 2x + 2, \\t{start } x = 0',walk:[['f(0) = 2, f′(0) = −2','f′ = 3x² − 2.',''],['x_1 = 0 − \\frac{2}{−2} = 1','The tangent at 0 hits the axis at 1.',''],['f(1) = 1, f′(1) = 1, x_2 = 1 − 1 = 0','The tangent at 1 hits the axis at 0.',''],['0, 1, 0, 1, ...','The guesses repeat and never settle. Always check that f gets closer to 0.','']]}]}],
drill:[
{q:'x^2 − 5, \\t{start } x = 2, x_1 = ?',hint:P('Find f(2) and f′(2) first. Then use #x − f/f′#.'),chk:()=>ap(nw(x=>x*x-5,x=>2*x,2,1),2.25),
 steps:[s('f(2) = −1, f′(2) = 4','f′ = 2x.'),s('x_1 = 2 − \\frac{−1}{4}','Put both numbers in.'),s('x_1 = 2.25','Check: f(2.25) = 0.0625, much closer to 0 than f(2) = −1.')],
 help:[{say:['The rule: next guess = old guess minus f divided by f′, both found at the old guess. Easier: #x^2 − 4#, start x = 1.',''],q:'x^2 − 4, \\t{start } x = 1',steps:[s('f(1) = −3, f′(1) = 2','f′ = 2x.'),s('x_1 = 1 + 1.5 = 2.5','Your problem has other numbers.')],
  ck:{ask:P('Same rule: #x^2 − 9#, start x = 2. What is the next guess?'),q:'x_1 = ?',o:['3.25','1.25','−5'],why:P('Right: f(2) = −5, f′ = 4, so 2 + 1.25 = 3.25. A 1.25 is just the step 5/4, not added to 2. A −5 is f(2): you forgot to divide by the slope and to add. Check: f(3.25) = 1.56, closer to 0 than f(2) = −5. Rule: x − f/f′.')}}]},
{q:'x^2 − 7, \\t{start } x = 3, x_2 = ?',hint:P('Do two rows. Row 2 starts from the guess of row 1.'),chk:()=>ap(nw(x=>x*x-7,x=>2*x,3,2),2.64583),
 steps:[s('x_1 = 3 − \\frac{2}{6} = 2.6667','f(3) = 2, f′ = 6.'),s('f(2.6667) = 0.1111, f′ = 5.3333','Row 2 uses the new guess.'),s('x_2 = 2.6667 − 0.0208 = 2.6458','The square root of 7 is 2.64575, very close.')],
 help:[{say:['Each row uses the guess from the row above. Easier: #x^2 − 4# from x = 3, two rows.',''],q:'x^2 − 4, \\t{start } x = 3',steps:[s('x_1 = 3 − \\frac{5}{6} = 2.1667','f(3) = 5, f′ = 6.'),s('f(2.1667) = 0.694, f′ = 4.333, x_2 = 2.0064','Your problem has other numbers.')],
  ck:{ask:P('#x^2 − 4#, #x_1# = 2.1667. What is the second guess?'),q:'x_2 = ?',o:['2.0064','2.0','1.9'],why:P('Right: 2.1667 − 0.694/4.333 = 2.0064. A 2.0 is the root itself: it is the limit, not this row. A 1.9 subtracts too much: the step is 0.694 ÷ 4.333 = 0.16, not 0.27, and f(1.9) = −0.39 is worse. Check: f(2.0064) = 0.0256, near 0. Rule: new row, new f and new f′.')}}]},
{q:'x^3 − 10, \\t{start } x = 2, x_1 = ?',hint:P('f = x³ − 10, so f′ = 3x². Find both at x = 2.'),chk:()=>ap(nw(F3,D3,2,1),2.16667),
 steps:[s('f(2) = −2, f′(2) = 12','f′ = 3x².'),s('x_1 = 2 + \\frac{2}{12}','Minus a negative is plus.'),s('x_1 = 2.1667','Check: f(2.1667) = 0.171, closer to 0 than −2.')],
 help:[{say:['Be careful with signs: if f is negative, x moves right. Easier: #x^2 − 4# from x = 1: f = −3.',''],q:'x^2 − 4, \\t{start } x = 1',steps:[s('f = −3, f′ = 2','f′ = 2x.'),s('x_1 = 1 + 1.5 = 2.5','Your problem has cubes.')],
  ck:{ask:P('#x^3 − 8#, start x = 1. What is #x_1#?'),q:'x_1 = ?',o:['3.33','−1.33','1.33'],why:P('Right: f(1) = −7, f′ = 3, so 1 + 7/3 = 3.33. A −1.33 flips the sign of the move. A 1.33 forgets to add the starting 1. Check: f(3.33) = 29, f(1) = −7: it overshoots but the tangent says so. Rule: x − f/f′.')}}]},
{q:'x^2 − 2, \\t{start } x = 0, x_1 = ?',hint:P('Find f′(0) first. What happens when you divide by it?'),chk:()=>ap(2*0,0),
 steps:[s('f(0) = −2, f′(0) = 0','f′ = 2x.'),s('x_1 = 0 − \\frac{−2}{0}','You cannot divide by 0.'),s('\\t{no } x_1 \\t{ exists}','The tangent at 0 is flat and never meets the axis. Pick a different start.')],
 help:[{say:['A flat tangent never reaches the axis, so the method stops. Easier: where is the tangent of #x^2# flat?',''],q:'f′ = 2x',steps:[s('2x = 0, x = 0','Only at the bottom of the bowl.')],
  ck:{ask:P('#x^2 − 6#. Which start #x_0# breaks the method?'),q:'x_0 = ?',o:['0','1','6'],why:P('Right: f′(0) = 0, so the formula divides by 0. A 1 is fine: f = −5, f′ = 2, #x_1# = 3.5. A 6 is fine too: f = 30, f′ = 12, #x_1# = 3.5. Check: only x = 0 gives f′ = 0. Rule: the start must have f′ not 0.')}}]}],
memo:{t:['Four lines to keep',''],cards:[[['one step',''],['#x − \\frac{f}{f′}#, both at the old guess','']],[['table',''],['each row uses only the row above','']],[['picture',''],['tangent meets the axis: next guess','']],[['fails',''],['f′ = 0, or the guesses loop','']]]},
mix:[
{v:[
X('formula',['One step',''],'For #f(x) = x^2 − 2#, start at x = 2. What is the next guess?',0,'2 − 2/4',()=>ap(nw(F2,D2,2,1),1.5),
 [s('f(2) = 2, f′(2) = 4','f′ = 2x.'),s('x_1 = 2 − \\frac{2}{4}','Formula.'),s('x_1 = 1.5','The guess moves left.')],
 [o('1.5','#2 − 2/4 = 1.5#. Check: f(1.5) = 0.25, closer to 0 than f(2) = 2.'),
  o('0','You subtracted f(2) = 2 with no division: 2 − 2. Check: f(0) = −2, no better than before. Rule: the step is f divided by f′, so 2 − 2/4.'),
  o('2.5','You added f/f′ instead of subtracting: 2 + 0.5. Check: f(2.5) = 4.25, worse than f(2) = 2. The curve is above 0, so move left. Rule: x − f/f′.'),
  o('1','You divided by x (2) instead of the slope: 2 − 2/2. The slope of x² is 2x = 4. Check: f(1) = −1, worse than f(1.5) = 0.25. Rule: divide by f′(x).')]),
X('formula',['One step',''],'For #f(x) = x^2 − 5#, start at x = 3. What is the next guess?',1,'3 − 4/6',()=>ap(nw(x=>x*x-5,D2,3,1),2.33333),
 [s('f(3) = 4, f′(3) = 6','f′ = 2x.'),s('x_1 = 3 − \\frac{4}{6}','Formula.'),s('x_1 = 2.33','The guess moves left.')],
 [o('1.67','You divided by x (3) instead of the slope: 3 − 4/3. The slope of x² is 2x = 6. Check: f(1.67) = −2.2, worse than f(2.33) = 0.44. Rule: divide by f′.'),
  o('2.33','#3 − 4/6 = 2.33#. Check: f(2.33) = 0.44, closer to 0 than f(3) = 4.'),
  o('−1','You subtracted f(3) = 4 with no division: 3 − 4. Check: f(−1) = −4, as far from 0 as before. Rule: x − f/f′ = 3 − 4/6.'),
  o('3.67','You added f/f′: 3 + 0.67. Check: f(3.67) = 8.4, worse than f(3) = 4. The curve is above 0, so move left. Rule: subtract.')])],
help:[{say:['Find f and f′ at the guess, then x − f/f′. Easier: #x^2 − 4#, start x = 3.',''],q:'x^2 − 4, \\t{start } x = 3',steps:[s('f = 5, f′ = 6','f′ = 2x.'),s('3 − 5/6 = 2.17','Your problem has other numbers.')],
 ck:{ask:P('#x^2 − 9#, start x = 4. What is the next guess?'),q:'x_1 = ?',o:['3.125','4.875','2.25'],why:P('Right: f(4) = 7, f′ = 8, so 4 − 0.875 = 3.125. A 4.875 adds 0.875: f(4.875) = 14.8, worse than f(4) = 7. A 2.25 divides by x, not f′: 4 − 7/4. Check: f(3.125) = 0.77, near 0. Rule: divide by f′ = 2x = 8, and subtract.')}}]},
{v:[
X('table',['Next row',''],'For #x^2 − 2#, #x_1# = 1.5. What is #x_2#?',2,'1.5 − 0.25/3',()=>ap(nw(F2,D2,1.5,1),1.41667),
 [s('f(1.5) = 0.25, f′(1.5) = 3','Use the new guess.'),s('x_2 = 1.5 − \\frac{0.25}{3}','Formula.'),s('x_2 = 1.4167','Row 2.')],
 [o('1.25','You subtracted f with no division: 1.5 − 0.25. Check: f(1.25) = −0.44, worse than f(1.4167) = 0.007. Rule: x − f/f′.'),
  o('1.375','You reused the old slope 2: 1.5 − 0.25/2. Each row has its own slope: f′(1.5) = 3. Check: f(1.375) = −0.11, worse than 0.007. Rule: new row, new f′.'),
  o('1.4167','#1.5 − 0.25/3 = 1.4167#. Check: f(1.4167) = 0.007.'),
  o('1.5833','You added 0.0833. Check: f(1.5833) = 0.507, worse than 0.25. Rule: subtract f/f′.')]),
X('table',['Next row',''],'For #x^2 − 3#, #x_1# = 1.75. What is #x_2#?',3,'1.75 − 0.0625/3.5',()=>ap(nw(x=>x*x-3,D2,1.75,1),1.73214),
 [s('f(1.75) = 0.0625, f′ = 3.5','Use the new guess.'),s('x_2 = 1.75 − \\frac{0.0625}{3.5}','Formula.'),s('x_2 = 1.7321','Row 2.')],
 [o('1.6875','You subtracted f with no division: 1.75 − 0.0625. Check: f(1.6875) = −0.15, worse than f(1.7321) = 0.0000. Rule: divide by f′.'),
  o('1.7344','You reused the old slope 4 from the first row. The new slope is f′(1.75) = 3.5. Check: f(1.7344) = 0.0082, worse than 0.0000. Rule: new row, new f′.'),
  o('1.7679','You added 0.0179. Check: f(1.7679) = 0.1255, worse than f(1.75) = 0.0625. Rule: subtract f/f′.'),
  o('1.7321','#1.75 − 0.0625/3.5 = 1.7321#. Check: f(1.7321) = 0.0000.')])],
help:[{say:['Each row uses the guess just above it, and its own f and f′. Easier: #x^2 − 4#, #x_1# = 2.5.',''],q:'x^2 − 4, x_1 = 2.5',steps:[s('f = 2.25, f′ = 5','At 2.5.'),s('x_2 = 2.5 − 0.45 = 2.05','Your problem has other numbers.')],
 ck:{ask:P('#x^2 − 4#, #x_1# = 2.05. What is #x_2#?'),q:'x_2 = ?',o:['2.0006','2.0','1.95'],why:P('Right: f(2.05) = 0.2025, f′ = 4.1, so 2.05 − 0.0494 = 2.0006. A 2.0 is the limit, not this row. A 1.95 subtracts 0.1, double the true step 0.2025 ÷ 4.1 = 0.049, and f(1.95) = −0.20 is worse. Check: f(2.0006) = 0.0024. Rule: x − f/f′.')}}]}],
test:[
{v:[
X('tan',['What the method uses',''],'Where does the next Newton guess come from?',1,'\\t{tangent meets the axis}',()=>ap(1+0.5,1.5),null,
 [o('Where the curve crosses the y-axis','The curve value at x = 0 tells nothing about the root. Check: f(0) = −2 for #x^2 − 2#, and the root is 1.41. Rule: use the tangent at the guess.'),
  o('Where the tangent meets the x-axis','At x = 1 the tangent #y = −1 + 2(x − 1)# meets the axis at 1.5, closer to the root 1.41.'),
  o('Where the slope is 0','That is the bottom of the bowl, x = 0, where f = −2. Check: f′ = 2x is 0 only at x = 0. Rule: we need y = 0 on the tangent, not slope 0.'),
  o('The average of old guess and 0','That halves the guess: 1 becomes 0.5 and f(0.5) = −1.75, worse. Rule: the tangent decides the move.')]),
X('tan',['The formula',''],'The tangent at x is #y = f + f′(t − x)#. Setting y = 0 gives which new guess?',2,'x − f/f′',()=>ap(1+0.5,1.5),null,
 [o('x + f/f′','Sign slip: it moves the wrong way. Check: f = −1, f′ = 2 at x = 1: 1 − 0.5 = 0.5, but the root is 1.41. Rule: solve 0 = f + f′(t − x): t = x − f/f′.'),
  o('f/f′','You forgot to start from x. Check: −1/2 = −0.5, far from 1.41. Rule: new = x minus the step.'),
  o('x − f/f′','Solve 0 = f + f′(t − x): #t − x = −f/f′#. At x = 1: 1 − (−1/2) = 1.5.'),
  o('x − f′/f','You flipped the fraction: 1 − 2/(−1) = 3. f(3) = 7, far worse. Rule: f over f′.')])]},
{v:[
X('fail',['Which start fails',''],'For #f(x) = x^2 − 2#, which start breaks the Newton method?',3,'x = 0',()=>ap(2*0,0),null,
 [o('x = 1','At 1: f = −1, f′ = 2, #x_1# = 1.5. It works. Check: f(1.5) = 0.25.'),
  o('x = 2','At 2: f = 2, f′ = 4, #x_1# = 1.5. It works. Check: f(1.5) = 0.25.'),
  o('x = −1','At −1: f = −1, f′ = −2, #x_1# = −1.5. It works (it finds the other root). Check: f(−1.5) = 0.25.'),
  o('x = 0','f′(0) = 0: the tangent is flat, and the formula divides by 0.')]),
X('fail',['Why it breaks',''],'What goes wrong when #f′(x) = 0# at the guess?',0,'\\t{divide by zero}',()=>ap(2*0,0),null,
 [o('The tangent is flat and never meets the axis','The formula divides by 0. Example: x² − 2 at x = 0 has f′ = 0.'),
  o('f becomes 0','f = 0 means you found the root, and the step is 0/f′ = 0, no trouble. Check: at x = 1.41421, f ≈ 0. Rule: the trouble is f′ = 0.'),
  o('The guess is the root','If f′ = 0 and f = 0 we are done, but f′ = 0 alone only says the tangent is flat. Check: x² − 2 at 0 has f = −2, not 0.'),
  o('The curve has no root','x² − 2 has roots ±1.41 although f′(0) = 0. Rule: a flat tangent breaks one step only.')])]},
{v:[
X('table',['Best guess',''],'For #x^2 − 2#: #x_0# = 1 gives f = −1, #x_1# = 1.5 gives f = 0.25, #x_2# = 1.4167 gives f = 0.007. Which guess is closest to the root?',0,'\\t{f closest to 0}',()=>ap(0.00694,0.00694),null,
 [o('#x_2#','Its f = 0.007 is closest to 0.'),
  o('#x_0#','Its f = −1 is farthest from 0, the worst guess. Check: |−1| > |0.25| > |0.007|. Rule: smaller |f| means closer to the root.'),
  o('#x_1#','Its f = 0.25 is better than #x_0# but #x_2# has 0.007. Check: 0.25 > 0.007. Rule: compare all rows.'),
  o('They are equal','Their f values are −1, 0.25, 0.007, all different. Rule: each Newton row improves.')]),
X('table',['Best guess',''],'For #x^3 − 10#: #x_0# = 2 gives f = −2, #x_1# = 2.1667 gives f = 0.171, #x_2# = 2.1545 gives f = 0.001. Which is closest to the cube root of 10?',2,'\\t{f closest to 0}',()=>ap(0.001,0.001),null,
 [o('#x_0#','|−2| is the largest. Check: 2.0³ = 8, far from 10. Rule: smaller |f| is closer.'),
  o('#x_1#','0.171 is better than 2 but worse than 0.001. Check: 2.1667³ = 10.17, and 2.1545³ = 10.001. Rule: compare every row.'),
  o('#x_2#','Its f = 0.001 is closest to 0.'),
  o('They are all the same','f values −2, 0.171, 0.001 are different. Rule: the table improves row by row.')])]},
{v:[
X('table',['Stopping',''],'Newton guesses for #x^2 − 2# are #x_3# = 1.41422 and #x_4# = 1.41421. To how many decimal places do they agree?',1,'\\t{1.4142, 4 decimals}',()=>ap(4,4),null,
 [o('5 decimals','They differ in the 5th: 1.41422 and 1.41421. Check: 1.41422 − 1.41421 = 0.00001. Rule: count digits that match.'),
  o('4 decimals','1.4142 matches in both, the 5th digit differs.'),
  o('2 decimals','They match further: 1.4142 in both. Check: 1.41 is only the first three digits. Rule: count all matching digits.'),
  o('They are exact','Newton guesses are approximations. Check: 1.41421² = 1.99999. Rule: stop when you have the digits you need.')]),
X('table',['Approximate or exact',''],'After three Newton steps for #x^2 − 2#, the guess is 1.41422. Is this exact?',3,'\\t{approximate}',()=>ap(nw(F2,D2,1,3),1.41422),null,
 [o('Yes, three steps are enough','Check: the unrounded guess 1.4142157 has f = 0.000006, small but not 0. Rule: the Newton method only improves a guess.'),
  o('Yes, if f is 0','f of the guess is 0.000006, not 0. Rule: exact only if f is exactly 0.'),
  o('No, it never gets close','It gets very close: error 0.000002. Rule: it improves fast near the root.'),
  o('No, it is an approximation, getting better each step','f of the guess is 0.000006, not 0. More steps shrink it.')])]}]},

hard:{
goals:[['State the Newton formula from the tangent line and its conditions',''],['Explain why the guesses improve so fast, and when they do not',''],['Spot a flat tangent, a loop, or a jump to another root','']],
idea:[
{id:'hstate',t:['The exact statement',''],easy:'formula',b:[{say:['Let #f# be differentiable near a root. From a guess #x_n# with #f′(x_n) ≠ 0#, the tangent #y = f(x_n) + f′(x_n)(x − x_n)# meets the axis at the next guess:','']},{math:'x_{n+1} = x_n − \\frac{f(x_n)}{f′(x_n)}'},{p:['It is a repeat: each guess uses only the one before. We stop when two guesses agree to the digits we want. See [[tangent]].','']}]},
{id:'hcond',t:['When it is guaranteed',''],easy:'book1',b:[{say:['**Statement.** Let #r# be a root of #f#, where #f# has a continuous second derivative near #r# and #f′(r) ≠ 0#. Then there is a distance #d > 0# such that any start #x_0# within #d# of #r# gives guesses that approach #r#.','']},{parts:[['f′(r) ≠ 0','The curve crosses the axis at a slant. Example: #f = x^2# has root 0 with #f′(0) = 0#, and the guesses only halve each time: 1, 0.5, 0.25.',''],['smooth','No corners or jumps near the root.',''],['close enough','The statement says some #d# exists, not how big. A far start can loop or jump.','']]}]},
{id:'hconv',t:['Why it is so fast',''],easy:'table',b:[{table:[['n','Guess','Error'],['1','1.5','0.0858'],['2','1.41667','0.00245'],['3','1.41422','0.0000021']]},{say:['Near a simple root the new error is about #0.354 ×# the old error squared, for #x^2 − 2#. Squaring a small error makes it tiny: the correct digits roughly double each step. Example: 0.0858² · 0.354 = 0.0026.','']}]},
{id:'hproof',t:['Why the error squares',''],easy:'table',b:[{say:['For #x^2 − 2# the step simplifies to #x_{n+1} = \\frac{1}{2}(x_n + \\frac{2}{x_n})#. Let #e_n = x_n − \\sqrt{2}# be the error. Then:','']},{math:'e_{n+1} = \\frac{e_n^2}{2x_n}'},{p:['Why: #\\frac{x^2 + 2}{2x} − \\sqrt{2} = \\frac{x^2 − 2\\sqrt{2}x + 2}{2x} = \\frac{(x − \\sqrt{2})^2}{2x}#. Check: #x_n = 1.5#, #e_n = 0.0858#, so #e_{n+1} = 0.0858^2 ÷ 3 = 0.00245#. Near the root #2x_n ≈ 2.83#, and #1 ÷ 2.83 = 0.354#.','']}]},
{id:'hjump',t:['A start that jumps',''],easy:'fail',b:[{fig:()=>plot({x:[-1.3,1.3],y:[-1,1],h:130,xt:[-1,1],yt:[-1,1],items:[['f',x=>x**3-x,'red'],['seg',.5,-.375,-1,0,'blue'],['dot',.5,-.375],['dot',-1,0]]})},{q:'x^3 − x, \\t{ start } x_0 = 0.5',walk:[['f(0.5) = −0.375, f′(0.5) = −0.25','f = x³ − x gives 0.125 − 0.5. f′ = 3x² − 1 gives 0.75 − 1. The slope is small.',''],['x_1 = 0.5 − \\frac{−0.375}{−0.25} = −1','Two negatives divide to 1.5, and 0.5 − 1.5 = −1. A nearly flat tangent throws the guess far.',''],['f(−1) = 0','It is a root, but not the nearest one: the roots are −1, 0, 1, and 0.5 is only 0.5 from 0 and from 1.',''],['\\t{trap: close enough}','Newton method promises success only near a root. A small f′ at the guess is the warning sign.','']]}]},
{id:'hfail',t:['When it fails',''],easy:'fail',b:[{fig:cyc},{parts:[['1','#f′(x_n) = 0#: flat tangent, division by 0.',''],['2','A loop: #x^3 − 2x + 2# from 0 gives 0, 1, 0, 1.',''],['3','Far from the root: a tiny slope throws the guess far away.',''],['4','It may reach a different root than the nearest one.','']]}]},
{id:'htrap',t:['The traps',''],easy:'one',b:[{parts:[['1','Using f′ from the old row in the new row.',''],['2','Sign slip: x + f/f′ instead of x − f/f′.',''],['3','Believing a close f means a close x when f′ is tiny.',''],['4','Not checking the table: a loop looks like progress.','']]}]}],
steps:[
{id:'hstep',t:['From tangent to formula',''],easy:'one',b:[{q:'f(x) = x^2 − a, \\t{simplify the step}',walk:[['x_{n+1} = x_n − \\frac{x_n^2 − a}{2x_n}','Here f′ = 2x.',''],['= \\frac{2x_n^2 − x_n^2 + a}{2x_n}','Common denominator.',''],['= \\frac{1}{2}(x_n + \\frac{a}{x_n})','The average of x and a/x: the square root by averaging.',''],['a = 2, x = 1 \\t{ gives } 1.5','The average of 1 and 2 is 1.5. Check: it matches the table.','']]}]},
{id:'hcube',t:['A cube root table',''],easy:'cube',b:[{q:'x^3 − 10, x_0 = 2',walk:[['x_1 = 2 − \\frac{−2}{12} = 2.1667','f(2) = −2, f′ = 12.',''],['x_2 = 2.1667 − \\frac{0.1713}{14.083}','f(2.1667) = 0.1713, f′ = 4.694 · 3 = 14.083.',''],['x_2 = 2.1545','Step 0.0122. The cube root of 10 is 2.15443.',''],['\\t{error } 0.0001','Two steps give about four correct digits.','']]}]},
{id:'hcycle',t:['A loop, by hand',''],easy:'loop',b:[{fig:cyc},{q:'x^3 − 2x + 2, x_0 = 0',walk:[['f(0) = 2, f′(0) = −2, x_1 = 1','2 divided by −2 is −1, then 0 − (−1).',''],['f(1) = 1, f′(1) = 1, x_2 = 0','1 − 1/1 = 0.',''],['x_3 = 1','The same as #x_1#: a loop of length 2.',''],['\\t{no root found}','The real root is about −1.77. A different start finds it.','']]}]}],
drill:[
{ask:P('The square root by averaging.'),q:'x^2 − 10, x_0 = 3, x_1 = ?',hint:P('Use #x_{n+1} = \\frac{1}{2}(x_n + a/x_n)# or the plain formula.'),chk:()=>ap(nw(x=>x*x-10,D2,3,1),3.16667),
 steps:[s('f(3) = −1, f′ = 6','Plain formula.'),s('x_1 = 3 + \\frac{1}{6} = 3.1667','Or: the average of 3 and 3.3333.'),s('f(3.1667) = 0.0278','Close to 0. The square root of 10 is 3.1623.')],
 help:[{say:['The new guess is the average of x and a/x. Easier: #x^2 − 4#, #x_0# = 1: the average of 1 and 4.',''],q:'x^2 − 4, x_0 = 1',steps:[s('\\frac{1}{2}(1 + 4) = 2.5','a/x = 4.'),s('x_1 = 2.5','Your problem has a = 10.')],
  ck:{ask:P('#x^2 − 9#, #x_0# = 6. What is #x_1#?'),q:'x_1 = ?',o:['3.75','7.5','1.5'],why:P('Right: the average of 6 and 9/6 = 1.5 is 3.75. A 7.5 is 6 + 1.5, not halved. A 1.5 is only 9/6. Check: f(3.75) = 5.06, much closer to 0 than f(6) = 27. Rule: halve the sum x + a/x.')}}]},
{ask:P('A loop.'),q:'x^3 − 2x + 2, x_0 = 0, x_3 = ?',hint:P('Do three rows. The first two guesses may surprise you.'),chk:()=>ap(nw(FC,DC,0,3),1),
 steps:[s('x_1 = 0 − \\frac{2}{−2} = 1','f(0) = 2, f′(0) = −2.'),s('x_2 = 1 − \\frac{1}{1} = 0','f(1) = 1, f′(1) = 1.'),s('x_3 = 1','Back to the start of the loop.'),s('\\t{loop 0, 1, 0, 1}','The guesses never settle: failure.')],
 help:[{say:['When the guesses repeat, the method has failed even though every step looks fine. Easier: after two repeats, what is the pattern?',''],q:'0, 1, 0, 1, ...',steps:[s('x_{odd} = 1, x_{even} = 0','Period 2.')],
  ck:{ask:P('Guesses are 0, 1, 0, 1, ... What is #x_5#?'),q:'x_5 = ?',o:['1','0','0.5'],why:P('Right: odd rows give 1, so #x_5# = 1. A 0 is an even row (#x_4#). A 0.5 averages the loop: the guesses never take that value. Check: #x_1# = 1, #x_3# = 1. Rule: a loop repeats exactly.')}}]},
{ask:P('Another root.'),q:'x^2 − 2, x_0 = −1, x_1 = ?',hint:P('f(−1) = −1 and f′(−1) = −2.'),chk:()=>ap(nw(F2,D2,-1,1),-1.5),
 steps:[s('f(−1) = −1, f′(−1) = −2','f′ = 2x.'),s('x_1 = −1 − \\frac{−1}{−2}','Division of two negatives.'),s('x_1 = −1.5','Heading to −1.414, the negative root. The start decides the root.')],
 help:[{say:['The start decides which root you reach. Easier: #x^2 − 4#, #x_0# = −1.',''],q:'x^2 − 4, x_0 = −1',steps:[s('f = −3, f′ = −2','f′ = 2x.'),s('−1 − 1.5 = −2.5','Heading to −2.')],
  ck:{ask:P('#x^2 − 4#, #x_0# = 3. Which root do the guesses find?'),q:'root = ?',o:['2','−2','0'],why:P('Right: 3 → 2.17 → 2.0064, heading to 2. A −2 needs a negative start. A 0 is where f′ = 0, not a root: f(0) = −4. Check: #x_1# = 3 − 5/6 = 2.17. Rule: the start is on the side of the root it finds.')}}]}],
teach:[
['Why does the formula come from the tangent line?','','Near the guess the curve is almost its tangent line, #y = f(x_n) + f′(x_n)(x − x_n)#. We cannot solve f = 0 for the curve, but a line is easy: set y = 0 and get #x = x_n − f/f′#. Example: x² − 2 at 1 has f = −1 and f′ = 2, so the line meets the axis at 1 + 0.5 = 1.5, and f(1.5) = 0.25 is closer to 0 than f(1) = −1. Trap: a flat tangent has f′ = 0 and never meets the axis.',''],
['Why do the guesses improve so quickly?','','Near a simple root the new error is about a constant times the old error squared, so the correct digits roughly double each step. Why, for x² − 2: new error = (old error)² ÷ 2x, and 2x is about 2.83 near the root, so the factor is about 0.354. Example: the errors are 0.0858, 0.00245, 0.0000021. Trap: far from the root, or where the slope f′ is tiny, there is no such promise.',''],
['What can go wrong?','','Three things. 1) A flat tangent: f′ = 0 at a guess, and the formula divides by 0. 2) A loop: x³ − 2x + 2 from 0 gives 0, 1, 0, 1, 0, ... 3) A jump: x³ − x from 0.5 has f′ = −0.25, a small slope, so the step is 1.5 and the guess lands on −1, not on the nearer roots 0 or 1. Trap: a long table is not progress. Always check that f is getting closer to 0.',''],
['How do I know when to stop?','','Stop when two successive guesses agree to the number of digits you need, and f of the last guess is very close to 0. Example: for x² − 2, the guesses 1.41422 and 1.41421 agree to 4 decimals, and f(1.41421) is about −0.00001. Trap: agreeing digits are not proof by themselves. Near a flat tangent the guesses can move very little and still be far from a root, so also check f.','']],
mix:[
{v:[
X('hstep',['Newton on a cube',''],'For #f(x) = x^3 − 10#, start at x = 2. What is the next guess?',1,'2 + 2/12',()=>ap(nw(F3,D3,2,1),2.16667),
 [s('f(2) = −2, f′(2) = 12','f′ = 3x².'),s('x_1 = 2 − \\frac{−2}{12}','Formula.'),s('x_1 = 2.1667','Moves right.')],
 [o('1.83','You added f/f′ (−1/6): 2 − 1/6 = 1.83. Check: f(1.83) = −3.8, worse than f(2.17) = 0.17. Rule: x − f/f′ with f negative means move right.'),
  o('2.17','#2 − (−2)/12 = 2.1667#. Check: f(2.17) = 0.17.'),
  o('4','You subtracted f with no division: 2 − (−2). Check: f(4) = 54, far from 0. Rule: divide by f′ = 12.'),
  o('2.33','You used f′ = 3x = 6 instead of 3x² = 12: 2 + 2/6. Check: f(2.33) = 2.7, worse than 0.17. Rule: the slope of x³ is 3x².')]),
X('hstep',['Newton on a cube',''],'For #f(x) = x^3 − 5#, start at x = 2. What is the next guess?',0,'2 − 3/12',()=>ap(nw(x=>x**3-5,D3,2,1),1.75),
 [s('f(2) = 3, f′(2) = 12','f′ = 3x².'),s('x_1 = 2 − \\frac{3}{12}','Formula.'),s('x_1 = 1.75','Moves left.')],
 [o('1.75','#2 − 3/12 = 1.75#. Check: f(1.75) = 0.36, closer to 0 than f(2) = 3.'),
  o('2.25','You added f/f′. Check: f(2.25) = 6.4, worse than f(2) = 3. Rule: x − f/f′.'),
  o('−1','You subtracted f with no division: 2 − 3. Check: f(−1) = −6, worse than 3. Rule: divide by f′.'),
  o('1.5','You used f′ = 3x = 6: 2 − 3/6. Check: f(1.5) = −1.6 vs f(1.75) = 0.36. Rule: the slope of x³ is 3x².')])],
help:[{say:['At the guess find f and f′, then x − f/f′. Be careful: the slope of #x^3# is #3x^2#. Easier: #x^3 − 8#, start x = 3.',''],q:'x^3 − 8, \\t{start } x = 3',steps:[s('f = 19, f′ = 27','f′ = 3x².'),s('3 − 19/27 = 2.30','Your problem has other numbers.')],
 ck:{ask:P('#x^3 − 8#, #x_0# = 3. What is #x_1#?'),q:'x_1 = ?',o:['2.30','3.70','0.89'],why:P('Right: f(3) = 19, f′ = 27, so 3 − 0.704 = 2.296. A 3.70 adds 0.704: f(3.70) = 42.6, worse. A 0.89 uses f′ = 3x = 9: 3 − 19/9, and f(0.89) = −7.3, far off. Check: f(2.30) = 4.2, closer to 0 than f(3) = 19. Rule: slope of x³ is 3x², then x − f/f′.')}}]},
{v:[
X('hfail',['What happens',''],'For #x^3 − 2x + 2#, start #x_0# = 0. What do the guesses do?',3,'0, 1, 0, 1',()=>ap(nw(FC,DC,0,2),0),
 [s('x_1 = 1','f(0) = 2, f′ = −2.'),s('x_2 = 0','f(1) = 1, f′ = 1.'),s('0, 1, 0, 1','They loop.')],
 [o('They converge to the root near −1.77','The guesses never leave 0 and 1: #x_1# = 1, #x_2# = 0. Check: f(1) = 1 and f(0) = 2, not near 0. Rule: compute the first few rows to see a loop.'),
  o('They converge to 1','f(1) = 1, not 0, and #x_2# jumps back to 0. Check: 1 − 1/1 = 0. Rule: converging needs f to shrink.'),
  o('The method fails at the start since f′(0) = 0','f′(0) = −2, not 0, so the first step works: #x_1# = 1. Rule: f′ = 0 gives division by 0; f′ = −2 does not.'),
  o('They loop 0, 1, 0, 1','#x_1# = 1 and #x_2# = 0, so the pattern repeats forever.')]),
X('hfail',['What happens',''],'For #f(x) = x^2 − 2#, start #x_0# = 0. What happens?',2,'f′(0) = 0',()=>ap(D2(0),0),
 [s('f(0) = −2, f′(0) = 0','f′ = 2x.'),s('x_1 = 0 − \\frac{−2}{0}','Divide by 0.'),s('\\t{no } x_1','The tangent never meets the axis.')],
 [o('#x_1# = 1.41, the root','The formula gives −2/0, no value, not 1.41. Check: nothing divided by 0 is a number. Rule: f′ = 0 breaks the step.'),
  o('#x_1 = 0#','Then f(0) = −2 would still be nonzero and the step 0 − (−2)/0 has no value. Check: the tangent is flat. Rule: there is no #x_1#.'),
  o('There is no #x_1#: the tangent is flat','f′(0) = 0, so the tangent y = −2 never meets the axis and the formula divides by 0.'),
  o('#x_1 = −1.41#','Same problem: −2/0 has no value. Check: no number results. Rule: a flat tangent has no crossing.')])],
help:[{say:['Compute rows until you see the pattern: a repeat means a loop, a zero slope means division by 0. Easier: f′ = 0 at the guess.',''],q:'\\frac{f}{0}',steps:[s('no value','You cannot divide by 0.')],
 ck:{ask:P('#x^2 − 2#, #x_0# = 0. What is f′(0)?'),q:'f′(0) = ?',o:['0','−2','2'],why:P('Right: f′ = 2x, so f′(0) = 0. A −2 is f(0), the height, not the slope. A 2 is f′(1), the slope at x = 1. Check: the bottom of the bowl is flat. Rule: f′ = 2x, put x = 0.')}}]},
{v:[
X('hconv',['Error after a step',''],'For #x^2 − 2# the new error is about #0.354 ×# (old error)². The old error is 0.0025. What is the next error, about?',2,'0.354 · 0.0025²',()=>ap(0.354*0.0025**2*1e6,2.2125),
 [s('0.0025² = 0.00000625','Square it.'),s('0.354 · 0.00000625 = 0.0000022','Times 0.354.'),s('about 0.000002','The error drops from 0.0025 to 0.000002.')],
 [o('0.00125','You halved the error. Newton squares it: the error 0.0025 becomes 0.0000022. Check: #x_2# = 1.41667 has error 0.0025 and #x_3# = 1.41422 has 0.0000021. Rule: new error is about 0.354 times old error squared.'),
  o('0.0025','The error does not stay the same. Check: 1.41667 → 1.41422, error shrinks. Rule: squared and scaled.'),
  o('0.000002','0.354 · 0.0025² = 0.0000022.'),
  o('0.0000063','You squared but forgot × 0.354: 0.0025² = 0.00000625. Check: the actual error is 0.0000021. Rule: new error is about 0.354 · old².')]),
X('hconv',['Error after a step',''],'For #x^2 − 2# the new error is about #0.354 ×# (old error)². The old error is 0.0858. What is the next error, about?',1,'0.354 · 0.0858²',()=>ap(0.354*0.0858**2,0.002606),
 [s('0.0858² = 0.00736','Square it.'),s('0.354 · 0.00736 = 0.0026','Times 0.354.'),s('about 0.0026','Matches #x_2# = 1.41667: error 0.00245.')],
 [o('0.043','You halved the error. Newton squares it. Check: #x_2# = 1.41667 has error 0.0025, not 0.043. Rule: new error is about 0.354 · old².'),
  o('0.0026','0.354 · 0.0858² = 0.0026. Matches the table: #x_2# has error 0.00245.'),
  o('0.0074','You squared but forgot × 0.354. Check: the actual #x_2# error is 0.00245. Rule: multiply by 0.354.'),
  o('0.0858','The error shrinks. Check: #x_1# = 1.5 gives #x_2# = 1.41667, error 0.0025. Rule: squared and scaled.')])],
help:[{say:['Square the old error, then multiply by 0.354. Easier: old error 0.1.',''],q:'0.354 · 0.1^2',steps:[s('0.1² = 0.01','Square.'),s('0.354 · 0.01 = 0.00354','Times 0.354.')],
 ck:{ask:P('Old error 0.01. What is the new error, about?'),q:'new ≈ ?',o:['0.0000354','0.005','0.01'],why:P('Right: 0.01² = 0.0001, times 0.354 = 0.0000354. A 0.005 halves instead of squaring. A 0.01 does not shrink. Check: halving would be slow; squaring turns 0.01 into 0.0001. Rule: error ≈ 0.354 · old².')}}]}],
test:[
{v:[
X('hstate',['A condition',''],'Which condition on the current guess #x_n# is needed for the next Newton step to exist?',0,'f′(x_n) ≠ 0',()=>ap(D2(1),2),null,
 [o('#f′(x_n) ≠ 0#','The formula divides by #f′(x_n)#. Example: x² − 2 at 0 has f′ = 0 and no next step.'),
  o('#f(x_n) = 0#','If #f(x_n)# = 0 you are already at the root, and the step is 0. Check: f(1.414) ≈ 0. Rule: the step needs f′ not 0.'),
  o('#f″(x_n) = 0#','The formula does not use f″. Check: x² − 2 has f″ = 2 and works. Rule: f′ ≠ 0 is the condition.'),
  o('#x_n > 0#','Negative guesses work: x² − 2 from −1 gives −1.5. Rule: the start can be negative.')]),
X('hstate',['The simplified step',''],'For #f(x) = x^2 − 2#, what does the Newton step simplify to?',3,'(x + 2/x)/2',()=>ap(nw(F2,D2,2,1),1.5),null,
 [o('#x_n − \\frac{2}{x_n}#','At x = 2 this gives 1, and f(1) = −1, worse than f(1.5) = 0.25. Rule: x − (x² − 2)/(2x) simplifies to (x + 2/x)/2.'),
  o('#\\frac{1}{2}(x_n − \\frac{2}{x_n})#','At x = 2 this gives 0.5, and f(0.5) = −1.75. Rule: it is a sum, an average of x and 2/x.'),
  o('#\\frac{x_n}{2} + 2#','At x = 2 this gives 3, and f(3) = 7. Rule: the second term is 2/x, not 2.'),
  o('#\\frac{1}{2}(x_n + \\frac{2}{x_n})#','At x = 2: (2 + 1)/2 = 1.5, matching the table.')])]},
{v:[
X('hfail',['Another root',''],'For #f(x) = x^3 − x# (roots −1, 0, 1), start #x_0# = 0.5 gives #x_1# = −1. What does this show?',3,'0.5 − (−0.375)/(−0.25) = −1',()=>ap(nw(x=>x**3-x,x=>3*x*x-1,0.5,1),-1),null,
 [o('Newton always finds the nearest root','The nearest roots of 0.5 are 0 and 1 (distance 0.5), but #x_1# = −1. Check: f′(0.5) = −0.25 is small, so the step 1.5 is long. Rule: a small slope makes a big jump.'),
  o('Newton cannot start between roots','It starts fine: #x_1# = −1 exists. Check: f′(0.5) = −0.25 ≠ 0. Rule: the only block is f′ = 0.'),
  o('#x_1 = 1#','The step is 0.5 − (−0.375)/(−0.25) = 0.5 − 1.5 = −1, not 1. Rule: compute the sign carefully.'),
  o('It can jump to a different root than the nearest one','f′(0.5) = −0.25 is small, so the step is long: 1.5.')]),
X('hfail',['Why it jumps',''],'Why can a guess with a tiny #f′# jump far away?',0,'\\t{f/f′ is large}',()=>ap(0.375/0.25,1.5),null,
 [o('The step f/f′ divides by a tiny number, so it is large','Example: f = −0.375, f′ = −0.25 gives a step of 1.5.'),
  o('Because f is large there','Here f = −0.375 is small, yet the step is 1.5. Check: f/f′ = 1.5. Rule: the small denominator matters.'),
  o('Because the tangent is vertical','A vertical tangent would have an infinite slope and a tiny step. Check: step = f/f′ → 0. Rule: tiny slope means flat, not vertical.'),
  o('Because the root is far away','At 0.5 the roots are 0.5 away yet the step is 1.5. Rule: the jump comes from the tiny slope.')])]},
{v:[
X('hcube',['Next guess',''],'For #x^2 − 7#, #x_0# = 3. What is #x_1# by the formula (x + 7/x)/2?',1,'(3 + 7/3)/2',()=>ap(nw(x=>x*x-7,D2,3,1),2.66667),null,
 [o('5.33','You forgot to halve: 3 + 7/3. Check: f(5.33) = 21.4, worse than f(3) = 2. Rule: the formula is an average, divide by 2.'),
  o('2.67','(3 + 2.333)/2 = 2.667. Check: f(2.667) = 0.11.'),
  o('2.33','You took 7/3 only. Check: f(2.33) = −1.56, worse than f(2.67) = 0.11. Rule: average x and 7/x.'),
  o('3.33','You used x + f/f′ = 3 + 0.333. Check: f(3.33) = 4.1, worse than f(3) = 2. Rule: minus f/f′.')]),
X('hcube',['Next row',''],'For #x^3 − 10#, #x_1# = 2.1667 has f = 0.1713 and f′ = 14.083. What is #x_2#?',2,'2.1667 − 0.1713/14.083',()=>ap(nw(F3,D3,2.16667,1),2.1545),null,
 [o('1.9954','You subtracted f with no division: 2.1667 − 0.1713. Check: f(1.9954) = −2.06, much worse. Rule: divide by f′.'),
  o('2.1789','You added: 2.1667 + 0.0122. Check: f(2.1789) = 0.34, worse than 0.17. Rule: x − f/f′.'),
  o('2.1545','0.1713/14.083 = 0.01216, and 2.1667 − 0.0122 = 2.1545.'),
  o('2.1524','You reused the old slope 12: 0.1713/12 = 0.0143. Check: f(2.1524) = −0.03. Rule: each row has its own f′, here 14.083.')])]}]}
});
}
