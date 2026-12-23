/* University prep day 30. Weekly test: power series, Taylor polynomials, the four series, error bounds. */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), L=Math.log, E=Math.exp, S=Math.sin, C=Math.cos, R=Math.sqrt, A=Math.abs;
const sum=(f,N=40,s=0)=>{let t=0;for(let n=s;n<=N;n++)t+=f(n);return t};
const fac=n=>n<2?1:n*fac(n-1);

LESSON({id:'u30',min:40,
easy:{
goals:[['Find where a power series works',''],['Build and use Taylor series','']  ,['Say how big the error can be','']],
idea:[
{id:'week',t:['The week on one page',''],b:[{table:[[['day',''],['idea',''],['example','']],['26',['power series, radius',''],'#|x| < R#'],['27',['match derivatives',''],'#\\frac{f″(0)}{2} x^2#'],['28',['four series',''],'#e^x, sin, cos, ln#'],['29',['error bound',''],'#\\frac{M h^{n+1}}{(n+1)!}#']]},{math:'\\frac{1}{1 − x} = 1 + x + x^2 + ..., |x| < 1'},{p:['#e^x = 1 + x + \\frac{x^2}{2} + ...#, #sin x = x − \\frac{x^3}{6} + ...#, #cos x = 1 − \\frac{x^2}{2} + ...#, #ln(1 + x) = x − \\frac{x^2}{2} + ...#','']}]},
{id:'mistakes',t:['The 3 commonest mistakes',''],b:[{vs:[{t:['No factorial',''],l:['+ f″(0) x^2']},{t:['Divide by 2!',''],l:['+ \\frac{f″(0)}{2} x^2']}]},{vs:[{t:['Half a box',''],l:['e^{2x}: \\frac{2x^2}{2}']},{t:['Whole box',''],l:['\\frac{(2x)^2}{2} = 2x^2']}]},{vs:[{t:['Formula anywhere',''],l:['x = 2: \\frac{1}{1 − 2} = −1']},{t:['Check x first',''],l:['|2| >= 1','\\t{diverges}']}]}]}],
mix:[
{v:[
{see:'week',skill:['Box',''],en:'#e^{−2x}# begins',ko:'',ok:2,sol:'box −2x',chk:()=>near(1-.02+.0002,E(-.02),1e-5),
 steps:[['□ = −2x','Put the whole exponent in.',''],['1 − 2x + \\frac{4x^2}{2}','(−2x)^2 = 4x^2.',''],['1 − 2x + 2x^2','4/2 = 2.','']],
 o:[['#1 − 2x − 2x^2#','(−2x)^2 is +4x^2: two minuses make a plus: at x = 1, (−2)^2/2 = +2. Rule: put the whole box −2x into 1 + □ + □^2/2.',''],['#1 − 2x + 4x^2#','You did not divide by 2!. At x = 1: (−2)^2/2 = 2, not 4. Rule: put the whole box −2x into 1 + □ + □^2/2.',''],['#1 − 2x + 2x^2#','Box −2x in e^x: (−2x)^2/2 = 4x^2/2 = 2x^2.',''],['#1 − 2x + x^2#','You squared only x. The box is −2x, and (−2x)^2 = 4x^2, then halve. Rule: put the whole box −2x into 1 + □ + □^2/2.','']]},
{see:'week',skill:['Box',''],en:'#sin(3x)# begins',ko:'',ok:0,sol:'box 3x',chk:()=>near(S(.03),.03-27e-6/6,1e-7),
 steps:[['□ = 3x','The inside of sin.',''],['3x − \\frac{27x^3}{6}','3^3 = 27.',''],['3x − \\frac{9x^3}{2}','Reduce by 3.','']],
 o:[['#3x − \\frac{9x^3}{2}#','27/6 = 9/2.',''],['#3x − \\frac{x^3}{6}#','The cube needs the box too: (3x)^3 = 27x^3. Rule: in sin □ = □ − □^3/6, cube the whole box.',''],['#3x − \\frac{x^3}{2}#','You wrote 3x^3/6. The 3 is also cubed: 3·3·3 = 27. Rule: in sin □ = □ − □^3/6, cube the whole box.',''],['#x − \\frac{x^3}{6}#','That is sin x. Near 0, sin(3x) is about 3x. Rule: in sin □ = □ − □^3/6, cube the whole box.','']]}],
help:[{say:['Write the series with □ first, then put the whole inside in the box with brackets, and power all of it.',''],q:'e^{3x}',
  steps:[['1 + 3x + \\frac{(3x)^2}{2}','Box 3x.',''],['1 + 3x + \\frac{9x^2}{2}','Yours differs.','']],
  ck:{ask:['Squaring the whole box, what is (3x)^2?',''],q:'(3x)^2',o:['9x^2','3x^2','6x^2'],why:['(3x)(3x) = 9x^2: at x = 2, 36. 3x^2 gives 12, 6x^2 gives 24, so both are wrong. Rule: (ax)^2 = a^2 x^2.','']}}]},
{v:[
{see:'week',skill:['Radius',''],en:'#Σ (\\frac{x}{4})^n# converges for',ko:'',ok:1,sol:'|x/4| < 1',chk:()=>near(sum(n=>(3/4)**n,100),4)&&sum(n=>(5/4)**n,100)>1e6,
 steps:[['\\frac{|x|}{4} < 1','Geometric with ratio x/4.',''],['−4 < x < 4','Ends give terms of size 1.','']],
 o:[['#|x| < 1#','1 is the radius of x^n. At x = 3 the ratio 0.75 still converges. Rule: solve |ratio| < 1; ends with terms of size 1 fail.',''],['#−4 < x < 4#','|x/4| < 1 gives −4 < x < 4; at x = ±4 the terms have size 1, so the ends fail.',''],['#−4 <= x <= 4#','At x = 4 every term is 1, and 1 + 1 + ... is infinite. Rule: solve |ratio| < 1; ends with terms of size 1 fail.',''],['#|x| < \\frac{1}{4}#','You divided instead of multiplying: x = 2 gives ratio 0.5, fine. Rule: solve |ratio| < 1; ends with terms of size 1 fail.','']]},
{see:'week',skill:['Radius',''],en:'#Σ (5x)^n# converges for',ko:'',ok:3,sol:'|5x| < 1',chk:()=>near(sum(n=>.5**n,60),2)&&sum(n=>1.5**n,60)>1e6,
 steps:[['|5x| < 1','Each term is the one before times 5x.',''],['|x| < \\frac{1}{5}','Dividing by 5 isolates x: the radius is 1/5.','']],
 o:[['#|x| < 5#','You multiplied by 5. At x = 1 the terms are 1, 5, 25, which grow. Rule: solve |ratio| < 1; ends with terms of size 1 fail.',''],['#|x| < 1#','That is for x^n. At x = 0.5 the ratio is 2.5. Rule: solve |ratio| < 1; ends with terms of size 1 fail.',''],['#|x| <= \\frac{1}{5}#','At x = 0.2 every term is 1: no finite sum. Rule: solve |ratio| < 1; ends with terms of size 1 fail.',''],['#|x| < \\frac{1}{5}#','|5x| < 1 gives |x| < 1/5; at x = ±1/5 the terms have size 1, so the ends fail.','']]}],
help:[{say:['#1 + r + r^2 + ...# converges when the size of r is below 1. Put your r in and solve for x.',''],q:'Σ (2x)^n',
  steps:[['|2x| < 1','r = 2x.',''],['|x| < \\frac{1}{2}','Yours differs.','']],
  ck:{ask:['Solve |x/3| < 1.',''],q:'|\\frac{x}{3}| < 1',o:['|x| < 3','|x| < \\frac{1}{3}','|x| < 1'],why:['Multiply by 3. At x = 2 the ratio is 0.67. 1/3 divided again. 1 ignores the 3. Rule: multiply by 3 to free x.','']}}]},
{v:[
{see:'week',skill:['Error',''],en:'#cos 0.2 ≈ 1#. The error is at most',ko:'',ok:0,sol:'0.04/2',chk:()=>A(C(.2)-1)<=.02,
 steps:[['\\frac{0.2^2}{2}','Next term of cos.',''],['= 0.02','True 0.0199.','']],
 o:[['0.02','0.04 ÷ 2.',''],['0.2','cos has no x term. cos 0.2 = 0.980, only 0.02 below 1. Rule: swapping, shrinking terms: error ≤ first term left out.',''],['0.04','You did not divide by 2!: 0.2^2 = 0.04, halved is 0.02. Rule: swapping, shrinking terms: error ≤ first term left out.',''],['0.0013','That is x^3/6, the sine step. After 1 comes x^2/2 for cos. Rule: swapping, shrinking terms: error ≤ first term left out.','']]},
{see:'week',skill:['Error',''],en:'#ln 1.1 ≈ 0.1#. The error is at most',ko:'',ok:2,sol:'0.01/2',chk:()=>A(L(1.1)-.1)<=.005,
 steps:[['\\frac{x^2}{2}, x = 0.1','Next term, alternating.',''],['= 0.005','True 0.0047.','']],
 o:[['0.01','Divide by 2: the ln term is x^2/2 = 0.01 ÷ 2 = 0.005. Rule: swapping, shrinking terms: error ≤ first term left out.',''],['0.0003','That is x^3/3, a later term. x^2/2 is the first left out. Rule: swapping, shrinking terms: error ≤ first term left out.',''],['0.005','0.01 ÷ 2.',''],['0.1','0.1 is the estimate itself. The true value 0.0953 is only 0.0047 away. Rule: swapping, shrinking terms: error ≤ first term left out.','']]}],
help:[{say:['When signs swap and terms shrink, the error is at most the first term you did not use.',''],q:'sin 0.1 ≈ 0.1',
  steps:[['\\frac{0.001}{6}','Next term.',''],['≈ 0.00017','Do yours.','']],
  ck:{ask:['e^{−x} ≈ 1 − x. Which term is next?',''],q:'e^{−x}',o:['\\frac{x^2}{2}','x^2','\\frac{x^3}{6}'],why:['(−x)^2/2 = x^2/2. x^2 forgot 2!. x^3/6 skips the square term. Rule: after the x term comes □^2/2!.','']}}]}],
test:[
{v:[
{see:'week',skill:['Geometric',''],en:'#Σ_{n=0}^∞ (\\frac{1}{6})^n = ?#',ko:'',ok:1,chk:()=>near(sum(n=>(1/6)**n,60),6/5),
 o:[['#\\frac{1}{5}#','That starts at n = 1. The n = 0 term is 1, so add it. Rule: from n = 0, the sum is 1 ÷ (1 − r).',''],['#\\frac{6}{5}#','1 ÷ (5/6).',''],['#\\frac{5}{6}#','That is 1 − r. The total is 1 divided by it: totals 1, 1.17, 1.19 head to 1.2. Rule: from n = 0, the sum is 1 ÷ (1 − r).',''],['6','That is 1 ÷ r. Totals 1, 1.17, 1.19 head to 1.2. Rule: from n = 0, the sum is 1 ÷ (1 − r).','']]},
{see:'week',skill:['Geometric',''],en:'#Σ_{n=0}^∞ (−\\frac{1}{3})^n = ?#',ko:'',ok:2,chk:()=>near(sum(n=>(-1/3)**n,60),.75),
 o:[['#\\frac{3}{2}#','You used r = +1/3. The signs swap, so the bottom is 1 + 1/3. Rule: from n = 0, the sum is 1 ÷ (1 − r), sign of r kept.',''],['#\\frac{4}{3}#','That is 1 − r. Divide 1 by it: totals 1, 0.67, 0.78 head to 0.75. Rule: from n = 0, the sum is 1 ÷ (1 − r), sign of r kept.',''],['#\\frac{3}{4}#','1 ÷ (1 + 1/3).',''],['#−\\frac{1}{4}#','That starts at n = 1. The first term 1 must be added: 0.75. Rule: from n = 0, the sum is 1 ÷ (1 − r), sign of r kept.','']]}]},
{v:[
{see:'mistakes',skill:['Degree 2',''],en:'#f(0) = 3, f′(0) = 2, f″(0) = 10#. #P_2# is',ko:'',ok:3,chk:()=>{const P=x=>3+2*x+5*x*x,h=1e-3;return near((P(h)-2*P(0)+P(-h))/h/h,10)&&near((P(h)-P(-h))/2/h,2)},
 o:[['#3 + 2x + 10x^2#','Divide f″(0) by 2!: the second derivative of 10x^2 is 20, not 10. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#3 + x + 5x^2#','The slope is f′(0) = 2, so the x term is 2x. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#10 + 2x + 3x^2#','The order is value, slope, bend. At x = 0 you need f(0) = 3. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#3 + 2x + 5x^2#','10 ÷ 2 = 5.','']]},
{see:'mistakes',skill:['Degree 2',''],en:'#f(0) = 1, f′(0) = −3, f″(0) = 4#. #P_2# is',ko:'',ok:0,chk:()=>{const P=x=>1-3*x+2*x*x,h=1e-3;return near((P(h)-2*P(0)+P(-h))/h/h,4)&&near((P(h)-P(-h))/2/h,-3)},
 o:[['#1 − 3x + 2x^2#','4 ÷ 2 = 2.',''],['#1 − 3x + 4x^2#','You skipped 2!: (4x^2)″ = 8, not 4. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#1 + 3x + 2x^2#','The slope is −3. 1 + 3x has slope +3 at 0, but f′(0) = −3. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.',''],['#1 − 3x + x^2#','4 ÷ 4 is not the rule. Divide by 2! = 2. Rule: #P_2 = f(0) + f′(0) x + \\frac{f″(0)}{2} x^2#.','']]}]},
{v:[
{see:'week',skill:['Four series',''],en:'Which series has only odd powers?',ko:'',ok:2,chk:()=>near(S(-.5),-S(.5)),
 o:[['#cos x#','cos is even: 1, x^2, x^4. cos 0 = 1 needs a constant. Rule: sin odd powers, cos even, e^x and ln(1 + x) all.',''],['#e^x#','e^x has all powers: 1, x, x^2, x^3. Rule: sin odd powers, cos even, e^x and ln(1 + x) all.',''],['#sin x#','x, x^3, x^5.',''],['#ln(1 + x)#','ln has −x^2/2 too, an even power: at x = ±0.1 it gives 0.095 and −0.105, not opposites. Rule: sin odd powers, cos even, e^x and ln(1 + x) all.','']]},
{see:'week',skill:['Four series',''],en:'Which series has no factorials?',ko:'',ok:1,chk:()=>near(L(1.1),.1-.005+.001/3,1e-4),
 o:[['#sin x#','Its bottoms are 1, 3!, 5!: 6 and 120. Rule: only ln(1 + x) has plain bottoms 1, 2, 3.',''],['#ln(1 + x)#','Bottoms 1, 2, 3.',''],['#cos x#','Bottoms 2! and 4! = 24. Rule: only ln(1 + x) has plain bottoms 1, 2, 3.',''],['#e^x#','Bottoms 1, 2, 6, 24 are factorials. Rule: only ln(1 + x) has plain bottoms 1, 2, 3.','']]}]},
{v:[
{see:'week',skill:['Value',''],en:'Three terms of #e^x# at #x = 0.4# give',ko:'',ok:3,chk:()=>near(1.48,E(.4),1e-2),
 o:[['1.56','You added 0.16 without halving: the third term is 0.08. Rule: e^x ≈ 1 + x + x^2/2.',''],['1.4','That is two terms. The third is x^2/2 = 0.08. Rule: e^x ≈ 1 + x + x^2/2.',''],['0.48','The first term 1 is missing: e^0 = 1. Rule: e^x ≈ 1 + x + x^2/2.',''],['1.48','1 + 0.4 + 0.08.','']]},
{see:'week',skill:['Value',''],en:'Two terms of #ln 1.3# give',ko:'',ok:0,chk:()=>near(.255,L(1.3),3e-2),
 o:[['0.255','0.3 − 0.045.',''],['0.345','You added 0.045. ln 1.3 = 0.262 is below the line value 0.3, so it is 0.3 − 0.045. Rule: ln(1 + x) ≈ x − x^2/2 with x = 0.3.',''],['0.21','You did not halve 0.09: x^2/2 = 0.045. Rule: ln(1 + x) ≈ x − x^2/2 with x = 0.3.',''],['0.455','You put x = 1.3. x is what is added to 1, so 0.3: putting 1.3 in gives 0.455. Rule: ln(1 + x) ≈ x − x^2/2 with x = 0.3.','']]}]},
{v:[
{see:'mistakes',skill:['Range',''],en:'The ln(1 + x) series works at',ko:'',ok:1,chk:()=>near(sum(n=>n?(n%2?1:-1)*.5**n/n:0,60),L(1.5)),
 o:[['#x = 3#','Terms 3, −4.5, 9 grow. Range −1 < x ≤ 1. Rule: the ln(1 + x) series needs −1 < x ≤ 1.',''],['#x = 0.5#','0.5 is inside −1 < x ≤ 1: terms 0.5, −0.125, 0.042 shrink.',''],['#x = −1#','That is ln 0, which does not exist. Rule: the ln(1 + x) series needs −1 < x ≤ 1.',''],['#x = −2#','ln(−1) does not exist, and the terms −2, −2, −2.67 grow in size. Rule: the ln(1 + x) series needs −1 < x ≤ 1.','']]},
{see:'mistakes',skill:['Range',''],en:'#1 + x + x^2 + ...# equals #\\frac{1}{1 − x}# at',ko:'',ok:2,chk:()=>near(sum(n=>(-.9)**n,300),1/1.9),
 o:[['#x = 1#','1/(1 − 1) is not a number, and 1 + 1 + 1 + ... is infinite. Rule: 1/(1 − x) = 1 + x + x^2 + ... only for |x| < 1.',''],['#x = 2#','Totals 1, 3, 7 grow; the formula says −1. Rule: 1/(1 − x) = 1 + x + x^2 + ... only for |x| < 1.',''],['#x = −0.9#','Size 0.9 is below 1.',''],['#x = −3#','Terms 1, −3, 9, −27 grow in size, so no sum. Rule: 1/(1 − x) = 1 + x + x^2 + ... only for |x| < 1.','']]}]},
{v:[
{see:'week',skill:['Bound',''],en:'#|x − a| = 0.1, n = 1, M = 4#. Bound?',ko:'',ok:3,chk:()=>near(4*.01/2,.02),
 o:[['0.4','You used power 1 and 1!. Go to n + 1 = 2. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.04','You did not divide by 2!: 4 × 0.01 = 0.04, halved is 0.02. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.00067','That is power 3 over 3!, one step too far: 4 × 0.001 ÷ 6 = 0.00067. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.02','4 × 0.01 ÷ 2.','']]},
{see:'week',skill:['Bound',''],en:'#|x − a| = 0.2, n = 2, M = 3#. Bound?',ko:'',ok:1,chk:()=>near(3*.008/6,.004),
 o:[['0.06','That uses power 2 and 2!, the degree already used: 3 × 0.04 ÷ 2 = 0.06. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.004','3 × 0.008 ÷ 6.',''],['0.008','You divided by 3 and not by 3! = 6. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.024','You did not divide by 3!: 3 × 0.008 = 0.024, and ÷ 6 gives 0.004. Rule: bound = M h^(n+1) ÷ (n + 1)!.','']]}]},
{v:[
{see:'week',skill:['Taylor idea',''],en:'#P_1# of #\\sqrt{x}# at 4 gives #\\sqrt{4.4}# ≈',ko:'',ok:0,chk:()=>near(2.1,R(4.4),3e-3),
 o:[['2.1','2 + 0.4/4.',''],['2.4','You used slope 1. The slope is 1/(2√4) = 1/4. Rule: #P_1 = f(a) + f′(a)(x − a)#, with f′(4) = 1/4.',''],['2.2','Slope 1/2 lost the √4: it is 1/(2·2). Check: 2.2^2 = 4.84, not 4.4. Rule: #P_1 = f(a) + f′(a)(x − a)#, with f′(4) = 1/4.',''],['3.1','You used x = 4.4 as the distance: 2 + 4.4/4. The distance is 0.4. Rule: #P_1 = f(a) + f′(a)(x − a)#, with f′(4) = 1/4.','']]},
{see:'week',skill:['Taylor idea',''],en:'#P_1# of #x^2# at 3 gives #3.1^2# ≈',ko:'',ok:2,chk:()=>near(9.6,3.1**2,.02),
 o:[['9.3','Slope is 2·3 = 6, not 3: 9 + 0.6. Rule: #P_1 = f(a) + f′(a)(x − a)#, with f′(3) = 6.',''],['27.6','You used 3.1 as the distance: 9 + 6·3.1. The distance is 0.1. Rule: #P_1 = f(a) + f′(a)(x − a)#, with f′(3) = 6.',''],['9.6','9 + 6 × 0.1.',''],['9.61','That is the exact square. The line part #P_1# leaves out the 0.01. Rule: #P_1 = f(a) + f′(a)(x − a)#, with f′(3) = 6.','']]}]}]},

hard:{
goals:[['Find intervals of convergence',''],['Use series for limits and sums',''],['Bound errors with a theorem','']],
idea:[
{id:'week',t:['Tools and conditions',''],b:[{table:[[['tool',''],['condition',''],['gives','']],[['radius',''],['ratio test',''],['ends separate','']],[['Taylor',''],['derivatives at a',''],['#\\frac{f^{(k)}(a)}{k!}#','']],[['substitute',''],['box in range',''],['new series','']],[['calculus',''],['inside R',''],['same R','']],[['Lagrange',''],['#|f^{(n+1)}| <= M#',''],['error','']]]},{p:['Next-term bound only when signs swap and sizes fall to 0.','']}]},
{id:'mistakes',t:['The 3 commonest mistakes',''],b:[{vs:[{t:['Ends skipped',''],l:['(−R, R) \\t{only}']},{t:['Test each end',''],l:['x = ±R \\t{by hand}']}]},{vs:[{t:['Next term, all +',''],l:['e − P_2 <= \\frac{1}{6}']},{t:['Lagrange',''],l:['e − P_2 <= \\frac{3}{6}']}]},{vs:[{t:['Stop too early',''],l:['sin x ≈ x','\\frac{sin x − x}{x^3} → 0']},{t:['One more term',''],l:['→ −\\frac{1}{6}']}]}]}],
mix:[
{v:[
{see:'week',skill:['Limit',''],en:'#\\lim_{x→0} \\frac{e^{2x} − 1 − 2x}{x^2}# = ?',ko:'',ok:1,sol:'4x²/2 over x²',chk:()=>near((E(.002)-1-.002)/1e-6,2,.01),
 steps:[['e^{2x} = 1 + 2x + 2x^2 + ...','Box 2x in e^x.',''],['\\frac{2x^2}{x^2} = 2','The first two terms cancel.','']],
 o:[['4','You did not divide (2x)^2 by 2!: the x^2 term is 2x^2. At x = 0.01 the fraction is 2.01, not 4. Rule: expand with the whole box, then cancel the power of x.',''],['2','2x^2 over x^2.',''],['#\\frac{1}{2}#','That is for e^x. The box 2x brings 2^2 = 4, halved to 2. Rule: expand with the whole box, then cancel the power of x.',''],['0','1 + 2x cancel but the x^2 term stays and gives 2, not 0. Rule: expand with the whole box, then cancel the power of x.','']]},
{see:'week',skill:['Limit',''],en:'#\\lim_{x→0} \\frac{cos 2x − 1}{x^2}# = ?',ko:'',ok:3,sol:'−2x² over x²',chk:()=>near((C(.002)-1)/1e-6,-2,.01),
 steps:[['cos 2x = 1 − 2x^2 + ...','(2x)^2/2 = 2x^2.',''],['\\frac{−2x^2}{x^2} = −2','Cancel x^2.','']],
 o:[['−4','Divide the square by 2!: 4x^2/2 = 2x^2. Rule: expand with the whole box, then cancel the power of x.',''],['#−\\frac{1}{2}#','That is for cos x, without the box 2x: at x = 0.01, (cos 0.02 − 1)/0.0001 = −2.0. Rule: expand with the whole box, then cancel the power of x.',''],['2','Sign: cos 2x is below 1 near 0, so the top is negative. Rule: expand with the whole box, then cancel the power of x.',''],['−2','−2x^2 over x^2.','']]}],
help:[{say:['Expand one term past what cancels, using the whole box, then divide.',''],q:'\\lim \\frac{e^{3x} − 1}{x}',
  steps:[['\\frac{3x + ...}{x}','Box 3x.',''],['→ 3','Yours goes further.','']],
  ck:{ask:['The x^2 term of e^{2x} is',''],q:'\\frac{(2x)^2}{2!}',o:['2x^2','4x^2','x^2'],why:['4x^2/2 = 2x^2. 4x^2 forgot 2!. x^2 squared only x. Rule: (box)^2 over 2!.','']}}]},
{v:[
{see:'mistakes',skill:['Interval',''],en:'#Σ \\frac{(x − 1)^n}{n · 3^n}# converges on',ko:'',ok:0,sol:'centre 1, R = 3',chk:()=>Math.abs(sum(n=>n?(-1)**n/n:0,20000)+L(2))<1e-3&&sum(n=>n?1/n:0,10000)>9,
 steps:[['R = 3','Ratio |x − 1|/3.',''],['[−2, 4)','Alternating end in, harmonic end out.','']],
 o:[['#[−2, 4)#','Centre 1, R = 3.',''],['#(−2, 4)#','x = −2 gives the alternating harmonic series, which converges. Rule: centre where the bracket is 0, R from the ratio, then test each end.',''],['#(−2, 4]#','Ends swapped: x = 4 gives 1/n, which diverges. Rule: centre where the bracket is 0, R from the ratio, then test each end.',''],['#[−3, 3)#','The centre is 1, not 0: add 1 to both ends. Rule: centre where the bracket is 0, R from the ratio, then test each end.','']]},
{see:'mistakes',skill:['Interval',''],en:'#Σ \\frac{(x + 1)^n}{n^2 · 2^n}# converges on',ko:'',ok:2,sol:'centre −1, R = 2',chk:()=>sum(n=>n?1/n**2:0,10000)<1.65,
 steps:[['R = 2','Ratio |x + 1|/2.',''],['[−3, 1]','At both ends the sizes are 1/n^2, a convergent p-series.','']],
 o:[['#(−3, 1)#','Both ends give sizes 1/n^2, which add to a finite number. Rule: centre where the bracket is 0, R from the ratio, then test each end.',''],['#[−1, 3]#','The centre of x + 1 is −1, not +1. Rule: centre where the bracket is 0, R from the ratio, then test each end.',''],['#[−3, 1]#','p = 2 at both ends.',''],['#[−3, 1)#','That is the pattern for 1/n. With n^2, x = 1 converges too. Rule: centre where the bracket is 0, R from the ratio, then test each end.','']]}],
help:[{say:['Centre: where the bracket is 0. Radius from the ratio test. Then put each end in and test.',''],q:'Σ \\frac{(x − 2)^n}{n}',
  steps:[['R = 1, \\t{centre } 2','From 1 to 3.',''],['[1, 3)','x = 1 gives the alternating harmonic series (in); x = 3 gives 1/n (out).','']],
  ck:{ask:['The centre makes the bracket 0. What is the centre of Σ (x + 5)^n?',''],q:'x + 5 = 0',o:['−5','5','0'],why:['x = −5 makes x + 5 = 0. At x = 5 the bracket is 10. At 0 it is 5. Rule: the centre makes the bracket 0.','']}}]},
{v:[
{see:'week',skill:['Sum',''],en:'#Σ_{n=0}^∞ \\frac{(−1)^n}{n!}# = ?',ko:'',ok:2,sol:'e^x at −1',chk:()=>near(sum(n=>(-1)**n/fac(n),20),E(-1)),
 steps:[['e^x = Σ \\frac{x^n}{n!}','Factorial bottoms, all powers.',''],['x = −1','The sign pattern gives x.','']],
 o:[['#ln 2#','ln at 2 would be 1 − 1/2 + 1/3 = 0.83 after three terms. Here they are 1 − 1 + 1/2 = 0.5, factorial bottoms. Rule: factorial bottoms with all powers is e^x; read x from the signs.',''],['#−e#','A minus in the base does not come out front: the value is positive, 0.37. Rule: factorial bottoms with all powers is e^x; read x from the signs.',''],['#e^{−1}#','x = −1.',''],['#sin 1#','sin uses only odd factorials: 1 − 1/6 + 1/120 = 0.84. Rule: factorial bottoms with all powers is e^x; read x from the signs.','']]},
{see:'week',skill:['Sum',''],en:'#Σ_{n=1}^∞ \\frac{1}{n · 2^n}# = ?',ko:'',ok:1,sol:'−ln(1 − 1/2)',chk:()=>near(sum(n=>n?1/(n*2**n):0,60),L(2)),
 steps:[['−ln(1 − x) = Σ \\frac{x^n}{n}','Plain bottoms, all plus: the ln series with box −x, times −1.',''],['x = \\frac{1}{2}: −ln \\frac{1}{2} = ln 2','Inside the radius.','']],
 o:[['#ln \\frac{3}{2}#','That is the series with swapping signs: ln 1.5 = 0.41, but 1/2 + 1/8 + 1/24 is already 0.67. Rule: plain bottoms, all plus: Σ x^n/n = −ln(1 − x).',''],['#ln 2#','−ln(1/2).',''],['#\\sqrt{e}#','That needs n!: √e = 1.65, but 1/2 + 1/8 + 1/24 + ... stays near 0.69. Rule: plain bottoms, all plus: Σ x^n/n = −ln(1 − x).',''],['1','That is Σ 1/2^n from n = 1. The extra n at the bottom makes it smaller. Rule: plain bottoms, all plus: Σ x^n/n = −ln(1 − x).','']]}],
help:[{say:['Factorial bottoms: e, sin, cos. Plain bottoms: ln, arctan. Then read x from the powers and signs.',''],q:'Σ \\frac{1}{n! · 2^n}',
  steps:[['e^x, x = \\frac{1}{2}','Factorial bottoms and all plus: e^x, with x read from (1/2)^n.',''],['\\sqrt{e}','Yours may differ.','']],
  ck:{ask:['Integrating 1 + x + x^2 + ... = 1/(1 − x) gives Σ x^n/n. It equals',''],q:'Σ \\frac{x^n}{n}',o:['−ln(1 − x)','ln(1 + x)','e^x'],why:['Integrate 1 + x + x^2 + ... = 1/(1 − x). At x = 0.5 the sum is 0.69 = −ln 0.5. ln(1 + x) has swapping signs: ln 1.5 = 0.41. e^x has n! below: e^{0.5} = 1.65. Rule: Σ x^n/n = −ln(1 − x).','']}}]}],
test:[
{v:[
{see:'week',skill:['Radius',''],en:'Radius of #Σ \\frac{n^2 x^n}{3^n}#',ko:'',ok:2,chk:()=>sum(n=>n*n*.9**n,1000)<2000&&sum(n=>n*n*1.1**n,200)>1e8,
 o:[['#\\frac{1}{3}#','That is #L = lim |\\frac{c_{n+1}}{c_n}|#. R = 1/L = 3. Rule: R = 1 ÷ L, and powers of n do not change L.',''],['1','n^2 alone gives 1, but the 3^n on the bottom widens it to 3. Rule: R = 1 ÷ L, and powers of n do not change L.',''],['3','n^2 ratio tends to 1.',''],['9','The n^2 does not square the radius: (n + 1)^2/n^2 → 1. At x = 4 the ratio tends to 4/3, above 1. Rule: R = 1 ÷ L, and powers of n do not change L.','']]},
{see:'week',skill:['Radius',''],en:'Radius of #Σ \\frac{x^{2n}}{4^n}#',ko:'',ok:0,chk:()=>near(sum(n=>(1.9**2/4)**n,500),1/(1-.9025))&&sum(n=>(2.1**2/4)**n,200)>1e6,
 o:[['2','x^2/4 < 1 gives |x| < 2.',''],['4','4 bounds x^2, not x. At x = 3 the ratio is 9/4, above 1. Rule: solve x^2/4 < 1 for x.',''],['1','At x = 1.5 the ratio is 0.56, so it still converges. Rule: solve x^2/4 < 1 for x.',''],['#\\frac{1}{4}#','You inverted: we need x^2/4 < 1, not 4x^2 < 1. Rule: solve x^2/4 < 1 for x.','']]}]},
{v:[
{see:'week',skill:['Coefficient',''],en:'#f = e^{x^2}#. Then #f^{(4)}(0)# is',ko:'',ok:3,chk:()=>near(fac(4)/2,12),
 o:[['#\\frac{1}{2}#','That is the coefficient of x^4. The derivative is 4! times it: 1/2 × 24 = 12. Rule: derivative at 0 = k! × the x^k coefficient.',''],['24','4! × 1 assumes coefficient 1. The box series gives x^4/2. Rule: derivative at 0 = k! × the x^k coefficient.',''],['4','4 is just the power. Multiply the coefficient 1/2 by 4! = 24. Rule: derivative at 0 = k! × the x^k coefficient.',''],['12','24 × 1/2.','']]},
{see:'week',skill:['Coefficient',''],en:'#f = sin(x^3)#. Then #f^{(3)}(0)# is',ko:'',ok:1,chk:()=>near(fac(3)*1,6),
 o:[['1','That is the coefficient of x^3. Multiply by 3!: 1 × 6 = 6. Rule: derivative at 0 = k! × the x^k coefficient.',''],['6','3! × 1.',''],['0','The series starts x^3, so the third derivative is not 0. Rule: derivative at 0 = k! × the x^k coefficient.',''],['−1','The −1/6 belongs to x^9. The x^3 term is positive. Rule: derivative at 0 = k! × the x^k coefficient.','']]}]},
{v:[
{see:'mistakes',skill:['Lagrange',''],en:'#P_2# of #e^x# at 1 with M = 3: bound',ko:'',ok:0,chk:()=>E(1)-2.5<=.5&&E(1)-2.5>1/6,
 o:[['#\\frac{1}{2}#','3 × 1 ÷ 3!.',''],['#\\frac{1}{6}#','That is the next term, not a ceiling here: the true error 0.218 is larger. Rule: bound = M h^(n+1) ÷ (n + 1)!; next term only for swapping signs.',''],['#\\frac{3}{2}#','That uses 2!, the degree already used: 3 ÷ 2 = 1.5. Go to 3!: 3 ÷ 6 = 0.5. Rule: bound = M h^(n+1) ÷ (n + 1)!; next term only for swapping signs.',''],['1','3/3 divided by 3 only, but 3! = 6. Rule: bound = M h^(n+1) ÷ (n + 1)!; next term only for swapping signs.','']]},
{see:'mistakes',skill:['Lagrange',''],en:'#P_1# of #cos x# at 0.1, M = 1: bound',ko:'',ok:2,chk:()=>A(C(.1)-1)<=.005,
 o:[['0.1','That is power 1. #P_1# = 1, and the bound uses x^2/2!. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.01','You did not divide by 2!: 0.01 ÷ 2 = 0.005. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.005','1 × 0.01 ÷ 2.',''],['0.00017','That is x^3/6, the sine pattern, one too high for degree 1. Rule: bound = M h^(n+1) ÷ (n + 1)!.','']]}]},
{v:[
{see:'week',skill:['Integral',''],en:'#∫_0^1 sin(x^2) dx#, two terms',ko:'',ok:1,chk:()=>near(1/3-1/42,sum(k=>S(((k+.5)/2000)**2)/2000,1999),1e-3),
 o:[['#\\frac{1}{3} − \\frac{1}{6}#','You did not integrate x^6: it gives x^7/7, so 1/42. Rule: substitute the box, then integrate each power.',''],['#\\frac{1}{3} − \\frac{1}{42}#','x^2 − x^6/6, integrated.',''],['#1 − \\frac{1}{6}#','You skipped integrating: ∫ x^2 = x^3/3. Rule: substitute the box, then integrate each power.',''],['#\\frac{1}{2} − \\frac{1}{24}#','That integrates sin x: ∫ sin x from 0 to 1 is 0.46, but ∫ sin(x^2) is 0.31. Rule: substitute the box, then integrate each power.','']]},
{see:'week',skill:['Integral',''],en:'#∫_0^1 e^{−x^2} dx#, three terms',ko:'',ok:3,chk:()=>near(1-1/3+.1,sum(k=>E(-(((k+.5)/2000)**2))/2000,1999),.04),
 o:[['#1 − 1 + \\frac{1}{2}#','You wrote the integrand at x = 1: 0.5. Integrate first: 1 − 1/3 + 1/10 = 0.77. Rule: substitute the box, then integrate each power.',''],['#1 − \\frac{1}{3} − \\frac{1}{10}#','(−x^2)^2 = +x^4, so the third term is plus. Rule: substitute the box, then integrate each power.',''],['#1 − \\frac{1}{2} + \\frac{1}{6}#','That integrates e^{−x}: ∫ e^{−x} from 0 to 1 is 0.63, but ∫ e^{−x^2} is 0.75. Rule: substitute the box, then integrate each power.',''],['#1 − \\frac{1}{3} + \\frac{1}{10}#','x^4/2 integrates to 1/10.','']]}]},
{v:[
{see:'mistakes',skill:['Limit',''],en:'#\\lim_{x→0} \\frac{x − ln(1 + x)}{x^2}#',ko:'',ok:2,chk:()=>near((.001-L(1.001))/1e-6,.5,.01),
 o:[['#−\\frac{1}{2}#','Sign: x is bigger than ln(1 + x): at x = 0.01 the fraction is +0.497. Rule: expand one term past what cancels.',''],['0','ln(1 + x) ≈ x is one term too short: it gives 0/x^2. Keep −x^2/2, so the top is x^2/2. Rule: expand one term past what cancels.',''],['#\\frac{1}{2}#','x^2/2 over x^2.',''],['1','Divide by 2: the ln term is x^2/2, and 0.5x^2 over x^2 is 0.5. Rule: expand one term past what cancels.','']]},
{see:'mistakes',skill:['Limit',''],en:'#\\lim_{x→0} \\frac{x − sin x}{x^3}#',ko:'',ok:0,chk:()=>near((.01-S(.01))/1e-6,1/6,.01),
 o:[['#\\frac{1}{6}#','x^3/6 over x^3.',''],['#−\\frac{1}{6}#','Sign: x is above sin x: at x = 0.1, (0.1 − 0.09983)/0.001 = +0.17. Rule: expand one term past what cancels.',''],['0','sin x ≈ x is too short. The next term decides: at x = 0.1, x − sin x = 0.00017, not 0. Rule: expand one term past what cancels.',''],['#\\frac{1}{3}#','3! = 6, not 3. Rule: expand one term past what cancels.','']]}]},
{v:[
{see:'week',skill:['Term by term',''],en:'#Σ_{n=1}^∞ n x^{n−1}# at #x = \\frac{1}{3}#',ko:'',ok:1,chk:()=>near(sum(n=>n?n*(1/3)**(n-1):0,80),9/4),
 o:[['#\\frac{3}{2}#','That is Σ x^n = 1/(1 − x). Here each term has n: differentiate. Rule: Σ n x^(n−1) = 1/(1 − x)^2, the derivative of 1/(1 − x).',''],['#\\frac{9}{4}#','1 ÷ (2/3)^2.',''],['#\\frac{3}{4}#','That is Σ n x^n. The first term asked here is 1 (at n = 1), already above 3/4. Rule: Σ n x^(n−1) = 1/(1 − x)^2, the derivative of 1/(1 − x).',''],['#\\frac{4}{9}#','That is (1 − x)^2 = 4/9. The sum is 1 over it: 9/4. Rule: Σ n x^(n−1) = 1/(1 − x)^2, the derivative of 1/(1 − x).','']]},
{see:'week',skill:['Term by term',''],en:'#Σ_{n=1}^∞ n x^{n−1}# at #x = \\frac{1}{2}#',ko:'',ok:3,chk:()=>near(sum(n=>n?n*.5**(n-1):0,80),4),
 o:[['2','That is 1/(1 − x). Differentiating gives 1/(1 − x)^2 = 1 ÷ 1/4 = 4. Rule: Σ n x^(n−1) = 1/(1 − x)^2, the derivative of 1/(1 − x).',''],['#\\frac{1}{4}#','That is (1 − x)^2 = 1/4 itself. The sum is 1 over it: 4. Rule: Σ n x^(n−1) = 1/(1 − x)^2, the derivative of 1/(1 − x).',''],['∞','x = 1/2 is inside R = 1, so it converges. Rule: Σ n x^(n−1) = 1/(1 − x)^2, the derivative of 1/(1 − x).',''],['4','1 ÷ (1/4).','']]}]},
{v:[
{see:'week',skill:['Theory',''],en:'A Taylor series equals f at x exactly when',ko:'',ok:2,chk:()=>2**21*E(2)/fac(21)<1e-10&&near(sum(n=>2**n/fac(n),25),E(2)),
 o:[[['it converges',''],'e^{−1/x^2} has a series that converges to 0, yet the function is not 0. Rule: series = f exactly when the remainder tends to 0.',''],[['f is smooth',''],'Smooth fails too: at x = 1 that smooth function is 0.37 while its series totals 0. Rule: series = f exactly when the remainder tends to 0.',''],[['the remainder → 0',''],'The series equals f exactly when the remainder f − #P_n# tends to 0.',''],[['|x| < 1',''],'e^x equals its series for every x: at x = 2, 1 + 2 + 2 + 1.33 + ... heads to e^2 = 7.39. Rule: series = f exactly when the remainder tends to 0.','']]},
{see:'week',skill:['Theory',''],en:'In the Lagrange remainder, c is',ko:'',ok:0,chk:()=>2*1*2===4,
 o:[[['between a and x',''],'Some point strictly between a and x; we do not know which, so we bound the derivative there by M.',''],[['always a',''],'For c = a: e − #P_0(1)# would be f′(0) · 1 = 1, but the real gap e − 1 is 1.72. So c is not always a. Rule: c is an unknown point between a and x.',''],[['always x',''],'For x^2, a = 0, n = 0, x = 2: c = 1, not 2. Rule: c is an unknown point between a and x.',''],[['the radius',''],'The radius is a length (1 for Σ x^n). c is a point: for x^2 from 0 to 6 it is 3, whatever the radius. Rule: c is an unknown point between a and x.','']]}]}]}
});
}
