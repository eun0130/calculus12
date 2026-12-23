/* University prep day 23. Comparison and integral tests: judge a series you cannot add. */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), L=Math.log, R=Math.sqrt;
const sum=(f,N=1000,s=1)=>{let t=0;for(let n=s;n<=N;n++)t+=f(n);return t};
/* numeric area from a to b */
const area=(f,a,b,m=2000)=>{const h=(b-a)/m;return sum(i=>f(a+(i-.5)*h),m)*h};
const boxes=(f,shift=0)=>plot({x:[0,7.5],y:[-.1,1.2],h:150,xt:[1,3,5,7],yt:[1],items:[...[1,2,3,4,5,6].map(n=>['box',n-shift,0,n+1-shift,f(n),'sky']),['f',f,'red',.85,7.5]]});

LESSON({id:'u23',min:40,
easy:{
goals:[['Know which p-series converge',''],['Compare a series with a simple one',''],['Use an integral to judge a sum','']],
idea:[
{id:'why',t:['No formula? Still decide',''],b:[{say:['Most series have no sum formula like the geometric one. But we can still ask: does it converge? Compare it with something we know, or with an area you can integrate.','']},{uses:[['Computers','','Is it worth adding more terms?',''],['Physics','','Is a total energy finite?',''],['Next','','Power and Taylor series rely on this.','']]}]},
{id:'book1',t:['p-series',''],b:[{p:['A **p-series** is #Σ \\frac{1}{n^p}#. It **converges if p > 1** and **diverges if p <= 1**.','']},{p:['With p = 1 it is the **harmonic series**. Group it: 1/3 + 1/4 is more than 1/2, so is 1/5 + ... + 1/8. Endless halves grow without end.','']},{p:['Example: #Σ \\frac{1}{n^2}# converges. #Σ \\frac{1}{\\sqrt{n}}# has p = 0.5, so it diverges.','']}]},
{id:'book2',t:['Comparing',''],b:[{p:['For positive terms only. If #a_n <= b_n# and #Σ b_n# converges, then #Σ a_n# converges: it stays under a ceiling.','']},{p:['If #a_n >= b_n# and #Σ b_n# diverges, then #Σ a_n# diverges too.','']},{p:['Example: #\\frac{1}{n^2 + 1} < \\frac{1}{n^2}#. At n = 3: 0.1 < 0.11. So the smaller series converges.','']}]},
{id:'see',t:['Boxes under a curve',''],b:[{fig:()=>boxes(x=>1/x)},{say:['Each box has width 1 and height 1/n, so its area is one term. The boxes cover more than the area under 1/x, and that area grows like ln x, forever.','']}]},
{id:'mist',t:['Two common mistakes',''],b:[{vs:[{t:['Terms → 0, converges',''],l:['Σ \\frac{1}{n}','\\t{converges}']},{t:['It diverges',''],l:['\\t{totals pass}','\\t{every number}']}]},{vs:[{t:['Wrong direction',''],l:['\\frac{1}{n^2} < \\frac{1}{n}','\\t{so diverges}']},{t:['No conclusion',''],l:['\\t{below a divergent}','\\t{says nothing}']}]}]},
{id:'one',t:['Say it in one sentence',''],b:[{say:['**Smaller than a finite sum is finite; bigger than an infinite sum is infinite.**','']},{map:[['ucomp','Today: comparison test',''],['upser','p-series',''],['uintest','Integral test',''],['uimproper','Improper integrals','']]}]}],
steps:[
{id:'ex1',t:['Name the p',''],b:[{q:'Σ \\frac{1}{n \\sqrt{n}}',walk:[['n \\sqrt{n} = n^{1.5}','Add the exponents 1 and 1/2.',''],['p = 1.5','Read the p.',''],['p > 1','Above the border.',''],['\\t{converges}','By the p-series rule.','']]}]},
{id:'ex2',t:['Smaller than finite',''],b:[{q:'Σ \\frac{1}{n^2 + 5}',walk:[['n^2 + 5 > n^2','A bigger bottom.',''],['\\frac{1}{n^2 + 5} < \\frac{1}{n^2}','So a smaller term.',''],['Σ \\frac{1}{n^2} \\t{ converges}','p = 2.',''],['\\t{ours converges}','It stays below a finite total.','']]}]},
{id:'ex3',t:['Bigger than infinite',''],b:[{q:'Σ_{n=2}^∞ \\frac{1}{n − 1}',walk:[['n − 1 < n','A smaller bottom.',''],['\\frac{1}{n − 1} > \\frac{1}{n}','So a bigger term.',''],['Σ \\frac{1}{n} \\t{ diverges}','Harmonic.',''],['\\t{ours diverges}','Bigger than endless is endless.','']]}]},
{id:'ex4',t:['Use an integral',''],b:[{q:'Σ \\frac{1}{n^2}',walk:[['∫_1^B \\frac{dx}{x^2} = 1 − \\frac{1}{B}','Area under 1 over x squared.',''],['→ 1','The area is finite.',''],['Σ_{n=2}^∞ \\frac{1}{n^2} <= 1','Later boxes fit under the curve.',''],['\\t{total} <= 2','Add the first term 1. So it converges.','']]}]}],
drill:[
{q:'Σ \\frac{1}{n^3}',chk:()=>sum(n=>1/n**3,5000)<1.21,hint:['Read p.',''],
 steps:[['p = 3','The power on n.',''],['3 > 1','Above 1.',''],['\\t{converges}','p-series.','']],
 help:[{say:['A p-series is 1 over n to the power p. It has a finite total only when p is bigger than 1. Say which happens.',''],q:'Σ \\frac{1}{n^4}',
  steps:[['p = 4 > 1','Read p.',''],['\\t{converges}','Your power differs.','']],
  ck:{ask:['p-series converges when p > 1. Which one converges?',''],q:'Σ \\frac{1}{n^p}',o:['p = 1.1','p = 1','p = 0.9'],why:['1.1 is above 1. p = 1 is harmonic: 1/3 + 1/4 > 1/2, 1/5 to 1/8 > 1/2, forever. p = 0.9 has bigger terms than 1/n: at n = 2, 0.54 > 0.5. Rule: converges only when p > 1.','']}}]},
{q:'Σ \\frac{1}{\\sqrt{n}}',chk:()=>sum(n=>1/R(n),10000)>190,hint:['A root is a power of one half.',''],
 steps:[['\\sqrt{n} = n^{0.5}','Rewrite.',''],['p = 0.5 <= 1','Below the border.',''],['\\t{diverges}','p-series.','']],
 help:[{say:['Rewrite a root as a power: √n is n to the 1/2. Then use the p rule: converge only if p is above 1.',''],q:'Σ \\frac{1}{\\root{3}{n}}',
  steps:[['p = \\frac{1}{3}','Rewrite.',''],['\\t{diverges}','Yours is a square root.','']],
  ck:{ask:['Which p does n² × √n give on the bottom?',''],q:'n^2 \\sqrt{n} = n^p',o:['2.5','1','1.5'],why:['Powers add: 2 + 0.5 = 2.5. Check n = 4: 16 × 2 = 32 = 4^2.5. The 1 multiplied them. The 1.5 subtracted. Rule: multiplying powers adds the exponents.','']}}]},
{q:'Σ \\frac{1}{2^n + 5}',chk:()=>sum(n=>1/(2**n+5),60)<1,hint:['What is a slightly bigger, easy term?',''],
 steps:[['\\frac{1}{2^n + 5} < \\frac{1}{2^n}','Drop the 5: bigger.',''],['Σ \\frac{1}{2^n} = 1','Geometric.',''],['\\t{converges}','Below a finite total.','']],
 help:[{say:['To show convergence, find a bigger series you know converges. Making the bottom smaller makes the fraction bigger.',''],q:'Σ \\frac{1}{3^n + 1}',
  steps:[['< \\frac{1}{3^n}','Drop the 1.',''],['\\t{converges}','Geometric, r = 1/3.','']],
  ck:{ask:['Which is bigger than 1 over (n³ + 7)?',''],q:'\\frac{1}{n^3 + 7}',o:['\\frac{1}{n^3}','\\frac{1}{n^3 + 8}','\\frac{1}{7n^3}'],why:['A smaller bottom is a bigger fraction. n = 2: 1/8 > 1/15. n³ + 8 is a larger bottom: 1/16 < 1/15. 1/(7n³) = 1/56, smaller. Rule: drop the added number on the bottom to get a bigger term.','']}}]},
{q:'Σ \\frac{n + 1}{n^2}',chk:()=>sum(n=>(n+1)/n**2,100000)>12,hint:['Compare with 1/n.',''],
 steps:[['\\frac{n + 1}{n^2} = \\frac{1}{n} + \\frac{1}{n^2}','Split.',''],['>= \\frac{1}{n}','Bigger than harmonic.',''],['\\t{diverges}','Comparison.','']],
 help:[{say:['To show divergence, find a smaller series you know diverges. Usually it is 1 over n.',''],q:'Σ \\frac{2}{n}',
  steps:[['>= \\frac{1}{n}','Bigger than harmonic.',''],['\\t{diverges}','Do the same with yours.','']],
  ck:{ask:['(n + 2)/n² is at least what?',''],q:'\\frac{n + 2}{n^2}',o:['\\frac{1}{n}','\\frac{2}{n}','\\frac{1}{n^0}'],why:['n + 2 > n, so it beats n/n² = 1/n. At n = 10: 0.12 > 0.1. 2/n = 0.2 is above it. 1/n⁰ = 1 is far above. Rule: for divergence, find a smaller divergent term.','']}}]}],
memo:{t:['Tests in short',''],cards:[[['p-series converges?',''],['only if p > 1','']],[['Smaller than finite?',''],['converges','']],[['Bigger than infinite?',''],['diverges','']],['#Σ \\frac{1}{n}#',['diverges','']]]},
mix:[
{v:[
{see:'book1',skill:['p-series',''],en:'Which series converges?',ko:'',ok:2,sol:'p = 2 > 1',chk:()=>sum(n=>1/n**2,5000)<1.65&&sum(n=>1/n,5000)>9,
 steps:[['p > 1','Only one has it.','']],
 o:[['#Σ \\frac{1}{n}#','p = 1 is the border and it diverges: 1/3 + 1/4 > 1/2, 1/5 to 1/8 > 1/2, forever. Terms going to 0 is not enough.',''],['#Σ \\frac{1}{\\sqrt{n}}#','p = 0.5. Its terms are bigger than 1/n: at n = 4, 0.5 > 0.25. So it diverges even faster.',''],['#Σ \\frac{1}{n^2}#','p = 2, above 1.',''],['#Σ n^{−0.5}#','A negative exponent means 1/n^0.5, so p = 0.5, below 1. The minus sign does not make it converge.','']]},
{see:'book1',skill:['p-series',''],en:'Which series diverges?',ko:'',ok:0,sol:'p = 2/3',chk:()=>sum(n=>n**(-2/3),10000)>50,
 steps:[['p = \\frac{2}{3} <= 1','Diverges.','']],
 o:[['#Σ n^{−2/3}#','p = 2/3 is below 1.',''],['#Σ n^{−3/2}#','p = 3/2 is above 1, so it converges. Do not swap the fraction: the exponent is 1.5.',''],['#Σ \\frac{1}{n^{1.01}}#','1.01 is just above 1, so it converges, although very slowly. The border is exact.',''],['#Σ \\frac{1}{n^5}#','p = 5 converges fast: 1 + 1/32 + 1/243 + ... stays near 1.04.','']]}],
help:[{say:['Write the term as 1 over n to the p. Converges if p > 1, diverges if p is 1 or less.',''],q:'Σ \\frac{1}{n^2}',
  steps:[['p = 2','Read.',''],['\\t{converges}','Find p in each choice.','']],
  ck:{ask:['What is p for 1 over n³ × n?',''],q:'\\frac{1}{n^3 · n}',o:['4','3','2'],why:['n³ × n = n⁴: at n = 2, 8 × 2 = 16 = 2⁴. The 3 forgot the extra n: 2³ = 8, not 16. The 2 subtracted the exponents: 2² = 4. Rule: multiplying powers adds the exponents.','']}}]},
{v:[
{see:'book2',skill:['Compare',''],en:'#Σ \\frac{1}{n^2 + 3n}# is',ko:'',ok:1,sol:'\\t{below} 1/n²',chk:()=>sum(n=>1/(n*n+3*n),5000)<1,
 steps:[['< \\frac{1}{n^2}','Smaller than p = 2.','']],
 o:[[['divergent, like 1/n',''],'You looked at 3n only. The strongest power is n²: at n = 100 the term is 1/10300, far below 1/100.',''],[['convergent, below 1/n²',''],'Smaller than a convergent p-series.',''],[['divergent, as terms → 0',''],'Terms tending to 0 never proves divergence. Geometric halves tend to 0 and converge.',''],[['no test works',''],'The bottom is bigger than n², so the term is under 1/n². That comparison decides it.','']]},
{see:'book2',skill:['Compare',''],en:'#Σ \\frac{3}{n − 0.5}# is',ko:'',ok:3,sol:'\\t{above} 1/n',chk:()=>sum(n=>3/(n-.5),10000)>25,
 steps:[['> \\frac{1}{n}','Bigger than harmonic.','']],
 o:[[['convergent, as terms → 0',''],'Terms going to 0 proves nothing about convergence. 1/n also goes to 0 and diverges.',''],[['convergent, p = 2',''],'The bottom is n to the power 1, not 2. Taking away 0.5 does not change the power.',''],[['convergent, below 1/n',''],'It is above 1/n, not below: at n = 2 it is 2 versus 0.5. Bigger top, smaller bottom.',''],[['divergent, above 1/n',''],'Bigger than the harmonic series.','']]}],
help:[{say:['Find the biggest power on the bottom. Then check whether your term is under a convergent one, or over a divergent one.',''],q:'Σ \\frac{1}{n^2 + 1}',
  steps:[['< \\frac{1}{n^2}','Bigger bottom.',''],['\\t{converges}','Do the same.','']],
  ck:{ask:['1/(n³ + n) is below which convergent term?',''],q:'\\frac{1}{n^3 + n}',o:['\\frac{1}{n^3}','\\frac{1}{n^4}','\\frac{1}{2n^3}'],why:['At n = 2: 1/10 < 1/8. 1/n⁴ = 1/16 is smaller than the term. 1/(2n³) = 1/16 is smaller too, not a ceiling. Rule: a ceiling must be bigger than the term and converge.','']}}]}],
test:[
{v:[
{see:'book1',skill:['p-series',''],en:'#Σ \\frac{1}{n^p}# converges exactly when',ko:'',ok:1,chk:()=>sum(n=>n**-1.5,5000)<2.7&&sum(n=>1/n,5000)>9,
 o:[['#p >= 1#','p = 1 is the harmonic series, which diverges. The border itself is not included.',''],['#p > 1#','Strictly above 1.',''],['#p > 0#','p = 0.5 gives terms bigger than 1/n, so it diverges. Terms going to 0 is not enough.',''],['#p > 2#','p = 1.5 already converges: it is under the area of x^−1.5, which is finite.','']]},
{see:'book1',skill:['p-series',''],en:'#Σ \\frac{1}{\\sqrt{n^3}}#',ko:'',ok:0,chk:()=>sum(n=>n**-1.5,100000)<2.7,
 o:[[['converges, p = 1.5',''],'√(n³) = n^1.5.',''],[['diverges, a root',''],'A root alone does not decide. √(n³) = n^1.5: at n = 4 it is 8. The exponent 1.5 is above 1.',''],[['diverges, p = 2/3',''],'You flipped the fraction. The cube is inside, the square root outside: 3 ÷ 2 = 1.5.',''],[['converges, p = 3',''],'You ignored the root. At n = 4 the bottom is 8, not 64. The exponent is halved to 1.5.','']]}]},
{v:[
{see:'book2',skill:['Direction',''],en:'You know #a_n <= \\frac{1}{n}# and #a_n > 0#. Then #Σ a_n#',ko:'',ok:3,chk:()=>1/4<=1/2&&sum(n=>1/n**2,100)<2,
 o:[[['converges',''],'#a_n# = 1/(2n) is below 1/n and diverges. Being under a divergent series gives no ceiling.',''],[['diverges',''],'#a_n# = 1/n² is below 1/n and converges. Below a divergent series anything can happen.',''],[['equals Σ 1/n',''],'An inequality does not make them equal: 1/n² is much smaller than 1/n.',''],[['may do either',''],'1/n² converges, 1/(2n) diverges.','']]},
{see:'book2',skill:['Direction',''],en:'You know #a_n >= \\frac{1}{n^2}#. Then #Σ a_n#',ko:'',ok:2,chk:()=>sum(n=>1/n,100)>sum(n=>1/n**2,100),
 o:[[['converges',''],'#a_n# = 1 is above 1/n² and clearly diverges. Above a convergent series gives no ceiling.',''],[['diverges',''],'#a_n# = 2/n² is above 1/n² and converges. Being bigger than a finite sum says nothing.',''],[['may do either',''],'2/n² converges, 1/n diverges.',''],[['has sum above 2',''],'#a_n# = 1/n² itself satisfies it and sums to about 1.64, below 2.','']]}]},
{v:[
{see:'see',skill:['Area',''],en:'Why does #Σ \\frac{1}{n}# diverge?',ko:'',ok:2,chk:()=>sum(n=>1/n,1000)>L(1001),
 o:[[['terms do not → 0',''],'They do tend to 0: 1/1000 is tiny. The totals grow anyway, because the terms shrink too slowly.',''],[['every term is above 1',''],'Only the first is 1; the rest are smaller. Size of one term is not the reason.',''],[['boxes beat area ln x',''],'The area grows without end.',''],[['r = 1',''],'This is not geometric: the ratios 1/2, 2/3, 3/4 change, so no single r exists.','']]},
{see:'see',skill:['Area',''],en:'The boxes of height 1/n cover at least the area',ko:'',ok:0,chk:()=>sum(n=>1/n,100)>L(101),
 o:[[['under 1/x',''],'Each box top is at or above the curve.',''],[['under 1/x², only',''],'The boxes are 1/n tall, matching the curve 1/x, not 1/x². At x = 4 the box is 0.25.',''],[['of one square',''],'The first box alone is one square. Two boxes already give 1.5, and they never stop.',''],[['that is finite',''],'The area under 1/x up to B is ln B, which passes every number as B grows.','']]}]},
{v:[
{see:'mist',skill:['Compare',''],en:'#Σ \\frac{1}{4^n + n}#',ko:'',ok:1,chk:()=>sum(n=>1/(4**n+n),40)<1/3,
 o:[[['diverges, harmonic',''],'The + n is tiny beside 4^n: at n = 5 the bottom is 1029. The geometric part decides.',''],[['converges, below (1/4)^n',''],'Smaller than a geometric series.',''],[['sum is exactly 1/3',''],'1/3 is the sum of the bigger series (1/4)^n. Ours is smaller, about 0.28.',''],[['cannot be decided',''],'Dropping n makes each term bigger: 1/4^n. That ceiling converges, so ours does.','']]},
{see:'mist',skill:['Compare',''],en:'#Σ \\frac{ln n}{n}# from n = 3',ko:'',ok:3,chk:()=>L(3)>1&&sum(n=>L(n)/n,10000,3)>40,
 o:[[['converges, terms → 0',''],'Terms tending to 0 is needed but not enough. Here each term is even bigger than 1/n.',''],[['converges, ln is slow',''],'Slow growth on top still makes terms bigger than 1/n when ln n > 1, that is from n = 3.',''],[['converges, p = 2',''],'The bottom is n^1, and ln n on top is not a negative power. No p = 2 appears.',''],[['diverges, above 1/n',''],'ln n > 1 from n = 3.','']]}]}]},

hard:{
goals:[['State the integral test with its conditions',''],['Use limit comparison',''],['Bound the error of a partial sum','']],
idea:[
{id:'hstate',t:['Integral test',''],easy:'see',b:[{say:['Let f be positive, continuous and decreasing on #[1, ∞)# with #a_n = f(n)#. Then #Σ a_n# converges exactly when #∫_1^∞ f dx# does.','']},{fig:()=>boxes(x=>1/(x*x))},{math:'∫_1^{N+1} f <= S_N <= a_1 + ∫_1^N f'},{p:['The sum is not the integral. See [[uimproper]].','']}]},
{id:'hcmp',t:['Why comparison works',''],easy:'book2',b:[{say:['Let #0 <= a_n <= b_n#. Partial sums of #a_n# increase and stay below #Σ b_n#. Increasing and bounded sequences converge.','']},{p:['Positivity is essential: #a_n = −1# is below #\\frac{1}{n^2}#, yet #Σ a_n# diverges. A finite number of early terms never changes convergence, so the inequality is only needed from some N on.','']}]},
{id:'hlimit',t:['Limit comparison',''],b:[{say:['For positive terms, if #\\lim \\frac{a_n}{b_n} = c# with #0 < c < ∞#, both series behave the same.','']},{p:['Why: far out #\\frac{c}{2} b_n < a_n < 2c b_n#, then compare.','']},{p:['Choose #b_n# from the strongest powers on top and bottom: #\\frac{3n}{n^3 − 2}# behaves like #\\frac{1}{n^2}#.','']}]},
{id:'hbound',t:['How much is left?',''],b:[{say:['Under the integral test conditions, the remainder #R_N = S − S_N# satisfies','']},{math:'∫_{N+1}^∞ f <= R_N <= ∫_N^∞ f'},{p:['For #\\frac{1}{n^2}# this says #\\frac{1}{N + 1} <= R_N <= \\frac{1}{N}#.','']}]}],
steps:[
{id:'hx1',t:['A slow one',''],b:[{q:'Σ_{n=2}^∞ \\frac{1}{n ln n}',walk:[['f = \\frac{1}{x ln x}','Positive and decreasing for x from 2.',''],['u = ln x, du = \\frac{dx}{x}','Substitute.',''],['∫ \\frac{du}{u} = ln(ln x)','Grows without end.',''],['\\t{diverges}','Though terms are below 1/n from n = 3.','']]}]},
{id:'hx2',t:['Limit comparison',''],b:[{q:'Σ_{n=2}^∞ \\frac{3n + 1}{n^3 − 2}',walk:[['b_n = \\frac{1}{n^2}','Strongest: n over n cubed.',''],['\\frac{a_n}{b_n} = \\frac{3n^3 + n^2}{n^3 − 2}','Divide.',''],['→ 3','Positive and finite.',''],['\\t{converges}','Same as p = 2.','']]}]},
{id:'hx3',t:['How many terms?',''],b:[{q:'Σ \\frac{1}{n^2}, \\t{error} <= 0.01',walk:[['R_N <= ∫_N^∞ \\frac{dx}{x^2}','Remainder bound.',''],['= \\frac{1}{N}','The improper integral.',''],['\\frac{1}{N} <= 0.01','What we want.',''],['N = 100','100 terms are enough.','']]}]}],
drill:[
{q:'Σ \\frac{n}{n^2 + 1}',chk:()=>area(x=>x/(x*x+1),1,100)>3.8,hint:['Integrate: the top is half the derivative of the bottom.',''],
 steps:[['∫_1^B \\frac{x}{x^2 + 1} dx','f decreases for x from 1.',''],['= \\frac{1}{2} ln \\frac{B^2 + 1}{2}','Substitution.',''],['→ ∞, \\t{diverges}','So the series does.','']],
 help:[{say:['Integral test: if the area under the decreasing positive curve is infinite, the series diverges.',''],q:'Σ \\frac{1}{n + 1}',
  steps:[['∫ = ln(x + 1)','Integrate.',''],['\\t{diverges}','Yours needs u = x² + 1.','']],
  ck:{ask:['Integrate 2x/(x² + 3).',''],q:'∫ \\frac{2x}{x^2 + 3} dx',o:['ln(x^2 + 3)','arctan x','\\frac{1}{x^2 + 3}'],why:['The top is the derivative of the bottom: ln. At x = 1 its slope is 2/4. arctan x has slope 1/(1 + x²): at x = 2 that is 0.2, not 4/7. 1/(x² + 3) has slope −2/16. Rule: derivative of the bottom on top gives ln of the bottom.','']}}]},
{q:'Σ \\frac{1}{n^2 − n + 1}',chk:()=>sum(n=>1/(n*n-n+1),5000)<2.8,hint:['Limit compare with 1/n².',''],
 steps:[['\\frac{a_n}{b_n} = \\frac{n^2}{n^2 − n + 1}','b = 1/n².',''],['→ 1','Finite and positive.',''],['\\t{converges}','Like p = 2.','']],
 help:[{say:['Limit comparison: divide your term by a p-series term. A positive finite limit means both behave the same.',''],q:'Σ \\frac{1}{n^2 − 5n + 7}',
  steps:[['\\t{ratio} → 1','With 1/n².',''],['\\t{converges}','Yours is alike.','']],
  ck:{ask:['(2n)/(n² + 1) divided by 1/n tends to?',''],q:'\\frac{2n^2}{n^2 + 1}',o:['2','0','∞'],why:['At n = 100: 20000/10001 = 2.0. So it diverges like 1/n. The 0 lets the bottom win, but powers match. The ∞ lets the top win. Rule: equal powers give the ratio of front numbers.','']}}]},
{q:'Σ \\frac{1}{n^3}, N = 10',ask:['Give the upper bound for #R_{10}#.',''],chk:()=>near(1/200,.005)&&sum(n=>n**-3,100000,11)<=.005,hint:['Integrate from N.',''],
 steps:[['R_N <= ∫_N^∞ x^{−3} dx','Bound.',''],['= \\frac{1}{2N^2}','Integrate.',''],['= 0.005','N = 10.','']],
 help:[{say:['The part you left out is at most the area under the curve from N to infinity.',''],q:'Σ \\frac{1}{n^2}, N = 5',
  steps:[['∫_5^∞ x^{−2} = \\frac{1}{5}','Area.',''],['R_5 <= 0.2','Yours is a cube.','']],
  ck:{ask:['Area of x to the −4 from N to ∞?',''],q:'∫_N^∞ x^{−4} dx',o:['\\frac{1}{3N^3}','\\frac{1}{N^3}','\\frac{4}{N^5}'],why:['x^−3/(−3) from N gives 1/(3N³); N = 1: 1/3. 1/N³ forgot to divide by 3: it gives 1 at N = 1. 4/N⁵ differentiated instead. Rule: x^−4 integrates to x^−3 over −3.','']}}]}],
teach:[
['What does the integral test say?','','"For a positive, continuous, decreasing f, the series of f(n) and the integral of f behave the same." Picture boxes of width 1. Trap: the sum and the area are not the same number.',''],
['Why must terms be positive for comparison?','','"Positive terms make the totals only climb, so a ceiling forces a limit." With signs, totals can jump or fall forever below a ceiling. Trap: comparing series with negative terms.',''],
['When do you use limit comparison?','','"When the term looks like a p-series but the inequality points the wrong way." 1/(n² − n + 1) is above 1/n², yet the ratio tends to 1, so both converge. Trap: a limit of 0 is not the same case.',''],
['How do you bound the error?','','"The tail after N terms is at most the integral from N to infinity." For 1/n² that is 1/N, so 100 terms give error at most 0.01. Trap: confusing the next term with the whole tail.','']],
mix:[
{v:[
{see:'hlimit',skill:['Limit comparison',''],en:'#Σ \\frac{5n^2}{n^4 + 7}# behaves like',ko:'',ok:2,sol:'1/n²',chk:()=>near(5*1e8/(1e16+7)*1e8,5),
 steps:[['\\frac{n^2}{n^4} = \\frac{1}{n^2}','Strongest powers.',''],['\\t{ratio} → 5','Converges.','']],
 o:[[['Σ 1/n, diverges',''],'2 and 4 differ by 2, not 1: n²/n⁴ = 1/n². Check n = 10: the term is 0.05, near 5/100.',''],[['Σ 1/n⁴, converges',''],'That drops the n² on top. The ratio to 1/n⁴ would be 5n², which tends to ∞, so the test cannot use it.',''],[['Σ 1/n², converges',''],'Ratio tends to 5.',''],[['Σ 5, diverges',''],'5 is the ratio of the leading numbers, not the term. The term itself shrinks like 5/n².','']]},
{see:'hlimit',skill:['Limit comparison',''],en:'#Σ \\frac{n}{\\sqrt{n^4 + 1}}# behaves like',ko:'',ok:0,sol:'n/n² = 1/n',chk:()=>near(1e4*1e4/Math.sqrt(1e16+1),1),
 steps:[['\\sqrt{n^4} = n^2','Strongest.',''],['\\frac{n}{n^2} = \\frac{1}{n}','Diverges.','']],
 o:[[['Σ 1/n, diverges',''],'√(n⁴) = n².',''],[['Σ 1/n³, converges',''],'You used n⁴ and forgot the root: √(n⁴) = n². At n = 10 the term is 0.1, not 0.001.',''],[['Σ 1/n², converges',''],'You forgot the n on top. n/n² = 1/n.',''],[['Σ 1, diverges',''],'The bottom grows like n², faster than the top n. The term at n = 100 is 0.01, not 1.','']]}],
help:[{say:['Keep only the strongest power on top and bottom, simplify, then use the p rule.',''],q:'Σ \\frac{n}{n^3 + 2}',
  steps:[['\\frac{n}{n^3} = \\frac{1}{n^2}','Strongest.',''],['\\t{converges}','Same plan.','']],
  ck:{ask:['(n + 4)/(n² + 1) behaves like?',''],q:'\\frac{n + 4}{n^2 + 1}',o:['\\frac{1}{n}','\\frac{1}{n^2}','\\frac{4}{n^2}'],why:['n/n² = 1/n. At n = 100: 104/10001 = 0.0104, near 0.01. 1/n² drops the top n. 4/n² kept the small 4 instead of n. Rule: keep the strongest power on top and on bottom.','']}}]},
{v:[
{see:'hstate',skill:['Conditions',''],en:'Which f may be used in the integral test on #[1, ∞)#?',ko:'',ok:3,chk:()=>Math.exp(-2)<Math.exp(-1),
 steps:[['\\t{positive, continuous, decreasing}','All three.','']],
 o:[['#sin x#','It takes negative values and goes up and down, so boxes are not caught under or over the curve. sin 1 = 0.84 but sin 4 = −0.76.',''],['#x#','It is positive but increasing. The box bounds need a decreasing f; here the terms do not even tend to 0.',''],['#−\\frac{1}{x}#','It is negative and increasing. Factor out −1 first and test 1/x instead.',''],['#e^{−x}#','Positive, continuous, falling.','']]},
{see:'hstate',skill:['Conditions',''],en:'#∫_1^∞ \\frac{dx}{x^2} = 1#. So #Σ \\frac{1}{n^2}#',ko:'',ok:1,chk:()=>sum(n=>n**-2,100000)>1.6&&sum(n=>n**-2,100000)<2,
 steps:[['\\t{converges}','Not equal to 1.',''],['1 <= S <= 2','Bounds.','']],
 o:[[['equals 1',''],'The test compares behaviour, not values. The first term alone is 1, and more is added: the sum is about 1.64.',''],[['converges, sum in [1, 2]',''],'Integral ≤ sum ≤ a₁ + integral.',''],[['diverges',''],'A finite integral means the series converges. Its totals are trapped under 1 + 1 = 2.',''],[['sum below 1',''],'The first term is already 1 and every later term is positive, so the sum is above 1.','']]}],
help:[{say:['Check three things: f is above 0, has no breaks, and goes down. The integral decides convergence, not the value of the sum.',''],q:'f = \\frac{1}{x^3}',
  steps:[['\\t{all three hold}','Positive, smooth, falling.',''],['∫ = \\frac{1}{2}','So the series converges.','']],
  ck:{ask:['Which one is decreasing for x ≥ 1?',''],q:'f(x)',o:['\\frac{1}{x}','x^2','ln x'],why:['1/x: 1, 0.5, 0.33 goes down. x²: 1, 4, 9 goes up. ln x: 0, 0.69, 1.1 goes up. Rule: decreasing means each value is below the one before.','']}}]},
{v:[
{see:'hbound',skill:['Remainder',''],en:'For #Σ \\frac{1}{n^2}#, #R_{50}# is at most',ko:'',ok:0,sol:'1/50',chk:()=>sum(n=>n**-2,1e6,51)<=.02,
 steps:[['∫_{50}^∞ x^{−2} = \\frac{1}{50}','Upper bound.','']],
 o:[['0.02','1/50.',''],['0.0004','That is the term 1/50². The tail has endlessly many terms after it, together about 0.0198.',''],['0.01','That is 1/(2N). The integral of x^−2 from N is 1/N, with no 2.',''],['0.04','That is 2/N, the slope formula by mistake. The area from 50 is exactly 1/50.','']]},
{see:'hbound',skill:['Remainder',''],en:'For #Σ \\frac{1}{n^3}#, #R_{20}# is at most',ko:'',ok:2,sol:'1/(2 · 400)',chk:()=>sum(n=>n**-3,1e6,21)<=1/800,
 steps:[['\\frac{1}{2N^2}','Integral from N.','']],
 o:[['#\\frac{1}{8000}#','That is the term 1/20³, only one of the left-out terms. The whole tail is about 0.0012.',''],['#\\frac{1}{400}#','You forgot the 1/2 from integrating x^−3: x^−2 divided by −2.',''],['#\\frac{1}{800}#','1/(2 × 20²).',''],['#\\frac{1}{20}#','That is the bound for 1/n². With cubes the area is 1/(2N²), much smaller.','']]}],
help:[{say:['The tail after N terms is at most the area under f from N to infinity.',''],q:'Σ \\frac{1}{n^2}, N = 10',
  steps:[['\\frac{1}{N} = 0.1','Area from 10.',''],['R_{10} <= 0.1','Use your N and power.','']],
  ck:{ask:['Tail bound of 1/n² after 4 terms.',''],q:'∫_4^∞ x^{−2} dx',o:['\\frac{1}{4}','\\frac{1}{16}','\\frac{1}{5}'],why:['−1/x from 4 to ∞ gives 1/4. 1/16 is one term, 1/4², not the whole tail. 1/5 is the lower bound, the area from 5. Rule: the tail after N is at most the area from N.','']}}]}],
test:[
{v:[
{see:'hcmp',skill:['Theory',''],en:'Comparison for convergence needs',ko:'',ok:2,chk:()=>sum(()=>-1,100)===-100&&-1<=1,
 o:[[['#a_n <= b_n# only',''],'#a_n# = −1 is below every #b_n# = 1/n² and diverges. Terms must also be at least 0.',''],[['#a_n >= b_n >= 0#',''],'That direction proves divergence, not convergence. Being above a small series gives no ceiling. 1 is above 1/n^2, yet 1 + 1 + 1 + ... diverges.',''],[['#0 <= a_n <= b_n#, far out',''],'Early terms do not matter.',''],[['#a_n → 0#',''],'Terms tending to 0 is not a comparison: 1/n tends to 0 and diverges.','']]},
{see:'hcmp',skill:['Theory',''],en:'Why does a positive series with bounded totals converge?',ko:'',ok:1,chk:()=>sum(n=>.5**n,30)<=1,
 o:[[['its terms are equal',''],'Terms need not be equal; equal positive terms would even make the totals unbounded. 2 + 2 + 2 + ... passes any number.',''],[['totals rise, have a ceiling',''],'Monotone and bounded.',''],[['bounded always converges',''],'Totals of 1 − 1 + 1 − ... are 1, 0, 1, 0: bounded without a limit. Rising is needed.',''],[['it is geometric',''],'Σ 1/n² has bounded totals and is not geometric. The reason is about rising totals.','']]}]},
{v:[
{see:'hstate',skill:['Integral',''],en:'#Σ n e^{−n}# converges because',ko:'',ok:0,chk:()=>area(x=>x*Math.exp(-x),1,40)<.74,
 o:[[['∫ x e^{−x} from 1 is 2/e',''],'Parts gives −(x + 1)e^{−x}.',''],[['e^{−n} → 0 alone',''],'The factor n matters too, and terms tending to 0 is never a proof. An integral or ratio is needed.',''],[['it is geometric',''],'The ratio (n+1)/(ne) changes with n, so it is not geometric.',''],[['n < e^n only',''],'This only shows terms are below 1, and adding terms below 1 can still diverge.','']]},
{see:'hstate',skill:['Integral',''],en:'#Σ_{n=2}^∞ \\frac{1}{n (ln n)^2}#',ko:'',ok:3,chk:()=>area(x=>1/(x*L(x)**2),2,1000)<1/L(2),
 o:[[['diverges like 1/(n ln n)',''],'The square matters: with u = ln x the integral is ∫ du/u² = 1/ln 2 = 1.44, finite. Only ∫ du/u, for 1/(n ln n), is infinite.',''],[['diverges, above 1/n²',''],'Being above a convergent series proves nothing. Use u = ln x: the area is 1/ln 2.',''],[['converges, below 1/n²',''],'It is not below 1/n²: (ln n)² is much smaller than n. Use the integral instead.',''],[['converges, area 1/ln 2',''],'∫ du/u² from ln 2.','']]}]},
{v:[
{see:'hlimit',skill:['Limit comparison',''],en:'#Σ sin(\\frac{1}{n})#',ko:'',ok:1,chk:()=>near(Math.sin(1e-6)*1e6,1),
 o:[[['converges, sin ≤ 1',''],'A bound of 1 on each term gives no finite total. sin(1/n) is close to 1/n far out.',''],[['diverges, like 1/n',''],'Ratio sin(1/n) over 1/n tends to 1.',''],[['converges, terms → 0',''],'Terms tending to 0 proves nothing. Compare: sin t / t → 1, so it acts like 1/n.',''],[['diverges, sin oscillates',''],'1/n stays between 0 and 1, where sin is positive: sin 1 = 0.84, sin 0.5 = 0.48. No oscillation happens.','']]},
{see:'hlimit',skill:['Limit comparison',''],en:'#Σ (1 − cos \\frac{1}{n})#',ko:'',ok:2,chk:()=>near((1-Math.cos(1e-3))*1e6,.5),
 o:[[['diverges, like 1/n',''],'1 − cos t is about t²/2, not t. With t = 1/n that gives 1/(2n²).',''],[['diverges, terms → 1',''],'cos(1/n) → 1, so 1 − cos(1/n) → 0. You tested cos instead of the whole term.',''],[['converges, like 1/n²',''],'1 − cos t ≈ t²/2.',''],[['ratio 0, so no result',''],'With b = 1/n² the ratio tends to 1/2, which is positive and finite, so it decides.','']]}]}]}
});
}
