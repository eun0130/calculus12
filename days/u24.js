/* University prep day 24. Ratio and alternating tests, absolute and conditional convergence. */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), L=Math.log, E=Math.E;
const sum=(f,N=200,s=1)=>{let t=0;for(let n=s;n<=N;n++)t+=f(n);return t};
const fac=n=>n<2?1:n*fac(n-1), alt=n=>n%2?1:-1;
/* |a_{n+1} / a_n| far out */
const ratio=(a,n=60)=>Math.abs(a(n+1)/a(n));
const zig=(N=10)=>plot({x:[0,11],y:[0,1.2],h:150,xt:[1,5,10],yt:[.5,1],items:[['h',L(2),'blue'],...[1,2,3,4,5,6,7,8,9,10].slice(0,N).map(n=>['dot',n,sum(k=>alt(k)/k,n)])]});

LESSON({id:'u24',min:40,
easy:{
goals:[['Use the ratio test',''],['Test a series with swapping signs',''],['Know when a test says nothing','']],
idea:[
{id:'why',t:['Two more tools',''],b:[{say:['Series with factorials or swapping signs are hard to compare. Two tests handle them. One asks how each term compares with the one before. One uses the signs.','']},{uses:[['Calculators','','sin and cos are summed with swapping signs.',''],['Money','','Payments that shrink by a factor.',''],['Next','','Power series need the ratio test.','']]}]},
{id:'book1',t:['The ratio test',''],b:[{p:['Divide the next term by this one and take the size: #L = \\lim_{n→∞} |\\frac{a_{n+1}}{a_n}|#.','']},{p:['**L < 1**: converges. **L > 1**: diverges. **L = 1**: no answer.','']},{p:['Why: far out it acts like a geometric series with ratio L. Example: #\\frac{n}{2^n}# has ratio #\\frac{n + 1}{2n} → \\frac{1}{2}#, so it converges.','']}]},
{id:'book2',t:['Swapping signs',''],b:[{p:['#1 − \\frac{1}{2} + \\frac{1}{3} − \\frac{1}{4} + ...# is **alternating**. If the sizes #b_n# never grow and go to 0, it converges.','']},{p:['Why: go up 1, back 1/2, up 1/3, back 1/4. Each step is smaller, so the totals squeeze together: 1, 0.5, 0.83, 0.58, ...','']},{p:['Without the signs it is harmonic, which diverges.','']}]},
{id:'see',t:['Watch it zigzag',''],b:[{slide:{min:1,max:10,step:1,v:4,t:['Terms added','']},live:N=>({fig:zig(N),read:[['Total','',r2(sum(k=>alt(k)/k,N),3)]],say:['The totals jump above and below the dashed line, closer each time. The line is ln 2, about 0.693.','']})}]},
{id:'mist',t:['Two common mistakes',''],b:[{vs:[{t:['L = 1 means yes',''],l:['Σ \\frac{1}{n}: L = 1','\\t{converges}']},{t:['No answer',''],l:['\\t{use another test}','\\t{here: diverges}']}]},{vs:[{t:['Signs are enough',''],l:['1 − 1 + 1 − ...','\\t{converges}']},{t:['Sizes must → 0',''],l:['b_n = 1','\\t{diverges}']}]}]},
{id:'one',t:['Say it in one sentence',''],b:[{say:['**Ratio below 1, or swapping signs with sizes shrinking to 0, gives a finite sum.**','']},{map:[['uratio','Today: ratio test',''],['ualt','Alternating series test',''],['uabs','Absolute convergence',''],['ugeo','Geometric series','']]}]}],
steps:[
{id:'ex1',t:['A power on the bottom',''],b:[{q:'Σ \\frac{n}{3^n}',walk:[['a_{n+1} = \\frac{n + 1}{3^{n+1}}','Put n + 1 everywhere.',''],['\\frac{a_{n+1}}{a_n} = \\frac{n + 1}{3n}','One 3 is left on the bottom.',''],['→ \\frac{1}{3}','(1 + 1/n) over 3.',''],['L < 1: \\t{converges}','Acts like thirds.','']]}]},
{id:'ex2',t:['A factorial',''],b:[{q:'Σ \\frac{2^n}{n!}',walk:[['n! = n(n − 1) ... 1','For example 4! = 24.',''],['\\frac{(n + 1)!}{n!} = n + 1','Everything else cancels.',''],['\\frac{a_{n+1}}{a_n} = \\frac{2}{n + 1}','One extra 2 on top.',''],['→ 0: \\t{converges}','0 is below 1.','']]}]},
{id:'ex3',t:['Alternating',''],b:[{q:'Σ \\frac{(−1)^{n+1}}{n^2}',walk:[['1 − \\frac{1}{4} + \\frac{1}{9} − ...','Signs swap.',''],['b_n = \\frac{1}{n^2}','The sizes.',''],['\\t{shrinking, → 0}','Both conditions hold.',''],['\\t{converges}','By the alternating test.','']]}]},
{id:'ex4',t:['When the ratio is silent',''],b:[{q:'Σ \\frac{1}{n^2}',walk:[['\\frac{a_{n+1}}{a_n} = \\frac{n^2}{(n + 1)^2}','Flip and multiply.',''],['→ 1','No answer from this test.',''],['p = 2 > 1','Use the p-series rule.',''],['\\t{converges}','While 1/n, also L = 1, diverges.','']]}]}],
drill:[
{q:'Σ \\frac{5^n}{n!}',chk:()=>ratio(n=>5**n/fac(n))<.1,hint:['(n + 1)! = (n + 1) × n!',''],
 steps:[['\\frac{a_{n+1}}{a_n} = \\frac{5}{n + 1}','Cancel.',''],['→ 0','Below 1.',''],['\\t{converges}','Ratio test.','']],
 help:[{say:['Ratio test: divide the next term by this term, let n grow. Below 1 converges. n! means 1 × 2 × ... × n.',''],q:'Σ \\frac{1}{n!}',
  steps:[['\\frac{n!}{(n + 1)!} = \\frac{1}{n + 1}','Divide.',''],['→ 0','Yours has 5 to the n too.','']],
  ck:{ask:['What is (n + 1)! divided by n!?',''],q:'\\frac{(n + 1)!}{n!}',o:['n + 1','1','n'],why:['4!/3! = 24/6 = 4, which is n + 1 for n = 3. 1 cancels the factorials as if equal, but 24 is not 6. n would give 3, not 4. Rule: (n + 1)! = (n + 1) × n!.','']}}]},
{q:'Σ \\frac{n^2}{3^n}',chk:()=>near(ratio(n=>n*n/3**n,500),1/3,.01),hint:['(n + 1)² over n² tends to 1.',''],
 steps:[['\\frac{(n + 1)^2}{3 n^2}','Divide.',''],['→ \\frac{1}{3}','The squares tend to 1.',''],['\\t{converges}','L < 1.','']],
 help:[{say:['Write the next term with n + 1, divide by the old term, and look at large n.',''],q:'Σ \\frac{n}{2^n}',
  steps:[['\\frac{n + 1}{2n} → \\frac{1}{2}','Divide.',''],['\\t{converges}','Yours has n² and 3.','']],
  ck:{ask:['Simplify 3 to the n over 3 to the (n + 1).',''],q:'\\frac{3^n}{3^{n+1}}',o:['\\frac{1}{3}','3','1'],why:['9/27 = 1/3 at n = 2. 3 is the fraction upside down: 27/9. 1 drops the extra + 1 in the power, but 9 is not 27. Rule: one extra 3 on the bottom leaves 1/3.','']}}]},
{q:'Σ \\frac{(−1)^{n+1}}{\\sqrt{n}}',chk:()=>Math.abs(sum(n=>alt(n)/Math.sqrt(n),10001)-sum(n=>alt(n)/Math.sqrt(n),10000))<.011,hint:['Check the sizes.',''],
 steps:[['b_n = \\frac{1}{\\sqrt{n}}','Sizes.',''],['\\t{falls to 0}','1, 0.71, 0.58, ...',''],['\\t{converges}','Alternating test.','']],
 help:[{say:['Alternating test: remove the signs to get the sizes. If they never grow and go to 0, the series converges.',''],q:'Σ \\frac{(−1)^n}{n}',
  steps:[['b_n = \\frac{1}{n} → 0','Sizes.',''],['\\t{converges}','Yours has a root.','']],
  ck:{ask:['Which sizes go to 0?',''],q:'b_n → 0',o:['\\frac{1}{n + 2}','\\frac{n}{n + 2}','n'],why:['At n = 98: 0.01, heading to 0. n/(n + 2) = 0.98 heads to 1. n grows without end. Rule: the sizes must head to 0, not just change.','']}}]},
{q:'Σ \\frac{2^n}{n^2}',chk:()=>near(ratio(n=>2**n/(n*n),500),2,.01),hint:['Which is faster?',''],
 steps:[['\\frac{a_{n+1}}{a_n} = \\frac{2 n^2}{(n + 1)^2}','Divide.',''],['→ 2 > 1','Terms grow.',''],['\\t{diverges}','Ratio test.','']],
 help:[{say:['If the ratio tends to a number above 1, each term is bigger than the last, so the sum cannot be finite.',''],q:'Σ \\frac{3^n}{n}',
  steps:[['L = 3','Ratio.',''],['\\t{diverges}','Yours has 2 and n².','']],
  ck:{ask:['L = 1.5. The series',''],q:'L = 1.5',o:[['diverges',''],['converges',''],['unknown','']],why:['Each term about 1.5 times the last: 1, 1.5, 2.25 grow. Converges needs L below 1. Unknown is only for L = 1 exactly. Rule: L > 1 means diverges.','']}}]}],
memo:{t:['Two tests in short',''],cards:[[['Ratio test?',''],['#L < 1# yes, #L > 1# no','']],['#L = 1#',['no answer','']],[['Alternating test?',''],['sizes fall to 0','']],[['Absolute?',''],['#Σ |a_n|# converges','']]]},
mix:[
{v:[
{see:'book1',skill:['Ratio',''],en:'For #Σ \\frac{4^n}{n!}#, the limit L is',ko:'',ok:2,sol:'4/(n + 1) → 0',chk:()=>ratio(n=>4**n/fac(n))<.1,
 steps:[['\\frac{4}{n + 1} → 0','Cancel first.','']],
 o:[['4','You dropped the factorial part. The ratio is 4/(n + 1): at n = 39 it is only 0.1. Keep (n + 1) on the bottom.',''],['1','1 is the silent case of pure powers of n. With factorials the ratio is 4/(n + 1), which shrinks to 0.',''],['0','4/(n + 1) tends to 0.',''],['∞','You flipped the ratio: next term goes on top. At n = 39, next over this is 4/40 = 0.1.','']]},
{see:'book1',skill:['Ratio',''],en:'For #Σ \\frac{n}{5^n}#, the limit L is',ko:'',ok:1,sol:'(n + 1)/(5n) → 1/5',chk:()=>near(ratio(n=>n/5**n,200),.2,.01),
 steps:[['\\frac{n + 1}{5n} → \\frac{1}{5}','Divide.','']],
 o:[['5','That is this term over the next, upside down. Terms shrink: 0.2, 0.08, 0.024, so L is below 1.',''],['#\\frac{1}{5}#','(n + 1)/(5n) → 1/5.',''],['1','(n + 1)/n tends to 1, but the 5 to the n also leaves 1/5. Multiply both parts.',''],['0','Terms go to 0, but L is the ratio of neighbours: 0.024/0.08 = 0.3 at n = 2, heading to 0.2.','']]}],
help:[{say:['L is the next term divided by this one, for very large n. Put n + 1 in every n for the next term.',''],q:'Σ \\frac{1}{3^n}',
  steps:[['\\frac{3^n}{3^{n+1}} = \\frac{1}{3}','Divide.',''],['L = \\frac{1}{3}','Do the same.','']],
  ck:{ask:['Ratio for 2 to the n?',''],q:'\\frac{2^{n+1}}{2^n}',o:['2','\\frac{1}{2}','n + 1'],why:['16/8 = 2 at n = 3. 1/2 is upside down: 8/16. n + 1 is the ratio for factorials, (n + 1)!/n!. Rule: L = next term ÷ this term.','']}}]},
{v:[
{see:'book2',skill:['Alternating',''],en:'Which series converges?',ko:'',ok:3,sol:'\\t{sizes} 1/(n + 1) → 0',chk:()=>Math.abs(sum(n=>alt(n)/(n+1),1001)-sum(n=>alt(n)/(n+1),1000))<.002,
 steps:[['b_n = \\frac{1}{n + 1} → 0','Both conditions.','']],
 o:[['#Σ (−1)^n#','Sizes are all 1. The totals jump −1, 0, −1, 0. Swapping signs helps only when sizes go to 0.',''],['#Σ (−1)^n \\frac{n}{n + 1}#','Sizes tend to 1, not 0: the totals keep jumping by about 1.',''],['#Σ \\frac{1}{n + 1}#','No swapping signs here: it is harmonic with the first term missing, so it diverges. 1/2 + 1/3 + 1/4 + 1/5 is already 1.28, with no ceiling.',''],['#Σ \\frac{(−1)^n}{n + 1}#','Sizes fall to 0.','']]},
{see:'book2',skill:['Alternating',''],en:'Which series diverges?',ko:'',ok:0,sol:'\\t{sizes} → 1/2',chk:()=>near(1000/2001,.5),
 steps:[['b_n → \\frac{1}{2}','Not 0.','']],
 o:[['#Σ (−1)^n \\frac{n}{2n + 1}#','Sizes tend to 1/2, so terms do not tend to 0.',''],['#Σ \\frac{(−1)^n}{\\sqrt{n}}#','Sizes 1/√n fall to 0, so it converges, even though Σ 1/√n alone does not.',''],['#Σ \\frac{(−1)^n}{n}#','This is the alternating harmonic series. Sizes fall to 0, so it converges.',''],['#Σ (−\\frac{1}{2})^n#','Geometric with size of r equal to 1/2, so it converges.','']]}],
help:[{say:['First look at the sizes without signs. If they do not go to 0, it diverges. If they fall to 0, the swapping series converges.',''],q:'Σ (−1)^n · 3',
  steps:[['b_n = 3','Not 0.',''],['\\t{diverges}','Check your sizes.','']],
  ck:{ask:['Sizes b = 1/n³ with swapping signs. Result?',''],q:'b_n = \\frac{1}{n^3}',o:[['converges',''],['diverges',''],['no answer','']],why:['1, 0.125, 0.037 falls to 0, so totals squeeze. Diverges would need sizes not tending to 0. No answer is for the ratio test at 1. Rule: swapping signs and sizes falling to 0 give convergence.','']}}]}],
test:[
{v:[
{see:'book1',skill:['Rule',''],en:'The ratio test gives L = 1. Then the series',ko:'',ok:2,chk:()=>near(ratio(n=>1/n,1e6),1)&&near(ratio(n=>1/n**2,1e6),1),
 o:[[['converges',''],'Σ 1/n has L = 1 and diverges. So L = 1 cannot promise convergence.',''],[['diverges',''],'Σ 1/n² has L = 1 and converges. So L = 1 cannot promise divergence.',''],[['could do either',''],'1/n and 1/n² both give 1.',''],[['sums to 1',''],'L is the ratio of neighbouring terms, not the sum of the series. For halves L = 0.5, but 1/2 + 1/4 + ... = 1.','']]},
{see:'book1',skill:['Rule',''],en:'The ratio test gives L = 0.99. Then the series',ko:'',ok:0,chk:()=>near(sum(n=>.99**n,3000),99),
 o:[[['converges',''],'Any L below 1 is enough.',''],[['could do either',''],'Only L = 1 exactly is undecided. 0.99^n adds up to 99, a finite number.',''],[['diverges',''],'Close to 1 is still below 1: terms shrink by 1% each step, so the total is finite.',''],[['sums to 0.99',''],'L is not the sum. For 0.99^n from n = 1 the sum is 99.','']]}]},
{v:[
{see:'mist',skill:['Which test',''],en:'For #Σ \\frac{n!}{10^n}#',ko:'',ok:1,chk:()=>ratio(n=>fac(n)/10**n,50)>1,
 o:[[['converges, L = 1/10',''],'You dropped the factorial. The ratio is (n + 1)/10, which grows past 1 after n = 9.',''],[['diverges, L = ∞',''],'(n + 1)/10 grows without end.',''],[['converges, L = 0',''],'You flipped factorial and power. n! is on top, so the ratio is (n + 1)/10, not 10/(n + 1).',''],[['L = 1, no answer',''],'(n + 1)/10 is not near 1 for large n: at n = 99 it is 10.','']]},
{see:'mist',skill:['Which test',''],en:'For #Σ \\frac{10^n}{n!}#',ko:'',ok:3,chk:()=>ratio(n=>10**n/fac(n),100)<1,
 o:[[['diverges, L = 10',''],'You ignored n! on the bottom. The ratio is 10/(n + 1): at n = 99 it is 0.1.',''],[['diverges, early terms grow',''],'Terms do grow until n = 10, but the tail decides. After that each term is smaller.',''],[['L = 1, no answer',''],'10/(n + 1) tends to 0, far from 1.',''],[['converges, L = 0',''],'10/(n + 1) → 0.','']]}]},
{v:[
{see:'see',skill:['Partial totals',''],en:'For #1 − \\frac{1}{2} + \\frac{1}{3} − ...#, the total #S_3# is',ko:'',ok:0,chk:()=>near(1-.5+1/3,5/6),
 o:[['#\\frac{5}{6}#','1 − 1/2 + 1/3.',''],['#\\frac{11}{6}#','You added all three as plus: 1 + 1/2 + 1/3. The middle one is subtracted.',''],['#\\frac{1}{3}#','That is the third term alone. #S_3# adds the first three with their signs.',''],['#\\frac{1}{2}#','That is #S_2# = 1 − 1/2. Add the third term 1/3.','']]},
{see:'see',skill:['Partial totals',''],en:'For #1 − \\frac{1}{4} + \\frac{1}{9} − ...#, the total #S_2# is',ko:'',ok:2,chk:()=>near(1-.25,.75),
 o:[['#\\frac{5}{4}#','You added 1/4. The second sign is minus: 1 − 1/4.',''],['#\\frac{31}{36}#','That is three terms. #S_2# stops after the second.',''],['#\\frac{3}{4}#','1 − 1/4.',''],['#−\\frac{1}{4}#','That is the second term alone. A total includes the first term 1.','']]}]},
{v:[
{see:'mist',skill:['Signs',''],en:'#Σ \\frac{(−1)^n}{n}# and #Σ \\frac{1}{n}#',ko:'',ok:1,chk:()=>Math.abs(sum(n=>-alt(n)/n,10000)+L(2))<.001&&sum(n=>1/n,10000)>9,
 o:[[['both converge',''],'Σ 1/n diverges: its totals pass any number. Only the swapping signs make the first one settle.',''],[['first only converges',''],'Signs cancel enough.',''],[['second only converges',''],'The one with swapping signs is easier to make finite, not harder: its totals tend to −ln 2.',''],[['both diverge',''],'The first passes the alternating test: sizes 1/n fall to 0.','']]},
{see:'mist',skill:['Signs',''],en:'#Σ \\frac{(−1)^n}{n^2}# and #Σ \\frac{1}{n^2}#',ko:'',ok:3,chk:()=>sum(n=>1/n**2,10000)<1.65,
 o:[[['first only converges',''],'Σ 1/n² already converges: p = 2 is above 1. It does not need the signs.',''],[['second only converges',''],'Sizes 1/n² fall to 0, so the swapping one converges too.',''],[['both diverge',''],'p = 2 gives a finite total, about 1.64. Terms shrink fast enough.',''],[['both converge',''],'p = 2 is enough even without signs.','']]}]}]},

hard:{
goals:[['State and prove the ratio test',''],['Bound an alternating remainder',''],['Tell absolute from conditional','']],
idea:[
{id:'hstate',t:['Ratio test, exactly',''],easy:'book1',b:[{say:['Let #a_n != 0# and #|\\frac{a_{n+1}}{a_n}| → L#. If #L < 1#, #Σ a_n# converges **absolutely**. If #L > 1# or ∞, it diverges. If #L = 1#, the test is inconclusive.','']},{p:['Proof for L < 1: pick r between L and 1. From some N on, #|a_{n+1}| < r |a_n|#, so #|a_{N+k}| <= |a_N| r^k#: under a geometric series.','']},{p:['For L > 1 the sizes grow, so terms do not tend to 0.','']}]},
{id:'halt',t:['Alternating theorem',''],easy:'book2',b:[{say:['If #b_n > 0# is nonincreasing and #b_n → 0#, then #Σ (−1)^{n+1} b_n# converges and #|S − S_N| <= b_{N+1}#.','']},{fig:()=>zig()},{p:['Even totals climb, odd totals fall, and they differ by one term, which dies. S lies between any two neighbours.','']}]},
{id:'habs',t:['Absolute or conditional',''],b:[{say:['**Absolute**: #Σ |a_n|# converges. That implies #Σ a_n# converges. **Conditional**: #Σ a_n# converges but #Σ |a_n|# does not.','']},{p:['Proof: #0 <= a_n + |a_n| <= 2|a_n|#, compare, then subtract.','']},{table:[[['series',''],['type','']],['#Σ \\frac{(−1)^n}{n^2}#',['absolute','']],['#Σ \\frac{(−1)^n}{n}#',['conditional','']],['#Σ (−1)^n#',['diverges','']]]}]},
{id:'hcare',t:['Traps',''],b:[{vs:[{t:['Conditions skipped',''],l:['b_n → 0 \\t{only}','\\t{so converges}']},{t:['Also nonincreasing',''],l:['\\t{or use}','\\t{another test}']}]},{p:['A conditionally convergent series can change its sum when you reorder its terms (Riemann). Absolutely convergent ones cannot.','']},{p:['The ratio test never settles a rational function of n: there L = 1.','']}]}],
steps:[
{id:'hx1',t:['n! over n to the n',''],b:[{q:'Σ \\frac{n!}{n^n}',walk:[['\\frac{a_{n+1}}{a_n} = \\frac{(n + 1) n^n}{(n + 1)^{n+1}}','The factorial leaves n + 1.',''],['= (\\frac{n}{n + 1})^n','One n + 1 cancels.',''],['→ \\frac{1}{e}','Reciprocal of (1 + 1/n) to the n.',''],['L < 1: \\t{converges}','1/e ≈ 0.37.','']]}]},
{id:'hx2',t:['How accurate?',''],b:[{q:'Σ_{n=1}^∞ \\frac{(−1)^{n+1}}{n^3}, \\t{error} <= 0.001',walk:[['|S − S_N| <= \\frac{1}{(N + 1)^3}','The first term left out.',''],['(N + 1)^3 >= 1000','What we need.',''],['N = 9','Since 10 cubed is 1000.',''],['\\t{9 terms}','The sign of the error is the sign of term 10.','']]}]},
{id:'hx3',t:['Which x?',''],b:[{q:'Σ_{n=1}^∞ \\frac{x^n}{n}',walk:[['|\\frac{a_{n+1}}{a_n}| = |x| \\frac{n}{n + 1}','Ratio with sizes.',''],['→ |x|','So converge for |x| < 1.',''],['x = 1: \\t{harmonic, diverges}','L = 1, check by hand.',''],['x = −1: \\t{converges}','Alternating. Range −1 <= x < 1.','']]}]}],
drill:[
{q:'Σ \\frac{(2n)!}{(n!)^2 · 5^n}',chk:()=>near(ratio(n=>fac(2*n)/fac(n)**2/5**n,80),.8,.02),hint:['(2n + 2)! = (2n + 2)(2n + 1)(2n)!',''],
 steps:[['\\frac{(2n + 2)(2n + 1)}{5 (n + 1)^2}','Cancel.',''],['→ \\frac{4}{5}','Leading 4n² over 5n².',''],['\\t{converges}','L < 1.','']],
 help:[{say:['For (2n)!, replacing n by n + 1 gives (2n + 2)!, which has two extra factors.',''],q:'\\frac{(2n + 2)!}{(2n)!}',
  steps:[['(2n + 2)(2n + 1)','Two factors.',''],['\\t{like } 4n^2','Use this in yours.','']],
  ck:{ask:['At n = 1, what is (2n + 2)! ÷ (2n)!?',''],q:'\\frac{4!}{2!}',o:['12','2','4'],why:['24/2 = 12 = 4 × 3. 2 subtracted 4 − 2 as if factorials were plain numbers. 4 took one factor only, but 4!/2! = 4 × 3. Rule: (2n + 2)!/(2n)! = (2n + 2)(2n + 1).','']}}]},
{q:'Σ \\frac{(−1)^{n+1}}{n^2}',ask:['Bound the error after 4 terms.',''],chk:()=>Math.abs(Math.PI**2/12-sum(n=>alt(n)/n**2,4))<=1/25,hint:['The first term left out.',''],
 steps:[['b_5 = \\frac{1}{25}','Term 5.',''],['|S − S_4| <= 0.04','Theorem.',''],['S > S_4','Term 5 is positive.','']],
 help:[{say:['For a shrinking alternating series, the error after N terms is at most the size of term N + 1.',''],q:'Σ \\frac{(−1)^{n+1}}{n}, N = 3',
  steps:[['b_4 = \\frac{1}{4}','Next term.',''],['\\t{error} <= 0.25','Yours has squares.','']],
  ck:{ask:['After 9 terms of the same series, error at most?',''],q:'b_{10}',o:['\\frac{1}{10}','\\frac{1}{9}','\\frac{1}{100}'],why:['Term 10 is 1/10. 1/9 is the last term used. 1/100 squared it, but sizes here are 1/n. Rule: the error after N terms is at most term N + 1.','']}}]},
{q:'Σ \\frac{(−1)^n n}{n^2 + 1}',ask:['Absolute, conditional or divergent?',''],chk:()=>sum(n=>n/(n*n+1),10000)>8&&10/101>11/122,hint:['Test sizes, then signs.',''],
 steps:[['\\frac{n}{n^2 + 1} \\t{ like } \\frac{1}{n}','Sizes diverge: not absolute.',''],['\\t{sizes fall to 0}','Derivative (1 − x²)/(x² + 1)² <= 0.',''],['\\t{conditional}','Converges by signs only.','']],
 help:[{say:['Ask two questions. Do the sizes add to a finite number? If not, does the alternating test still work?',''],q:'Σ \\frac{(−1)^n}{\\sqrt{n}}',
  steps:[['Σ \\frac{1}{\\sqrt{n}} \\t{ diverges}','p = 0.5.',''],['\\t{conditional}','Yours is alike.','']],
  ck:{ask:['Σ (−1)ⁿ / n⁴ is',''],q:'Σ \\frac{(−1)^n}{n^4}',o:[['absolute',''],['conditional',''],['divergent','']],why:['Sizes 1/n⁴ have p = 4 > 1, a finite total. Conditional needs the sizes to diverge. Terms 1, 1/16, 1/81 fall fast to 0, so not divergent. Rule: sizes converge means absolute.','']}}]}],
teach:[
['Why does the ratio test work?','','"If neighbouring sizes shrink by about L < 1, the tail sits under a geometric series with ratio r between L and 1." Example: n/2^n. Trap: concluding anything when L = 1.',''],
['Why does an alternating series converge?','','"Each step goes back by no more than the last step, so even and odd totals close in from two sides." The gap is one term, which tends to 0. Trap: sizes that do not tend to 0.',''],
['What is conditional convergence?','','"The series converges only thanks to cancelling signs." 1 − 1/2 + 1/3 − ... gives ln 2, but the sizes are harmonic. Trap: reordering such a series can change its sum.',''],
['How do you find the range of x?','','"Ratio test gives |x| < R, then test both ends separately." For x^n/n: −1 ≤ x < 1. Trap: forgetting the ends, where the ratio is exactly 1.','']],
mix:[
{v:[
{see:'habs',skill:['Classify',''],en:'#Σ \\frac{(−1)^n}{n^{3/2}}# converges',ko:'',ok:0,sol:'p = 3/2 > 1',chk:()=>sum(n=>n**-1.5,100000)<2.7,
 steps:[['Σ n^{−3/2} \\t{ converges}','p > 1.','']],
 o:[[['absolutely',''],'Sizes have p = 1.5.',''],[['conditionally',''],'Conditional means the sizes diverge. Here p = 1.5 is above 1, so they add to a finite number.',''],[['not at all',''],'Sizes fall to 0 and even add up: nothing makes it diverge.',''],[['only if reordered',''],'No reordering is needed. Absolute convergence holds in every order. The sizes add to at most 2.7 in any order.','']]},
{see:'habs',skill:['Classify',''],en:'#Σ \\frac{(−1)^n}{ln n}#, n from 2, converges',ko:'',ok:1,sol:'\\t{sizes above} 1/n',chk:()=>1/L(10)>1/10&&1/L(1000)>1/1000,
 steps:[['\\frac{1}{ln n} > \\frac{1}{n}','Not absolute.',''],['\\frac{1}{ln n} → 0','Alternating works.','']],
 o:[[['absolutely',''],'ln n is smaller than n, so 1/ln n is bigger than 1/n. The sizes diverge.',''],[['conditionally',''],'Signs save it.',''],[['not at all',''],'1/ln n falls to 0, slowly: 1.44, 0.91, 0.72. That satisfies the alternating test.',''],[['like Σ 1/n²',''],'1/ln n is far bigger than 1/n². Compare with 1/n instead: the sizes diverge.','']]}],
help:[{say:['Test the sizes first. Finite: absolute. Infinite: try the alternating test for conditional.',''],q:'Σ \\frac{(−1)^n}{n}',
  steps:[['Σ \\frac{1}{n} \\t{ diverges}','Sizes.',''],['\\t{conditional}','Do both checks.','']],
  ck:{ask:['Sizes of (−1)ⁿ/2ⁿ add to a finite number. So it is',''],q:'Σ (−\\frac{1}{2})^n',o:[['absolute',''],['conditional',''],['divergent','']],why:['Σ 1/2ⁿ = 1 from n = 1, a finite total of sizes. Conditional needs that total to be infinite. With ratio size 0.5 the terms shrink, so it cannot diverge. Rule: sizes adding up finitely means absolute.','']}}]},
{v:[
{see:'halt',skill:['Error',''],en:'For #Σ \\frac{(−1)^{n+1}}{n}#, the fewest N guaranteeing error <= 0.01 by the bound is',ko:'',ok:2,sol:'1/(N + 1) ≤ 0.01',chk:()=>1/100<=.01&&1/99>.01,
 steps:[['\\frac{1}{N + 1} <= \\frac{1}{100}','Next term.',''],['N = 99','Solve.','']],
 o:[['100','100 works but is one more than needed: with N = 99 the next term is exactly 1/100.',''],['10','1/11 is 0.09, nine times too big. The sizes are 1/n, not 1/n².',''],['99','Term 100 is 0.01.',''],['9','Term 10 is 0.1, which is ten times the target 0.01.','']]},
{see:'halt',skill:['Error',''],en:'For #Σ \\frac{(−1)^{n+1}}{n^2}#, the error bound after 9 terms is',ko:'',ok:3,sol:'b₁₀',chk:()=>Math.abs(Math.PI**2/12-sum(n=>alt(n)/n**2,9))<=.01,
 steps:[['b_{10} = \\frac{1}{100}','Term 10.','']],
 o:[['#\\frac{1}{81}#','That is term 9, the last one used. The bound is the first term left out.',''],['#\\frac{1}{10}#','You forgot the square: term 10 is 1/10².',''],['#\\frac{1}{9}#','That is the integral bound for Σ 1/n². Alternating series allow the much smaller next term.',''],['#\\frac{1}{100}#','Size of term 10.','']]}],
help:[{say:['The error after N terms is at most the size of the next term.',''],q:'Σ \\frac{(−1)^{n+1}}{n^3}, N = 2',
  steps:[['b_3 = \\frac{1}{27}','Next.',''],['\\t{error} <= \\frac{1}{27}','Use your N.','']],
  ck:{ask:['Sizes 1/2ⁿ, after 3 terms. Error at most?',''],q:'b_4',o:['\\frac{1}{16}','\\frac{1}{8}','\\frac{1}{4}'],why:['b₄ = 1/2⁴ = 1/16. 1/8 is term 3, already used. 1/4 is term 2. Rule: the error bound is the first term left out.','']}}]},
{v:[
{see:'hstate',skill:['Ratio',''],en:'For #Σ \\frac{n^n}{n!}#, L equals',ko:'',ok:1,sol:'(1 + 1/n)^n → e',chk:()=>near(ratio(n=>n**n/fac(n),100),E,.02),
 steps:[['(\\frac{n + 1}{n})^n → e','Cancel first.','']],
 o:[['#\\frac{1}{e}#','That is for n!/n^n, the flipped fraction. Here the terms grow: 1, 2, 4.5, 10.7.',''],['e','(1 + 1/n)^n → e.',''],['1','The base tends to 1 but the power n grows: at n = 100 the value is 2.70. Do not stop at 1^∞.',''],['∞','The n! on the bottom almost keeps pace. The ratio settles near 2.718.','']]},
{see:'hstate',skill:['Ratio',''],en:'For #Σ \\frac{(n!)^2}{(2n)!}#, L equals',ko:'',ok:2,sol:'(n+1)²/((2n+2)(2n+1)) → 1/4',chk:()=>near(ratio(n=>fac(n)**2/fac(2*n),80),.25,.02),
 steps:[['\\frac{(n + 1)^2}{(2n + 2)(2n + 1)} → \\frac{1}{4}','Leading terms.','']],
 o:[['4','That is the ratio upside down. Terms shrink: 0.5, 0.17, 0.05, so L is below 1.',''],['#\\frac{1}{2}#','You matched n + 1 with only one factor. Both (2n + 2) and (2n + 1) are on the bottom.',''],['#\\frac{1}{4}#','n² over 4n².',''],['1','(2n)! is not (n!)². Its two extra factors grow like 4n², the top only like n².','']]}],
help:[{say:['Write next over this, then cancel factorials: (n + 1)! = (n + 1) n!.',''],q:'Σ \\frac{n!}{2^n}',
  steps:[['\\frac{n + 1}{2} → ∞','Divide.',''],['\\t{diverges}','Cancel yours the same way.','']],
  ck:{ask:['(n+1) to the (n+1), over (n+1)!, simplifies to?',''],q:'\\frac{(n + 1)^{n+1}}{(n + 1)!}',o:['\\frac{(n + 1)^n}{n!}','\\frac{(n + 1)^{n+1}}{n!}','\\frac{n^n}{n!}'],why:['Cancel one n + 1. n = 1: 4/2 = 2/1. The next choice cancels nothing: 4. The last uses n: 1. Rule: (n + 1)! = (n + 1) × n!, so one n + 1 cancels.','']}}]}],
test:[
{v:[
{see:'hcare',skill:['Traps',''],en:'For which does the ratio test give L = 1?',ko:'',ok:0,chk:()=>near(ratio(n=>(n+1)/(n**3+2),1e5),1),
 o:[['#Σ \\frac{n + 1}{n^3 + 2}#','A rational function of n.',''],['#Σ \\frac{n}{2^n}#','Here L = 1/2: the power of 2 leaves a factor 1/2 in the ratio.',''],['#Σ \\frac{1}{n!}#','L = 0: the ratio is 1/(n + 1).',''],['#Σ \\frac{3^n}{n}#','L = 3: the ratio is 3n/(n + 1).','']]},
{see:'hcare',skill:['Traps',''],en:'Which statement is false?',ko:'',ok:2,chk:()=>Math.abs(sum(n=>alt(n)/n,10000)-L(2))<.001&&sum(n=>1/n,10000)>9,
 o:[[['absolute ⇒ converges',''],'This one is true: #a_n# + |#a_n#| lies between 0 and 2|#a_n#|, so compare and subtract.',''],[['L < 1 ⇒ absolute',''],'This one is true: the ratio test works on sizes, so it proves absolute convergence. With (−1/2)^n, L = 0.5 and the sizes add to 1.',''],[['converges ⇒ absolute',''],'Alternating harmonic refutes it.',''],[['L > 1 ⇒ diverges',''],'This one is true: sizes grow, so terms cannot tend to 0.','']]}]},
{v:[
{see:'halt',skill:['Theorem',''],en:'#S_4 = 0.58# for a shrinking alternating series starting positive, #b_5 = 0.2#. Then S lies in',ko:'',ok:3,chk:()=>Math.abs(sum(n=>alt(n)/n,4)-.583)<.01&&L(2)>.58&&L(2)<.78,
 o:[['[0.38, 0.58]','Term 5 is positive, so S is above S₄, not below it.',''],['[0.38, 0.78]','True but too wide: the sign of term 5 tells you S is at or above S₄.',''],['[0.58, 0.60]','The width is b₅ = 0.2, not 0.02.',''],['[0.58, 0.78]','Between S₄ and S₅.','']]},
{see:'halt',skill:['Theorem',''],en:'#S_3 = 0.9# for a shrinking alternating series starting positive, #b_4 = 0.1#. Then S lies in',ko:'',ok:1,chk:()=>near(.9-.1,.8),
 o:[['[0.9, 1.0]','Term 4 is negative in a series that starts positive, so the next total goes down.',''],['[0.8, 0.9]','Between S₄ and S₃.',''],['[0.8, 1.0]','True but too wide: after an odd number of terms the total is above S. Term 4 = −0.1 pulls S down from 0.9.',''],['[0.85, 0.95]','The bound is one-sided, not S₃ ± half the term. S lies from 0.9 − 0.1 up to 0.9.','']]}]},
{v:[
{see:'hstate',skill:['Range',''],en:'#Σ \\frac{x^n}{n^2}# converges exactly for',ko:'',ok:2,chk:()=>sum(n=>1/n**2,10000)<1.65&&Math.pow(1.01,3000)/9e6>1e5,
 o:[['#|x| < 1#','The ends also work: at x = ±1 the sizes are 1/n², which converges. L = 1 there, so test by hand.',''],['#−1 <= x < 1#','That is the answer for x^n/n. With n², x = 1 also gives a finite p-series.',''],['#−1 <= x <= 1#','Both ends have p = 2.',''],['all x','For |x| > 1 the ratio tends to |x| > 1: exponentials beat n².','']]},
{see:'hstate',skill:['Range',''],en:'#Σ n! x^n# converges exactly for',ko:'',ok:0,chk:()=>fac(100)*Math.pow(.1,100)>1e50,
 o:[['x = 0','Ratio (n + 1)|x| → ∞ otherwise.',''],['#|x| < 1#','At x = 0.5 the ratio is (n + 1)/2, which grows past 1. Factorials beat any fixed x.',''],['all x','That is for x^n/n!. With n! on top the terms explode for any x not 0.',''],['no x','At x = 0 every term with n ≥ 1 is 0, so the sum is finite.','']]}]}]}
});
}
