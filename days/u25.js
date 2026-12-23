/* University prep day 25. Weekly test: sequences, geometric series, comparison and integral, ratio and alternating. */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), L=Math.log, E=Math.exp, R=Math.sqrt;
const sum=(f,N=200,s=1)=>{let t=0;for(let n=s;n<=N;n++)t+=f(n);return t};
const fac=n=>n<2?1:n*fac(n-1), alt=n=>n%2?1:-1, ratio=(a,n=60)=>Math.abs(a(n+1)/a(n)), N=1e6;

LESSON({id:'u25',min:40,
easy:{
goals:[['Find the limit of a sequence',''],['Add a geometric series',''],['Choose a test for any series','']],
idea:[
{id:'week',t:['The week on one page',''],b:[{table:[[['day',''],['idea',''],['example','']],['21',['terms settle near L',''],'#2 + \\frac{1}{n} → 2#'],['22',['geometric sum',''],'#\\frac{a}{1 − r}#'],['23',['p-series, compare',''],'#p > 1# converges'],['24',['ratio, alternating',''],'#L < 1# converges']]},{say:['A **sequence** is a list; its limit is where the terms head. A **series** is that list added up; it converges when the running totals head somewhere.','']}]},
{id:'mistakes',t:['The 3 commonest mistakes',''],b:[{vs:[{t:['Terms → 0, done',''],l:['Σ \\frac{1}{n} \\t{ converges}']},{t:['Still diverges',''],l:['\\t{need p > 1}']}]},{vs:[{t:['Formula with |r| > 1',''],l:['1 + 2 + 4 + ... = −1']},{t:['Check r first',''],l:['\\t{diverges}']}]},{vs:[{t:['L = 1 decides',''],l:['L = 1 ⇒ \\t{yes}']},{t:['No answer',''],l:['\\t{try another test}']}]}]}],
mix:[
{v:[
{see:'week',skill:['Sequence',''],en:'The limit of #a_n = \\frac{4n − 1}{2n + 3}# and #Σ a_n#',ko:'',ok:1,sol:'a_n → 2, \\t{so the series diverges}',chk:()=>near((4*N-1)/(2*N+3),2),
 steps:[['a_n → \\frac{4}{2} = 2','Front numbers.',''],['\\t{terms not → 0: diverges}','Term test.','']],
 o:[[['2, series converges',''],'The terms settle at 2, so you keep adding about 2: after 100 terms the total is about 186. It cannot settle.',''],[['2, series diverges',''],'Terms do not go to 0.',''],[['0, series converges',''],'The limit is 4 over 2 = 2, not 0. At n = 100: 399 ÷ 203 = 1.97.',''],[['4, series diverges',''],'You dropped the 2 in the bottom. At n = 100 the term is 1.97, so the limit is 2.','']]},
{see:'week',skill:['Sequence',''],en:'The limit of #a_n = \\frac{5}{n + 2}# and #Σ a_n#',ko:'',ok:2,sol:'a_n → 0, \\t{but like} 5/n',chk:()=>near(5/(N+2),0)&&sum(n=>5/(n+2),10000)>30,
 steps:[['a_n → 0','Bottom grows.',''],['\\t{like } \\frac{5}{n}: \\t{diverges}','Harmonic.','']],
 o:[[['0, series converges',''],'The terms die too slowly: 5/(n + 2) behaves like 5 times the harmonic series, which has no finite total.',''],[['5, series diverges',''],'5/(n + 2) at n = 98 is 0.05, not 5. The bottom grows forever, so the limit is 0.',''],[['0, series diverges',''],'Harmonic type.',''],[['0, sum is 5/2',''],'5/2 is not from any rule: this is not geometric, since the ratio of terms (n+2)/(n+3) changes.','']]}],
help:[{say:['First find where the single term heads. If not 0, the series diverges. If 0, you still need another test.',''],q:'a_n = \\frac{n}{n + 1}',
  steps:[['a_n → 1','Terms.',''],['Σ a_n \\t{ diverges}','Do both for yours.','']],
  ck:{ask:['Where does a term (3n)/(n + 4) head?',''],q:'\\frac{3n}{n + 4}',o:['3','0','\\frac{3}{4}'],why:['At n = 96: 288/100 = 2.88, heading to 3. 0 lets only the bottom grow. 3/4 uses the constant 4, which fades. Rule: divide by n; the limit is 3 over 1.','']}}]},
{v:[
{see:'week',skill:['Geometric',''],en:'#18 + 6 + 2 + ... = ?#',ko:'',ok:0,sol:'18 ÷ (2/3) = 27',chk:()=>near(sum(n=>18/3**(n-1),60),27),
 steps:[['r = \\frac{1}{3}','6 ÷ 18.',''],['\\frac{18}{2/3} = 27','Formula.','']],
 o:[['27','18 ÷ (2/3).',''],['12','You multiplied 18 by 2/3. Dividing is right: positive terms make the sum bigger than the first term 18.',''],['26','That is only three terms, 18 + 6 + 2. The tail 2/3 + 2/9 + ... adds 1 more.',''],['54','You divided by r = 1/3. The bottom is 1 − r = 2/3: totals 18, 24, 26 head to 27.','']]},
{see:'week',skill:['Geometric',''],en:'#20 − 10 + 5 − 2.5 + ... = ?#',ko:'',ok:3,sol:'20 ÷ 1.5',chk:()=>near(sum(n=>20*(-.5)**(n-1),60),40/3),
 steps:[['r = −\\frac{1}{2}','Sign stays.',''],['\\frac{20}{3/2} = \\frac{40}{3}','Formula.','']],
 o:[['40','You used r = +1/2. The signs swap, so r = −1/2 and the totals 20, 10, 15, 12.5 stay near 13.',''],['30','You multiplied 20 by 1.5. Divide by 1 − (−1/2). The totals never pass 20.',''],['12.5','That is four terms. The series goes on with 1.25 and more, closing on 13.33.',''],['#\\frac{40}{3}#','20 ÷ 1.5.','']]}],
help:[{say:['Sum = first term ÷ (1 − r), where r is one term divided by the one before. Only if r is between −1 and 1.',''],q:'6 + 3 + 1.5 + ...',
  steps:[['r = \\frac{1}{2}','3 ÷ 6.',''],['6 ÷ \\frac{1}{2} = 12','Yours has other numbers.','']],
  ck:{ask:['First term 4, r = 1/5. Sum?',''],q:'\\frac{4}{1 − 1/5}',o:['5','3.2','20'],why:['4 ÷ 0.8 = 5. The 3.2 multiplied 4 by 0.8. The 20 divided by r = 0.2, but totals 4, 4.8, 4.96 head to 5. Rule: sum = a ÷ (1 − r).','']}}]},
{v:[
{see:'week',skill:['Choose a test',''],en:'Which series converges?',ko:'',ok:2,sol:'\\t{ratio} 6/(n + 1) → 0',chk:()=>ratio(n=>6**n/fac(n),60)<.11,
 steps:[['\\frac{6}{n + 1} → 0','Ratio test.','']],
 o:[['#Σ \\frac{n!}{6^n}#','The ratio is (n + 1)/6, above 1 from n = 6 on: terms grow. Factorial beats exponential.',''],['#Σ \\frac{1}{\\sqrt{n}}#','p = 0.5 is below 1. Terms tend to 0 but too slowly to give a finite total.',''],['#Σ \\frac{6^n}{n!}#','Ratio 6/(n + 1) → 0.',''],['#Σ \\frac{n}{n + 6}#','The terms tend to 1, not 0, so the term test gives divergence at once.','']]},
{see:'week',skill:['Choose a test',''],en:'Which series diverges?',ko:'',ok:1,sol:'\\t{like} 1/n',chk:()=>sum(n=>n/(n*n+4),10000)>7,
 steps:[['\\t{like } \\frac{1}{n}','Strongest powers.','']],
 o:[['#Σ \\frac{n}{4^n}#','Ratio (n + 1)/(4n) → 1/4, below 1, so it converges. The n on top cannot beat 4 to the n.',''],['#Σ \\frac{n}{n^2 + 4}#','Behaves like 1/n.',''],['#Σ \\frac{1}{n^2 + 4}#','Below 1/n², which has p = 2, so it converges.',''],['#Σ \\frac{(−1)^n}{n}#','Sizes 1/n fall to 0, so the alternating test gives convergence.','']]}],
help:[{say:['Order of checks: terms to 0? Then geometric or p-series? Factorials: ratio. Signs: alternating. Otherwise compare.',''],q:'Σ \\frac{2^n}{n!}',
  steps:[['\\t{factorial: ratio}','Pick the tool.',''],['\\frac{2}{n + 1} → 0','Converges.','']],
  ck:{ask:['Which test suits n! fastest?',''],q:'Σ \\frac{5^n}{n!}',o:[['ratio test',''],['p-series',''],['term test only','']],why:['Factorials cancel: ratio 5/(n + 1) → 0. p-series needs a pure power of n like 1/n², and 5ⁿ/n! is not one. The term test can never prove convergence. Rule: factorials or rⁿ call for the ratio test.','']}}]}],
test:[
{v:[
{see:'week',skill:['Sequence limit',''],en:'#\\lim_{n→∞} \\frac{n^2 + 1}{3n^2 − n}# = ?',ko:'',ok:0,chk:()=>near((N*N+1)/(3*N*N-N),1/3),
 o:[['#\\frac{1}{3}#','Front numbers 1 over 3.',''],['3','You flipped them. At n = 10: 101 ÷ 290 = 0.35, near 1/3.',''],['0','Both have n², so neither wins. At n = 100 the value is 0.33, not near 0.',''],['1','∞ over ∞ is not 1. At n = 100: 10001 ÷ 29900 = 0.33.','']]},
{see:'week',skill:['Sequence limit',''],en:'#\\lim_{n→∞} \\frac{7n}{n^2 + 1}# = ?',ko:'',ok:2,chk:()=>near(7*N/(N*N+1),0),
 o:[['7','You compared front numbers, but the bottom has the bigger power. At n = 100: 700 ÷ 10001 = 0.07.',''],['∞','You watched the top only. The bottom n² grows much faster: at n = 100 the value is 0.07.',''],['0','Bigger power below.',''],['#\\frac{7}{2}#','You added the bottom as 2n. At n = 10: 70 ÷ 101 = 0.69, and it keeps falling.','']]}]},
{v:[
{see:'mistakes',skill:['Geometric',''],en:'#Σ_{n=0}^∞ (\\frac{3}{7})^n = ?#',ko:'',ok:3,chk:()=>near(sum(n=>(3/7)**n,100,0),7/4),
 o:[['#\\frac{3}{4}#','That starts at n = 1. With n = 0 the first term is 1, so add it.',''],['#\\frac{7}{3}#','That is 1 ÷ r. The formula is 1 ÷ (1 − r) = 1 ÷ (4/7).',''],['#\\frac{4}{7}#','That is 1 − r itself. Divide 1 by it.',''],['#\\frac{7}{4}#','1 ÷ (4/7).','']]},
{see:'mistakes',skill:['Geometric',''],en:'#Σ_{n=1}^∞ (\\frac{2}{3})^n = ?#',ko:'',ok:1,chk:()=>near(sum(n=>(2/3)**n,200),2),
 o:[['3','That starts at n = 0 with the term 1. Here the first term is 2/3.',''],['2','(2/3) ÷ (1/3).',''],['#\\frac{2}{3}#','Only the first term. The next ones, 4/9, 8/27, ..., add another 4/3.',''],['#\\frac{3}{2}#','That is 1 ÷ r. Use first term over 1 − r.','']]}]},
{v:[
{see:'mistakes',skill:['p-series',''],en:'#Σ \\frac{1}{n^{0.9}}#',ko:'',ok:2,chk:()=>sum(n=>n**-.9,10000)>13,
 o:[[['converges, terms → 0',''],'Terms tending to 0 does not prove a finite sum. p = 0.9 makes terms bigger than 1/n.',''],[['converges, p near 1',''],'Near 1 is not above 1. The rule is exact: p ≤ 1 diverges.',''],[['diverges, p < 1',''],'Below the border.',''],[['sum is 10',''],'10 is 1/(1 − 0.9), the geometric formula. This series is not geometric and has no finite sum.','']]},
{see:'mistakes',skill:['p-series',''],en:'#Σ \\frac{1}{n^{1.1}}#',ko:'',ok:0,chk:()=>sum(n=>n**-1.1,100000)<11,
 o:[[['converges, p > 1',''],'1.1 is above 1.',''],[['diverges, like 1/n',''],'1.1 is above 1, so the terms shrink faster than 1/n. The area under x^−1.1 is 10, finite.',''],[['diverges, terms slow',''],'Slow convergence is still convergence. The integral test gives a finite area of 10.',''],[['sum is 1.1',''],'p is not the sum. The sum is about 10.6; the test only tells us it is finite.','']]}]},
{v:[
{see:'week',skill:['Compare',''],en:'#Σ \\frac{1}{n^2 + n + 1}# converges because it is',ko:'',ok:1,chk:()=>sum(n=>1/(n*n+n+1),5000)<1.65,
 o:[[['below Σ 1/n',''],'Being below a divergent series says nothing. You need a convergent ceiling such as 1/n².',''],[['below Σ 1/n²',''],'Bigger bottom, smaller term.',''],[['above Σ 1/n²',''],'It is below: a bigger bottom makes a smaller fraction, at n = 1: 1/3 < 1.',''],[['geometric',''],'The ratio of neighbours changes with n, so there is no single r. It is 3/7 at n = 1 and 7/13 at n = 2.','']]},
{see:'week',skill:['Compare',''],en:'#Σ_{n=2}^∞ \\frac{1}{\\sqrt{n} − 1}# diverges because it is',ko:'',ok:3,chk:()=>1/(R(9)-1)>1/R(9)&&sum(n=>1/(R(n)-1),1000,2)>60,
 o:[[['below Σ 1/√n',''],'It is above: a smaller bottom makes a bigger fraction. At n = 9: 0.5 > 0.33.',''],[['above Σ 1/n²',''],'Above a convergent series proves nothing. Compare with a divergent one instead. 1 and 2/n^2 are both above 1/n^2: one diverges, one converges.',''],[['not → 0',''],'The terms do go to 0, since √n grows. Divergence comes from going to 0 too slowly.',''],[['above Σ 1/√n',''],'And p = 0.5 diverges.','']]}]},
{v:[
{see:'mistakes',skill:['Ratio',''],en:'For #Σ \\frac{n^2}{2^n}#, L equals',ko:'',ok:3,chk:()=>near(ratio(n=>n*n/2**n,400),.5,.01),
 o:[['2','That is this term over the next, upside down. The terms shrink for large n, so L is below 1.',''],['1','(n + 1)²/n² tends to 1, but the extra 2 on the bottom stays: 1 × 1/2.',''],['0','The terms tend to 0, but L is the ratio of neighbours, which settles at 0.5.',''],['#\\frac{1}{2}#','(n + 1)²/(2n²) → 1/2.','']]},
{see:'mistakes',skill:['Ratio',''],en:'For #Σ \\frac{3^n}{n!}#, L equals',ko:'',ok:0,chk:()=>ratio(n=>3**n/fac(n),100)<.04,
 o:[['0','3/(n + 1) → 0.',''],['3','You ignored the factorial: (n + 1)! over n! leaves n + 1 on the bottom.',''],['#\\frac{1}{3}#','You flipped the powers. The next term has one extra 3 on top, divided by n + 1.',''],['1','1 comes from pure powers of n. Here 3/(n + 1) at n = 99 is 0.03.','']]}]},
{v:[
{see:'week',skill:['Alternating',''],en:'#Σ \\frac{(−1)^n}{\\sqrt{n}}# is',ko:'',ok:1,chk:()=>sum(n=>1/R(n),10000)>190&&Math.abs(sum(n=>alt(n)/R(n),10001)-sum(n=>alt(n)/R(n),10000))<.011,
 o:[[['absolutely convergent',''],'The sizes 1/√n have p = 0.5, so they add to infinity. Only the signs make it converge.',''],[['conditionally convergent',''],'Signs only.',''],[['divergent',''],'Sizes fall to 0, so the alternating test applies, even though Σ 1/√n diverges.',''],[['geometric',''],'The sizes do not shrink by a fixed factor: 1, 0.71, 0.58.','']]},
{see:'week',skill:['Alternating',''],en:'#Σ \\frac{(−1)^n}{n^3}# is',ko:'',ok:2,chk:()=>sum(n=>n**-3,10000)<1.21,
 o:[[['conditionally convergent',''],'Conditional means the sizes diverge. Here p = 3 gives a finite total of sizes.',''],[['divergent',''],'Terms fall fast to 0, and even their sizes add up to about 1.2.',''],[['absolutely convergent',''],'p = 3 > 1.',''],[['inconclusive, L = 1',''],'L = 1 only means the ratio test cannot help. The p rule decides it.','']]}]},
{v:[
{see:'week',skill:['Real life',''],en:'A ball drops 3 m and each bounce reaches half the last height. Total distance?',ko:'',ok:0,chk:()=>near(3+2*sum(n=>3/2**n,60),9),
 o:[['9 m','3 down, then 2 × 3 for bounces.',''],['6 m','That is 3 ÷ (1/2), counting each height once. After the first drop the ball goes up and down.',''],['12 m','You doubled everything, but the first 3 m is travelled only once: 2 × 6 − 3 = 9.',''],['4.5 m','That stops after one bounce up. The bounces go on: 3 + 3 + 1.5 + ... = 9.','']]},
{see:'week',skill:['Real life',''],en:'A dose adds 100 mg daily and 20% of the drug remains each new day. Long-run level just after a dose?',ko:'',ok:2,chk:()=>{let a=0;for(let i=0;i<60;i++)a=a*.2+100;return near(a,125)},
 o:[['500 mg','You used r = 0.8, the part that leaves. What stays is 20%, so r = 0.2.',''],['120 mg','That is just two days, 100 + 20. Older doses add 4, 0.8 and so on.',''],['125 mg','100 ÷ (1 − 0.2).',''],['80 mg','You multiplied 100 by 0.8. The level after a dose is at least 100.','']]}]}]},

hard:{
goals:[['State each test with its conditions',''],['Bound errors and remainders',''],['Choose a test without hints','']],
idea:[
{id:'week',t:['Tests and conditions',''],b:[{table:[[['test',''],['needs, and what it gives','']],[['term',''],['any series; shows only divergence','']],[['integral',''],['positive, continuous, falling','']],[['compare',''],['positive terms, one direction','']],[['ratio',''],['nonzero terms; L = 1 says nothing','']],[['signs',''],['alternating, sizes fall to 0','']]]},{p:['Errors: integral tail #R_N <= ∫_N^∞ f#, alternating #|S − S_N| <= b_{N+1}#.','']}]},
{id:'mistakes',t:['The 3 commonest mistakes',''],b:[{vs:[{t:['Compared with signs',''],l:['−1 <= \\frac{1}{n^2}','⇒ \\t{converges}']},{t:['Sizes first',''],l:['0 <= |a_n| <= b_n']}]},{vs:[{t:['Sum = integral',''],l:['Σ \\frac{1}{n^2} = 1']},{t:['Only behaviour',''],l:['\\t{sum is in [1, 2]}']}]},{vs:[{t:['Ends skipped',''],l:['|x| < 1 \\t{only}']},{t:['Test x = ±1',''],l:['\\t{by hand}']}]}]}],
mix:[
{v:[
{see:'week',skill:['Sequence',''],en:'#\\lim_{n→∞} (1 − \\frac{2}{n})^n# = ?',ko:'',ok:3,sol:'e⁻²',chk:()=>near(Math.pow(1-2/1e7,1e7),E(-2),1e-3),
 steps:[['n ln(1 − \\frac{2}{n}) → −2','Take ln.',''],['→ e^{−2}','Undo.','']],
 o:[['1','The base tends to 1 but the power to ∞: at n = 100 the value is 0.13. Take ln first.',''],['#e^2#','The minus is lost. A base below 1 cannot give a value above 1.',''],['0','Each base is below 1, but it creeps to 1. At n = 1000 the value is 0.135, not 0.',''],['#e^{−2}#','ln of it tends to −2.','']]},
{see:'week',skill:['Sequence',''],en:'#a_1 = 2, a_{n+1} = \\frac{a_n}{3} + 4# converges to',ko:'',ok:1,sol:'L = L/3 + 4',chk:()=>{let a=2;for(let i=0;i<60;i++)a=a/3+4;return near(a,6)},
 steps:[['\\frac{2L}{3} = 4','Both terms tend to L.',''],['L = 6','Solve.','']],
 o:[['4','You dropped #a_n#/3. Test: 4/3 + 4 = 5.33, so 4 does not reproduce itself.',''],['6','6/3 + 4 = 6.',''],['12','You solved L/3 = 4. The rule keeps L on both sides: L − L/3 = 4.',''],['#\\frac{14}{3}#','That is only #a_2# = 2/3 + 4. The limit is where the terms stop changing.','']]}],
help:[{say:['For powers with n: take ln. For recursions: replace #a_n# and #a_{n+1}# by L and solve.',''],q:'a_{n+1} = \\frac{a_n}{2} + 1',
  steps:[['L = \\frac{L}{2} + 1','Replace.',''],['L = 2','Do yours.','']],
  ck:{ask:['Solve L = L/4 + 3.',''],q:'L = \\frac{L}{4} + 3',o:['4','3','12'],why:['3L/4 = 3 so L = 4: check 1 + 3 = 4. 3 drops L/4: 3/4 + 3 = 3.75, not 3. 12 solved L/4 = 3: 12/4 + 3 = 6, not 12. Rule: L must give itself back.','']}}]},
{v:[
{see:'mistakes',skill:['Integral bound',''],en:'For #Σ \\frac{1}{n^4}#, #R_{10}# is at most',ko:'',ok:0,sol:'∫ x⁻⁴ = 1/(3 · 1000)',chk:()=>sum(n=>n**-4,100000,11)<=1/3000,
 steps:[['∫_{10}^∞ x^{−4} = \\frac{1}{3 · 10^3}','Integral bound.','']],
 o:[['#\\frac{1}{3000}#','1/(3 × 10³).',''],['#\\frac{1}{1000}#','You forgot the 3 from integrating: x^−3 divided by −3.',''],['#\\frac{1}{10000}#','That is one term, 1/10⁴, not the whole tail.',''],['#\\frac{1}{30}#','You lowered the power the wrong amount: x^−4 integrates to x^−3, not x^−1.','']]},
{see:'mistakes',skill:['Alternating bound',''],en:'For #Σ \\frac{(−1)^{n+1}}{n^4}#, #|S − S_4|# is at most',ko:'',ok:2,sol:'b₅ = 1/625',chk:()=>Math.abs(sum(n=>alt(n)/n**4,10000)-sum(n=>alt(n)/n**4,4))<=1/625,
 steps:[['b_5 = \\frac{1}{5^4}','Next term.','']],
 o:[['#\\frac{1}{256}#','That is b₄, already in S₄. The first term left out is b₅. b₄ = 1/256, b₅ = 1/625.',''],['#\\frac{1}{192}#','That is the integral bound 1/(3 × 4³), for all-positive terms. Alternating gives a smaller one.',''],['#\\frac{1}{625}#','Term 5.',''],['#\\frac{1}{5}#','You forgot the power 4: term 5 is 1/5⁴.','']]}],
help:[{say:['All positive: tail ≤ integral from N. Swapping signs: tail ≤ the next term.',''],q:'Σ \\frac{(−1)^n}{n}, N = 5',
  steps:[['b_6 = \\frac{1}{6}','Next term.',''],['\\t{error} <= \\frac{1}{6}','Pick the right rule.','']],
  ck:{ask:['Positive series 1/n². Tail after N = 5 at most?',''],q:'∫_5^∞ x^{−2} dx',o:['\\frac{1}{5}','\\frac{1}{36}','\\frac{1}{25}'],why:['Area from 5 is 1/5. 1/36 is the next term, a rule for alternating series only. 1/25 is term 5, already added. Rule: for positive terms, tail at most the integral from N.','']}}]},
{v:[
{see:'week',skill:['Range of x',''],en:'#Σ_{n=1}^∞ \\frac{x^n}{\\sqrt{n}}# converges exactly for',ko:'',ok:1,sol:'−1 ≤ x < 1',chk:()=>sum(n=>1/R(n),10000)>190&&Math.abs(sum(n=>alt(n)/R(n),10001)-sum(n=>alt(n)/R(n),10000))<.011,
 steps:[['L = |x|','Ratio.',''],['x = 1: \\t{diverges}, x = −1: \\t{converges}','Ends.','']],
 o:[['#|x| < 1#','x = −1 also works: signs swap and 1/√n falls to 0.',''],['#−1 <= x < 1#','Ratio, then both ends.',''],['#−1 <= x <= 1#','At x = 1 it is Σ 1/√n, p = 0.5, which diverges.',''],['#−1 < x <= 1#','The ends are swapped: x = 1 gives all positive 1/√n, x = −1 gives the alternating one.','']]},
{see:'week',skill:['Range of x',''],en:'#Σ_{n=1}^∞ \\frac{x^n}{n · 2^n}# converges exactly for',ko:'',ok:3,sol:'−2 ≤ x < 2',chk:()=>sum(n=>1/n,10000)>9&&Math.abs(sum(n=>-alt(n)/n,10000)+L(2))<.001,
 steps:[['L = \\frac{|x|}{2}','Ratio.',''],['x = 2: \\t{harmonic}; x = −2: \\t{alternating}','Ends.','']],
 o:[['#−1 <= x < 1#','The 2 to the n changes the radius: the ratio is |x|/2, so |x| < 2.',''],['#|x| < \\frac{1}{2}#','You multiplied by 2 instead of dividing. At x = 1 the terms are 1/(n·2^n), which converges.',''],['#−2 < x <= 2#','x = 2 gives the harmonic series, divergent; x = −2 gives the alternating one.',''],['#−2 <= x < 2#','Radius 2, one end in.','']]}],
help:[{say:['Find L in terms of x, solve L < 1, then put each end into the series and test it.',''],q:'Σ \\frac{x^n}{n}',
  steps:[['|x| < 1','Ratio.',''],['−1 <= x < 1','Ends by hand.','']],
  ck:{ask:['L = |x|/3. Which |x| give L < 1?',''],q:'\\frac{|x|}{3} < 1',o:['|x| < 3','|x| < \\frac{1}{3}','x < 3'],why:['Multiply by 3: |x| < 3. At x = 2, L = 0.67. 1/3 divided instead: x = 1 gives L = 0.33, fine, yet it is left out. x < 3 allows x = −9, L = 3. Rule: solve |x|/3 < 1 on both sides.','']}}]}],
test:[
{v:[
{see:'week',skill:['Definition',''],en:'#Σ a_n = S# means',ko:'',ok:2,chk:()=>near(sum(n=>.5**n,40),1),
 o:[[['#a_n → S#',''],'That is about single terms. For halves, terms tend to 0 while the sum is 1.',''],[['the last total is S',''],'There is no last total. S is what the totals approach. For halves the totals 0.5, 0.75, 0.875 approach 1.',''],[['#S_N → S#',''],'Limit of partial sums.',''],[['every #S_N = S#',''],'The totals 0.5, 0.75, 0.875 never equal 1, they only approach it.','']]},
{see:'week',skill:['Definition',''],en:'If #S_N = \\frac{2N}{N + 1}#, then #Σ a_n# equals',ko:'',ok:0,chk:()=>near(2*N/(N+1),2),
 o:[['2','Limit of S_N.',''],['1','That is #S_1# = 2/2, only the first term. Let N grow.',''],['0','#a_n# tends to 0, but the sum is the limit of #S_N#, which is 2.',''],[['diverges',''],'#S_N# tends to 2 because the front numbers give 2/1. A finite limit means it converges.','']]}]},
{v:[
{see:'mistakes',skill:['Telescoping',''],en:'#Σ_{n=1}^∞ (\\frac{1}{2n − 1} − \\frac{1}{2n + 1})# = ?',ko:'',ok:1,chk:()=>near(sum(n=>1/(2*n-1)-1/(2*n+1),100000),1),
 o:[['#\\frac{1}{2}#','1/2 belongs to 1/((2n−1)(2n+1)), which is half of this difference.',''],['1','Only 1/1 survives.',''],['0','Terms tend to 0 but their total does not: the first term is already 2/3.',''],['#\\frac{2}{3}#','That is the first term only. Later ones add 2/15, 2/35, ...','']]},
{see:'mistakes',skill:['Telescoping',''],en:'#Σ_{n=1}^∞ (\\frac{1}{n + 2} − \\frac{1}{n + 3})# = ?',ko:'',ok:3,chk:()=>near(sum(n=>1/(n+2)-1/(n+3),100000),1/3),
 o:[['#\\frac{1}{2}#','You used b = 1/(n + 1). At n = 1 the first piece is 1/3.',''],['1','Nothing gives 1: the only survivor is the first piece 1/(1 + 2).',''],['#\\frac{1}{4}#','1/4 cancels with the next bracket. The survivor is 1/3.',''],['#\\frac{1}{3}#','First piece.','']]}]},
{v:[
{see:'week',skill:['Term test',''],en:'#Σ (\\frac{n}{n + 1})^n#',ko:'',ok:0,chk:()=>near(Math.pow(1e6/(1e6+1),1e6),1/Math.E),
 o:[[['diverges, terms → 1/e',''],'Not 0, so no sum.',''],[['converges, base < 1',''],'The base changes with n, so it is not geometric. The terms tend to 0.37, not 0.',''],[['converges, terms → 0',''],'The terms tend to 1/e = 0.37, because (1 + 1/n)^n tends to e.',''],[['diverges, terms → 1',''],'The base tends to 1, but with the power n the value tends to 1/e. The verdict holds, the reason not.','']]},
{see:'week',skill:['Term test',''],en:'#Σ n sin(\\frac{1}{n})#',ko:'',ok:2,chk:()=>near(1e6*Math.sin(1e-6),1),
 o:[[['converges, sin → 0',''],'sin(1/n) tends to 0, but it is multiplied by n. The product tends to 1.',''],[['diverges like Σ 1/n',''],'The terms do not even go to 0: n sin(1/n) → 1. It diverges much faster than harmonic.',''],[['diverges, terms → 1',''],'Term test.',''],[['converges to 1',''],'1 is the limit of the terms, not the sum. Adding about 1 forever grows.','']]}]},
{v:[
{see:'week',skill:['Integral',''],en:'#Σ_{n=2}^∞ \\frac{1}{n ln n}#',ko:'',ok:3,chk:()=>L(L(1e6))-L(L(2))>2.9,
 o:[[['converges, below 1/n',''],'Below a divergent series proves nothing. The integral ln(ln x) grows without end. At x = 10^6 it is 2.6 and still climbing.',''],[['converges, terms → 0',''],'Terms to 0 is not enough, here they go to 0 and the totals still grow, very slowly.',''],[['converges like 1/n²',''],'ln n is far smaller than n: at n = 100, n ln n = 461 while n² = 10000. Compare with 1/n instead.',''],[['diverges, ln(ln x)',''],'The integral is infinite.','']]},
{see:'week',skill:['Integral',''],en:'#Σ n e^{−n^2}#',ko:'',ok:1,chk:()=>sum(n=>n*E(-n*n),20)<.5,
 o:[[['diverges, has n',''],'The exponential e^(−n²) shrinks far faster than n grows. The third term is 0.0004.',''],[['converges, area 1/(2e)',''],'u = x² works.',''],[['sum equals 1/(2e)',''],'The test compares behaviour only. The first term 1/e is already bigger than that area.',''],[['cannot be tested',''],'x e^(−x²) is positive, continuous and falling from 1, so the integral test applies.','']]}]},
{v:[
{see:'mistakes',skill:['Limit comparison',''],en:'#Σ \\frac{2n + 3}{\\sqrt{n^5 + 1}}#',ko:'',ok:0,chk:()=>near((2e4+3)/Math.sqrt(1e20+1)*1e6,2),
 o:[[['converges, like n^−1.5',''],'n/n^2.5.',''],[['diverges, like 1/n',''],'√(n⁵) = n^2.5, not n². So the term is about 2/n^1.5.',''],[['diverges, like n',''],'The root on the bottom matters most: it grows like n^2.5, faster than the top.',''],[['converges, like n^−5',''],'You ignored the root and the top. n divided by n^2.5 is n^−1.5.','']]},
{see:'mistakes',skill:['Limit comparison',''],en:'#Σ \\frac{n + 1}{\\sqrt{n^4 + 2}}#',ko:'',ok:2,chk:()=>near((1e6+1)/Math.sqrt(1e24+2)*1e6,1),
 o:[[['converges, like 1/n²',''],'√(n⁴) = n² is the bottom, but the top n remains: n/n² = 1/n.',''],[['converges, like 1/n³',''],'You used n⁴ without the root and forgot the top. The ratio to 1/n³ grows without end.',''],[['diverges, like 1/n',''],'n/n² = 1/n.',''],[['diverges, terms → 1',''],'The terms go to 0: at n = 100 the term is about 0.01. It is too slow, not stuck at 1.','']]}]},
{v:[
{see:'week',skill:['Classify',''],en:'#Σ (−1)^n \\frac{n}{n^2 + 4}#',ko:'',ok:1,chk:()=>sum(n=>n/(n*n+4),10000)>7&&10/104<9/85,
 o:[[['absolutely convergent',''],'The sizes behave like 1/n, which diverges. So not absolute.',''],[['conditionally convergent',''],'Sizes fall to 0.',''],[['divergent',''],'Sizes diverge when added, but the alternating test still works: they fall to 0 after n = 2.',''],[['geometric',''],'There is no fixed ratio between neighbours. The sizes 1/5, 2/8, 3/13 have ratios 1.25 and 0.92.','']]},
{see:'week',skill:['Classify',''],en:'#Σ (−1)^n \\frac{n}{n^3 + 1}#',ko:'',ok:3,chk:()=>sum(n=>n/(n**3+1),10000)<1.65,
 o:[[['conditionally convergent',''],'The sizes are below 1/n², which adds to a finite number. So it is stronger than conditional.',''],[['divergent',''],'Sizes tend to 0 and even add up.',''],[['ratio test: converges',''],'The ratio test gives L = 1 for rational functions and cannot decide. Compare instead.',''],[['absolutely convergent',''],'Below 1/n².','']]}]}]}
});
}
