/* University prep day 27. Taylor polynomials: match the value, the slope, the bend, and more. */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), L=Math.log, E=Math.exp, C=Math.cos, S=Math.sin, R=Math.sqrt;
const fac=n=>n<2?1:n*fac(n-1), d1=(F,x)=>(F(x+1e-5)-F(x-1e-5))/2e-5, d2=(F,x)=>(F(x+1e-4)-2*F(x)+F(x-1e-4))/1e-8;
const efig=n=>plot({x:[-2,2],y:[-1,6],h:160,xt:[-1,1],yt:[1,3,5],items:[['f',E,'red'],['f',x=>n<1?1:n<2?1+x:n<3?1+x+x*x/2:1+x+x*x/2+x*x*x/6,'blue'],['dot',0,1]]});
const cfig=()=>plot({x:[-3,3],y:[-2,1.5],h:150,xt:[-2,2],yt:[-1,1],items:[['f',C,'red'],['f',x=>1-x*x/2,'blue'],['dot',0,1]]});

LESSON({id:'u27',min:40,
easy:{
goals:[['Build a Taylor polynomial',''],['Know why we divide by n!',''],['Use it to estimate a value','']],
idea:[
{id:'why',t:['Copy a curve',''],b:[{say:['In Calculus 12 the tangent line was a straight copy of a curve near one point. A line cannot bend. Today we add bending terms, so the copy stays close longer.','']},{uses:[['Calculators','','√ and e^x keys use polynomials.',''],['Physics','','A swing is treated with the first terms.',''],['Next','','Famous series come from this.','']]}]},
{id:'book1',t:['The recipe',''],b:[{p:['The **Taylor polynomial** of f at 0, up to degree 2, is #f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.','']},{p:['Why: at x = 0 it has the same height, the same slope and the same bend as f.','']},{p:['Example #f = e^x#: f, f′, f″ are all 1 at 0, so #P_2 = 1 + x + \\frac{x^2}{2}#. At x = 0.5 it gives 1.625. The true value is about 1.649.','']}]},
{id:'book2',t:['Why divide by 2 and 6',''],b:[{p:['Differentiate #x^2# twice: #2x#, then 2. So #x^2# alone would give a bend of 2. Dividing by 2 fixes it to 1.','']},{p:['Differentiate #x^3# three times: #3x^2#, #6x#, 6. So divide by 6.','']},{p:['These are **factorials**: #2! = 2#, #3! = 6#, #4! = 24#. The term is #\\frac{f^{(n)}(0)}{n!} x^n#, where #f^{(n)}# means the n-th derivative.','']}]},
{id:'see',t:['Watch the copy improve',''],b:[{slide:{min:0,max:3,step:1,v:1,t:['Degree','']},live:n=>({fig:efig(n),say:['Red is e^x. Blue is the copy of degree '+n+'. Each step matches one more derivative at 0.','']})}]},
{id:'centre',t:['Copy around another point',''],b:[{say:['To copy near #x = a#, use powers of #(x − a)#, and take every derivative at a.','']},{math:'f(a) + f′(a)(x − a) + \\frac{f″(a)}{2}(x − a)^2'},{p:['At x = a every bracket is 0, so the height is f(a), as wanted.','']}]},
{id:'mist',t:['Two common mistakes',''],b:[{vs:[{t:['No factorial',''],l:['f(0) + f′(0) x + f″(0) x^2']},{t:['Divide by 2',''],l:['+ \\frac{f″(0)}{2} x^2']}]},{vs:[{t:['Plain x at a = 1',''],l:['ln x ≈ x − \\frac{x^2}{2}']},{t:['Use x − 1',''],l:['(x − 1) − \\frac{(x − 1)^2}{2}']}]}]},
{id:'one',t:['Say it in one sentence',''],b:[{say:['**A Taylor polynomial has the same value and the same first derivatives as the function at one point.**','']},{map:[['utaylor','Today: Taylor polynomial',''],['ulin','Linear approximation',''],['second','Second derivative',''],['upowser','Power series','']]}]}],
steps:[
{id:'ex1',t:['e to the x, degree 2',''],b:[{q:'f = e^x, a = 0',walk:[['f(0) = 1','Height: e^0 is 1.',''],['f′(0) = 1, f″(0) = 1','The derivative of e^x is itself.',''],['P_2 = 1 + x + \\frac{x^2}{2}','The bend is divided by 2!.',''],['P_2(0.2) = 1.22','1 + 0.2 + 0.02. The true value is 1.2214.','']]}]},
{id:'ex2',t:['Degree 3',''],b:[{q:'f = \\frac{1}{1 − x}, a = 0',walk:[['f(0) = 1, f′(0) = 1','Differentiate (1 − x)^{−1}: the chain rule gives (1 − x)^{−2}.',''],['f″(0) = 2, f‴(0) = 6','Power rule again, twice more.',''],['1 + x + \\frac{2x^2}{2} + \\frac{6x^3}{6}','Divide by 1, 2, 6.',''],['1 + x + x^2 + x^3','The geometric series again.','']]}]},
{id:'ex3',t:['Around 1',''],b:[{q:'f = ln x, a = 1',walk:[['f(1) = 0','ln 1 is 0.',''],['f′ = \\frac{1}{x} → 1','Slope at 1.',''],['f″ = −\\frac{1}{x^2} → −1','Power rule on x^{−1}.',''],['(x − 1) − \\frac{(x − 1)^2}{2}','Put them in the recipe.','']]}]},
{id:'ex4',t:['Estimate a root',''],b:[{q:'f = \\sqrt{x}, a = 4',walk:[['f(4) = 2, f′(4) = \\frac{1}{4}','f′ = 1/(2√x). 4 is chosen since √4 is easy.',''],['f″(4) = −\\frac{1}{32}','f″ = −1/(4x√x), and x√x = 8.',''],['2 + \\frac{x − 4}{4} − \\frac{(x − 4)^2}{64}','Half of 1/32 is 1/64.',''],['\\sqrt{5} ≈ 2.2344','2 + 0.25 − 0.0156. True: 2.2361.','']]}]}],
drill:[
{q:'f″(0) = 6',ask:['Coefficient of x^2 in the polynomial?',''],chk:()=>near(d2(x=>3*x*x,0)/2,3),hint:['Divide by 2!.',''],
 steps:[['\\frac{f″(0)}{2!}','The x^2 number in the recipe is the bend divided by 2!.',''],['= \\frac{6}{2}','2! = 2.',''],['= 3','So the term is 3x^2.','']],
 help:[{say:['The number in front of #x^2# is the second derivative at 0, divided by #2! = 2#.',''],q:'f″(0) = 10',
  steps:[['\\frac{10}{2}','Divide by 2.',''],['= 5','Yours has 6.','']],
  ck:{ask:['With the number f″(0) ÷ 2, what is it when f″(0) = 8?',''],q:'\\frac{8}{2!}',o:['4','8','16'],why:['8 ÷ 2 = 4: the second derivative of 4x^2 is 8. 8 skipped the division, but (8x^2)″ = 16. 16 multiplied by 2. Rule: the x^2 number is f″(0) ÷ 2.','']}}]},
{q:'f = cos x',ask:['#P_2# at x = 0.2?',''],chk:()=>near(1-.2**2/2,C(.2),1e-3),hint:['cos 0 = 1, slope 0, bend −1.',''],
 steps:[['f(0) = 1, f′(0) = 0, f″(0) = −1','Derivatives: cos, −sin, −cos.',''],['P_2 = 1 − \\frac{x^2}{2}','The x term vanishes.',''],['= 0.98','1 − 0.04/2.','']],
 help:[{say:['Recipe at 0: #f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#. Find the three numbers, then put x in.',''],q:'f = sin x',
  steps:[['0, 1, 0','sin 0, cos 0, −sin 0.',''],['P_2 = x','Yours uses cos.','']],
  ck:{ask:['What is the value of cos at 0 and of its slope, −sin, at 0?',''],q:'cos 0, −sin 0',o:['1, 0','0, 1','1, −1'],why:['cos 0 = 1 and −sin 0 = 0. 0, 1 are the numbers for sin. −1 is the bend, the second derivative, not the slope. Rule: read derivatives at 0: cos 0 = 1, sin 0 = 0.','']}}]},
{q:'f = x^3, a = 1',ask:['Find #P_2#.',''],chk:()=>near(1+3*.01+3*.0001,1.01**3,1e-5),hint:['f(1), f′(1), f″(1).',''],
 steps:[['f(1) = 1, f′(1) = 3, f″(1) = 6','Power rule: 3x^2, then 6x.',''],['1 + 3(x − 1) + \\frac{6}{2}(x − 1)^2','Powers of x − 1.',''],['1 + 3(x − 1) + 3(x − 1)^2','6/2 = 3. Stop here: degree 2 was asked.','']],
 help:[{say:['Around a, take f and its derivatives at a, and use powers of #(x − a)#. Divide the second derivative by 2.',''],q:'f = x^2, a = 1',
  steps:[['1, 2, 2','f, f′ = 2x, f″.',''],['1 + 2(x − 1) + (x − 1)^2','Yours is a cube.','']],
  ck:{ask:['By the power rule, f = x^3 has which second derivative at 1?',''],q:'(x^3)″',o:['6','3','1'],why:['x^3 gives 3x^2, then 6x, which is 6 at 1. 3 is the first derivative at 1. 1 is the value itself. Rule: differentiate twice, then put x = 1.','']}}]},
{q:'P_2 = 2 + 3x − 5x^2',ask:['What is f″(0)?',''],chk:()=>near(d2(x=>2+3*x-5*x*x,0),-10),hint:['Go backwards: times 2!.',''],
 steps:[['\\frac{f″(0)}{2} = −5','Read the x^2 coefficient.',''],['f″(0) = −5 · 2','Undo the division.',''],['= −10','A negative second derivative: the curve bends down at 0.','']],
 help:[{say:['The #x^2# coefficient is #\\frac{f″(0)}{2}#. So the second derivative is twice the coefficient.',''],q:'P_2 = 1 + 4x^2',
  steps:[['\\frac{f″(0)}{2} = 4','The x^2 number 4 is f″(0) divided by 2.',''],['f″(0) = 8','Yours has −5.','']],
  ck:{ask:['If P = 7 + 2x + x^2, what is f′(0)?',''],q:'f′(0)',o:['2','7','1'],why:['The x coefficient is f′(0) itself. 7 is f(0), the height. 1 is the x^2 coefficient, half of the second derivative. Rule: the x number is f′(0).','']}}]}],
memo:{t:['Taylor in short',''],cards:[[['Term number n?',''],['#\\frac{f^{(n)}(a)}{n!} (x − a)^n#','']],[['Why n!?',''],['differentiating x^n gives n!','']],['#3!#',['6','']],[['Best near?',''],['the centre a','']]]},
mix:[
{v:[
{see:'book1',skill:['Degree 2',''],en:'For #f = e^{2x}#, #P_2# at 0 is',ko:'',ok:2,sol:'f′(0) = 2, f″(0) = 4',chk:()=>near(1+2*.01+2*1e-4,E(.02),1e-5),
 steps:[['f(0) = 1, f′(0) = 2, f″(0) = 4','Chain rule: each derivative brings out 2.',''],['1 + 2x + \\frac{4}{2} x^2','f″(0) = 4 must be divided by 2!, because x^2 differentiates twice to 2.','']],
 o:[['#1 + 2x + 4x^2#','You skipped 2!. The second derivative of 4x^2 is 8, but f″(0) = 4. Divide by 2. Rule: term n is #f^{(n)}(0)# ÷ n! times x^n; each derivative of e^(2x) brings out 2.',''],['#1 + x + \\frac{x^2}{2}#','That is e^x. The slope of e^{2x} at 0 is 2 by the chain rule: at x = 0.01 this gives 1.010, but e^{0.02} = 1.020. Rule: term n is #f^{(n)}(0)# ÷ n! times x^n; each derivative of e^(2x) brings out 2.',''],['#1 + 2x + 2x^2#','4 ÷ 2 = 2.',''],['#1 + 2x + x^2#','You used a bend of 2. The chain rule runs twice: 2 × 2 = 4, and half of 4 is 2. Rule: term n is #f^{(n)}(0)# ÷ n! times x^n; each derivative of e^(2x) brings out 2.','']]},
{see:'book1',skill:['Degree 2',''],en:'For #f = e^{−x}#, #P_2# at 0 is',ko:'',ok:1,sol:'1, −1, 1',chk:()=>near(1-.1+.005,E(-.1),1e-3),
 steps:[['f(0) = 1, f′(0) = −1, f″(0) = 1','Chain rule brings out −1 each time.',''],['1 − x + \\frac{x^2}{2}','Put 1, −1, 1 into value, slope and bend divided by 2.','']],
 o:[['#1 + x + \\frac{x^2}{2}#','You lost the inside derivative −1. At x = 0.1 the value 0.905 is below 1, so the slope is negative. Rule: term n is #f^{(n)}(0)# ÷ n! times x^n; each derivative of e^(−x) brings out −1.',''],['#1 − x + \\frac{x^2}{2}#','Slope −1, bend +1.',''],['#1 − x − \\frac{x^2}{2}#','(−1) × (−1) = +1, so the bend is positive. e^{−x} curves upward. Rule: term n is #f^{(n)}(0)# ÷ n! times x^n; each derivative of e^(−x) brings out −1.',''],['#1 − x + x^2#','The bend 1 must be divided by 2!. The second derivative of x^2 is 2, not 1. Rule: term n is #f^{(n)}(0)# ÷ n! times x^n; each derivative of e^(−x) brings out −1.','']]}],
help:[{say:['Recipe: #f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#. With an inside like 3x, the chain rule brings out 3 at each derivative.',''],q:'f = e^{3x}',
  steps:[['1, 3, 9','f, f′, f″ at 0.',''],['1 + 3x + \\frac{9}{2} x^2','Yours has another inside.','']],
  ck:{ask:['By the chain rule, what is the slope of e^{5x} at 0?',''],q:'(e^{5x})′',o:['5','1','25'],why:['5e^{5x} at 0 is 5. 1 is the height, the inside derivative was skipped. 25 is the second derivative. Rule: (e^(kx))′ = k e^(kx).','']}}]},
{v:[
{see:'centre',skill:['Centre',''],en:'For #f = x^2#, the line part #P_1# at #a = 3# is',ko:'',ok:0,sol:'9 + 6(x − 3)',chk:()=>near(9+6*.01,3.01**2,1e-4),
 steps:[['f(3) = 9, f′(3) = 6','Power rule: 2x.',''],['9 + 6(x − 3)','The tangent line.','']],
 o:[['#9 + 6(x − 3)#','Height plus slope times distance.',''],['#9 + 6x#','At x = 3 this gives 27, not 9. Use the distance x − 3 from the centre. Rule: #P_1 = f(a) + f′(a)(x − a)#, with numbers taken at a.',''],['#9 + 2x(x − 3)#','The slope must be a number: 2x taken at x = 3 is 6. Otherwise the result is not a line. Rule: #P_1 = f(a) + f′(a)(x − a)#, with numbers taken at a.',''],['#6 + 9(x − 3)#','Height and slope are swapped. At x = 3 the value must be f(3) = 9. Rule: #P_1 = f(a) + f′(a)(x − a)#, with numbers taken at a.','']]},
{see:'centre',skill:['Centre',''],en:'For #f = \\sqrt{x}#, #P_1# at #a = 9# is',ko:'',ok:3,sol:'3 + (x − 9)/6',chk:()=>near(3+.1/6,R(9.1),1e-4),
 steps:[['f(9) = 3, f′(9) = \\frac{1}{6}','f′ = 1/(2√x).',''],['3 + \\frac{x − 9}{6}','Height 3 at the centre, plus slope 1/6 times the distance from 9.','']],
 o:[['#3 + \\frac{x}{6}#','At x = 9 this gives 4.5, but √9 = 3. The bracket x − 9 is needed. Rule: #P_1 = f(a) + f′(a)(x − a)#, with numbers taken at a.',''],['#3 + \\frac{x − 9}{3}#','f′ = 1/(2√x), so 1/6. You lost the 2: at x = 10 this gives 3.33, but √10 = 3.16. Rule: #P_1 = f(a) + f′(a)(x − a)#, with numbers taken at a.',''],['#3 + 6(x − 9)#','You used 2√x as the slope instead of 1 over it. √10 is 3.16, not 9. Rule: #P_1 = f(a) + f′(a)(x − a)#, with numbers taken at a.',''],['#3 + \\frac{x − 9}{6}#','f′(9) = 1/(2·3) = 1/6, times the distance x − 9 from the centre.','']]}],
help:[{say:['Line part around a: #f(a) + f′(a)(x − a)#. f(a) is the height, f′(a) the slope there, x − a the distance.',''],q:'f = x^2, a = 1',
  steps:[['1 + 2(x − 1)','Height 1, slope 2.',''],['\\t{same plan for yours}','Change the numbers.','']],
  ck:{ask:['Around a = 5, which bracket is used?',''],q:'x − a',o:['x − 5','x + 5','x'],why:['At x = 5 the bracket must be 0: 5 − 5 = 0. x + 5 gives 10 there. Plain x gives 5, so the height would be wrong. Rule: the bracket is x − a.','']}}]}],
test:[
{v:[
{see:'book2',skill:['Factorial',''],en:'#4!# equals',ko:'',ok:1,chk:()=>1*2*3*4===24,
 o:[['10','That adds 4 + 3 + 2 + 1. A factorial multiplies: 4·3 = 12, ·2 = 24. Rule: n! = n · (n − 1) · ... · 1.',''],['24','4 · 3 · 2 · 1.',''],['16','That is 4^2 = 4·4. A factorial uses every number down to 1: 4·3·2·1 = 24. Rule: n! = n · (n − 1) · ... · 1.',''],['4','That is just n. Differentiating x^4 four times gives 4, then 12, 24, 24. Rule: n! = n · (n − 1) · ... · 1.','']]},
{see:'book2',skill:['Factorial',''],en:'The third derivative of #x^3# is',ko:'',ok:2,chk:()=>{const F=x=>x**3,h=.01;return near((F(2*h)-2*F(h)+2*F(-h)-F(-2*h))/(2*h**3),6)},
 o:[['3','Only the first power came down. Carry on: 3x^2, then 6x, then 6. Rule: n derivatives of x^n leave n!.',''],['0','x^3 → 3x^2 → 6x → 6: after three steps 6 is left. Only the fourth step gives 0. Rule: n derivatives of x^n leave n!.',''],['6','3 · 2 · 1 = 3!.',''],['#6x#','That is the second derivative. Differentiate 6x once more: 6. Rule: n derivatives of x^n leave n!.','']]}]},
{v:[
{see:'book1',skill:['Coefficient',''],en:'#f(0) = 4, f′(0) = −1, f″(0) = 8#. #P_2# is',ko:'',ok:3,chk:()=>near(d2(x=>4-x+4*x*x,0),8)&&near(d1(x=>4-x+4*x*x,0),-1),
 o:[['#4 − x + 8x^2#','Divide f″(0) by 2!. The second derivative of 8x^2 is 16, not 8. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#4 + x + 4x^2#','The slope is −1, so the x term is −x. The slope of 4 + x at 0 is +1. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#8 − x + 4x^2#','The height is f(0) = 4: at x = 0 your polynomial must give 4. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#4 − x + 4x^2#','8 ÷ 2 = 4.','']]},
{see:'book1',skill:['Coefficient',''],en:'#f(0) = 1, f′(0) = 0, f″(0) = −4#. #P_2# is',ko:'',ok:0,chk:()=>near(d2(x=>1-2*x*x,0),-4),
 o:[['#1 − 2x^2#','−4 ÷ 2 = −2.',''],['#1 − 4x^2#','You skipped 2!. The second derivative of −4x^2 is −8, but f″(0) = −4. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#1 + x − 2x^2#','f′(0) = 0, so there is no x term. 1 + x would have slope 1. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#1 + 2x^2#','The minus is lost: (1 + 2x^2)″ = +4, but f″(0) = −4. A negative bend needs a negative x^2 term. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.','']]}]},
{v:[
{see:'see',skill:['Estimate',''],en:'Using #1 + x + \\frac{x^2}{2}#, #e^{0.1}# is about',ko:'',ok:2,chk:()=>near(1.105,E(.1),1e-3),
 o:[['1.11','You used x^2 without dividing by 2: 0.01 should be 0.005. Rule: square x first, then halve.',''],['1.1','That is the line 1 + x only. The bend adds 0.1^2/2 = 0.005. Rule: square x first, then halve.',''],['1.105','1 + 0.1 + 0.005.',''],['1.2','You took x^2/2 as x: but 0.1^2 = 0.01, and half of that is 0.005. Rule: square x first, then halve.','']]},
{see:'see',skill:['Estimate',''],en:'Using #1 − \\frac{x^2}{2}#, #cos 0.4# is about',ko:'',ok:1,chk:()=>near(.92,C(.4),2e-3),
 o:[['0.84','You forgot to divide by 2: 0.4^2 = 0.16, half is 0.08. Rule: square x first, then halve, then subtract from 1.',''],['0.92','1 − 0.08.',''],['0.8','You used 0.4 ÷ 2 without squaring. Square first: 0.16, then halve. Rule: square x first, then halve, then subtract from 1.',''],['1.08','The sign is minus: cos is below 1 away from 0, so subtract. Rule: square x first, then halve, then subtract from 1.','']]}]},
{v:[
{see:'mist',skill:['Centre',''],en:'Which copies #ln x# near #x = 1#?',ko:'',ok:0,chk:()=>near(.01,L(1.01),1e-3),
 o:[['#x − 1#','At 1 it gives 0 = ln 1, slope 1.',''],['#x#','At x = 1 it gives 1, but ln 1 = 0. The centre is 1, so use x − 1. Rule: around a, use the bracket x − a, which is 0 at a.',''],['#1 + x#','At x = 1 it gives 2. This is the line for e^x at 0, not for ln x. Rule: around a, use the bracket x − a, which is 0 at a.',''],['#x + 1#','The centre 1 makes the bracket x − 1, which is 0 there. x + 1 is 2 there. Rule: around a, use the bracket x − a, which is 0 at a.','']]},
{see:'mist',skill:['Centre',''],en:'Which copies #\\frac{1}{x}# near #x = 1#?',ko:'',ok:3,chk:()=>near(1-.01,1/1.01,1e-3),
 o:[['#x − 1#','At x = 1 it gives 0, but 1/1 = 1. The height f(1) is missing. Rule: start at f(a), then add f′(a)(x − a).',''],['#1 + (x − 1)#','The slope of 1/x is −1/x^2, which is −1 at 1. This has slope +1. Rule: start at f(a), then add f′(a)(x − a).',''],['#1 − x#','At x = 1 it gives 0, not 1. Start from f(1) = 1, then subtract x − 1. Rule: start at f(a), then add f′(a)(x − a).',''],['#1 − (x − 1)#','Height 1, slope −1.','']]}]}]},

hard:{
goals:[['State the degree n formula',''],['Prove the coefficients',''],['Build polynomials at any centre','']],
idea:[
{id:'hdef',t:['The definition',''],easy:'book1',b:[{say:['If f has n derivatives at a, its Taylor polynomial is #P_n(x) = Σ_{k=0}^n \\frac{f^{(k)}(a)}{k!} (x − a)^k#. With a = 0 it is called Maclaurin.','']},{p:['Here #f^{(0)} = f# and #0! = 1#.','']},{p:['It is the only polynomial of degree at most n whose value and first n derivatives at a equal those of f.','']}]},
{id:'hwhy',t:['Where k! comes from',''],easy:'book2',b:[{p:['Write #P = Σ c_k (x − a)^k#. Differentiate it k times.','']},{p:['Terms below power k have vanished. Terms above k still carry a factor #(x − a)#, which is 0 at a.','']},{math:'P^{(k)}(a) = k! c_k'},{p:['Setting this equal to #f^{(k)}(a)# gives #c_k = \\frac{f^{(k)}(a)}{k!}#.','']}]},
{id:'hfig',t:['Only local',''],b:[{fig:cfig},{say:['#1 − \\frac{x^2}{2}# hugs cos near 0 but leaves it far away: at x = 3 it is −3.5 while cos 3 ≈ −0.99. A polynomial always runs off.','']}]},
{id:'hcare',t:['Traps',''],b:[{vs:[{t:['Variable slope',''],l:['f(a) + f′(x)(x − a)']},{t:['Numbers at a',''],l:['f(a) + f′(a)(x − a)']}]},{p:['Degree n does not mean n terms: cos has no odd powers, so #P_2 = P_3#.','']},{p:['Expanding #(x − a)^2# is not needed, and often hides the pattern.','']}]}],
steps:[
{id:'hx1',t:['Exact for a cubic',''],b:[{q:'f = x^3, a = 1, n = 3',walk:[['1, 3, 6, 6','f, f′, f″, f‴ at 1.',''],['1 + 3h + \\frac{6}{2}h^2 + \\frac{6}{6}h^3, h = x − 1','Divide by k!.',''],['1 + 3h + 3h^2 + h^3','This is (1 + h)^3 = x^3.',''],['P_3 = f','A cubic has no more derivatives to miss, so the copy is exact.','']]}]},
{id:'hx2',t:['A composite function',''],b:[{q:'f = ln(cos x), P_2',walk:[['f(0) = ln 1 = 0','cos 0 = 1.',''],['f′ = −tan x → 0','Chain rule: (1/cos) times (−sin).',''],['f″ = −\\frac{1}{cos^2 x} → −1','Derivative of −tan x.',''],['P_2 = −\\frac{x^2}{2}','The copy of ln(cos x) near 0.','']]}]},
{id:'hx3',t:['Second derivative test',''],b:[{q:'f′(a) = 0, f″(a) > 0',walk:[['f(x) ≈ f(a) + 0 + \\frac{f″(a)}{2}(x − a)^2','The slope term vanishes.',''],['(x − a)^2 >= 0','A square is never negative.',''],['f(x) >= f(a) \\t{near} a','The bend term decides the sign.',''],['\\t{local minimum}','This is why the second derivative test works.','']]}]}],
drill:[
{q:'f = sin x, a = \\frac{π}{2}, P_2',ask:['Find it.',''],chk:()=>near(1-.01/2,S(Math.PI/2+.1),1e-4),hint:['sin, cos, −sin at π/2.',''],
 steps:[['1, 0, −1','Values of sin, cos, −sin at π/2.',''],['1 + 0 − \\frac{1}{2}(x − \\frac{π}{2})^2','Recipe at a.',''],['1 − \\frac{(x − π/2)^2}{2}','It is the top of the wave.','']],
 help:[{say:['Around a, use #f(a) + f′(a) h + \\frac{f″(a)}{2} h^2# with #h = x − a#. Find f, f′ and f″ at a.',''],q:'f = cos x, a = 0',
  steps:[['1, 0, −1','cos, −sin, −cos.',''],['1 − \\frac{h^2}{2}','Yours is at π/2.','']],
  ck:{ask:['What are sin and cos at π/2?',''],q:'sin \\frac{π}{2}, cos \\frac{π}{2}',o:['1, 0','0, 1','1, 1'],why:['π/2 is a quarter turn: the point (0, 1), so cos = 0, sin = 1. 0, 1 are the values at angle 0. Both cannot be 1: squares must add to 1. Rule: at angle θ the point is (cos θ, sin θ).','']}}]},
{q:'f = (1 + x)^{1/2}, P_2',ask:['Find it.',''],chk:()=>near(1+.05-.00125,R(1.1),1e-4),hint:['Power rule twice.',''],
 steps:[['f′ = \\frac{1}{2}(1 + x)^{−1/2}','Power rule, inside derivative 1.',''],['f″ = −\\frac{1}{4}(1 + x)^{−3/2}','Power rule again.',''],['1 + \\frac{x}{2} − \\frac{x^2}{8}','(−1/4) ÷ 2 = −1/8.','']],
 help:[{say:['Differentiate the power: bring the exponent down and take 1 off. Then evaluate at 0 and divide by k!.',''],q:'(1 + x)^3',
  steps:[['1, 3, 6','f, f′, f″ at 0.',''],['1 + 3x + 3x^2','Yours has exponent 1/2.','']],
  ck:{ask:['By the power rule, what is the derivative of u^{−1/2}?',''],q:'(u^{−1/2})′',o:['−\\frac{1}{2} u^{−3/2}','−\\frac{1}{2} u^{1/2}','\\frac{1}{2} u^{−3/2}'],why:['Bring −1/2 down, then −1/2 − 1 = −3/2. u^{1/2} added 1 instead of taking it off. The plus version lost the sign of the exponent. Rule: bring the power down, then subtract 1 from it.','']}}]},
{q:'\\lim_{x→0} \\frac{e^x − 1 − x}{x^2}',ask:['Use #P_2#.',''],chk:()=>near((E(1e-3)-1-1e-3)/1e-6,.5),hint:['Replace e^x by its copy.',''],
 steps:[['e^x = 1 + x + \\frac{x^2}{2} + ...','The rest is of order x^3.',''],['\\frac{x^2/2 + ...}{x^2}','1 and x cancel.',''],['= \\frac{1}{2}','The rest tends to 0.','']],
 help:[{say:['Near 0, swap the function for its Taylor polynomial, cancel, then let x go to 0.',''],q:'\\lim_{x→0} \\frac{e^x − 1}{x}',
  steps:[['\\frac{x + ...}{x}','Copy and cancel.',''],['= 1','Yours goes one term further.','']],
  ck:{ask:['What is cos x − 1 near 0, using 1 − x^2/2?',''],q:'cos x − 1',o:['−\\frac{x^2}{2}','1 − \\frac{x^2}{2}','0'],why:['(1 − x^2/2) − 1 = −x^2/2. The second forgot to subtract 1. Calling it 0 loses the term that decides limits: at x = 0.1 it is −0.005. Rule: subtract term by term.','']}}]}],
teach:[
['Why divide by k!?','','"Differentiating (x − a)^k exactly k times leaves k!, and every other term is 0 at a. So the coefficient must be the k-th derivative over k!." Trap: stopping at k instead of k!.',''],
['What does #P_1# give?','','"It is the tangent line: same value and same slope. #P_2# adds the same bend." Example: ln x at 1 gives x − 1. Trap: writing the slope as f′(x) instead of the number f′(a).',''],
['Is a higher degree always better?','','"Near the centre usually yes, far away not necessarily." Every polynomial runs off to infinity, while cos stays between −1 and 1. Trap: using it far from a.',''],
['How does it prove the second derivative test?','','"If f′(a) = 0 the copy is f(a) plus f″(a)/2 times a square. A positive bend means values above f(a)." Trap: f″(a) = 0 tells nothing, as for x^3 and x^4.','']],
mix:[
{v:[
{see:'hdef',skill:['Coefficient',''],en:'The coefficient of #x^4# for #f# with #f^{(4)}(0) = 12# is',ko:'',ok:2,sol:'12/24',chk:()=>near(12/fac(4),.5),
 steps:[['\\frac{12}{4!} = \\frac{12}{24}','Divide by k!.',''],['= \\frac{1}{2}','12/24 cancels by 12.','']],
 o:[['3','You divided by 4. Four derivatives of x^4 give 4·3·2·1 = 24, not 4. Rule: coefficient = derivative ÷ k!.',''],['12','That is the derivative itself. The fourth derivative of 12x^4 would be 288. Rule: coefficient = derivative ÷ k!.',''],['#\\frac{1}{2}#','12/24.',''],['288','You multiplied by 4!: 12 × 24 = 288. Going from derivative to coefficient, divide: 12 ÷ 24 = 1/2. Rule: coefficient = derivative ÷ k!.','']]},
{see:'hdef',skill:['Coefficient',''],en:'#P_3(x) = 2 + x^3#. Then #f‴(0)# is',ko:'',ok:3,sol:'1 × 3!',chk:()=>{const F=x=>2+x**3,h=.01;return near((F(2*h)-2*F(h)+2*F(-h)-F(-2*h))/(2*h**3),6)},
 steps:[['\\frac{f‴(0)}{3!} = 1','Read the coefficient.',''],['f‴(0) = 6','Undo the division by 3! to get the derivative back.','']],
 o:[['1','That is the coefficient. Differentiate x^3 three times: 3x^2, 6x, 6. So f‴(0) = 1 × 6. Rule: derivative = coefficient × k!.',''],['3','One derivative brought down 3, but 2 and 1 also come down: 3·2·1. Rule: derivative = coefficient × k!.',''],['2','That is f(0), the constant term. Three derivatives of x^3 give 3·2·1 = 6. Rule: derivative = coefficient × k!.',''],['6','1 · 3!.','']]}],
help:[{say:['Coefficient of #x^k# equals #\\frac{f^{(k)}(0)}{k!}#. So derivative = coefficient times k!.',''],q:'P = 5x^2',
  steps:[['f″(0) = 5 · 2!','Coefficient = derivative ÷ k!, so derivative = coefficient × k!.',''],['= 10','Use yours with its k.','']],
  ck:{ask:['With coefficient = f‴(0) ÷ 3!, what is it when f‴(0) = 18?',''],q:'\\frac{18}{3!}',o:['3','6','18'],why:['18 ÷ 6 = 3. 6 divided by 3 only, but 3! = 6. 18 did not divide at all: (18x^3)‴ = 108. Rule: coefficient = derivative ÷ k!.','']}}]},
{v:[
{see:'hwhy',skill:['Limit',''],en:'#\\lim_{x→0} \\frac{cos x − 1}{x^2}# = ?',ko:'',ok:0,sol:'−x²/2 over x²',chk:()=>near((C(1e-3)-1)/1e-6,-.5),
 steps:[['cos x − 1 ≈ −\\frac{x^2}{2}','Copy of degree 2.',''],['→ −\\frac{1}{2}','x^2 cancels; higher terms still carry x and vanish.','']],
 o:[['#−\\frac{1}{2}#','Leading term over x^2.',''],['#\\frac{1}{2}#','Sign: cos is below 1 near 0, so the top is negative. At x = 0.1 the top is −0.005. Rule: swap the function for its copy, then cancel the power of x.',''],['0','0/0 is not 0. Top and bottom shrink at the same speed: −0.005 over 0.01. Rule: swap the function for its copy, then cancel the power of x.',''],['−1','That is f″(0) = −1 without the division by 2!: the term is −x^2/2, and −0.5x^2 over x^2 is −0.5. Rule: swap the function for its copy, then cancel the power of x.','']]},
{see:'hwhy',skill:['Limit',''],en:'#\\lim_{x→0} \\frac{ln(1 + x) − x}{x^2}# = ?',ko:'',ok:1,sol:'−x²/2 over x²',chk:()=>near((L(1.001)-.001)/1e-6,-.5,.01),
 steps:[['ln(1 + x) ≈ x − \\frac{x^2}{2}','f′ = 1, f″ = −1 at 0.',''],['→ −\\frac{1}{2}','The x cancels.','']],
 o:[['#\\frac{1}{2}#','The bend of ln is negative: ln(1.1) = 0.0953 is below 0.1. Rule: swap the function for its copy, then cancel the power of x.',''],['#−\\frac{1}{2}#','(−x^2/2) over x^2.',''],['0','Using only ln(1 + x) ≈ x loses the term that matters. Keep the x^2 term: −0.5. Rule: swap the function for its copy, then cancel the power of x.',''],['−1','f″(0) = −1 must still be divided by 2!. Rule: swap the function for its copy, then cancel the power of x.','']]}],
help:[{say:['Write enough of the Taylor polynomial that something is left after cancelling. Then compare powers.',''],q:'\\lim_{x→0} \\frac{sin x}{x}',
  steps:[['\\frac{x + ...}{x}','Swap sin x for its copy x − x^3/6 + ...',''],['= 1','Yours needs the x^2 term.','']],
  ck:{ask:['The degree 2 copy of ln(1 + x) at 0 is',''],q:'ln(1 + x) ≈ □',o:['x − \\frac{x^2}{2}','x + \\frac{x^2}{2}','1 + x − \\frac{x^2}{2}'],why:['f(0) = 0, f′ = 1, f″ = −1. The plus version has a positive bend, but ln bends down. The 1 is wrong: ln 1 = 0. Rule: ln(1 + x) ≈ x − x^2/2.','']}}]},
{v:[
{see:'hcare',skill:['Degree',''],en:'For #cos x# at 0, #P_3# equals',ko:'',ok:1,sol:'the x³ term is 0',chk:()=>near(1-.01/2,C(.1),1e-5),
 steps:[['f‴(0) = sin 0 = 0','Third derivative of cos is sin.',''],['P_3 = 1 − \\frac{x^2}{2}','Same as #P_2#.','']],
 o:[['#1 − \\frac{x^2}{2} + \\frac{x^3}{6}#','The third derivative of cos is sin, which is 0 at 0. There is no x^3 term. Rule: a zero derivative at 0 means that power is missing.',''],['#1 − \\frac{x^2}{2}#','f‴(0) = sin 0 = 0, so the x^3 term is 0 and #P_3# equals #P_2#.',''],['#x − \\frac{x^3}{6}#','That is sin: at x = 0 it gives 0, but cos 0 = 1. cos is even, so only even powers appear. Rule: a zero derivative at 0 means that power is missing.',''],['#1 − x^2#','The bend −1 must be divided by 2!: (1 − x^2)″ = −2, but cos″(0) = −1. Rule: a zero derivative at 0 means that power is missing.','']]},
{see:'hcare',skill:['Degree',''],en:'For #sin x# at 0, #P_4# equals',ko:'',ok:2,sol:'P₄ = P₃',chk:()=>near(.1-.001/6,S(.1),1e-6),
 steps:[['0, 1, 0, −1, 0','Derivatives of sin at 0.',''],['x − \\frac{x^3}{6}','The x^4 term is 0.','']],
 o:[['#x − \\frac{x^3}{3}#','Divide by 3! = 6, not by 3: three derivatives of x^3 give 6. Rule: term k is #f^{(k)}(0)# ÷ k! times x^k; zero derivatives drop out.',''],['#1 + x − \\frac{x^3}{6}#','sin 0 = 0, so there is no constant. Rule: term k is #f^{(k)}(0)# ÷ k! times x^k; zero derivatives drop out.',''],['#x − \\frac{x^3}{6}#','Derivatives at 0 are 0, 1, 0, −1, 0, so only x and −x^3/3! = −x^3/6 remain.',''],['#x + \\frac{x^3}{6}#','The third derivative of sin is −cos, −1 at 0, so the x^3 number is −1/6: sin 0.1 = 0.09983 is below 0.1. Rule: term k is #f^{(k)}(0)# ÷ k! times x^k; zero derivatives drop out.','']]}],
help:[{say:['List the derivatives at 0 first. A zero derivative means that power is absent.',''],q:'sin x, P_2',
  steps:[['0, 1, 0','sin, cos, −sin.',''],['P_2 = x','Continue for yours.','']],
  ck:{ask:['What is the third derivative of sin x?',''],q:'(sin x)‴',o:['−cos x','cos x','sin x'],why:['sin, cos, −sin, −cos: three steps give −cos. cos is one step. sin appears again after four steps. Rule: sin, cos, −sin, −cos repeat every four steps.','']}}]}],
test:[
{v:[
{see:'hdef',skill:['Definition',''],en:'#P_n# agrees with f at a in',ko:'',ok:3,chk:()=>near(d1(E,0),1),
 o:[[['value only',''],'Then the constant 1 would do for e^x, but at x = 0.5 it gives 1 against 1.649. Slopes and derivatives up to n must match too. Rule: #P_n# matches the value and the first n derivatives at a, nothing more.',''],[['all derivatives',''],'#P_n# has degree n, so later derivatives are 0: #P_1 = 1 + x# has second derivative 0, but (e^x)″ = 1 at 0. Only the first n match. Rule: #P_n# matches the value and the first n derivatives at a, nothing more.',''],[['every point near a',''],'It is close near a but not equal: at x = 0.5, #P_2# gives 1.625 and e^x gives 1.649. Rule: #P_n# matches the value and the first n derivatives at a, nothing more.',''],[['value and n derivatives',''],'Same value and the same first n derivatives at a: that is the definition of #P_n#.','']]},
{see:'hdef',skill:['Definition',''],en:'A Maclaurin polynomial is one with',ko:'',ok:0,chk:()=>near(E(0),1),
 o:[['#a = 0#','Maclaurin is the name for a Taylor polynomial with centre a = 0.',''],['#a = 1#','That is a Taylor polynomial at 1. The name Maclaurin is kept for the centre 0. Rule: Maclaurin means centre 0.',''],['#n = 1#','n = 1 gives the tangent line at any centre. Maclaurin is about where, not how high the degree. Rule: Maclaurin means centre 0.',''],[['only even powers',''],'Even powers only happens for cos. For e^x at 0 it is 1 + x + x^2/2: the x term is there. Rule: Maclaurin means centre 0.','']]}]},
{v:[
{see:'hwhy',skill:['Proof',''],en:'The k-th derivative of #(x − a)^k# is',ko:'',ok:1,chk:()=>3*2*1===6,
 o:[['#k#','Only the first step brings down k. Then k − 1 and so on: for k = 3, 3·2·1 = 6, not 3. Rule: k derivatives of (x − a)^k leave the constant k!.',''],['#k!#','k(k − 1)...1.',''],['0','That is the (k + 1)-th derivative. The k-th is the constant k!: x^2 → 2x → 2, not 0. Rule: k derivatives of (x − a)^k leave the constant k!.',''],['#(x − a)^k#','Only e^x stays the same. Each derivative of a power lowers it by 1: (x^2)′ = 2x. Rule: k derivatives of (x − a)^k leave the constant k!.','']]},
{see:'hwhy',skill:['Proof',''],en:'At #x = a#, the derivative #2# times of #(x − a)^3# is',ko:'',ok:2,chk:()=>{const F=x=>x**3;return Math.abs(d2(F,0))<1e-3},
 o:[['6','That is the third derivative. After two, 6(x − a) is left, which is 0 at a. Rule: a bracket left after differentiating is 0 at a.',''],['3','3 is from one derivative: 3(x − a)^2. Two derivatives give 6(x − a), which is 0 at x = a. Rule: a bracket left after differentiating is 0 at a.',''],['0','6(x − a) at x = a.',''],['2','2! belongs to (x − a)^2. Two derivatives of (x − a)^3 give 6(x − a), and at x = a that is 0. Rule: a bracket left after differentiating is 0 at a.','']]}]},
{v:[
{see:'hfig',skill:['Range',''],en:'The copy #1 − \\frac{x^2}{2}# of cos x is poor when',ko:'',ok:3,chk:()=>Math.abs(1-16/2-C(4))>6,
 o:[['#x = 0#','At 0 it is exact: both equal 1. Rule: a Taylor copy is good near its centre and poor far away.',''],['#x = 0.1#','Here 0.995 against 0.9950: the error is about 0.000004. Rule: a Taylor copy is good near its centre and poor far away.',''],['#x = −0.1#','cos is even and so is the copy, so this is as good as at 0.1. Rule: a Taylor copy is good near its centre and poor far away.',''],['#x = 4#','Far from 0: −7 against −0.65.','']]},
{see:'hfig',skill:['Range',''],en:'Around which a is #P_1# best for #\\sqrt{4.02}#?',ko:'',ok:1,chk:()=>near(2+.02/4,R(4.02),1e-4),
 o:[['#a = 0#','√x has no derivative at 0, so there is no polynomial there. Rule: choose a centre close to x where f is easy.',''],['#a = 4#','Close, and √4 = 2 is exact.',''],['#a = 1#','√1 is easy, but 4.02 is 3 away. The line at 1 gives 2.51, far off. Rule: choose a centre close to x where f is easy.',''],['#a = 9#','√9 is easy but it is 5 away: the line gives 2.17, not 2.005. Rule: choose a centre close to x where f is easy.','']]}]}]}
});
}
