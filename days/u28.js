/* University prep day 28. Series of e^x, sin, cos and ln(1 + x). Weak-topic day. */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), L=Math.log, E=Math.exp, S=Math.sin, C=Math.cos, PI=Math.PI;
const sum=(f,N=40,s=0)=>{let t=0;for(let n=s;n<=N;n++)t+=f(n);return t};
const fac=n=>n<2?1:n*fac(n-1);
const sfig=N=>plot({x:[-7,7],y:[-2.5,2.5],h:160,xt:[[-3.14,'−π'],[3.14,'π']],yt:[-1,1],items:[['f',S,'red'],['f',x=>sum(k=>(-1)**k*x**(2*k+1)/fac(2*k+1),N-1),'blue']]});
const lfig=()=>plot({x:[-1.2,2.2],y:[-3,2],h:140,xt:[-1,1,2],yt:[-2,1],items:[['f',x=>x>-.99?L(1+x):NaN,'red',-.95,2.2],['f',x=>x-x*x/2+x**3/3,'blue'],['v',1,'ink']]});

LESSON({id:'u28',min:40,
easy:{
goals:[['Write the series of e^x, sin x and cos x',''],['Write the series of ln(1 + x)',''],['Get new series by swapping in a box','']],
idea:[
{id:'why',t:['Four series to know',''],b:[{say:['In Calculus 12, e^x, sin, cos and ln were calculator keys. Today you see what is behind the keys: sums of powers. These four come up all through first year.','']},{uses:[['Calculators','','They add powers to get sin or e^x.',''],['Limits','','Hard limits become simple fractions.',''],['Integrals','','Some have no formula, only a series.','']]}]},
{id:'book1',t:['The series of e to the x',''],b:[{p:['#e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\frac{x^4}{24} + ...# for every x. The bottoms are factorials: #1, 1, 2, 6, 24#.','']},{p:['Why: differentiate each term. #\\frac{x^3}{6}# becomes #\\frac{3x^2}{6} = \\frac{x^2}{2}#, the term before. So the sum is its own derivative, like #e^x#.','']},{p:['Example #x = 1#: #1 + 1 + 0.5 + 0.167 + 0.042 = 2.708#, near e = 2.718.','']}]},
{id:'book2',t:['Sine and cosine',''],b:[{math:'sin x = x − \\frac{x^3}{6} + \\frac{x^5}{120} − ...'},{math:'cos x = 1 − \\frac{x^2}{2} + \\frac{x^4}{24} − ...'},{p:['Sin keeps **odd** powers, cos keeps **even** powers. Signs swap. Why: at 0 the derivatives of sin are 0, 1, 0, −1, again and again.','']},{p:['Check: #sin 0.1 ≈ 0.1 − 0.000167 = 0.099833#.','']}]},
{id:'lnser',t:['The series of ln(1 + x)',''],b:[{p:['#\\frac{1}{1 + x} = 1 − x + x^2 − ...# from the geometric series. Undo the power rule term by term:','']},{math:'ln(1 + x) = x − \\frac{x^2}{2} + \\frac{x^3}{3} − ...'},{p:['The bottoms are plain 1, 2, 3, **not** factorials. It works only for #−1 < x <= 1#.','']}]},
{id:'box',t:['Put a box in place of x',''],b:[{say:['You do not differentiate again. Replace every x by the new inside, brackets and all.','']},{table:[[['new',''],['box',''],['starts','']],['#e^{2x}#','#2x#','#1 + 2x + 2x^2#'],['#sin(x^2)#','#x^2#','#x^2 − \\frac{x^6}{6}#'],['#ln(1 − x)#','#−x#','#−x − \\frac{x^2}{2}#']]},{p:['Check the first: #\\frac{(2x)^2}{2} = \\frac{4x^2}{2} = 2x^2#.','']}]},
{id:'see',t:['Watch sine appear',''],b:[{slide:{min:1,max:6,step:1,v:2,t:['Terms','']},live:N=>({fig:sfig(N),say:['Red is sin x. Blue has '+N+(N>1?' terms':' term')+'. More terms keep blue on red farther from 0.','']})}]},
{id:'mist',t:['Three common mistakes',''],b:[{vs:[{t:['Box half used',''],l:['e^{2x} → 1 + 2x + \\frac{2x^2}{2}']},{t:['Square it all',''],l:['\\frac{(2x)^2}{2} = 2x^2']}]},{vs:[{t:['! inside ln',''],l:['x − \\frac{x^2}{2!} + \\frac{x^3}{3!}']},{t:['Plain numbers',''],l:['x − \\frac{x^2}{2} + \\frac{x^3}{3}']}]},{vs:[{t:['ln x at 0',''],l:['ln x = x − ...']},{t:['ln(1 + x)',''],l:['ln 1 = 0 ✓']}]}]},
{id:'back',t:['From earlier weak days',''],b:[{say:['The power rule builds these: #(x^4)′ = 4x^3#. The chain rule explains the box: #e^{2x}# has derivative #2e^{2x}#, and the series starts #1 + 2x#.','']},{map:[['power','Power rule',''],['chain','Chain rule',''],['ln','Natural log',''],['loglaw','Log laws','']]}]},
{id:'one',t:['Say it in one sentence',''],b:[{say:['**e^x uses every power over a factorial, sin odd ones, cos even ones, and ln(1 + x) divides by plain numbers.**','']},{map:[['umacser','Today: the four series',''],['utaylor','Taylor polynomial',''],['upowser','Power series','']]}]}],
steps:[
{id:'ex1',t:['A value of e to the x',''],b:[{q:'e^{0.1}',walk:[['1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}','Take four terms of the e series.',''],['1 + 0.1 + 0.005','Put 0.1 in: 0.01 ÷ 2 = 0.005.',''],['+ 0.000167','0.001 ÷ 6, already tiny.',''],['≈ 1.105167','The calculator says 1.105171.','']]}]},
{id:'ex2',t:['e to the 2x',''],b:[{q:'e^{2x}',walk:[['e^□ = 1 + □ + \\frac{□^2}{2} + \\frac{□^3}{6}','Start from the series with a box.',''],['□ = 2x','The box is the whole exponent.',''],['1 + 2x + \\frac{4x^2}{2} + \\frac{8x^3}{6}','Power the 2 as well as the x.',''],['1 + 2x + 2x^2 + \\frac{4x^3}{3}','4/2 = 2 and 8/6 = 4/3.','']]}]},
{id:'ex3',t:['Sine gives cosine',''],b:[{q:'(sin x)′',walk:[['(x − \\frac{x^3}{6} + \\frac{x^5}{120})′','Differentiate one term at a time.',''],['1 − \\frac{3x^2}{6} + \\frac{5x^4}{120}','Power rule: the exponent comes down.',''],['1 − \\frac{x^2}{2} + \\frac{x^4}{24}','3/6 = 1/2 and 5/120 = 1/24.',''],['= cos x','Exactly the cosine series.','']]}]},
{id:'ex4',t:['A value of ln',''],b:[{q:'ln 1.1',walk:[['ln(1 + x), x = 0.1','1.1 is 1 + 0.1. Do not put 1.1 in.',''],['x − \\frac{x^2}{2} + \\frac{x^3}{3}','Plain numbers below.',''],['0.1 − 0.005 + 0.000333','Three terms.',''],['≈ 0.09533','The calculator says 0.09531.','']]}]},
{id:'ex5',t:['ln with a box',''],b:[{q:'ln(1 + x^2)',walk:[['ln(1 + □) = □ − \\frac{□^2}{2} + \\frac{□^3}{3}','Series with a box.',''],['□ = x^2','Whatever is added to 1.',''],['x^2 − \\frac{x^4}{2} + \\frac{x^6}{3}','(x^2)^2 = x^4: multiply the powers.',''],['|x| <= 1','The box must be in the range for ln.','']]}]}],
drill:[
{q:'e^{2x}',ask:['Number in front of x^3?',''],chk:()=>near(2**3/fac(3),4/3),hint:['(2x)^3 over 3!.',''],
 steps:[['\\frac{(2x)^3}{3!}','Third term with box 2x.',''],['= \\frac{8x^3}{6}','2^3 = 8 and 3! = 6.',''],['\\frac{4}{3}','Reduce by 2.','']],
 help:[{say:['#e^□# has the term #\\frac{□^2}{2}#. Put the box in with brackets, then power everything inside.',''],q:'e^{3x}, x^2',
  steps:[['\\frac{(3x)^2}{2}','Box is 3x.',''],['\\frac{9}{2} x^2','Yours is the cube.','']],
  ck:{ask:['By the box rule, what is (2x)^2 ÷ 2?',''],q:'\\frac{(2x)^2}{2}',o:['2x^2','x^2','4x^2'],why:['4x^2 ÷ 2 = 2x^2. x^2 squared only the x: at x = 1, 2^2 ÷ 2 = 2, not 1. 4x^2 forgot to divide by 2. Rule: square the whole box, then divide.','']}}]},
{q:'cos(3x)',ask:['Number in front of x^2?',''],chk:()=>near((C(.003)-1)/1e-6,-4.5),hint:['cos □ = 1 − #□^2#/2.',''],
 steps:[['1 − \\frac{(3x)^2}{2}','Box is 3x.',''],['1 − \\frac{9x^2}{2}','3^2 = 9.',''],['−\\frac{9}{2}','Keep the minus.','']],
 help:[{say:['#cos □ = 1 − \\frac{□^2}{2} + ...#. Replace the box by the inside, with brackets.',''],q:'cos(2x)',
  steps:[['1 − \\frac{(2x)^2}{2}','Box 2x.',''],['1 − 2x^2','Yours has 3.','']],
  ck:{ask:['Which sign does the x^2 term of cos have, and what is under it?',''],q:'cos x = 1 + □',o:['−\\frac{x^2}{2}','\\frac{x^2}{2}','−\\frac{x^2}{6}'],why:['cos(0.1) = 0.995 is below 1, so minus, over 2! = 2. Plus would give 1.005. Over 6 belongs to the x^3 term of sin. Rule: cos x = 1 − x^2/2 + ...','']}}]},
{q:'ln(1 − x)',ask:['First two terms?',''],chk:()=>near(L(.99),-.01-.00005,1e-5),hint:['The box is −x.',''],
 steps:[['□ − \\frac{□^2}{2}, □ = −x','1 − x is 1 + (−x).',''],['−x − \\frac{(−x)^2}{2}','Keep brackets.',''],['−x − \\frac{x^2}{2}','A square is positive, and the term minus stays.','']],
 help:[{say:['#ln(1 + □) = □ − \\frac{□^2}{2} + ...#. Here □ is whatever is added to 1, minus sign included.',''],q:'ln(1 + 2x)',
  steps:[['2x − \\frac{(2x)^2}{2}','Box 2x.',''],['2x − 2x^2','Yours has box −x.','']],
  ck:{ask:['For ln(1 + box), what is the box in ln(1 − 5x)?',''],q:'1 − 5x = 1 + □',o:['−5x','5x','−5'],why:['1 + (−5x) = 1 − 5x. 5x gives 1 + 5x, wrong sign. −5 lost the x: at x = 0 we need ln 1 = 0. Rule: the box is everything added to 1, sign included.','']}}]},
{q:'sin(x^2)',ask:['First two terms?',''],chk:()=>near(S(.04),.04-.04**3/6,1e-6),hint:['sin □ = □ − #□^3#/6.',''],
 steps:[['□ − \\frac{□^3}{6}','The sine series.',''],['x^2 − \\frac{(x^2)^3}{6}','Box x^2.',''],['x^2 − \\frac{x^6}{6}','(x^2)^3 = x^6.','']],
 help:[{say:['#sin □ = □ − \\frac{□^3}{6} + ...#. A power of a power multiplies the exponents: #(x^2)^3 = x^6#.',''],q:'sin(x^3)',
  steps:[['x^3 − \\frac{x^9}{6}','3 × 3 = 9.',''],['\\t{yours uses } x^2','Same plan.','']],
  ck:{ask:['By the power of a power rule, (x^2)^3 is',''],q:'(x^2)^3',o:['x^6','x^5','x^8'],why:['x^2·x^2·x^2 = x^6: at x = 2, 4^3 = 64 = 2^6. x^5 added 2 + 3. x^8 took 2^3 as the exponent. Rule: (x^a)^b = x^(ab).','']}}]},
{q:'x e^x',ask:['Number in front of x^3?',''],chk:()=>near((.01*E(.01)-.01-1e-4)/1e-6,.5,.02),hint:['Multiply every term by x.',''],
 steps:[['x (1 + x + \\frac{x^2}{2} + ...)','Write e^x first.',''],['x + x^2 + \\frac{x^3}{2} + ...','Each power goes up by 1.',''],['\\frac{1}{2}','From x · x^2/2.','']],
 help:[{say:['To multiply a series by x, multiply each term by x. The powers move up, the numbers stay.',''],q:'x cos x',
  steps:[['x (1 − \\frac{x^2}{2})','Write cos.',''],['x − \\frac{x^3}{2}','Yours uses e^x.','']],
  ck:{ask:['What is x · x^2 using the power rule for products?',''],q:'x · x^2',o:['x^3','x^2','2x^3'],why:['1 + 2 = 3: at x = 2, 2·4 = 8 = 2^3. x^2 ignored the extra x. 2x^3 invented a 2: nothing doubles. Rule: x^a · x^b = x^(a + b).','']}}]}],
memo:{t:['The four series',''],cards:[['#e^x#','#1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + ...#'],['#sin x#','#x − \\frac{x^3}{3!} + \\frac{x^5}{5!} − ...#'],['#cos x#','#1 − \\frac{x^2}{2!} + \\frac{x^4}{4!} − ...#'],['#ln(1 + x)#','#x − \\frac{x^2}{2} + \\frac{x^3}{3} − ...#']]},
mix:[
{v:[
{see:'box',skill:['Box',''],en:'#e^{−x}# begins',ko:'',ok:1,sol:'box −x',chk:()=>near(1-.1+.005,E(-.1),1e-3),
 steps:[['□ = −x','The whole exponent.',''],['1 − x + \\frac{x^2}{2}','(−x)^2 = x^2.','']],
 o:[['#1 − x − \\frac{x^2}{2}#','(−x)^2 is +x^2: two minuses make a plus. At x = 1, (−1)^2/2 = +0.5. Rule: put the whole box, sign included, into 1 + □ + □^2/2.',''],['#1 − x + \\frac{x^2}{2}#','Put −x in the box: (−x)^2/2 = +x^2/2.',''],['#1 + x + \\frac{x^2}{2}#','That is e^x. At x = 0.1, e^{−x} is 0.905, below 1. Rule: put the whole box, sign included, into 1 + □ + □^2/2.',''],['#−1 − x − \\frac{x^2}{2}#','That is −e^x. A minus in the exponent does not go in front: e^0 = 1, not −1. Rule: put the whole box, sign included, into 1 + □ + □^2/2.','']]},
{see:'box',skill:['Box',''],en:'#cos(x^2)# begins',ko:'',ok:2,sol:'box x²',chk:()=>near((C(.04)-1)/.2**4,-.5,1e-3),
 steps:[['1 − \\frac{□^2}{2}, □ = x^2','Series with a box.',''],['1 − \\frac{x^4}{2}','(x^2)^2 = x^4.','']],
 o:[['#1 − \\frac{x^2}{2}#','That is cos x. The box is x^2, so square x^2 to get x^4. Rule: in cos □ = 1 − □^2/2, replace □ by x^2.',''],['#x^2 − \\frac{x^4}{2}#','You multiplied cos x by x^2. At x = 0, cos 0 = 1, but this gives 0. Rule: in cos □ = 1 − □^2/2, replace □ by x^2.',''],['#1 − \\frac{x^4}{2}#','cos □ = 1 − □^2/2 with □ = x^2, and (x^2)^2 = x^4.',''],['#1 − \\frac{x^4}{24}#','The box squared is over 2!, not 4!: at x = 0.2, cos(0.04) − 1 = −0.0008 = −0.0016/2. Rule: in cos □ = 1 − □^2/2, replace □ by x^2.','']]}],
help:[{say:['Write the series with □, then replace □ by the inside, with brackets. #(x^2)^2 = x^4#.',''],q:'e^{x^2}',
  steps:[['1 + x^2 + \\frac{x^4}{2}','Box x^2.',''],['\\t{same plan}','Yours has another box.','']],
  ck:{ask:['With box −2x, what is box squared?',''],q:'(−2x)^2',o:['4x^2','−4x^2','−2x^2'],why:['(−2x)(−2x) = 4x^2: at x = 1 it is 4. −4x^2 kept a minus that two factors cancel. −2x^2 squared only the x. Rule: square the number and the x, sign included.','']}}]},
{v:[
{see:'lnser',skill:['ln series',''],en:'Using two terms, #ln 1.2# is about',ko:'',ok:0,sol:'0.2 − 0.02',chk:()=>near(.18,L(1.2),3e-3),
 steps:[['x = 0.2','1.2 = 1 + 0.2.',''],['0.2 − \\frac{0.04}{2} = 0.18','True value 0.1823.','']],
 o:[['0.18','0.2 − 0.02.',''],['0.22','The second term is minus: ln bends down, so ln 1.2 is below 0.2. Rule: ln(1 + x) ≈ x − x^2/2 with x = the number minus 1.',''],['0.48','You put x = 1.2 into the series. The x is what is added to 1, so x = 0.2. Rule: ln(1 + x) ≈ x − x^2/2 with x = the number minus 1.',''],['0.16','You did not divide 0.04 by 2. The ln series has x^2/2. Rule: ln(1 + x) ≈ x − x^2/2 with x = the number minus 1.','']]},
{see:'lnser',skill:['ln series',''],en:'The #x^3# number of #ln(1 + x)# is',ko:'',ok:3,sol:'+1/3',chk:()=>near((L(1.01)-.01+.00005)/1e-6,1/3,.02),
 steps:[['x − \\frac{x^2}{2} + \\frac{x^3}{3}','Write the ln series: plain bottoms, signs +, −, +.','']],
 o:[['#\\frac{1}{6}#','6 = 3! belongs to e^x and sin. For ln the bottom is just 3. Rule: ln(1 + x) = x − x^2/2 + x^3/3: plain bottoms, swapping signs.',''],['#−\\frac{1}{3}#','Signs go +, −, +. At x = 0.1: 0.1 − 0.005 + 0.00033 = 0.09533, which matches ln 1.1. The third term is plus. Rule: ln(1 + x) = x − x^2/2 + x^3/3: plain bottoms, swapping signs.',''],['#\\frac{1}{2}#','2 belongs to x^2. The bottom matches the power: at x = 0.1 the third term is 0.001/3 = 0.00033. Rule: ln(1 + x) = x − x^2/2 + x^3/3: plain bottoms, swapping signs.',''],['#\\frac{1}{3}#','Power over plain number.','']]}],
help:[{say:['#ln(1 + x) = x − \\frac{x^2}{2} + \\frac{x^3}{3}#. For ln of a number, x is that number minus 1.',''],q:'ln 1.5',
  steps:[['x = 0.5','1.5 − 1.',''],['0.5 − 0.125 = 0.375','Two terms. Yours is 1.2.','']],
  ck:{ask:['To use ln(1 + x) for ln 0.9, what is x?',''],q:'1 + x = 0.9',o:['−0.1','0.9','0.1'],why:['1 + (−0.1) = 0.9. 0.9 would give ln 1.9. 0.1 would give ln 1.1, which is positive, but ln 0.9 is negative. Rule: x = the number minus 1.','']}}]}],
test:[
{v:[
{see:'book1',skill:['e series',''],en:'The #x^4# term of #e^x# is',ko:'',ok:2,chk:()=>fac(4)===24,
 o:[['#\\frac{x^4}{4}#','The bottom is 4! = 24, not 4. Differentiating x^4 four times gives 24. Rule: the x^n term of e^x is x^n/n!.',''],['#\\frac{x^4}{16}#','16 is 4^2. The bottom is 4·3·2·1. Rule: the x^n term of e^x is x^n/n!.',''],['#\\frac{x^4}{24}#','4! = 24.',''],['#x^4#','You dropped the bottom: at x = 1 that term would be 1, not 0.042. Rule: the x^n term of e^x is x^n/n!.','']]},
{see:'book1',skill:['e series',''],en:'With three terms, #e^{0.2}# is about',ko:'',ok:1,chk:()=>near(1.22,E(.2),2e-3),
 o:[['1.24','You added 0.04 without halving. The third term is x^2/2 = 0.02. Rule: e^x ≈ 1 + x + x^2/2.',''],['1.22','1 + 0.2 + 0.02.',''],['0.22','You left out the first term 1: e^0 = 1, so the total is near 1. Rule: e^x ≈ 1 + x + x^2/2.',''],['1.4','You used 1 + x + x: the third term is x^2/2, and 0.2^2 = 0.04. Rule: e^x ≈ 1 + x + x^2/2.','']]}]},
{v:[
{see:'book2',skill:['sin, cos',''],en:'Which begins #x − \\frac{x^3}{6}#?',ko:'',ok:3,chk:()=>near(S(.1),.1-.001/6,1e-6),
 o:[['#cos x#','cos 0 = 1, but this starts at 0 when x = 0. Rule: sin has odd powers over factorials, cos even, e^x all.',''],['#e^x#','e^0 = 1 and e^x has every power with plus signs. Rule: sin has odd powers over factorials, cos even, e^x all.',''],['#ln(1 + x)#','ln has x^2/2 and x^3/3: ln 1.1 = 0.0953, but x − x^3/6 gives 0.0998. Rule: sin has odd powers over factorials, cos even, e^x all.',''],['#sin x#','Odd powers, swapping.','']]},
{see:'book2',skill:['sin, cos',''],en:'Which begins #1 − \\frac{x^2}{2}#?',ko:'',ok:0,chk:()=>near(C(.1),1-.005,1e-5),
 o:[['#cos x#','Even powers, swapping.',''],['#sin x#','sin 0 = 0, so sin cannot start with 1. Rule: sin has odd powers over factorials, cos even, e^x all.',''],['#e^{−x}#','That starts 1 − x: at x = 0.1 it is 0.905, but 1 − 0.005 = 0.995. Rule: sin has odd powers over factorials, cos even, e^x all.',''],['#\\frac{1}{1 + x^2}#','That is 1 − x^2, with no 2 below: at x = 0.1 it gives 0.99, not 0.995. Rule: sin has odd powers over factorials, cos even, e^x all.','']]}]},
{v:[
{see:'box',skill:['Box',''],en:'The #x^2# number of #e^{3x}# is',ko:'',ok:1,chk:()=>near(3**2/2,4.5),
 o:[['#\\frac{3}{2}#','You squared only x. (3x)^2 = 9x^2. Rule: the x^2 term is (box)^2/2!.',''],['#\\frac{9}{2}#','9 over 2!.',''],['9','Divide by 2!: (3x)^2/2 = 4.5x^2. At x = 0.1, e^{0.3} − 1.3 ≈ 0.05, not 0.09. Rule: the x^2 term is (box)^2/2!.',''],['#\\frac{1}{2}#','That is e^x. The box 3x brings 3^2 = 9. Rule: the x^2 term is (box)^2/2!.','']]},
{see:'box',skill:['Box',''],en:'#sin(2x)# begins',ko:'',ok:2,chk:()=>near(S(.02),.02-.02**3/6,1e-7),
 o:[['#2x − \\frac{x^3}{6}#','The second term also needs the box: (2x)^3 = 8x^3. Rule: in sin □ = □ − □^3/6, power the whole box.',''],['#2x − \\frac{x^3}{3}#','(2x)^3/6 = 8x^3/6 = 4x^3/3, not 2x^3/6. Rule: in sin □ = □ − □^3/6, power the whole box.',''],['#2x − \\frac{4x^3}{3}#','8/6 = 4/3.',''],['#x − \\frac{x^3}{6}#','That is sin x. At small x, sin(2x) is about 2x: sin 0.2 = 0.199, not 0.1. Rule: in sin □ = □ − □^3/6, power the whole box.','']]}]},
{v:[
{see:'mist',skill:['Range',''],en:'The ln(1 + x) series may be used at',ko:'',ok:3,chk:()=>near(sum(n=>n?(n%2?1:-1)*.5**n/n:0,60),L(1.5)),
 o:[['#x = 2#','Terms 2, −2, 2.67, −4 grow. The range is −1 < x ≤ 1. Rule: the ln(1 + x) series needs −1 < x ≤ 1.',''],['#x = −1#','That is ln 0, which does not exist. The sum −1 − 1/2 − 1/3 − ... runs to −∞. Rule: the ln(1 + x) series needs −1 < x ≤ 1.',''],['#x = 5#','The powers of 5 outgrow n: terms 5, −12.5, 41.7 blow up. Rule: the ln(1 + x) series needs −1 < x ≤ 1.',''],['#x = 0.5#','0.5 is inside −1 < x ≤ 1: terms 0.5, −0.125, 0.042 shrink.','']]},
{see:'mist',skill:['Range',''],en:'At #x = 1# the ln series gives',ko:'',ok:0,chk:()=>Math.abs(sum(n=>n?(n%2?1:-1)/n:0,20000)-L(2))<1e-3,
 o:[['#ln 2#','x = 1 gives 1 − 1/2 + 1/3 − ..., which is ln(1 + 1) = ln 2.',''],['#ln 1#','x = 1 means ln(1 + 1) = ln 2. ln 1 = 0 is x = 0. Rule: x = 1 in the ln series gives ln 2.',''],[['no finite sum',''],'The signs swap and sizes 1/n fall to 0, so it converges. Rule: x = 1 in the ln series gives ln 2.',''],['1','1 is only the first term. The next, −0.5, pulls the total to about 0.69. Rule: x = 1 in the ln series gives ln 2.','']]}]}]},

hard:{
goals:[['State the four series with ranges',''],['Explain why the series equals the function',''],['Use series for limits, sums and integrals','']],
idea:[
{id:'hlist',t:['Statements and ranges',''],easy:'book1',b:[{table:[[['function',''],['series',''],['x','']],['#e^x#','#Σ \\frac{x^n}{n!}#',['all','']],['#sin x#','#Σ \\frac{(−1)^n x^{2n+1}}{(2n+1)!}#',['all','']],['#cos x#','#Σ \\frac{(−1)^n x^{2n}}{(2n)!}#',['all','']],['#ln(1 + x)#','#Σ_{n=1}^∞ \\frac{(−1)^{n+1} x^n}{n}#','#(−1, 1]#']]}]},
{id:'hwhy',t:['Why equal, not just close',''],easy:'book2',b:[{p:['A function equals its Taylor series exactly when the remainder #R_n = f − P_n# tends to 0.','']},{p:['For sin and cos every derivative has size at most 1, so #|R_n| <= \\frac{|x|^{n+1}}{(n + 1)!}#.','']},{p:['Factorials beat every power, so this tends to 0 for each x. For #e^x# the bound has an extra #e^{|x|}#, a fixed number, so the same holds.','']}]},
{id:'hcalc',t:['New series from old',''],easy:'box',b:[{say:['Three legal moves: substitute a box, differentiate term by term, integrate term by term. The last two keep the radius.','']},{p:['By uniqueness, whatever series you reach this way is the Taylor series. No need to differentiate the hard function.','']},{p:['ln comes from #∫_0^x \\frac{dt}{1 + t}#. At #x = 1# the alternating test shows it converges, and Abel theorem says the value is still #ln 2#.','']}]},
{id:'hcare',t:['Traps',''],b:[{vs:[{t:['Box half used',''],l:['e^{2x}: \\frac{2x^2}{2}']},{t:['Whole box',''],l:['\\frac{(2x)^2}{2}']}]},{vs:[{t:['Range kept',''],l:['ln(1 + 3x): x <= 1']},{t:['Box in range',''],l:['−1 < 3x <= 1']}]},{vs:[{t:['One pair only',''],l:['e^x cos x: x^2 → \\frac{1}{2}']},{t:['Every pair',''],l:['\\frac{1}{2} − \\frac{1}{2} = 0']}]}]},
{id:'hback',t:['One sentence, old friends',''],b:[{say:['**Four known series plus box, derivative and integral give almost all the rest.** The power rule, chain rule and ln from earlier days do the work.','']},{map:[['umacser','Today: the four series',''],['chain','Chain rule',''],['power','Power rule',''],['logdiff','Log differentiation',''],['dln','Derivative of ln','']]}]}],
steps:[
{id:'hx1',t:['An integral with no formula',''],b:[{q:'∫_0^1 e^{−x^2} dx',walk:[['e^{−x^2} = 1 − x^2 + \\frac{x^4}{2} − \\frac{x^6}{6} + ...','Box −x^2 in the e series.',''],['1 − \\frac{1}{3} + \\frac{1}{10} − \\frac{1}{42}','Integrate each term from 0 to 1.',''],['≈ 0.743','1 − 0.333 + 0.1 − 0.024: each integral of x^{2k} from 0 to 1 is 1/(2k+1).',''],['\\t{error} <= \\frac{1}{216}','Alternating: at most the next term, 1/(9 · 24).','']]}]},
{id:'hx2',t:['A limit',''],b:[{q:'\\lim_{x→0} \\frac{sin x − x}{x^3}',walk:[['sin x = x − \\frac{x^3}{6} + \\frac{x^5}{120}','Go one term past what cancels.',''],['\\frac{−x^3/6 + x^5/120}{x^3}','The x cancels.',''],['= −\\frac{1}{6} + \\frac{x^2}{120}','Divide each term by x^3.',''],['→ −\\frac{1}{6}','L’Hôpital would need three rounds.','']]}]},
{id:'hx3',t:['A faster ln',''],b:[{q:'ln \\frac{1 + x}{1 − x}',walk:[['ln(1 + x) − ln(1 − x)','Log law: a quotient becomes a difference.',''],['(x − \\frac{x^2}{2} + \\frac{x^3}{3}) − (−x − \\frac{x^2}{2} − \\frac{x^3}{3})','Box −x in the second.',''],['2(x + \\frac{x^3}{3} + \\frac{x^5}{5} + ...)','Even powers cancel.',''],['x = \\frac{1}{3}: ln 2','(4/3) ÷ (2/3) = 2, and this converges fast.','']]}]},
{id:'hx4',t:['Check with the chain rule',''],b:[{q:'(ln(1 + x^2))′',walk:[['x^2 − \\frac{x^4}{2} + \\frac{x^6}{3}','The series with box x^2.',''],['2x − 2x^3 + 2x^5','Power rule on each term.',''],['2x (1 − x^2 + x^4)','Take out 2x.',''],['\\frac{2x}{1 + x^2}','Geometric series: the chain rule answer.','']]}]}],
drill:[
{q:'Σ_{n=0}^∞ \\frac{2^n}{n!}',ask:['Find the sum.',''],chk:()=>near(sum(n=>2**n/fac(n),30),E(2)),hint:['Which series has x^n/n!?',''],
 steps:[['e^x = Σ \\frac{x^n}{n!}','Match the shape.',''],['x = 2','The base of the power.',''],['e^2','The series of e^x converges for all x, so x = 2 is allowed.','']],
 help:[{say:['Recognise the shape: #\\frac{x^n}{n!}# from n = 0 is #e^x#. Read x from the power.',''],q:'Σ \\frac{1}{n!}',
  steps:[['x = 1','1^n = 1.',''],['e','Yours has 2^n.','']],
  ck:{ask:['Since Σ x^n/n! = e^x, what does Σ 3^n/n! equal?',''],q:'Σ \\frac{3^n}{n!}',o:['e^3','3e','e^{1/3}'],why:['Series of e^x with x = 3. 3e would be 8.15, but the terms 1 + 3 + 4.5 + 4.5 already pass 13. e^{1/3} is 1.4, below the second term. Rule: Σ x^n/n! = e^x.','']}}]},
{q:'\\lim_{x→0} \\frac{1 − cos x}{x^2}',chk:()=>near((1-C(1e-3))/1e-6,.5),hint:['Expand cos to x^4.',''],
 steps:[['1 − (1 − \\frac{x^2}{2} + \\frac{x^4}{24})','Put in the cos series up to x^4.',''],['\\frac{x^2}{2} − \\frac{x^4}{24}','The 1 cancels, signs flip.',''],['→ \\frac{1}{2}','Divide by x^2.','']],
 help:[{say:['Replace the function by its series, cancel the constants, divide by the power, and let x go to 0.',''],q:'\\lim \\frac{e^x − 1}{x}',
  steps:[['\\frac{x + x^2/2}{x}','e^x − 1 = x + x^2/2 + ... from the e series.',''],['→ 1','Yours uses cos.','']],
  ck:{ask:['1 − cos x begins with which term?',''],q:'1 − cos x',o:['\\frac{x^2}{2}','−\\frac{x^2}{2}','1 − \\frac{x^2}{2}'],why:['1 − (1 − x^2/2) = x^2/2, positive since cos ≤ 1. The minus version did not flip the sign. The third still has the 1. Rule: 1 − cos x = x^2/2 − ...','']}}]},
{q:'Σ_{n=0}^∞ \\frac{(−1)^n π^{2n}}{(2n)!}',ask:['Find the sum.',''],chk:()=>near(sum(n=>(-1)**n*PI**(2*n)/fac(2*n),30),-1),hint:['Even powers, swapping signs.',''],
 steps:[['cos x = Σ \\frac{(−1)^n x^{2n}}{(2n)!}','Match the shape.',''],['x = π','Read the base.',''],['cos π = −1','Valid for all x.','']],
 help:[{say:['Even powers over even factorials with swapping signs is cos x. Odd ones would be sin x.',''],q:'x = 0',
  steps:[['cos 0','Only the first term survives.',''],['= 1','Yours has x = π.','']],
  ck:{ask:['Σ (−1)ⁿ x^{2n+1}/(2n+1)! is',''],q:'x − \\frac{x^3}{6} + ...',o:['sin x','cos x','arctan x'],why:['Odd powers over factorials: sin. cos has even powers. arctan has bottoms 3, 5 without factorial: x^3/3, not x^3/6. Rule: odd powers over factorials is sin.','']}}]},
{q:'e^x sin x',ask:['Number in front of x^3?',''],chk:()=>near((E(.01)*S(.01)-.01-1e-4)/1e-6,1/3,.02),hint:['Multiply and collect x^3.',''],
 steps:[['(1 + x + \\frac{x^2}{2})(x − \\frac{x^3}{6})','Keep terms up to x^3.',''],['1 · (−\\frac{x^3}{6}) + \\frac{x^2}{2} · x','Two ways to make x^3.',''],['−\\frac{1}{6} + \\frac{1}{2} = \\frac{1}{3}','Like powers add, so the two x^3 pieces combine.','']],
 help:[{say:['To multiply two series, find every pair of terms whose powers add to the one you want.',''],q:'(1 + x)(x − x^3), x^2',
  steps:[['x · x','The only pair whose powers add to 2.',''],['1','Yours has two pairs.','']],
  ck:{ask:['In (1 + x + x^2/2)(x), the x^3 number is',''],q:'\\frac{x^2}{2} · x',o:['\\frac{1}{2}','1','0'],why:['x^2/2 times x = x^3/2. 1 dropped the 2. 0 missed that the powers 2 + 1 make 3. Rule: multiply term by term; powers add.','']}}]}],
teach:[
['Why is e^x its own series?','','"Differentiating x^n/n! gives x^(n−1)/(n−1)!, the term before, so the sum is its own derivative and starts at 1." Trap: forgetting the factorial.',''],
['Why only odd powers in sin?','','"The derivatives at 0 go 0, 1, 0, −1, so even ones vanish." sin is odd: sin(−x) = −sin x. Trap: putting a constant 1 in front.',''],
['Why does the series equal sin, not just approximate it?','','"The remainder is at most |x|^(n+1)/(n+1)!, which tends to 0 for every x." Factorials beat powers. Trap: assuming any Taylor series equals its function.',''],
['Where does the ln series come from?','','"Integrate 1/(1+t) = 1 − t + t^2 from 0 to x." So x − x^2/2 + x^3/3, for −1 < x ≤ 1. Trap: factorials below, or using it at x = 3.',''],
['How do you get a series for e^(−x^2)?','','"Substitute −x^2 for x in e^x." No derivatives needed: 1 − x^2 + x^4/2. Trap: writing (−x^2)^2 as −x^4; it is +x^4.',''],
['When is a series better than L’Hôpital?','','"When several rounds would be needed: expand one term past what cancels." (sin x − x)/x^3 gives −1/6 at once. Trap: stopping too early and getting 0.','']],
mix:[
{v:[
{see:'hcare',skill:['Range',''],en:'The series of #ln(1 + 3x)# converges for',ko:'',ok:2,sol:'−1 < 3x ≤ 1',chk:()=>near(sum(n=>n?(n%2?1:-1)*.6**n/n:0,100),L(1.6)),
 steps:[['−1 < 3x <= 1','The box 3x must be in the ln range.',''],['−\\frac{1}{3} < x <= \\frac{1}{3}','Divide by 3.','']],
 o:[['#(−1, 1]#','That is for ln(1 + x). At x = 1 the box is 3, and 3^n/n blows up. Rule: put the box in −1 < box ≤ 1 and solve for x.',''],['#(−3, 3]#','You multiplied by 3. At x = 2 the box is 6. Divide by 3. Rule: put the box in −1 < box ≤ 1 and solve for x.',''],['#(−\\frac{1}{3}, \\frac{1}{3}]#','−1 < 3x ≤ 1 gives −1/3 < x ≤ 1/3.',''],['#[−\\frac{1}{3}, \\frac{1}{3}]#','At x = −1/3 the box is −1: ln 0, and the sum runs to −∞. Rule: put the box in −1 < box ≤ 1 and solve for x.','']]},
{see:'hcare',skill:['Range',''],en:'The series of #ln(1 + x^2)# converges for',ko:'',ok:0,sol:'x² ≤ 1',chk:()=>near(sum(n=>n?(n%2?1:-1)*.81**n/n:0,300),L(1.81)),
 steps:[['−1 < x^2 <= 1','The box x^2 must be in the ln range.',''],['|x| <= 1','A square is never below 0.','']],
 o:[['#[−1, 1]#','x^2 = 1 at both ends, giving ln 2.',''],['#(−1, 1]#','At x = −1 the box is (−1)^2 = +1, which is allowed. Rule: put the box in −1 < box ≤ 1 and solve for x.',''],['#(−1, 1)#','At x = ±1 the box is 1, inside (−1, 1]: the sum is ln 2. Rule: put the box in −1 < box ≤ 1 and solve for x.',''],['#(−∞, ∞)#','At x = 2 the box is 4, and 4^n/n grows without end. Rule: put the box in −1 < box ≤ 1 and solve for x.','']]}],
help:[{say:['#ln(1 + □)# works for #−1 < □ <= 1#. Put your box there and solve for x.',''],q:'ln(1 + 2x)',
  steps:[['−1 < 2x <= 1','The box 2x must be in the ln range.',''],['−\\frac{1}{2} < x <= \\frac{1}{2}','Yours differs.','']],
  ck:{ask:['For ln(1 − x), which end value of x is allowed?',''],q:'−1 < −x <= 1',o:['x = −1','x = 1','x = 2'],why:['x = −1 gives box +1, allowed. x = 1 gives box −1, that is ln 0. x = 2 gives box −2, ln of a negative number. Rule: the box must satisfy −1 < box ≤ 1.','']}}]},
{v:[
{see:'hcalc',skill:['Integrate',''],en:'#∫_0^x cos(t^2) dt# begins',ko:'',ok:3,sol:'integrate 1 − t⁴/2',chk:()=>near(.5-.5**5/10,sum(k=>C(((k+.5)/2000*.5)**2)*.5/2000,1999),1e-4),
 steps:[['cos(t^2) = 1 − \\frac{t^4}{2}','Box t^2.',''],['x − \\frac{x^5}{10}','Integrate: 1/2 · 1/5.','']],
 o:[['#x − \\frac{x^3}{6}#','You integrated cos t, not cos(t^2). The box makes the second term t^4. Rule: substitute the box, then integrate each power.',''],['#sin(x^2)#','The derivative of sin(x^2) is 2x cos(x^2) by the chain rule, not cos(x^2): at x = 1 that is 1.08, not 0.54. Rule: substitute the box, then integrate each power.',''],['#x − \\frac{x^5}{2}#','You forgot to divide by 5: ∫ t^4 = x^5/5, so −(1/2)(x^5/5) = −x^5/10. Rule: substitute the box, then integrate each power.',''],['#x − \\frac{x^5}{10}#','1 − t^4/2 integrates to x − x^5/10.','']]},
{see:'hcalc',skill:['Differentiate',''],en:'The derivative of the cos series is',ko:'',ok:1,sol:'−sin x',chk:()=>near((C(.301)-C(.299))/.002,-S(.3)),
 steps:[['(1 − \\frac{x^2}{2} + \\frac{x^4}{24})′ = −x + \\frac{x^3}{6}','Power rule on each term: (x^2/2)′ = x, (x^4/24)′ = x^3/6.',''],['= −sin x','Factoring out −1 leaves x − x^3/6, the start of sine.','']],
 o:[['#sin x#','Differentiating 1 − x^2/2 gives −x first. At x = 0.1 that is negative, but sin 0.1 is positive, so it is −sin x. Rule: differentiate term by term, then name the series.',''],['#−sin x#','−x + x^3/6 − ...',''],['#−cos x#','That is the second derivative. One derivative turns x^2/2 into x, an odd power; −cos 0 = −1, but the slope of cos at 0 is 0. Rule: differentiate term by term, then name the series.',''],['#e^{−x}#','e^{−x} starts 1 − x, so it is 1 at 0. The derived series −x + x^3/6 is 0 at 0. Rule: differentiate term by term, then name the series.','']]}],
help:[{say:['Differentiate or integrate each term by the power rule, then recognise the new series.',''],q:'(e^x)′',
  steps:[['1 + x + \\frac{x^2}{2}','Term by term.',''],['e^x','Do the same to yours.','']],
  ck:{ask:['What is #∫_0^x t^4 dt#?',''],q:'∫_0^x t^4 dt',o:['\\frac{x^5}{5}','x^5','4x^3'],why:['Raise the power, divide by it. x^5 has derivative 5x^4, not x^4. 4x^3 differentiated instead. Rule: ∫ t^n = t^(n+1)/(n + 1).','']}}]},
{v:[
{see:'hlist',skill:['Sum',''],en:'#1 − \\frac{1}{2} + \\frac{1}{3} − \\frac{1}{4} + ...# = ?',ko:'',ok:1,sol:'ln(1 + 1)',chk:()=>Math.abs(sum(n=>n?(n%2?1:-1)/n:0,20000)-L(2))<1e-3,
 steps:[['ln(1 + x) \\t{ at } x = 1','Bottoms are plain numbers.',''],['ln 2','The alternating test allows x = 1, and the value is about 0.693.','']],
 o:[['#e^{−1}#','That is 1 − 1 + 1/2 − 1/6: factorial bottoms. Here the bottoms are 1, 2, 3. Rule: plain bottoms with swapping signs is ln(1 + x).',''],['#ln 2#','x = 1 in the ln series.',''],['0','The terms tend to 0 but the total is not 0: it lies between 0.5 and 1. Rule: plain bottoms with swapping signs is ln(1 + x).',''],['#\\frac{π}{4}#','π/4 has odd bottoms only: 1 − 1/3 + 1/5. Rule: plain bottoms with swapping signs is ln(1 + x).','']]},
{see:'hlist',skill:['Sum',''],en:'#1 − 1 + \\frac{1}{2!} − \\frac{1}{3!} + ...# = ?',ko:'',ok:2,sol:'e⁻¹',chk:()=>near(sum(n=>(-1)**n/fac(n),20),E(-1)),
 steps:[['e^x \\t{ at } x = −1','Factorial bottoms with swapping signs.',''],['e^{−1}','x = −1 gives the swapping signs; the value is about 0.368.','']],
 o:[['#ln 2#','ln has bottoms 1, 2, 3 without factorials. Rule: factorial bottoms with every power is e^x.',''],['e','Signs swap, so x = −1, not +1: totals 1, 0, 0.5, 0.33 head to 0.37, not 2.72. Rule: factorial bottoms with every power is e^x.',''],['#e^{−1}#','Factorial bottoms with swapping signs: e^x at x = −1.',''],['#cos 1#','cos keeps only even factorials: 1 − 1/2 + 1/24 = 0.54, not 0.37. Rule: factorial bottoms with every power is e^x.','']]}],
help:[{say:['Factorial bottoms: e, sin or cos. Plain bottoms: ln or arctan. Signs and powers tell which x.',''],q:'1 + 1 + \\frac{1}{2} + \\frac{1}{6} + ...',
  steps:[['e^1','All plus, factorials.',''],['\\t{now yours}','Check the signs.','']],
  ck:{ask:['Odd factorials with swapping signs belong to which function? 1 − 1/6 + 1/120 − ... is',''],q:'Σ \\frac{(−1)^n}{(2n+1)!}',o:['sin 1','cos 1','e^{−1}'],why:['Odd factorials: sin at 1, about 0.84. cos 1 = 1 − 0.5 + ... = 0.54. e^{−1} uses all factorials. Rule: odd factorials with swapping signs is sin.','']}}]}],
test:[
{v:[
{see:'hwhy',skill:['Remainder',''],en:'The sin series equals sin x for all x since',ko:'',ok:3,chk:()=>3**22/fac(22)<1e-8&&near(sum(k=>(-1)**k*3**(2*k+1)/fac(2*k+1),20),S(3),1e-6),
 o:[[['its terms → 0',''],'Terms going to 0 is not enough: 1/n → 0, yet 1 + 1/2 + 1/3 + ... passes any number. Rule: a series equals f exactly when the remainder tends to 0.',''],[['it is alternating',''],'Alternating helps convergence only. e^{x} at x = 1 has no sign swaps yet equals its series, so swaps do not decide which number you get. Rule: a series equals f exactly when the remainder tends to 0.',''],[['sin is smooth',''],'Smooth is not enough: e^{−1/x^2} is smooth, its series at 0 is all zeros, yet at x = 1 it is 0.37. Rule: a series equals f exactly when the remainder tends to 0.',''],[['the remainder → 0',''],'#|R_n| <= \\frac{|x|^{n+1}}{(n + 1)!}#.','']]},
{see:'hwhy',skill:['Remainder',''],en:'#\\lim_{n→∞} \\frac{10^n}{n!}# = ?',ko:'',ok:1,chk:()=>10**60/fac(60)<1e-20,
 o:[['∞','Early terms grow, but from n = 10 on each step multiplies by 10/(n + 1) < 1. Rule: n! beats every power a^n.',''],['0','Factorial beats powers.',''],['10','10 is the base, not the limit. At n = 40 the value is about 0.00000001. Rule: n! beats every power a^n.',''],['1','Not a tie: at n = 20 it is already 10^20 over 2.4·10^18, about 41, and at n = 30 about 0.004. The factorial wins. Rule: n! beats every power a^n.','']]}]},
{v:[
{see:'hcalc',skill:['Substitute',''],en:'#x^4# number of #e^{−x^2}#',ko:'',ok:0,chk:()=>near((E(-.01)-1+.01)/1e-4,.5,.01),
 o:[['#\\frac{1}{2}#','(−x^2)^2/2.',''],['#−\\frac{1}{2}#','(−x^2)^2 = +x^4. The square removes the minus. Rule: in e^□ the □^2 term is □^2/2!.',''],['#\\frac{1}{24}#','x^4 comes from □^2/2! with □ = −x^2: (−x^2)^2/2 = x^4/2, not x^4/24. Rule: in e^□ the □^2 term is □^2/2!.',''],['1','Divide by 2!: (−x^2)^2/2 = x^4/2, so 1/2, not 1. Rule: in e^□ the □^2 term is □^2/2!.','']]},
{see:'hcalc',skill:['Substitute',''],en:'#x^6# number of #cos(x^3)#',ko:'',ok:2,chk:()=>near((C(.008)-1)/.008**2,-.5),
 o:[['#−\\frac{1}{720}#','x^6 comes from #□^2# with □ = x^3, so the bottom is 2!, not 6!. Rule: in cos □ the □^2 term is −□^2/2!.',''],['#\\frac{1}{2}#','cos □ = 1 − #□^2#/2. With □ = x^3 at x = 1: cos 1 = 0.54 is below 1, so the x^6 number is negative. Rule: in cos □ the □^2 term is −□^2/2!.',''],['#−\\frac{1}{2}#','#−\\frac{□^2}{2}#.',''],['#−\\frac{1}{6}#','6 is from sin. cos uses #□^2# over 2: −(x^3)^2/2 = −x^6/2. Rule: in cos □ the □^2 term is −□^2/2!.','']]}]},
{v:[
{see:'hcare',skill:['Product',''],en:'#x^2# number of #e^x cos x#',ko:'',ok:1,chk:()=>Math.abs((E(.001)*C(.001)-1.001)/1e-6)<.002,
 o:[['#−\\frac{1}{4}#','You multiplied the two x^2 numbers. Their product gives x^4, not x^2. Rule: add every pair of terms whose powers make 2.',''],['0','1/2 from e^x and −1/2 from cos cancel.',''],['1','Cos has a minus: 1/2 + (−1/2), not 1/2 + 1/2. Rule: add every pair of terms whose powers make 2.',''],['#\\frac{1}{2}#','You took only e^x. The 1 of e^x times −x^2/2 also makes x^2: 1/2 − 1/2 = 0. Rule: add every pair of terms whose powers make 2.','']]},
{see:'hcare',skill:['Product',''],en:'#x^2# number of #\\frac{e^x}{1 − x}#',ko:'',ok:3,chk:()=>near((E(.001)/.999-1-.002)/1e-6,2.5,.01),
 o:[['#\\frac{1}{2}#','That is e^x alone. Times 1 + x + x^2 adds two more pairs: 1 + 1 + 1/2 = 5/2. Rule: add every pair of terms whose powers make 2.',''],['#\\frac{3}{2}#','You missed a pair: x^2·1 gives 1, x·x gives 1, and 1·x^2/2 gives 0.5. Rule: add every pair of terms whose powers make 2.',''],['2','The pair from e^x, x^2/2, is missing: 1 + 1 + 0.5. Rule: add every pair of terms whose powers make 2.',''],['#\\frac{5}{2}#','1 + 1 + 1/2.','']]}]}]}
});
}
