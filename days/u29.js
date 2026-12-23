/* University prep day 29. How big is the error? Next-term bound and the Lagrange bound. */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), L=Math.log, E=Math.exp, S=Math.sin, C=Math.cos, R=Math.sqrt, A=Math.abs;
const fac=n=>n<2?1:n*fac(n-1);
const gfig=()=>plot({x:[0,2],y:[0,7],h:150,xt:[1,2],yt:[2,4,6],items:[['f',E,'red'],['f',x=>1+x,'blue'],['seg',1.5,2.5,1.5,E(1.5),'ink'],['t',1.68,3.5,'error']]});
const sfig=x=>plot({x:[0,3.2],y:[-.5,3.2],h:150,xt:[1,2,3],yt:[1,2,3],items:[['f',S,'red'],['f',t=>t,'blue'],['seg',x,S(x),x,x,'ink'],['dot',x,S(x)],['dot',x,x]]});

LESSON({id:'u29',min:40,
easy:{
goals:[['Say what the error is',''],['Bound it with the next term',''],['Use the bound with M','']],
idea:[
{id:'why',t:['How far off?',''],b:[{say:['A Taylor polynomial gives an estimate. An estimate is useless unless you know how far off it can be. Today you get a promise: "the error is at most this much".','']},{uses:[['Engineers','','A part must be right to 0.001 mm.',''],['Calculators','','They add terms until the error is invisible.',''],['Exams','','"Show the error is below 0.01."','']]}]},
{id:'book1',t:['Error and its bound',''],b:[{p:['**Error** = the size of (true value − estimate). We rarely know it exactly. We find a **bound**: a number the error cannot pass.','']},{p:['Why the next term is a guide: it is the biggest piece you left out, when the terms shrink fast.','']},{p:['Example: #sin x ≈ x# at 0.2. The next term is #\\frac{0.2^3}{6} = 0.00133#. True: #0.2 − sin 0.2 = 0.00133#.','']}]},
{id:'book2',t:['The bound with M',''],b:[{math:'\\t{error} <= \\frac{M |x − a|^{n+1}}{(n + 1)!}'},{p:['n is the degree you used, a the centre. **M** is a ceiling for the size of the (n+1)-th derivative between a and x.','']},{p:['It looks like the next term, but M stands for a derivative somewhere in between. Example: #e^{0.1} ≈ 1.1#, take #M = 2#: bound #\\frac{2 × 0.01}{2} = 0.01#. True error 0.0052.','']}]},
{id:'see',t:['Watch the gap grow',''],b:[{slide:{min:.4,max:3,step:.2,v:1,t:['x','']},live:x=>({fig:sfig(x),read:[['Gap','',r2(x-S(x),4)],['Bound x^3/6','',r2(x**3/6,4)]],say:['Red is sin x, blue is y = x. The true gap stays below the bound.','']})}]},
{id:'pickm',t:['Choosing M',''],b:[{table:[[['function',''],['M you may use','']],['#sin x#, #cos x#','1'],['#e^x#, x in [0, 0.5]','2'],['#e^x#, x in [0, 1]','3'],['#e^x#, x <= 0','1']]},{p:['M only has to be big enough, never exact. #e^1 = 2.718#, so 3 is safe.','']}]},
{id:'mist',t:['Two common mistakes',''],b:[{vs:[{t:['Same power',''],l:['P_1: \\frac{M x}{1!}']},{t:['One higher',''],l:['P_1: \\frac{M x^2}{2!}']}]},{vs:[{t:['M at centre',''],l:['e^x: M = e^0 = 1']},{t:['M on the way',''],l:['e^{0.5} < 2','M = 2']}]}]},
{id:'one',t:['Say it in one sentence',''],b:[{say:['**The error is at most M times the distance to the power n + 1, over (n + 1)!.**','']},{map:[['ulagr','Today: error bound',''],['utaylor','Taylor polynomial',''],['umacser','The four series',''],['ualt','Alternating series','']]}]}],
steps:[
{id:'ex1',t:['Sine with two terms',''],b:[{q:'sin 0.5 ≈ 0.5 − \\frac{0.5^3}{6}',walk:[['0.5 − 0.020833','The estimate is 0.479167.',''],['\\t{next} = \\frac{0.5^5}{120}','The first term left out.',''],['= 0.00026','Signs swap and terms shrink, so this bounds the error.',''],['sin 0.5 = 0.479426','The real gap 0.000259 is just inside.','']]}]},
{id:'ex2',t:['e with a ceiling M',''],b:[{q:'e^{0.5} ≈ 1 + 0.5 + 0.125',walk:[['= 1.625, n = 2','Degree 2 was used.',''],['M = 2','The third derivative is e^x, at most e^{0.5} ≈ 1.65.',''],['\\frac{2 · 0.5^3}{3!}','Power 3 and 3!, one above the degree.',''],['≈ 0.042','True error: 1.6487 − 1.625 = 0.024.','']]}]},
{id:'ex3',t:['How small must x be?',''],b:[{q:'sin x ≈ x, \\t{error} < 0.001',walk:[['\\frac{|x|^3}{6} < 0.001','The next term bounds the error.',''],['|x|^3 < 0.006','Multiplying by the positive number 6 keeps the inequality.',''],['|x| < 0.18','0.18^3 = 0.0058.',''],['\\t{about } 10°','0.18 radians: why sin x ≈ x works for small swings.','']]}]},
{id:'ex4',t:['How many terms?',''],b:[{q:'e, \\t{error} < 0.01',walk:[['\\t{bound} = \\frac{3}{(n + 1)!}','x = 1 and M = 3.',''],['n = 4: \\frac{3}{120} = 0.025','Still too big.',''],['n = 5: \\frac{3}{720} = 0.004','Small enough.',''],['n = 5','1 + 1 + ... + 1/120 = 2.7167.','']]}]}],
drill:[
{q:'cos 0.2 ≈ 1 − \\frac{0.2^2}{2}',ask:['Bound the error.',''],chk:()=>A(C(.2)-.98)<=.2**4/24,hint:['Next term is x^4/24.',''],
 steps:[['\\t{next} = \\frac{0.2^4}{24}','First term left out.',''],['= \\frac{0.0016}{24}','0.2^4 = 0.0016.',''],['≈ 0.000067','Cos terms swap signs and shrink.','']],
 help:[{say:['For a series with swapping signs and shrinking terms, the error is at most the first term you left out.',''],q:'cos 0.1 ≈ 1',
  steps:[['\\frac{0.1^2}{2} = 0.005','Next term.',''],['\\t{error} <= 0.005','Yours has one more term.','']],
  ck:{ask:['After 1 − x^2/2, which term of cos comes next?',''],q:'cos x',o:['\\frac{x^4}{24}','\\frac{x^3}{6}','\\frac{x^4}{4}'],why:['cos has even powers over factorials: 4! = 24. x^3/6 is from sin. x^4/4 forgot the factorial. Rule: cos x = 1 − x^2/2! + x^4/4! − ...','']}}]},
{q:'sin 0.1 ≈ 0.1',ask:['Bound the error.',''],chk:()=>A(S(.1)-.1)<=.001/6,hint:['The x^2 term of sin is 0.',''],
 steps:[['\\frac{|x|^3}{3!}','Next non-zero term.',''],['\\frac{0.001}{6}','0.1^3 = 0.001.',''],['≈ 0.000167','0.001 ÷ 6: the estimate 0.1 is off by less than this.','']],
 help:[{say:['The bound is the first term left out. For sin, after x comes #\\frac{x^3}{6}#.',''],q:'sin 0.3 ≈ 0.3',
  steps:[['\\frac{0.027}{6}','0.3^3 = 0.027 goes over 3! = 6.',''],['= 0.0045','Yours uses 0.1.','']],
  ck:{ask:['With the next term x^3/6, what is the bound for x = 1?',''],q:'\\frac{1^3}{6}',o:['\\frac{1}{6}','\\frac{1}{2}','\\frac{1}{3}'],why:['1 ÷ 6. 1/2 is 1/2!, the cos step. 1/3 divided by 3 only, but 3! = 3·2·1 = 6. Rule: divide by the factorial, 3! = 6.','']}}]},
{q:'e^{0.1} ≈ 1.1',ask:['Bound with M = 2.',''],chk:()=>A(E(.1)-1.1)<=2*.01/2,hint:['Degree 1, so power 2.',''],
 steps:[['\\frac{M x^{n+1}}{(n + 1)!}, n = 1','We used 1 + x.',''],['\\frac{2 · 0.01}{2}','0.1^2 = 0.01.',''],['= 0.01','True error 0.0052.','']],
 help:[{say:['Bound = M × distance^(n+1) ÷ (n+1)!. n is your degree. M is a ceiling for the next derivative.',''],q:'n = 1, x = 0.2, M = 2',
  steps:[['\\frac{2 · 0.04}{2}','Degree 1, so power 2 and 2!: 0.2^2 = 0.04.',''],['= 0.04','Yours uses 0.1.','']],
  ck:{ask:['If you used degree 2, which power goes in the bound?',''],q:'n = 2',o:['3','2','1'],why:['The first thing left out has power n + 1 = 3. 2 is already used. 1 is lower still and would give a much bigger number. Rule: degree n gives power n + 1.','']}}]},
{q:'ln 1.2 ≈ 0.2 − 0.02',ask:['Bound the error.',''],chk:()=>A(L(1.2)-.18)<=.008/3,hint:['Signs swap: next term.',''],
 steps:[['\\t{next} = \\frac{x^3}{3}','ln has plain bottoms.',''],['\\frac{0.008}{3}','0.2^3 = 0.008.',''],['≈ 0.0027','True error 0.0023.','']],
 help:[{say:['#ln(1 + x) = x − \\frac{x^2}{2} + \\frac{x^3}{3} − ...#. For small positive x the error is at most the next term.',''],q:'ln 1.1 ≈ 0.1',
  steps:[['\\frac{0.01}{2}','Next term.',''],['= 0.005','Yours used two terms.','']],
  ck:{ask:['In the ln series, what is under x^3?',''],q:'\\frac{x^3}{□}',o:['3','6','9'],why:['The ln series divides by the power: 3. 6 = 3! is the pattern of e^x and sin. 9 squared it. Rule: the ln series divides x^n by n.','']}}]}],
memo:{t:['Error bounds',''],cards:[[['Next-term bound?',''],['swapping signs, shrinking terms','']],[['General bound?',''],['#\\frac{M |x − a|^{n+1}}{(n + 1)!}#','']],[['M?',''],['ceiling of the next derivative','']],[['M for sin, cos?',''],['1','']]]},
mix:[
{v:[
{see:'book1',skill:['Next term',''],en:'#cos 0.3 ≈ 1#. The error is at most',ko:'',ok:1,sol:'0.09/2',chk:()=>A(C(.3)-1)<=.045,
 steps:[['\\frac{0.3^2}{2}','First term left out.',''],['0.045','True error 0.0447.','']],
 o:[['0.3','That is x itself. cos has no x term: cos 0.3 = 0.955, only 0.045 below 1. Rule: with swapping, shrinking terms, the error is at most the first term left out.',''],['0.045','The first term left out is x^2/2 = 0.09 ÷ 2.',''],['0.09','Divide by 2!: the term is x^2/2 = 0.045, and the true error is 0.0447. Rule: with swapping, shrinking terms, the error is at most the first term left out.',''],['0.0045','That is sin and x^3/6 = 0.0045, far below the true error 0.0447. For cos after 1 comes x^2/2. Rule: with swapping, shrinking terms, the error is at most the first term left out.','']]},
{see:'book1',skill:['Next term',''],en:'#\\frac{1}{1 + 0.1} ≈ 1 − 0.1#. The error is at most',ko:'',ok:3,sol:'0.01',chk:()=>A(1/1.1-.9)<=.01,
 steps:[['1 − x + x^2 − ...','Geometric with swapping signs.',''],['x^2 = 0.01','Next term.','']],
 o:[['0.1','That is the term you already used. The first left out is x^2 = 0.01. Rule: with swapping, shrinking terms, the error is at most the first term left out.',''],['0.005','No 2 here: the geometric series has no factorials. True error 0.0091 is above 0.005. Rule: with swapping, shrinking terms, the error is at most the first term left out.',''],['0.001','That is x^3, two steps on. True error is 0.0091. Rule: with swapping, shrinking terms, the error is at most the first term left out.',''],['0.01','Geometric 1 − x + x^2 − ...: after 1 − x the next term is x^2 = 0.01.','']]}],
help:[{say:['Write the next term of the series, the first one you did not use, and put your x in.',''],q:'sin 0.2 ≈ 0.2',
  steps:[['\\frac{0.2^3}{6}','Next term.',''],['≈ 0.0013','Find yours the same way.','']],
  ck:{ask:['e^x ≈ 1. Which term is next?',''],q:'e^x = 1 + □',o:['x','\\frac{x^2}{2}','1'],why:['1 + x + x^2/2: after 1 comes x. x^2/2 skips one. The 1 is already used. Rule: the next term is the first one not used.','']}}]},
{v:[
{see:'book2',skill:['Choose M',''],en:'To bound the error for #e^x# on [0, 1], a safe M is',ko:'',ok:2,sol:'e < 3',chk:()=>E(1)<3&&E(1)>2,
 steps:[['e^x <= e^1 ≈ 2.72','It is biggest at the right end.',''],['M = 3','M only has to be a ceiling, and 3 is above e ≈ 2.72.','']],
 o:[['1','1 is e^0, the smallest value. At x = 1 the derivative is 2.72, above it. Rule: M is a ceiling of the derivative on the whole interval.',''],['2','e^1 = 2.718 passes 2, so 2 is not a ceiling here. Rule: M is a ceiling of the derivative on the whole interval.',''],['3','3 is above e ≈ 2.72, the biggest value of e^x on [0, 1].',''],['0.5','0.5 is a middle x. M caps the derivative e^x, which reaches 2.72 on [0, 1], so M = 3. Rule: M is a ceiling of the derivative on the whole interval.','']]},
{see:'book2',skill:['Choose M',''],en:'For #sin(2x)#, a safe M for the third derivative is',ko:'',ok:0,sol:'2³ = 8',chk:()=>A(-8*C(2*.3))<=8&&A(-8*C(0))===8,
 steps:[['−8 cos 2x','Chain rule gives 2 each time.',''],['M = 8','Cos is at most 1 in size.','']],
 o:[['8','2^3, times at most 1.',''],['1','That is for sin x. The chain rule brings out 2 at each of three derivatives: (sin 2x)‴ = −8 cos 2x, size 8 at 0. Rule: each derivative of sin(kx) brings out k; sin and cos are at most 1.',''],['2','Only one factor of 2. Three derivatives give 2·2·2 = 8. Rule: each derivative of sin(kx) brings out k; sin and cos are at most 1.',''],['6','You did 2 × 3. The factors multiply each time: 2 × 2 × 2. Rule: each derivative of sin(kx) brings out k; sin and cos are at most 1.','']]}],
help:[{say:['Find the (n+1)-th derivative, then ask how big it can get on the whole interval from a to x.',''],q:'f = cos x, any x',
  steps:[['\\t{derivatives are } ±sin, ±cos','All at most 1.',''],['M = 1','Now yours.','']],
  ck:{ask:['e^x is increasing. On [0, 2] it is biggest at',''],q:'e^x, 0 <= x <= 2',o:['x = 2','x = 0','x = 1'],why:['An increasing function peaks at the right end: e^2 = 7.39. At 0 it is only 1, at 1 it is 2.72. Rule: an increasing function is biggest at the right end.','']}}]}],
test:[
{v:[
{see:'book1',skill:['Error',''],en:'True 2.718, estimate 2.7. The error is',ko:'',ok:0,chk:()=>near(2.718-2.7,.018),
 o:[['0.018','2.718 − 2.7.',''],['0.18','Line up the places: 2.718 − 2.700 = 0.018, not 0.18. Rule: error = |true − estimate|.',''],['5.418','You added 2.718 + 2.7. Error is how far apart they are: 2.718 − 2.7 = 0.018. Rule: error = |true − estimate|.',''],['2.7','That is the estimate. The error is how far it is from 2.718. Rule: error = |true − estimate|.','']]},
{see:'book1',skill:['Error',''],en:'A bound of 0.01 means the error is',ko:'',ok:2,chk:()=>A(E(.1)-1.1)<=.01&&A(E(.1)-1.1)!==.01,
 o:[[['exactly 0.01',''],'A bound is a ceiling. For e^{0.1} ≈ 1.1 the bound is 0.01, the true error 0.0052. Rule: a bound is a ceiling: error ≤ bound.',''],[['at least 0.01',''],'It is the other way: the error cannot pass 0.01. Rule: a bound is a ceiling: error ≤ bound.',''],[['at most 0.01',''],'A bound is a ceiling: the error is never more than it.',''],[['about 0.01',''],'It need not be near: sin 0.1 ≈ 0.1 has true error 0.00017, far below a safe bound of 0.01. A bound only says not larger. Rule: a bound is a ceiling: error ≤ bound.','']]}]},
{v:[
{see:'book2',skill:['Formula',''],en:'Degree 3 was used. The bound has',ko:'',ok:1,chk:()=>fac(4)===24,
 o:[['#x^3 over 3!#','x^3/3! is already in #P_3#. With f = e^x at 0.1 the first thing missing is 0.0001/24, the x^4 term. Rule: degree n gives power n + 1 over (n + 1)!.',''],['#x^4 over 4!#','Degree 3 was used, so the bound has power n + 1 = 4 over 4!.',''],['#x^4 over 3!#','The factorial goes up too: (n + 1)! = 4! = 24. Rule: degree n gives power n + 1 over (n + 1)!.',''],['#x^5 over 5!#','Only one above the degree, not two. 4 is the next after 3. Rule: degree n gives power n + 1 over (n + 1)!.','']]},
{see:'book2',skill:['Formula',''],en:'#n = 2, M = 6, x = 0.1#. The bound is',ko:'',ok:3,chk:()=>near(6*.001/6,.001),
 o:[['0.03','You used power 2 and 2!: 6 × 0.01/2. Go to n + 1 = 3. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.006','You did not divide by 3! = 6. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.002','You divided by 3. 3! = 3·2·1 = 6. Rule: bound = M h^(n+1) ÷ (n + 1)!.',''],['0.001','6 × 0.001 ÷ 6.','']]}]},
{v:[
{see:'pickm',skill:['M',''],en:'For #cos x#, every derivative has size at most',ko:'',ok:2,chk:()=>A(S(1.2))<=1&&A(C(0))===1,
 o:[['0','Then cos would be a constant. At x = 0 cos is 1. Rule: derivatives of sin and cos have size at most 1.',''],['π','π is where x can be, not the height: cos 0 = 1, never 3.14. sin and cos stay between −1 and 1. Rule: derivatives of sin and cos have size at most 1.',''],['1','Sin and cos stay in [−1, 1].',''],['#\\frac{1}{2}#','At 0, cos = 1, which is above one half. Rule: derivatives of sin and cos have size at most 1.','']]},
{see:'pickm',skill:['M',''],en:'For #e^x# on [−1, 0], M can be',ko:'',ok:0,chk:()=>E(-1)<1&&E(0)===1,
 o:[['1','Biggest at x = 0.',''],['#e^{−1}#','That is the smallest value, 0.37. At x = 0 the derivative is 1, above it. Rule: M is the largest size of the derivative on the interval.',''],['0','e^x is always positive, so 0 is not a ceiling: e^0 = 1 is above it. Rule: M is the largest size of the derivative on the interval.',''],['−1','−1 is an end of x, not a ceiling. e^x lies between 0.37 and 1 there, so M = 1. Rule: M is the largest size of the derivative on the interval.','']]}]},
{v:[
{see:'mist',skill:['Small x',''],en:'When x goes from 0.2 to 0.1, the bound #\\frac{x^3}{6}# becomes',ko:'',ok:3,chk:()=>near((.1**3/6)/(.2**3/6),1/8),
 o:[[['half',''],'The power is 3: (1/2)^3 = 1/8. From 0.00133 to 0.00017. Rule: halving x divides x^k by 2^k.',''],[['a quarter',''],'That is for x^2. With x^3 you halve three times: 0.00133 becomes 0.00017, not 0.00033. Rule: halving x divides x^k by 2^k.',''],[['a sixth',''],'6 is the factorial and stays. The change comes from x^3: 0.008 becomes 0.001, an eighth. Rule: halving x divides x^k by 2^k.',''],[['an eighth',''],'(0.1 ÷ 0.2)^3 = (1/2)^3 = 1/8.','']]},
{see:'mist',skill:['More terms',''],en:'Which lowers the error of #e^{0.5}# most?',ko:'',ok:1,chk:()=>.5**5/120<.5**2/2/100,
 o:[[['use degree 1',''],'Fewer terms means a bigger error: degree 1 misses 0.15. Rule: more terms lower the error; a bigger M only loosens the promise.',''],[['use degree 4',''],'Degree 4 leaves only 0.5^5/120 ≈ 0.0003: more terms, smaller error.',''],[['use M = 10',''],'The estimate does not change, so the error does not either. M = 10 only raises the promise from 0.04 to 0.21. Rule: more terms lower the error; a bigger M only loosens the promise.',''],[['use x = 1',''],'x = 1 estimates e, not e^{0.5}. Its #P_2# error is 0.22, against 0.024 at x = 0.5. Rule: more terms lower the error; a bigger M only loosens the promise.','']]}]}]},

hard:{
goals:[['State the Lagrange remainder',''],['Choose M and the number of terms',''],['Prove a series equals its function','']],
idea:[
{id:'hstate',t:['The theorem',''],easy:'book2',b:[{say:['If f has n + 1 derivatives on an interval around a, then for each x there is c between a and x with #f(x) = P_n(x) + R_n(x)#.','']},{math:'R_n = \\frac{f^{(n+1)}(c)}{(n + 1)!} (x − a)^{n+1}'},{p:['So if #|f^{(n+1)}| <= M# between a and x, then #|R_n| <= \\frac{M |x − a|^{n+1}}{(n + 1)!}#.','']}]},
{id:'hwhy',t:['Why it is true',''],b:[{p:['With n = 0 it says #f(x) = f(a) + f′(c)(x − a)#. That is the mean value theorem.','']},{fig:gfig},{p:['For higher n, apply Rolle repeatedly to f minus #P_n# minus a multiple of #(x − a)^{n+1}#. The point c is unknown, which is why we bound.','']}]},
{id:'htwo',t:['Two bounds, two conditions',''],easy:'book1',b:[{table:[[['bound',''],['needs',''],['size','']],[['next term',''],['signs swap, sizes fall to 0',''],['#b_{n+1}#','']],[['Lagrange',''],['n + 1 derivatives',''],['#\\frac{M h^{n+1}}{(n+1)!}#','']]]},{p:['All-positive series such as #e^x# with x > 0: the next term is **not** a bound, the tail is larger than it.','']}]},
{id:'hcare',t:['Traps',''],b:[{vs:[{t:['Next term, all +',''],l:['e − P_2 <= \\frac{1}{6}','\\t{false: 0.22}']},{t:['Lagrange',''],l:['e − P_2 <= \\frac{3}{6}']}]},{p:['A smooth function need not equal its Taylor series: #e^{−1/x^2}# (value 0 at 0) has every derivative 0 there, so the series is 0.','']}]}],
steps:[
{id:'hx1',t:['e to three places',''],b:[{q:'e, |error| < 0.001',walk:[['|R_n| <= \\frac{3}{(n + 1)!}','f = e^x, x = 1, M = 3 since e^c < 3.',''],['n = 5: \\frac{3}{720} = 0.0042','0.0042 is still above the target 0.001.',''],['n = 6: \\frac{3}{5040} = 0.0006','0.0006 is below the target 0.001, so stop.',''],['P_6(1) = 2.71806','True e = 2.71828: error 0.00023.','']]}]},
{id:'hx2',t:['A whole interval',''],b:[{q:'sin x ≈ x − \\frac{x^3}{6}, |x| <= 0.5',walk:[['P_3 = P_4','The x^4 term of sin is 0, so use n = 4.',''],['|R_4| <= \\frac{|x|^5}{120}','The fifth derivative is cos, so M = 1.',''],['<= \\frac{0.5^5}{120}','Worst x in the interval is the end.',''],['≈ 0.00026','Holds for every x in it.','']]}]},
{id:'hx3',t:['The series equals e^x',''],b:[{q:'\\lim_{n→∞} R_n(x) = 0',walk:[['|R_n| <= \\frac{e^{|x|} |x|^{n+1}}{(n + 1)!}','On the interval, e^c <= e^{|x|}.',''],['e^{|x|} \\t{ is fixed}','x is fixed while n grows.',''],['\\frac{|x|^{n+1}}{(n + 1)!} → 0','Each new factor |x|/(n + 1) is eventually below 1/2.',''],['e^x = Σ \\frac{x^n}{n!}','For every real x.','']]}]}],
drill:[
{q:'\\sqrt{1.1} ≈ 1.05',ask:['Bound the error.',''],chk:()=>A(R(1.1)-1.05)<=.00125,hint:['f″ = −(1/4)(1+x)^{−3/2}.',''],
 steps:[['f″ = −\\frac{1}{4}(1 + x)^{−3/2}','Power rule twice.',''],['M = \\frac{1}{4}','Biggest at x = 0.',''],['\\frac{M · 0.01}{2} = 0.00125','Degree 1 leaves power 2 and 2!, with distance 0.1.','']],
 help:[{say:['Find the second derivative, take its biggest size between the centre and x, then use #\\frac{M h^2}{2}#.',''],q:'f = x^2, h = 0.1',
  steps:[['M = 2','f″ = 2.',''],['\\frac{2 · 0.01}{2} = 0.01','Yours has a root.','']],
  ck:{ask:['Where is (1 + x)^{−3/2} biggest on [0, 0.1]?',''],q:'(1 + x)^{−3/2}',o:['x = 0','x = 0.1','x = 0.05'],why:['A negative power falls as the base grows: at 0 it is 1, at 0.1 about 0.87. The right end is the smallest, the middle is in between. Rule: a negative power is biggest where the base is smallest.','']}}]},
{q:'cos x ≈ 1 − \\frac{x^2}{2}',ask:['For |x| ≤ 0.2, bound the error.',''],chk:()=>A(C(.2)-.98)<=.2**4/24,hint:['#P_2 = P_3#.',''],
 steps:[['n = 3 \\t{ since } P_2 = P_3','The x^3 term is 0.',''],['M = 1','Fourth derivative is cos.',''],['\\frac{0.2^4}{24} ≈ 0.000067','Worst x is the end.','']],
 help:[{say:['When the next odd power has coefficient 0, you may count it as used, which gives a sharper bound.',''],q:'sin x ≈ x',
  steps:[['P_1 = P_2','x^2 term is 0.',''],['\\frac{|x|^3}{6}','Yours is cos.','']],
  ck:{ask:['Which derivative bounds the error when n = 3?',''],q:'n = 3',o:['4th','3rd','2nd'],why:['The formula uses f^{(n+1)}. The 3rd is inside #P_3# already, and so is the 2nd. Rule: degree n uses the (n + 1)-th derivative.','']}}]},
{q:'arctan 1 = Σ \\frac{(−1)^n}{2n + 1}',ask:['Terms for error < 0.01?',''],chk:()=>{let s=0;for(let n=0;n<50;n++)s+=(-1)**n/(2*n+1);return A(s-Math.PI/4)<.01&&1/101<.01&&1/99>.01},hint:['Next term 1/(2N+1).',''],
 steps:[['b = \\frac{1}{2N + 1} < 0.01','After N terms (n = 0 to N − 1).',''],['2N + 1 > 100','Taking reciprocals of positive numbers reverses the inequality.',''],['N = 50','N = 50 gives next term 1/101, the first below 0.01.','']],
 help:[{say:['Alternating bound: the error is at most the first term left out. Solve for how many terms make it small enough.',''],q:'\\frac{1}{2N + 1} < 0.1',
  steps:[['2N + 1 > 10','Flip both sides: for positive numbers the inequality reverses.',''],['N = 5','Yours is 0.01.','']],
  ck:{ask:['Using terms n = 0, 1, 2, the first left out is',''],q:'\\frac{1}{2n + 1}',o:['\\frac{1}{7}','\\frac{1}{5}','\\frac{1}{3}'],why:['n = 3 gives 1/7. 1/5 (n = 2) is already used, and 1/3 (n = 1) too. Rule: the first term left out is the next n.','']}}]}],
teach:[
['What does the Lagrange remainder say?','','"The error is the next Taylor term with the derivative taken at some c between a and x." We bound that derivative by M. Trap: putting c = a without reason.',''],
['Which bound should I use?','','"Swapping and shrinking: next term. Otherwise Lagrange." For e at x = 1 the next term 1/6 after #P_2# is smaller than the true error 0.22. Trap: next term for positive series.',''],
['How do you choose M?','','"Any ceiling of the next derivative on the whole interval from a to x." 3 for e^x up to 1. Trap: taking the value at the centre, which may be the smallest.',''],
['How do you know the series equals the function?','','"Show the remainder tends to 0." For sin it is at most |x|^(n+1)/(n+1)!. Trap: e^(−1/x^2), whose series is 0 although the function is not.','']],
mix:[
{v:[
{see:'hstate',skill:['Bound',''],en:'#P_3# of #e^x# at #x = 0.5#. With M = 2 the bound is',ko:'',ok:0,sol:'2 · 0.5⁴ / 24',chk:()=>A(E(.5)-(1+.5+.125+.5**3/6))<=2*.0625/24,
 steps:[['\\frac{2 · 0.5^4}{4!}','Power and factorial n + 1 = 4.',''],['≈ 0.0052','True 0.0029.','']],
 o:[['0.0052','2 × 0.0625 ÷ 24.',''],['0.042','That uses power 3 and 3!, the degree 2 bound: 2 × 0.125 ÷ 6 = 0.042. Rule: bound = M h^(n+1) ÷ (n + 1)!, M a true ceiling.',''],['0.031','You divided by 4, not 4! = 24. Rule: bound = M h^(n+1) ÷ (n + 1)!, M a true ceiling.',''],['0.0026','That is M = 1, but e^c reaches 1.65 here, so 1 is not a ceiling. Rule: bound = M h^(n+1) ÷ (n + 1)!, M a true ceiling.','']]},
{see:'hstate',skill:['Bound',''],en:'#P_1# of #ln x# at 1, #x = 1.1#. The bound is',ko:'',ok:2,sol:'M = 1',chk:()=>A(L(1.1)-.1)<=.005,
 steps:[['f″ = −\\frac{1}{x^2}','Size at most 1 on [1, 1.1].',''],['\\frac{1 · 0.01}{2} = 0.005','True 0.0047.','']],
 o:[['0.01','You forgot to divide by 2!: 0.01 ÷ 2 = 0.005. Rule: bound = M h^(n+1) ÷ (n + 1)!, with h = |x − a|.',''],['0.605','You put x = 1.1 as the distance. It is x − a = 0.1. Rule: bound = M h^(n+1) ÷ (n + 1)!, with h = |x − a|.',''],['0.005','1 × 0.1^2 ÷ 2! = 0.005, with M = 1 since |−1/x^2| ≤ 1 on [1, 1.1].',''],['0.0041','You took M at x = 1.1, the smallest size 0.83. M must be the biggest, at x = 1. Rule: bound = M h^(n+1) ÷ (n + 1)!, with h = |x − a|.','']]}],
help:[{say:['Bound = #\\frac{M h^{n+1}}{(n + 1)!}# with h = |x − a| and M a ceiling of the next derivative.',''],q:'n = 1, M = 1, h = 0.2',
  steps:[['\\frac{0.04}{2} = 0.02','Put M = 1, h = 0.2 and n + 1 = 2 into the formula.',''],['\\t{same plan}','Do the same with your n, M and h.','']],
  ck:{ask:['For centre a = 1 and x = 1.3, h is',''],q:'h = |x − a|',o:['0.3','1.3','2.3'],why:['1.3 − 1 = 0.3. 1.3 is x itself, the distance from 0. 2.3 added instead of subtracting. Rule: h = |x − a|.','']}}]},
{v:[
{see:'htwo',skill:['Which bound',''],en:'The next-term bound is valid for',ko:'',ok:3,sol:'alternating, shrinking',chk:()=>A(E(-1)-(1-1+.5))<=1/6,
 steps:[['e^{−1}: \\t{signs swap, sizes fall}','Both conditions.','']],
 o:[['#e^1# series','All terms positive: the tail after #P_2# is 0.218, above the next term 0.167. Rule: next-term bound only when signs swap and sizes fall to 0.',''],['#Σ \\frac{1}{n^2}#','All positive: after 10 terms the tail is about 0.095, far above 1/121. Rule: next-term bound only when signs swap and sizes fall to 0.',''],['#ln 3# at x = 2','The series does not even converge at x = 2: terms grow. Rule: next-term bound only when signs swap and sizes fall to 0.',''],['#e^{−1}# series','Alternating and shrinking.','']]},
{see:'htwo',skill:['Which bound',''],en:'The tail #e − P_2(1)# is',ko:'',ok:1,sol:'0.218 > 1/6',chk:()=>E(1)-2.5>1/6&&E(1)-2.5<3/6,
 steps:[['2.718 − 2.5 = 0.218','Compare with 1/6 = 0.167.','']],
 o:[[['at most 1/6',''],'1/6 is only the first missing term. All later ones are positive too: true tail 0.218. Rule: for all-positive terms the tail is more than the next term.',''],[['between 1/6 and 1/2',''],'Above the next term, below Lagrange 3/6.',''],[['exactly 1/6',''],'1/24, 1/120 and so on are also missing. Rule: for all-positive terms the tail is more than the next term.',''],[['negative',''],'Every missing term is positive, so #P_2# is below e: 2.718 − 2.5 = +0.218. Rule: for all-positive terms the tail is more than the next term.','']]}],
help:[{say:['Check: do the signs swap, and do the sizes fall to 0? Only then is the next term a ceiling.',''],q:'1 − \\frac{1}{3} + \\frac{1}{5}',
  steps:[['\\t{swap, fall}','Signs swap, and sizes 1, 1/3, 1/5 fall to 0.',''],['\\t{next term works}','Check yours.','']],
  ck:{ask:['1 + 1/2 + 1/4 + ... After two terms the tail is',''],q:'Σ (\\frac{1}{2})^n',o:['\\frac{1}{2}','\\frac{1}{4}','0'],why:['Total 2 minus 1.5 leaves 0.5. 1/4 is only the next term; 1/8 and more follow. The tail is not 0. Rule: tail = total − partial sum.','']}}]},
{v:[
{see:'hwhy',skill:['Theorem',''],en:'The case n = 0 of Taylor theorem is',ko:'',ok:2,sol:'mean value theorem',chk:()=>near((4-1)/(2-1),2*1.5),
 steps:[['f(x) − f(a) = f′(c)(x − a)','Mean value theorem.','']],
 o:[[['the chain rule',''],'The chain rule gives (x^2)′ type results. n = 0 says 4 − 0 = f′(c) · 2 for x^2: that is a claim about a point c, the MVT. Rule: n = 0 gives f(x) = f(a) + f′(c)(x − a), the MVT.',''],[['the IVT',''],'IVT finds a point where f takes a value. For x^2 on [0, 2] we need slope f′(c) = 2, at c = 1: that is the MVT. Rule: n = 0 gives f(x) = f(a) + f′(c)(x − a), the MVT.',''],[['the mean value theorem',''],'One derivative at some c.',''],[['the power rule',''],'The power rule only says (x^2)′ = 2x. It does not promise a c with 4 = 2c · 2. Rule: n = 0 gives f(x) = f(a) + f′(c)(x − a), the MVT.','']]},
{see:'hwhy',skill:['Point c',''],en:'#f = x^2#, a = 0, x = 2, n = 0. Then c is',ko:'',ok:0,sol:'4 = 2c · 2',chk:()=>2*1*2===4,
 steps:[['4 = 0 + 2c · 2','f′ = 2x.',''],['c = 1','Between 0 and 2.','']],
 o:[['1','4 = 4c.',''],['0','At c = 0 the slope is 0, giving 0, not f(2) = 4. Rule: solve f(x) − f(a) = f′(c)(x − a) for c.',''],['2','Slope 4 times 2 gives 8, not 4. Rule: solve f(x) − f(a) = f′(c)(x − a) for c.',''],['4','4 is f(2). c = 4 would give slope 8 and 8 × 2 = 16, not 4. c lies between 0 and 2. Rule: solve f(x) − f(a) = f′(c)(x − a) for c.','']]}],
help:[{say:['Mean value theorem: #f(x) = f(a) + f′(c)(x − a)# for some c strictly between a and x.',''],q:'f = x^2, a = 0, x = 4',
  steps:[['16 = 2c · 4','f′ = 2x.',''],['c = 2','Yours ends at 2.','']],
  ck:{ask:['With f = x^2, the slope f′(c) is',''],q:'f′(c)',o:['2c','c^2','2'],why:['Power rule: 2x at c. At c = 3 it is 6; c^2 = 9 is the value of f, and 2 is the second derivative. Rule: put c into f′(x) = 2x.','']}}]}],
test:[
{v:[
{see:'hstate',skill:['Statement',''],en:'In the Lagrange remainder, c is',ko:'',ok:1,chk:()=>near((4-0)/2,2*1),
 o:[[['the centre a',''],'With c = a, e − #P_1(1)# would be 1/2. The real gap is 0.718, so c is not a. Rule: c is an unknown point between a and x.',''],[['between a and x',''],'c is some unknown point strictly between a and x.',''],[['any number',''],'For x^2 from 0 to 2 with n = 0, only c = 1 gives 4 = 2c · 2. c = 5 would give 20. Rule: c is an unknown point between a and x.',''],[['the point x',''],'c is inside the interval. For x^2 from 0 to 2 it is 1, not 2. Rule: c is an unknown point between a and x.','']]},
{see:'hstate',skill:['Statement',''],en:'#|R_n| <= \\frac{M h^{n+1}}{(n + 1)!}# needs M to bound',ko:'',ok:3,chk:()=>E(0)<E(1),
 o:[[['f itself',''],'The formula uses the (n+1)-th derivative, not f: for sin(2x), f stays within 1 but f‴ reaches 8. Rule: M caps the (n + 1)-th derivative on the whole interval.',''],[['f^{(n)}',''],'One too low. For n = 1 and f = x^2 at 0, f′(0) = 0 would give bound 0, but the error at x = 1 is 1: we need f″ = 2. Rule: M caps the (n + 1)-th derivative on the whole interval.',''],[['f^{(n+1)} at a only',''],'c can be anywhere on the way. For e^x from 0 to 1, the value at a is 1 but e^c reaches 2.72. Rule: M caps the (n + 1)-th derivative on the whole interval.',''],[['f^{(n+1)} on [a, x]',''],'c can be anywhere on [a, x], so M must cap the derivative on all of it.','']]}]},
{v:[
{see:'htwo',skill:['Count',''],en:'#1 − 1/2 + 1/3 − ...#: fewest terms for bound < 0.1',ko:'',ok:2,chk:()=>1/11<.1&&!(1/10<.1),
 o:[['9','Then the next term is 1/10 = 0.1, not strictly below. Rule: stop at the first N whose next term is below the target.',''],['100','100 terms work but are far from the fewest: after 10 terms the next term is already 1/11 = 0.09. Rule: stop at the first N whose next term is below the target.',''],['10','Next term 1/11.',''],['5','Next term 1/6 = 0.17, too big. Rule: stop at the first N whose next term is below the target.','']]},
{see:'htwo',skill:['Count',''],en:'#Σ (−1)^n / n^2#: fewest terms for bound < 0.01',ko:'',ok:0,chk:()=>1/121<.01&&!(1/100<.01),
 o:[['10','Next term 1/121.',''],['9','Next term 1/100 = 0.01, not strictly below. Rule: stop at the first N whose next term is below the target.',''],['100','That is for sizes 1/n. Here sizes are 1/n^2: after 10 terms the next is 1/121 = 0.008, already below 0.01. Rule: stop at the first N whose next term is below the target.',''],['4','Next term 1/25 = 0.04. Rule: stop at the first N whose next term is below the target.','']]}]},
{v:[
{see:'hcare',skill:['Traps',''],en:'#e^{−1/x^2}# (0 at 0): its Maclaurin series',ko:'',ok:1,chk:()=>E(-1)>.3&&E(-1/.01)<1e-40,
 o:[[['equals f everywhere',''],'The series is 0, but f(1) = 0.37. Rule: a smooth function can differ from its own series.',''],[['is 0, not equal to f',''],'Every derivative at 0 is 0, so the series is 0, but f(1) = 0.37.',''],[['diverges',''],'A series of zeros converges to 0. Rule: a smooth function can differ from its own series.',''],[['does not exist',''],'All derivatives at 0 exist and are 0, so it does exist. Rule: a smooth function can differ from its own series.','']]},
{see:'hcare',skill:['Traps',''],en:'A series converges at x. Does it equal f(x)?',ko:'',ok:3,chk:()=>E(-1/1)!==0,
 o:[[['yes, always',''],'e^{−1/x^2} has a series that converges to 0 everywhere, but f(1) = 0.37. Rule: series = f exactly when the remainder tends to 0.',''],[['yes, if smooth',''],'Smooth is not enough: e^{−1/x^2} is smooth, its series gives 0 at x = 1, but f(1) = 0.37. Rule: series = f exactly when the remainder tends to 0.',''],[['never',''],'For e^x, sin and cos it does equal, because the remainder tends to 0: 1 + 0.1 + 0.005 + ... gives e^{0.1} = 1.10517. Rule: series = f exactly when the remainder tends to 0.',''],[['only if #R_n# → 0',''],'f equals its series exactly when f − #P_n# → 0.','']]}]}]}
});
}
