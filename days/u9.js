/* University prep day 9. Linear approximation: swap the curve for its tangent line. */
{
const dd=(F,t)=>(F(t+1e-5)-F(t-1e-5))/2e-5, near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), Lin=(f,a,x)=>f(a)+dd(f,a)*(x-a);
const S=Math.sin, C=Math.cos, E=Math.exp, Ln=Math.log, R=Math.sqrt;
const fig=x=>plot({x:[0,10],y:[0,4.5],h:170,xt:[4,9],yt:[1,2,3,4],items:[['f',R,'red',0,10],['seg',0,1,10,3.5,'blue'],['dot',4,2],['dot',x,R(x),'',true],['dot',x,2+(x-4)/4]]});

LESSON({id:'u9',min:40,
easy:{
goals:[['Write the tangent line at an easy point',''],['Use it to estimate a hard number',''],['Say if the estimate is too big or too small','']],
idea:[
{id:'why',t:['Why estimate?',''],b:[{say:['How big is #\\sqrt{4.1}# without a calculator? In Calculus 12 you found tangent lines. Near the point of contact, that line almost equals the curve, so it answers in your head.','']},{uses:[['Physics','','Small angle: sin x is nearly x.',''],['Engineering','','How much error in a measurement changes a result.',''],['Computers','','Calculators and AI improve guesses with tangent lines.','']]}]},
{id:'book1',t:['The formula',''],b:[{p:['Pick a point #a# where you know #f(a)# and #f′(a)#. The **linear approximation** is the tangent line:','']},{math:'L(x) = f(a) + f′(a)(x − a)'},{p:['Then #f(x) ≈ L(x)# for x close to a. Example: #f = \\sqrt{x}#, a = 4: #f(4) = 2#, #f′(4) = \\frac{1}{4}#, so #\\sqrt{4.1} ≈ 2 + \\frac{0.1}{4} = 2.025#.','']}]},
{id:'book2',t:['Why a line works',''],b:[{p:['Zoom in on a smooth curve and it looks straight. The straight piece is the tangent: it has the same height and the same slope at a.','']},{p:['So start at height #f(a)# and walk #x − a# to the right. Each step raises you by the slope #f′(a)#. Check: the true value of #\\sqrt{4.1}# is 2.02485, the line gave 2.025. Off by 0.00015.','']}]},
{id:'see',t:['Move away from a',''],b:[{slide:{min:4,max:9,step:1,v:4,t:['Slide x','']},live:x=>({fig:fig(x),read:[['Line','',r2(2+(x-4)/4,3)],['True','',r2(R(x),3)]],say:['The open dot is the curve, the solid dot is the line. Near 4 they agree. Far away the gap grows.','']})}]},
{id:'mist',t:['The two commonest mistakes',''],b:[{vs:[{t:['Forgot f(a)',''],l:['\\sqrt{4.1} ≈ \\frac{0.1}{4}','= 0.025']},{t:['Start height',''],l:['\\sqrt{4.1} ≈ 2 + \\frac{0.1}{4}','= 2.025']}]},{vs:[{t:['Used x, not x − a',''],l:['2 + \\frac{4.1}{4}','= 3.025']},{t:['Step from a',''],l:['2 + \\frac{4.1 − 4}{4}','= 2.025']}]}]},
{id:'one',t:['Say it in one sentence',''],b:[{say:['**Start at the known height and add slope times the small step.**','']},{map:[['ulin','Today: linear approximation',''],['tanline','Equation of a tangent',''],['uerr','How big is the error?',''],['newton',"Newton's method",'']]}]}],
steps:[
{id:'ex1',t:['A square root',''],b:[{q:'\\sqrt{4.1}',walk:[['f(x) = \\sqrt{x}, a = 4','Choose the nearest number with an easy root.',''],['f(4) = 2, f′(4) = \\frac{1}{4}','Height and slope there.',''],['L = 2 + \\frac{1}{4} (0.1)','Step from 4 to 4.1 is 0.1.',''],['≈ 2.025','Done in your head.','']]}]},
{id:'ex2',t:['A power',''],b:[{q:'1.02^5',walk:[['f(x) = x^5, a = 1','1 is easy.',''],['f(1) = 1, f′(1) = 5','Height and slope.',''],['1 + 5 (0.02)','The step is 0.02.',''],['≈ 1.1','The true value is 1.104.','']]}]},
{id:'ex3',t:['A log',''],b:[{q:'ln 1.03',walk:[['f(x) = ln x, a = 1','ln 1 = 0.',''],['f′(1) = \\frac{1}{1} = 1','Slope of ln at 1.',''],['0 + 1 (0.03) = 0.03','Start at 0.',''],['\\t{true:} 0.02956','The line is above, because ln bends down.','']]}]},
{id:'ex4',t:['Too big or too small?',''],b:[{q:'e^{0.1}',walk:[['f(x) = e^x, a = 0','e⁰ = 1.',''],['L = 1 + 0.1 = 1.1','Height 1, slope 1.',''],['\\t{true:} 1.1052','e^x bends up, so the line lies below.',''],['\\t{bends up → too small}','Look at #f″#: positive means the line is under the curve.','']]}]}],
drill:[
{q:'\\sqrt{9.3}',chk:()=>near(Lin(R,9,9.3),3.05)&&Math.abs(R(9.3)-3.05)<.002,hint:['Which nearby number has an easy root?',''],
 steps:[['a = 9, f(9) = 3','Easy root.',''],['f′(9) = \\frac{1}{6}','1 over 2√9.',''],['3 + \\frac{0.3}{6} = 3.05','Step 0.3.','']],
 help:[{say:['The line rule: height at the easy point, plus slope there times the step. The slope of √x is 1 over 2√x.',''],q:'\\sqrt{1.2}',
  steps:[['a = 1, f = 1, f′ = \\frac{1}{2}','Easy point.',''],['1 + 0.1 = 1.1','Step 0.2 times one half. Your problem uses 9.','']],
  ck:{ask:['Estimate #\\sqrt{16.8}# with a = 16.',''],q:'4 + \\frac{0.8}{8} = ?',o:['4.1','0.1','4.8'],why:['Right: 4 + 0.8/8 = 4.1. The 0.1 forgot the start height 4. The 4.8 added the step 0.8 without the slope 1/8. Check: 4.1² = 16.81, very close to 16.8. Rule: estimate = height + slope × step.','']}}]},
{q:'2.01^3',chk:()=>near(Lin(t=>t**3,2,2.01),8.12),hint:['Use a = 2 and x³.',''],
 steps:[['a = 2, f(2) = 8','Height.',''],['f′(2) = 12','3 × 2².',''],['8 + 12 (0.01) = 8.12','Step 0.01.','']],
 help:[{say:['Height at the easy point, then slope times step. The slope of x² is 2x.',''],q:'3.01^2',
  steps:[['9, \\t{slope} 6','At 3.',''],['9 + 0.06 = 9.06','Your problem uses x³.','']],
  ck:{ask:['Estimate #5.02^2# with a = 5.',''],q:'25 + 10 (0.02) = ?',o:['25.2','0.2','25.02'],why:['Right: 25 + 10 × 0.02 = 25.2. The 0.2 lost the start height 25. The 25.02 added the step without the slope 10. Check: 5.02² = 25.2004. Rule: estimate = height + slope × step.','']}}]},
{q:'\\frac{1}{1.02}',chk:()=>near(Lin(t=>1/t,1,1.02),.98),hint:['f = 1/x at a = 1.',''],
 steps:[['f(1) = 1','Height.',''],['f′(1) = −1','−1/x² at 1.',''],['1 − 0.02 = 0.98','The slope is negative.','']],
 help:[{say:['The slope of 1/x is −1/x². Negative slope means a step to the right makes the value smaller.',''],q:'\\frac{1}{2.04}',
  steps:[['\\frac{1}{2}, \\t{slope} −\\frac{1}{4}','At 2.',''],['0.5 − 0.01 = 0.49','Your problem uses 1.','']],
  ck:{ask:['Estimate #\\frac{1}{1.1}# with a = 1.',''],q:'1 − 0.1 = ?',o:['0.9','1.1','−0.1'],why:['Right: 1 − 0.1 = 0.9. The 1.1 lost the minus of the slope −1. The −0.1 forgot the start height 1. Check: 1/1.1 = 0.909. Rule: estimate = height + slope × step, and the slope of 1/x is −1/x².','']}}]},
{q:'sin 0.05',chk:()=>near(Lin(S,0,.05),.05),hint:['sin 0 = 0, cos 0 = 1.',''],
 steps:[['a = 0, f(0) = 0','Height.',''],['f′(0) = cos 0 = 1','Slope.',''],['0 + 1 (0.05) = 0.05','Small angles: sin x ≈ x, in radians.','']],
 help:[{say:['At 0 the line is f(0) + f′(0) x. The angle must be in radians.',''],q:'tan 0.02',
  steps:[['tan 0 = 0, \\t{slope} 1','At 0.',''],['≈ 0.02','Your problem uses sine.','']],
  ck:{ask:['Estimate #sin 0.1#.',''],q:'sin x ≈ x',o:['0.1','1.1','1'],why:['Right: 0 + 1 × 0.1 = 0.1. The 1.1 added the slope 1 to the step. The 1 is cos 0, the slope itself. Check: sin 0.1 = 0.0998. Rule: estimate = height + slope × step, which at 0 is 0 + 1 × x.','']}}]}],
memo:{t:['Linear approximation in short',''],cards:[[['Formula?',''],['#f(a) + f′(a)(x − a)#','']],[['Choose a?',''],['near x, with easy values','']],[['Bends up?',''],['the line is below: estimate too small','']],['#sin x#, x small',['≈ x (radians)','']]]},
mix:[
{v:[
{see:'book1',skill:['Choose a',''],en:'To estimate #\\sqrt{24}#, which a is best?',ko:'',ok:1,sol:'a = 25',chk:()=>Math.abs(Lin(R,25,24)-R(24))<Math.abs(Lin(R,16,24)-R(24)),
 steps:[['25 \\t{is close and} √25 = 5','Easy and near.','']],
 o:[['24','You chose a = x itself. Then f(24) = √24 is exactly what you want to find, so nothing is easy. Check: √25 = 5 is known, √24 is not. Rule: pick a near x with an easy value and slope.',''],['25','Near 24 with an easy root.',''],['16','√16 = 4 is easy, but 16 is 8 away and the line drifts. Check: from 16 the line gives 4 + 8/8 = 5.0, from 25 it gives 5 − 1/10 = 4.9, and √24 = 4.899. Rule: pick the nearest easy point.',''],['0','√0 = 0 is easy, but the slope 1/(2√x) does not exist at 0. Check: 1/(2√0) means dividing by 0, so the line would be vertical. Rule: pick a near x where value and slope both exist.','']]},
{see:'book1',skill:['Choose a',''],en:'To estimate #ln 0.98#, which a is best?',ko:'',ok:3,sol:'a = 1',chk:()=>Math.abs(Lin(Ln,1,.98)-Ln(.98))<Math.abs(Lin(Ln,Math.E,.98)-Ln(.98)),
 steps:[['ln 1 = 0, \\t{slope} 1','Easy and near.','']],
 o:[['0','ln 0 does not exist: ln is only for positive numbers. Check: e to any power is above 0, so no power gives 0. Rule: pick a near x with an easy value and slope; for ln that is a = 1.',''],['0.98','You chose a = x itself, so f(a) = ln 0.98 is the unknown. Check: ln 1 = 0 is known, ln 0.98 is not. Rule: pick a near x with an easy value.',''],['e','ln e = 1 is easy, but e = 2.72 is far from 0.98. Check: from e the line gives 1 + (0.98 − 2.72)/2.72 = 0.36, but ln 0.98 = −0.02. Rule: pick the nearest easy point, a = 1.',''],['1','ln 1 = 0 and 1 is very near.','']]}],
help:[{say:['Choose a number close to x where you already know the value and the slope.',''],q:'\\sqrt{50}',
  steps:[['49 \\t{is near and} √49 = 7','Easy.',''],['a = 49','Same idea in your problem.','']],
  ck:{ask:['Best a for #\\sqrt{80}#?',''],q:'x = 80',o:['81','80','64'],why:['Right: 81 is near, with root 9. At 80 the root is unknown. 64 is easy but 16 away: its line gives 8 + 16/16 = 9, while from 81 it gives 9 − 1/18 = 8.944, and √80 = 8.944. Rule: pick a near point with an easy value.','']}}]},
{v:[
{see:'mist',skill:['Use the line',''],en:'Estimate #\\sqrt{25.5}# with a = 25.',ko:'',ok:2,sol:'5 + 0.05 = 5.05',chk:()=>near(Lin(R,25,25.5),5.05),
 steps:[['f′(25) = 1/10','1 over 2 × 5.',''],['5 + 0.5/10 = 5.05','Height plus slope times step.','']],
 o:[['0.05','You kept only slope × step, 0.5/10, and forgot the start height 5. Check: 5.05² = 25.50. Rule: estimate = height at a + slope at a × (x − a).',''],['5.5','You added the step 0.5 without the slope 1/10. Check: 5.5² = 30.25, far above 25.5, while 5.05² = 25.50. Rule: the step is multiplied by the slope.',''],['5.05','Height 5, slope 1/(2 × 5) = 1/10, step 0.5: 5 + 0.05 = 5.05.',''],['5.25','You used slope 1/2, the slope at 1. At 25 it is 1/(2 × 5) = 1/10. Check: 5.25² = 27.6, too big. Rule: the slope of √x is 1/(2√x), worked out at a.','']]},
{see:'mist',skill:['Use the line',''],en:'Estimate #(1.99)^4# with a = 2.',ko:'',ok:0,sol:'16 − 32 (0.01) = 15.68',chk:()=>near(Lin(t=>t**4,2,1.99),15.68),
 steps:[['f′(2) = 32','4 × 2³.',''],['16 − 0.32 = 15.68','The step is −0.01.','']],
 o:[['15.68','Height 16, slope 4 × 2³ = 32, step −0.01: 16 − 0.32 = 15.68.',''],['16.32','You took the step as +0.01, but 1.99 is left of 2, so it is −0.01. Check: 1.99⁴ = 15.68, below 2⁴ = 16. Rule: the step is x − a, with its sign.',''],['15.96','You used slope 4, not 4 × 2³ = 32. Check: 1.99⁴ = 15.68. Rule: the slope of x⁴ is 4x³, worked out at a.',''],['−0.32','You kept only slope × step and lost the start height 16. Check: 1.99⁴ = 15.68. Rule: estimate = height at a + slope at a × (x − a).','']]}],
help:[{say:['Height at a, plus slope at a times (x − a). If x is left of a, the step is negative.',''],q:'0.99^2',
  steps:[['1, \\t{slope} 2, \\t{step} −0.01','At 1.',''],['1 − 0.02 = 0.98','Your problem has its own power.','']],
  ck:{ask:['Estimate #2.99^2# with a = 3.',''],q:'9 + 6 (−0.01) = ?',o:['8.94','9.06','−0.06'],why:['Right: 9 − 0.06 = 8.94. The 9.06 lost the minus of the step. The −0.06 lost the start height. Check: 2.99² = 8.9401. Rule: estimate = height + slope × step, and a step to the left is negative.','']}}]}],
test:[
{v:[
{see:'mist',skill:['Estimate',''],en:'Estimate #\\sqrt{36.6}# with a = 36.',ko:'',ok:1,chk:()=>near(Lin(R,36,36.6),6.05),
 o:[['6.6','You added the step 0.6 without the slope 1/12. Check: 6.6² = 43.6, far above 36.6, while 6.05² = 36.60. Rule: the step is multiplied by the slope.',''],['6.05','Height 6, slope 1/12, step 0.6: 6 + 0.05 = 6.05.',''],['0.05','You lost the start height 6. Check: 6.05² = 36.60. Rule: estimate = height at a + slope at a × (x − a).',''],['6.1','You used slope 1/6; the slope is 1/(2 × 6) = 1/12. Check: 6.1² = 37.21, too big. Rule: the slope of √x at a is 1/(2√a).','']]},
{see:'mist',skill:['Estimate',''],en:'Estimate #ln 1.05#.',ko:'',ok:3,chk:()=>near(Lin(Ln,1,1.05),.05),
 o:[['1.05','You started at height 1, but ln 1 = 0. Check: ln 1.05 = 0.0488. Rule: estimate = height at a + slope × step, with height ln 1 = 0.',''],['1','That is the slope 1/1 at a = 1, not the value. Check: ln 1.05 = 0.0488, near 0.05. Rule: multiply the slope by the step 0.05 and add the height.',''],['0','That is ln 1, the height, with no step added. Check: ln 1.05 = 0.0488. Rule: add slope × step: 0 + 1 × 0.05.',''],['0.05','Height ln 1 = 0, slope 1/1 = 1, step 0.05: 0 + 0.05.','']]}]},
{v:[
{see:'book1',skill:['The line',''],en:'The linear approximation of #x^3# at a = 1 is',ko:'',ok:0,chk:()=>near(1+3*(1.2-1),Lin(t=>t**3,1,1.2)),
 o:[['#1 + 3(x − 1)#','Height f(1) = 1, slope f′(1) = 3, step x − 1.',''],['#1 + 3x^2(x − 1)#','You kept the slope as 3x², which changes with x, so this is a cubic, not a line. Check x = 2: it gives 13, but a line through (1, 1) with slope 3 gives 4. Rule: the slope is the number f′(a) = 3.',''],['#3(x − 1)#','You lost the height f(1) = 1. Check x = 1: it gives 0, but 1³ = 1. Rule: L(x) = f(a) + f′(a)(x − a).',''],['#1 + 3x#','You stepped from 0, not from a = 1. Check x = 1: it gives 4, but 1³ = 1. Rule: the step is x − a.','']]},
{see:'book1',skill:['The line',''],en:'The linear approximation of #e^x# at a = 0 is',ko:'',ok:2,chk:()=>near(1+.3,Lin(E,0,.3)),
 o:[['#x#','You lost the height e⁰ = 1. Check x = 0: it gives 0, but e⁰ = 1. Rule: L(x) = f(a) + f′(a)(x − a).',''],['#1 + e^x x#','You kept the slope as e^x, which changes, so this is not a line. The slope is the number f′(0) = 1. Check x = 1: it gives 3.72, the line gives 2. Rule: the slope is a number, f′(a).',''],['#1 + x#','Height e⁰ = 1, slope e⁰ = 1, step x − 0: 1 + x.',''],['#e + x#','You took e⁰ as e. It is 1. Check x = 0: it gives 2.72, but e⁰ = 1. Rule: the height is f(a) = e⁰ = 1.','']]}]},
{v:[
{see:'see',skill:['Too big or small',''],en:'The tangent estimate of #\\sqrt{x}# is',ko:'',ok:1,chk:()=>R(4.1)<Lin(R,4,4.1)&&R(3.9)<Lin(R,4,3.9),
 o:[[['too small',''],'You picked the wrong side. √x bends down, so its tangent lies above it. Check x = 4.1: line 2.025, curve 2.02485, the line is bigger. Rule: bending down puts the line above, so the estimate is too big.',''],[['too big',''],'The curve bends down under its tangent.',''],[['exact',''],'Exact holds only at the point a itself. Check x = 4.1: line 2.025, curve 2.02485. Rule: a curved graph and its tangent differ away from a.',''],[['random',''],'The bending decides the side, not chance. Check x = 4.1 and 3.9: lines 2.025 and 1.975, curves 2.0248 and 1.9748, both below. Rule: bending down puts the line above.','']]},
{see:'see',skill:['Too big or small',''],en:'The tangent estimate of #x^2# is',ko:'',ok:3,chk:()=>3.1**2>Lin(t=>t*t,3,3.1)&&2.9**2>Lin(t=>t*t,3,2.9),
 o:[[['too big',''],'You picked the wrong side. x² bends up, so the line lies below it. Check x = 3.1 near a = 3: line 9.6, curve 9.61, the line is smaller. Rule: bending up puts the line below: too small.',''],[['exact',''],'The line misses the bend (x − 3)². Check x = 3.1: line 9.6, curve 9.61. Rule: a curve and its tangent agree only at a.',''],[['random',''],'x² always bends up, so the side never changes. Check x = 2.9: line 8.4, curve 8.41, again below. Rule: bending up puts the line below.',''],[['too small',''],'The curve is above its tangent.','']]}]},
{v:[
{see:'mist',skill:['Negative step',''],en:'Estimate #\\sqrt{8.8}# with a = 9.',ko:'',ok:2,chk:()=>near(Lin(R,9,8.8),2.9667),
 o:[['3.033','You took the step as +0.2, but 8.8 is left of 9: it is −0.2. Check: 3.033² = 9.20, too big. Rule: the step is x − a, with its sign.',''],['2.8','You added the step −0.2 without the slope 1/6. Check: 2.8² = 7.84, far below 8.8, while 2.967² = 8.80. Rule: the step is multiplied by the slope.',''],['2.967','Height 3, slope 1/6, step −0.2: 3 − 0.033 = 2.967.',''],['−0.033','You lost the start height 3. Check: 2.967² = 8.80. Rule: estimate = height at a + slope × (x − a).','']]},
{see:'mist',skill:['Negative step',''],en:'Estimate #0.97^3# with a = 1.',ko:'',ok:0,chk:()=>near(Lin(t=>t**3,1,.97),.91),
 o:[['0.91','Height 1, slope 3, step −0.03: 1 − 0.09 = 0.91.',''],['1.09','You took the step as +0.03, but 0.97 is left of 1: −0.03. Check: 0.97³ = 0.9127, below 1. Rule: the step is x − a, with its sign.',''],['0.97','You used slope 1. The slope of x³ at 1 is 3. Check: 0.97³ = 0.9127, near 0.91. Rule: the slope of x^n at 1 is n.',''],['−0.09','You lost the start height 1. Check: 0.97³ = 0.9127. Rule: estimate = height at a + slope × (x − a).','']]}]}]},

hard:{
goals:[['Bound the error with the second derivative',''],['Use differentials for measurement errors',''],['Explain over and under estimates','']],
idea:[
{id:'hstate',t:['Error theorem',''],easy:'book1',b:[{say:['Let #f″# exist on the interval from a to x and #|f″| <= M# there. Then','']},{math:'|f(x) − L(x)| <= \\frac{M}{2} (x − a)^2'},{p:['Halving the step makes the error bound four times smaller. The condition is about every point between a and x, not only a.','']}]},
{id:'hwhy',t:['Why the error is squared',''],easy:'book2',b:[{p:['Call the error #e(t) = f(t) − L(t)#. For x > a:','']},{q:'e(t) = f(t) − L(t)',walk:[['e(a) = 0, e′(a) = 0','The line has the same height and slope.',''],['e″(t) = f″(t)','A line has no second derivative.',''],['|e′(t)| <= M (t − a)','The slope of the error grows at most M per unit (mean value theorem).',''],['|e(x)| <= \\frac{M}{2} (x − a)^2','Add up that growing slope from a to x.','']]}]},
{id:'hdiff',t:['Differentials',''],b:[{say:['For a small change #dx# define #dy = f′(x) dx#. It is the change along the tangent line, while #Δy = f(x + dx) − f(x)# is the true change.','']},{table:[[['at x = 3, dx = 0.1',''],['value','']],['#f = x^2#, #Δy#','0.61'],['#dy = 2x dx#','0.6'],[['gap',''],'0.01']]},{p:['The gap is #dx^2#.','']}]},
{id:'hsign',t:['Which side?',''],easy:'see',b:[{say:['If #f″ > 0# between a and x, the graph lies above the tangent, so L is an **underestimate**. If #f″ < 0#, L is an **overestimate**. This holds on both sides of a. See [[concave]].','']},{fig:()=>plot({x:[-2,2],y:[-2,3],h:150,items:[['f',x=>x*x/2,'red'],['seg',-2,-2.5,2,1.5,'blue'],['dot',1,.5]]})}]}],
steps:[
{id:'hx1',t:['A guaranteed error',''],b:[{q:'\\sqrt{4.1} ≈ 2.025',walk:[['f″ = −\\frac{1}{4} x^{−3/2}','Second derivative of the root.',''],['|f″| <= \\frac{1}{32} on [4, 4.1]','Largest at the left end, x = 4.',''],['\\t{error} <= \\frac{1}{64} (0.1)^2 = 0.000157','M/2 times step squared.',''],['2.02485 \\t{is inside}','The true error is 0.000154.','']]}]},
{id:'hx2',t:['Volume error',''],b:[{q:'V = \\frac{4}{3} π r^3, r = 10, dr = 0.1',walk:[['dV = 4 π r^2 dr','Derivative times dr.',''],['= 4 π (100)(0.1) = 40 π','About 126 cubic units.',''],['\\frac{dV}{V} = 3 \\frac{dr}{r}','Divide: relative error triples.',''],['3 × 1% = 3%','A 1% radius error gives a 3% volume error.','']]}]},
{id:'hx3',t:['A power of 1 + x',''],b:[{q:'(1 + x)^k ≈ 1 + kx',walk:[['f′ = k (1 + x)^{k−1}','Chain rule.',''],['f(0) = 1, f′(0) = k','At 0.',''],['\\root{3}{1.06} ≈ 1 + \\frac{0.06}{3} = 1.02','k = 1/3, x = 0.06.','']]}]}],
drill:[
{q:'e^{0.1} ≈ 1.1: \\t{bound the error}',chk:()=>E(.1)-1.1<=E(.1)/2*.01,hint:['f″ = e^x. Where is it largest on [0, 0.1]?',''],
 steps:[['|f″| <= e^{0.1} < 1.2','e^x grows.',''],['\\t{error} <= \\frac{1.2}{2} (0.01)','M/2 × step².',''],['= 0.006','The true error is 0.0052.','']],
 help:[{say:['Error bound: M/2 times the step squared, where M is the largest size of f″ between a and x.',''],q:'x^2, a = 1, x = 1.1',
  steps:[['f″ = 2, M = 2','Constant.',''],['\\frac{2}{2} (0.01) = 0.01','Exact for x². Your problem has e^x.','']],
  ck:{ask:['M = 4, step 0.1. Bound?',''],q:'\\frac{M}{2} h^2',o:['0.02','0.2','0.04'],why:['Right: 4/2 × 0.01 = 0.02. The 0.2 did not square the step. The 0.04 forgot to halve M. Check with 2x², f″ = 4: from a = 0 the line is 0, and 2(0.1)² = 0.02, exactly the bound. Rule: bound = M/2 × step².','']}}]},
{q:'A = s^2, s = 20, ds = 0.2',chk:()=>near(dd(t=>t*t,20)*.2,8),ask:['Find dA and the relative error.',''],hint:['dA = A′(s) ds.',''],
 steps:[['dA = 2s ds','Derivative times ds.',''],['= 8','2 · 20 · 0.2.',''],['\\frac{8}{400} = 2%','Twice the 1% side error.','']],
 help:[{say:['dy = f′(x) dx. Relative error is dy divided by y.',''],q:'y = x^3, x = 10, dx = 0.1',
  steps:[['dy = 300 (0.1) = 30','3x² = 300.',''],['\\frac{30}{1000} = 3%','Your problem uses x².','']],
  ck:{ask:['#y = x^2#, x = 5, dx = 0.1. dy?',''],q:'dy = 2x dx',o:['1','0.1','25'],why:['Right: 2 · 5 · 0.1 = 1. The 0.1 is dx alone. The 25 is y itself. Check: 5.1² − 25 = 1.01, close to 1. Rule: dy = f′(x) dx.','']}}]},
{q:'\\root{4}{16.32}',chk:()=>near(Lin(t=>Math.pow(t,.25),16,16.32),2.01),hint:['a = 16, f = x^{1/4}.',''],
 steps:[['f(16) = 2','Fourth root.',''],['f′ = \\frac{1}{4} x^{−3/4} = \\frac{1}{32}','At 16.',''],['2 + \\frac{0.32}{32} = 2.01','Step 0.32.','']],
 help:[{say:['Write the root as a power, use the power rule for the slope, then the line.',''],q:'\\root{3}{8.12}',
  steps:[['f = 2, f′ = \\frac{1}{12}','At 8.',''],['2 + 0.01 = 2.01','Your problem is a fourth root.','']],
  ck:{ask:['Slope of #x^{1/3}# at 8?',''],q:'\\frac{1}{3} x^{−2/3}',o:['\\frac{1}{12}','\\frac{1}{6}','\\frac{4}{3}'],why:['Right: 8^{−2/3} = 1/4, times 1/3 = 1/12. The 1/6 used 8^{−1/3} = 1/2. The 4/3 used the power +2/3: 8^{2/3} = 4. Check: ∛8.12 = 2.00995, a rise of 0.01 per 0.12, slope 1/12. Rule: (x^n)′ = n x^{n−1}, here n − 1 = −2/3.','']}}]}],
teach:[
['What is a linear approximation?','','"It replaces f near a by its tangent line: f(a) + f′(a)(x − a)." It works because a differentiable function looks straight when you zoom in. Choose a near x with easy values.',''],
['How big can the error be?','','"At most M/2 times the step squared, where M bounds |f″| between a and x." Example: √4.1 is off by at most 0.00016. Trap: taking M only at a when f″ is bigger elsewhere.',''],
['When is it too big?','','"When the graph bends down, f″ < 0, the tangent lies above it." For bending up it lies below. The side of a does not matter.',''],
['What is the difference between dy and Δy?','','"Δy is the true change in y. dy = f′(x) dx is the change along the tangent." They differ by about half of f″ times dx².','']],
mix:[
{v:[
{see:'hstate',skill:['Error bound',''],en:'#|f″| <= 6# and the step is 0.2. The best error bound is',ko:'',ok:0,sol:'3 (0.04) = 0.12',chk:()=>near(3*1.2**2-Lin(t=>3*t*t,1,1.2),.12),
 steps:[['\\frac{6}{2} (0.2)^2','Formula.','']],
 o:[['0.12','M/2 × step² = 6/2 × 0.2² = 3 × 0.04 = 0.12.',''],['0.6','You did not square the step: 3 × 0.2. Check with 3x², f″ = 6: from a = 1 to 1.2 the true error is 3 × 0.04 = 0.12. Rule: bound = M/2 × step².',''],['0.24','You forgot the half: 6 × 0.04. Check with 3x², f″ = 6: the true error at step 0.2 is 0.12. Rule: bound = M/2 × step².',''],['1.2','You used M × step, with no half and no square. Check with 3x²: the true error at step 0.2 is 0.12. Rule: bound = M/2 × step².','']]},
{see:'hstate',skill:['Error bound',''],en:'The error bound is 0.08 with step 0.2. With step 0.1 it becomes',ko:'',ok:2,sol:'0.08/4',chk:()=>near(2*1.2**2-Lin(t=>2*t*t,1,1.2),.08)&&near(2*1.1**2-Lin(t=>2*t*t,1,1.1),.02),
 steps:[['(\\frac{1}{2})^2 = \\frac{1}{4}','The step is squared.','']],
 o:[['0.04','You halved the bound, as if the error grew like the step. It grows like step², so halving the step quarters it. Check x² from 1: error 0.04 at step 0.2, 0.01 at step 0.1. Rule: the error goes with step².',''],['0.01','You divided by 8, as for a cube. The step is squared: 2² = 4. Check x² from 1: errors 0.04 and 0.01, a factor 4. Rule: the error goes with step².',''],['0.02','The bound goes with step². Half the step gives (1/2)² = 1/4: 0.08 ÷ 4.',''],['0.08','You kept the bound, but it depends on the step. Check x² from 1: error 0.04 at step 0.2, 0.01 at step 0.1. Rule: halving the step divides the bound by 4.','']]}],
help:[{say:['The bound is M/2 times step squared. Halving the step gives a quarter.',''],q:'M = 2, h = 0.3',
  steps:[['1 × 0.09','Formula.',''],['= 0.09','Your numbers differ.','']],
  ck:{ask:['M = 8, step 0.1. Bound?',''],q:'\\frac{8}{2} (0.1)^2',o:['0.04','0.4','0.08'],why:['Right: 4 × 0.01 = 0.04. The 0.4 did not square. The 0.08 did not halve. Check with 4x², f″ = 8: the true error at step 0.1 is 4 × 0.01 = 0.04. Rule: bound = M/2 × step².','']}}]},
{v:[
{see:'hdiff',skill:['Relative error',''],en:'A cube side has a 2% error. The volume error is about',ko:'',ok:1,sol:'3 × 2%',chk:()=>near(1.02**3-1,.06,.07),
 steps:[['\\frac{dV}{V} = 3 \\frac{ds}{s}','V = s³.','']],
 o:[['2%','You kept the side error. The power 3 multiplies the relative error. Check 1.02³ = 1.0612, about 6% up. Rule: the relative error of x^n is n times that of x.',''],['6%','V = s³, so dV/V = 3 ds/s = 3 × 2%.',''],['8%','You cubed the 2. Multiply by the power instead. Check 1.02³ = 1.0612, about 6%, not 8%. Rule: the relative error of x^n is n times that of x.',''],['0.2%','You divided by 10 with no reason. Check 1.02³ = 1.0612, about 6%. Rule: the relative error of x^n is n times that of x.','']]},
{see:'hdiff',skill:['Relative error',''],en:'A circle radius has a 3% error. The area error is about',ko:'',ok:3,sol:'2 × 3%',chk:()=>near(1.03**2-1,.06,.07),
 steps:[['\\frac{dA}{A} = 2 \\frac{dr}{r}','A = πr².','']],
 o:[['3%','You kept the radius error. The power 2 doubles it. Check 1.03² = 1.0609, about 6% up. Rule: the relative error of r² is 2 times that of r.',''],['9%','You squared the 3. Multiply by the power 2. Check 1.03² = 1.0609, about 6%, not 9%. Rule: the relative error of x^n is n times that of x.',''],['9.4%','You multiplied 3% by π = 3.14. π is a fixed number and cancels in dA/A. Check 1.03² = 1.0609, about 6%. Rule: constants do not change a relative error.',''],['6%','A = πr², so dA/A = 2 dr/r = 2 × 3%.','']]}],
help:[{say:['For y = x^n the relative error of y is n times the relative error of x.',''],q:'y = x^4, 1%',
  steps:[['4 × 1%','Power times.',''],['= 4%','Your shape has another power.','']],
  ck:{ask:['#y = x^5#, x error 1%. y error?',''],q:'n = 5',o:['5%','1%','25%'],why:['Right: 5 × 1% = 5%. The 1% forgot the power. The 25% multiplied 5 × 5. Check: 1.01⁵ = 1.051, about 5% up. Rule: the relative error of x^n is n times that of x.','']}}]},
{v:[
{see:'hsign',skill:['Which side',''],en:'The linear estimate of #ln x# at a = 1 is',ko:'',ok:2,sol:'f″ = −1/x² < 0',chk:()=>Ln(.9)<-.1&&Ln(1.1)<.1,
 steps:[['f″ < 0','Bends down.','']],
 o:[[['too small both sides',''],'You picked the wrong side. ln bends down (f″ = −1/x² < 0), so its tangent lies above. Check ln 1.1 = 0.0953, below the line value 0.1. Rule: f″ negative puts the line above: too big.',''],[['too big only if x > 1',''],'The side does not depend on left or right of a. Check x = 0.9: ln 0.9 = −0.105, below the line value −0.1. Rule: f″ < 0 on the whole interval puts the line above on both sides.',''],[['too big both sides',''],'f″ = −1/x² < 0 everywhere: concave down, so the tangent lies above on both sides.',''],[['exact',''],'Exact holds only at x = 1 itself. Check ln 1.1 = 0.0953, but the line gives 0.1. Rule: a curved graph and its tangent differ away from a.','']]},
{see:'hsign',skill:['Which side',''],en:'The linear estimate of #\\frac{1}{x}# at a = 1, for x > 0, is',ko:'',ok:0,sol:'f″ = 2/x³ > 0',chk:()=>1/.9>1.1&&1/1.1>.9,
 steps:[['f″ > 0','Bends up.','']],
 o:[[['too small',''],'f″ = 2/x³ > 0 for x > 0: it bends up, so the tangent lies below.',''],[['too big',''],'You picked the wrong side. f″ = 2/x³ > 0, so 1/x bends up and lies above its tangent. Check 1/1.1 = 0.909, above the line value 0.9. Rule: f″ positive puts the line below: too small.',''],[['too small only right of 1',''],'The side does not depend on left or right. Check x = 0.9: 1/0.9 = 1.111, above the line value 1.1. Rule: f″ > 0 puts the line below on both sides.',''],[['exact',''],'1/x is not a line, so it differs from its tangent away from 1. Check 1/1.1 = 0.909, line 0.9. Rule: only at a do the two agree.','']]}],
help:[{say:['Sign of f″ decides: positive bends up and the line is below. Negative bends down and the line is above.',''],q:'f = −x^2',
  steps:[['f″ = −2','Bends down.',''],['\\t{line above: too big}','Do the same with your f.','']],
  ck:{ask:['#f″ > 0#. The tangent estimate is',''],q:'\\t{bends up}',o:[['too small',''],['too big',''],['exact','']],why:['Right: the curve lies above its tangent, so the estimate is too small. Too big is the bend-down case. Exact holds only at a. Check x² at 3: the line gives 9.6 at 3.1, the truth is 9.61. Rule: f″ > 0 puts the line below.','']}}]}],
test:[
{v:[
{see:'hstate',skill:['Bound',''],en:'For #cos x# at a = 0 and x = 0.2, the error bound with M = 1 is',ko:'',ok:1,chk:()=>1-C(.2)<=.02,
 o:[['0.2','You used the step itself, not squared and not halved. Check: 1 − cos 0.2 = 0.0199, the true error, fits under 0.02. Rule: bound = M/2 × step².',''],['0.02','M/2 × step² = 1/2 × 0.2² = 0.02.',''],['0.04','You forgot the half: 1 × 0.04. Check: the true error 1 − cos 0.2 = 0.0199 fits under 0.02. Rule: bound = M/2 × step².',''],['0.1','You did not square the step: 0.5 × 0.2. Check: the true error is 0.0199, so 0.02 already works. Rule: bound = M/2 × step².','']]},
{see:'hstate',skill:['Bound',''],en:'For #sin x# at a = 0 and x = 0.1, the error bound with M = 1 is',ko:'',ok:3,chk:()=>.1-S(.1)<=.005,
 o:[['0.1','You used the step itself. Check: 0.1 − sin 0.1 = 0.00017, the true error, is far under 0.005. Rule: bound = M/2 × step².',''],['0.01','You forgot the half: 1 × 0.01. Check: the true error 0.00017 is under 0.005. Rule: bound = M/2 × step².',''],['0.05','You did not square the step: 0.5 × 0.1. Check: the true error 0.00017 is under 0.005. Rule: bound = M/2 × step².',''],['0.005','M/2 × step² = 1/2 × 0.1² = 0.005.','']]}]},
{v:[
{see:'hdiff',skill:['dy',''],en:'#y = \\sqrt{x}#, x = 100, dx = 2. Find dy.',ko:'',ok:0,chk:()=>near(dd(R,100)*2,.1),
 o:[['0.1','dy = f′(100) dx = 1/(2√100) × 2 = 2/20 = 0.1.',''],['2','That is dx alone. Multiply by the slope 1/(2√100) = 1/20. Check: √102 = 10.0995, a change of 0.0995. Rule: dy = f′(x) dx.',''],['10.1','That is the new value y + dy, not the change dy. Check: √102 − √100 = 0.0995. Rule: dy is the change: f′(x) dx.',''],['40','You multiplied by 2√100 = 20 instead of dividing. Check: √102 − √100 = 0.0995. Rule: dy = f′(x) dx, and (√x)′ = 1/(2√x).','']]},
{see:'hdiff',skill:['dy',''],en:'#y = ln x#, x = 50, dx = 1. Find dy.',ko:'',ok:2,chk:()=>near(dd(Ln,50)*1,.02),
 o:[['50','You used x as the slope. The slope of ln x is 1/x. Check: ln 51 − ln 50 = 0.0198. Rule: dy = f′(x) dx.',''],['1','That is dx alone. Multiply by the slope 1/50. Check: ln 51 − ln 50 = 0.0198. Rule: dy = f′(x) dx.',''],['0.02','dy = f′(50) dx = 1/50 × 1 = 0.02.',''],['3.912','That is ln 50, y itself, not its change. Check: ln 51 − ln 50 = 0.0198. Rule: dy = f′(x) dx.','']]}]},
{v:[
{see:'hwhy',skill:['Error facts',''],en:'For #L# at a, which is true about #e = f − L#?',ko:'',ok:2,chk:()=>(9.61-9.6)>0&&near(dd(t=>t*t-9-6*(t-3),3),0),
 o:[[['e′(a) = f′(a)',''],'L has slope f′(a), so in e′ = f′ − L′ the slopes cancel: e′(a) = 0. Check x² at a = 1: e = (x − 1)², with e′(1) = 0, but f′(1) = 2. Rule: the line matches height and slope, so e(a) = e′(a) = 0.',''],[['e″(a) = 0',''],'L has no bend, so e″ = f″, usually not 0. Check x² at a = 1: e = (x − 1)², and e″ = 2. Rule: the line matches height and slope only.',''],[['e(a) = 0, e′(a) = 0',''],'e(a) = f(a) − L(a) = 0 and e′(a) = f′(a) − f′(a) = 0: same height and slope.',''],[['e is linear',''],'e = f − L is linear only if f is. Check x² at a = 1: e = (x − 1)², a parabola. Rule: the line matches height and slope only.','']]},
{see:'hwhy',skill:['Error facts',''],en:'For a quadratic f with #f″ = 4#, the exact error at step h is',ko:'',ok:1,chk:()=>near(2*1.3**2-2-4*.3,2*.09),
 o:[['#4h^2#','You forgot the half. Check 2t² at a = 0 and step 0.1: the line is 0 and the error is 2 × 0.01 = 0.02, not 0.04. Rule: error = f″/2 × h² for a quadratic.',''],['#2h^2#','For a quadratic the error is exactly f″/2 × h² = 4/2 × h² = 2h².',''],['#4h#','You did not square h. Check 2t² at a = 0, step 0.1: the error is 0.02, not 0.4. Rule: error = f″/2 × h².',''],['0','A quadratic is not a line, so the tangent misses. Check 2t² at a = 0, step 0.1: the error is 0.02. Rule: error = f″/2 × h².','']]}]}]}
});
}
