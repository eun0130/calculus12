/* University prep day 22. Geometric series: add forever and still get a number. */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b));
const sum=(f,N=200,s=1)=>{let t=0;for(let n=s;n<=N;n++)t+=f(n);return t}, geo=(a,r,N=200)=>sum(n=>a*r**(n-1),N);
const pfig=(r,c)=>plot({x:[0,11],y:[0,c+1],h:150,xt:[1,5,10],yt:[1,c],items:[['h',c,'blue'],...[1,2,3,4,5,6,7,8,9,10].map(n=>['dot',n,geo(1,r,n)])]});
const bar=()=>plot({x:[0,1],y:[0,1],h:100,xt:[.5,.75],yt:[],items:[['box',0,.2,.5,.8,'sky'],['box',.5,.2,.75,.8,'yellow'],['box',.75,.2,.875,.8,'sky'],['box',.875,.2,.9375,.8,'yellow'],['t',.25,.5,'1/2'],['t',.625,.5,'1/4'],['t',.81,.5,'1/8']]});

LESSON({id:'u22',min:40,
easy:{
goals:[['Read a series as a running total',''],['Add a geometric series with one formula',''],['Know when a series has no sum','']],
idea:[
{id:'why',t:['Adding forever',''],b:[{say:['Eat half a cake, then half of what is left, forever. You never pass one cake. In Calculus 12 you added thin slices; now add an endless list of numbers.','']},{fig:bar},{p:['A **series** is that endless sum.','']}]},
{id:'book1',t:['The running total',''],b:[{p:['A **partial sum** #S_N# adds the first N terms. For #\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + ...# the totals are 0.5, 0.75, 0.875, 0.9375.','']},{p:['The series **converges** to S when the totals head to S. Here each total is 1 minus the last term, so #S = 1#.','']},{p:['If the totals do not settle, the series **diverges** and has no sum.','']}]},
{id:'book2',t:['The geometric formula',''],b:[{p:['**Geometric**: each term is the one before times r. With first term a and #|r| < 1#:','']},{math:'a + ar + ar^2 + ... = \\frac{a}{1 − r}'},{p:['Why: take S, subtract rS. Everything cancels except a, so #S(1 − r) = a#.','']},{p:['Example: #6 + 2 + \\frac{2}{3} + ...#, a = 6, r = 1/3, sum #6 ÷ \\frac{2}{3} = 9#.','']}]},
{id:'see',t:['Watch the totals',''],b:[{slide:{min:0,max:2,step:1,v:1,t:['Pick r','']},live:i=>{const r=[.2,.5,.75][i],c=1/(1-r);return {fig:pfig(r,c),math:'1 + r + r^2 + ..., r = '+r,read:[['10 terms','',r2(geo(1,r,10),3)],['1/(1 − r)','',r2(c,3)]],say:['The dots are running totals. They climb to the dashed line and never pass it.','']}}}]},
{id:'mist',t:['Two common mistakes',''],b:[{vs:[{t:['Used r > 1',''],l:['1 + 2 + 4 + ... = \\frac{1}{1 − 2}','= −1']},{t:['Check r first',''],l:['|r| = 2 >= 1','\\t{diverges}']}]},{vs:[{t:['Terms → 0, so done',''],l:['1 + \\frac{1}{2} + \\frac{1}{3} + ...','\\t{has a sum?}']},{t:['Not enough',''],l:['\\t{totals grow forever}','\\t{see next day}']}]}]},
{id:'one',t:['Say it in one sentence',''],b:[{say:['**A geometric series with |r| < 1 adds up to first term over 1 minus r.**','']},{map:[['ugeo','Today: geometric series',''],['useries','Series and partial sums',''],['useq','Limit of a sequence',''],['sigma','The Σ sign','']]}]}],
steps:[
{id:'ex1',t:['Halves',''],b:[{q:'1 + \\frac{1}{2} + \\frac{1}{4} + ...',walk:[['a = 1','The first term.',''],['r = \\frac{1/2}{1} = \\frac{1}{2}','Divide a term by the one before.',''],['|r| < 1','So a sum exists.',''],['S = \\frac{1}{1 − 1/2} = 2','Put a and r in the formula.','']]}]},
{id:'ex2',t:['A repeating decimal',''],b:[{q:'0.333...',walk:[['0.3 + 0.03 + 0.003 + ...','Each digit is one term.',''],['a = 0.3, r = 0.1','Each term is one tenth of the last.',''],['\\frac{0.3}{0.9}','a over 1 − r.',''],['= \\frac{1}{3}','The decimal you know.','']]}]},
{id:'ex3',t:['Signs swap',''],b:[{q:'9 − 3 + 1 − \\frac{1}{3} + ...',walk:[['r = \\frac{−3}{9} = −\\frac{1}{3}','The ratio keeps its sign.',''],['1 − r = \\frac{4}{3}','Minus a minus adds.',''],['S = 9 ÷ \\frac{4}{3}','a over 1 − r.',''],['= \\frac{27}{4}','6.75, between the totals 9 and 6.','']]}]},
{id:'ex4',t:['A bouncing ball',''],b:[{q:'\\t{drop 2 m, bounce half as high}',walk:[['2 \\t{down first}','Only one way the first time.',''],['1 + 1, \\frac{1}{2} + \\frac{1}{2}, ...','Every later height goes up and down.',''],['2 × (1 + \\frac{1}{2} + ...) = 4','Geometric, a = 1, r = 1/2.',''],['2 + 4 = 6 m','Total distance, even with endless bounces.','']]}]}],
drill:[
{q:'8 + 4 + 2 + 1 + ...',chk:()=>near(geo(8,.5),16),hint:['Find a and r first.',''],
 steps:[['a = 8, r = \\frac{1}{2}','4 ÷ 8.',''],['\\frac{8}{1 − 1/2}','Formula.',''],['= 16','Totals 8, 12, 14, 15 agree.','']],
 help:[{say:['a is the first term, r is what you multiply by to get the next one. If r is between −1 and 1 the sum is a ÷ (1 − r).',''],q:'2 + 1 + \\frac{1}{2} + ...',
  steps:[['a = 2, r = \\frac{1}{2}','Read them.',''],['2 ÷ \\frac{1}{2} = 4','Your problem starts at 8.','']],
  ck:{ask:['Sum = a ÷ (1 − r). Here a = 3 and r = 1/2.',''],q:'3 + \\frac{3}{2} + \\frac{3}{4} + ...',o:['6','2','1.5'],why:['3 ÷ 0.5 = 6. The 2 is 1 ÷ 0.5, forgetting a = 3. The 1.5 is 3 × 0.5: it multiplied, but the totals 3, 4.5, 5.25 are already past it. Rule: sum = a ÷ (1 − r).','']}}]},
{q:'Σ_{n=0}^∞ 3 (\\frac{1}{4})^n',chk:()=>near(sum(n=>3*.25**n,100,0),4),hint:['Put n = 0 to get the first term.',''],
 steps:[['a = 3','n = 0 gives 3.',''],['r = \\frac{1}{4}','The base of the power.',''],['\\frac{3}{3/4} = 4','Formula.','']],
 help:[{say:['Σ means add. The number under it is where n starts: put it in to get the first term a. The base of the power is r.',''],q:'Σ_{n=0}^∞ (\\frac{1}{3})^n',
  steps:[['1 + \\frac{1}{3} + \\frac{1}{9} + ...','n = 0, 1, 2.',''],['\\frac{1}{2/3} = \\frac{3}{2}','Your problem has a 3 in front.','']],
  ck:{ask:['Find a by putting n = 0, then use a ÷ (1 − r).',''],q:'Σ_{n=0}^∞ 2 (\\frac{1}{2})^n',o:['4','2','1'],why:['a = 2, so 2 ÷ 0.5 = 4. The 2 is only the first term. The 1 is only the n = 1 term, 2 × 0.5: the series has n = 0 first and goes on forever. Rule: put the starting n in to get a, then a ÷ (1 − r).','']}}]},
{q:'1 − \\frac{1}{3} + \\frac{1}{9} − ...',chk:()=>near(geo(1,-1/3),.75),hint:['r is negative.',''],
 steps:[['r = −\\frac{1}{3}','Sign included.',''],['1 − r = \\frac{4}{3}','Adds.',''],['S = \\frac{3}{4}','1 over 4/3.','']],
 help:[{say:['When signs swap, r is negative. Then 1 − r is bigger than 1, because subtracting a negative adds.',''],q:'1 − \\frac{1}{2} + \\frac{1}{4} − ...',
  steps:[['r = −\\frac{1}{2}','Ratio.',''],['1 ÷ \\frac{3}{2} = \\frac{2}{3}','Your r differs.','']],
  ck:{ask:['Here r = −1/4. Find the sum 1 ÷ (1 − r).',''],q:'1 − \\frac{1}{4} + \\frac{1}{16} − ...',o:['\\frac{4}{5}','\\frac{4}{3}','\\frac{3}{4}'],why:['1 ÷ (5/4) = 4/5. The 4/3 used r = +1/4 and lost the sign: 1 ÷ (3/4). The 3/4 is only two terms, 1 − 1/4; adding 1/16 gives 0.81. Rule: keep the sign of r, so 1 − r = 1 + 1/4.','']}}]},
{q:'0.272727...',chk:()=>near(sum(n=>27/100**n,20),3/11),hint:['One block of two digits is one term.',''],
 steps:[['a = 0.27, r = 0.01','Each block is 100 times smaller.',''],['\\frac{0.27}{0.99}','Formula.',''],['= \\frac{3}{11}','27/99 reduces.','']],
 help:[{say:['A repeating block of digits gives a geometric series. a is the first block, r is how much smaller the next block is.',''],q:'0.555...',
  steps:[['a = 0.5, r = 0.1','One digit repeats.',''],['\\frac{5}{9}','Your block has two digits.','']],
  ck:{ask:['One digit repeats: a = 0.7, r = 0.1.',''],q:'0.777...',o:['\\frac{7}{9}','\\frac{7}{10}','\\frac{7}{99}'],why:['0.7 ÷ 0.9 = 7/9. The 7/10 is only the first term: 0.7 is less than 0.777... The 7/99 used r = 0.01, but 7/99 = 0.0707..., a different decimal. Rule: one repeating digit means r = 0.1.','']}}]}],
memo:{t:['Geometric series in short',''],cards:[[['Partial sum?',''],['total of the first N terms','']],[['Sum formula?',''],['#\\frac{a}{1 − r}#, if #|r| < 1#','']],['#|r| >= 1#',['diverges (a not 0)','']],[['How to find r?',''],['a term ÷ the one before','']]]},
mix:[
{v:[
{see:'book2',skill:['Sum',''],en:'#10 + 2 + 0.4 + ... = ?#',ko:'',ok:2,sol:'10 ÷ 0.8 = 12.5',chk:()=>near(geo(10,.2),12.5),
 steps:[['r = 0.2','2 ÷ 10.',''],['\\frac{10}{0.8} = 12.5','Formula.','']],
 o:[['12.4','You added only three terms. The list goes on: 10 + 2 + 0.4 + 0.08 = 12.48. The formula gets the whole tail: 10 ÷ 0.8.',''],['50','You divided by r: 10 ÷ 0.2. The bottom is 1 − r = 0.8. The totals 10, 12, 12.4 are nowhere near 50.',''],['12.5','10 ÷ 0.8.',''],['8','You multiplied 10 by 0.8. Divide instead: the sum must be bigger than the first term 10 when all terms are positive.','']]},
{see:'book2',skill:['Sum',''],en:'#12 − 6 + 3 − 1.5 + ... = ?#',ko:'',ok:0,sol:'12 ÷ 1.5 = 8',chk:()=>near(geo(12,-.5),8),
 steps:[['r = −0.5','Sign included.',''],['\\frac{12}{1.5} = 8','Formula.','']],
 o:[['8','12 ÷ (1 + 0.5).',''],['24','You used r = +0.5 and lost the minus. The totals 12, 6, 9, 7.5 close in near 8, not 24.',''],['18','You multiplied 12 by 1.5. Divide by 1 − r = 1.5. The totals 12, 6, 9 stay at or below 12.',''],['7.5','That is four terms added. The list continues with 0.75 and more, closing in on 8.','']]}],
help:[{say:['Sum = a ÷ (1 − r), with a the first term and r the ratio, only if r is between −1 and 1.',''],q:'4 + 2 + 1 + ...',
  steps:[['4 ÷ 0.5','a over 1 − r.',''],['= 8','Read your own a and r.','']],
  ck:{ask:['a = 9, r = 1/3. What is 9 ÷ (1 − r)?',''],q:'9 + 3 + 1 + ...',o:['13.5','6','27'],why:['9 ÷ (2/3) = 13.5. The 6 multiplies 9 by 2/3. The 27 divides by r = 1/3. Totals 9, 12, 13, 13.33 head to 13.5, not 6 or 27. Rule: divide a by 1 − r, not by r.','']}}]},
{v:[
{see:'mist',skill:['Converge?',''],en:'Which series has a sum?',ko:'',ok:3,sol:'|r| = 3/4 < 1',chk:()=>near(geo(1,.75),4),
 steps:[['|r| = \\frac{3}{4}','Below 1.','']],
 o:[['#1 + 3 + 9 + ...#','r = 3: the totals 1, 4, 13, 40 run away. The formula gives −1/2, which is nonsense for positive terms. Check the size of r first.',''],['#1 − 1 + 1 − ...#','r = −1: the totals are 1, 0, 1, 0 and never settle. The size of r must be strictly below 1.',''],['#2 + 2 + 2 + ...#','r = 1: the totals 2, 4, 6 grow forever, and the formula would divide by 0.',''],['#1 + \\frac{3}{4} + \\frac{9}{16} + ...#','r = 3/4, sum 4.','']]},
{see:'mist',skill:['Converge?',''],en:'Which series diverges?',ko:'',ok:1,sol:'r = 1.1',chk:()=>geo(1,1.1,100)>1000,
 steps:[['|r| = 1.1 > 1','Terms grow.','']],
 o:[['#5 + 1 + 0.2 + ...#','r = 0.2, sum 5 ÷ 0.8 = 6.25. A first term above 1 does not matter; only r decides.',''],['#1 + 1.1 + 1.21 + ...#','r = 1.1: each term is bigger.',''],['#1 − 0.9 + 0.81 − ...#','r = −0.9 has size below 1, so it converges to 1 ÷ 1.9. Swapping signs does not stop that.',''],['#100 + 50 + 25 + ...#','r = 0.5, sum 200. Big numbers are fine: the sizes shrink by half each time.','']]}],
help:[{say:['Divide a term by the one before to get r. A geometric series has a sum only when r is between −1 and 1.',''],q:'1 + 2 + 4 + ...',
  steps:[['r = 2','2 ÷ 1.',''],['\\t{diverges}','Test each choice this way.','']],
  ck:{ask:['Which ratio gives a series with a sum?',''],q:'|r| < 1',o:['r = −0.5','r = −2','r = 1'],why:['Size 0.5 is below 1. With r = −2 the terms 1, −2, 4, −8 grow. With r = 1 the totals 1, 2, 3 never stop. Rule: a sum exists only when r is strictly between −1 and 1.','']}}]}],
test:[
{v:[
{see:'book1',skill:['Partial sum',''],en:'For #2 + 4 + 6 + 8 + ...#, what is #S_3#?',ko:'',ok:1,chk:()=>2+4+6===12,
 o:[['6','That is the third term #a_3#. #S_3# means the first three added: 2 + 4 + 6.',''],['12','2 + 4 + 6.',''],['20','That is four terms, #S_4#. The small 3 says stop after the third term.',''],['8','That is #a_4#. A partial sum adds terms from the start: #S_1# = 2, #S_2# = 6, #S_3# = 12.','']]},
{see:'book1',skill:['Partial sum',''],en:'For #1 + \\frac{1}{3} + \\frac{1}{9} + ...#, what is #S_3#?',ko:'',ok:2,chk:()=>near(1+1/3+1/9,13/9),
 o:[['#\\frac{1}{9}#','That is the third term only. #S_3# is the running total 1 + 1/3 + 1/9.',''],['#\\frac{3}{2}#','That is the whole endless sum 1 ÷ (2/3). Three terms stop a bit short of it.',''],['#\\frac{13}{9}#','9/9 + 3/9 + 1/9.',''],['#\\frac{4}{3}#','That is only two terms, 1 + 1/3. Count the terms: the third is 1/9.','']]}]},
{v:[
{see:'book2',skill:['Sum',''],en:'#Σ_{n=0}^∞ (\\frac{2}{5})^n = ?#',ko:'',ok:0,chk:()=>near(sum(n=>.4**n,100,0),5/3),
 o:[['#\\frac{5}{3}#','1 ÷ (3/5).',''],['#\\frac{2}{3}#','That is the sum starting at n = 1. With n = 0 the first term is (2/5)^0 = 1, so add that 1.',''],['#\\frac{5}{2}#','You used 1 ÷ r. The bottom is 1 − 2/5 = 3/5.',''],['#\\frac{3}{5}#','That is 1 − r itself. The formula divides by it: the sum is above the first term 1.','']]},
{see:'book2',skill:['Sum',''],en:'#Σ_{n=1}^∞ (\\frac{1}{5})^n = ?#',ko:'',ok:3,chk:()=>near(sum(n=>.2**n,60),.25),
 o:[['#\\frac{5}{4}#','That starts at n = 0 with the term 1. Here n = 1, so the first term is 1/5.',''],['#\\frac{1}{5}#','Only the first term. The rest, 1/25 + 1/125 + ..., adds another 0.05.',''],['#\\frac{4}{5}#','That is 1 − r. You still need the first term 1/5 on top: (1/5) ÷ (4/5).',''],['#\\frac{1}{4}#','(1/5) ÷ (4/5).','']]}]},
{v:[
{see:'mist',skill:['Converge?',''],en:'#Σ_{n=0}^∞ (\\frac{5}{4})^n#',ko:'',ok:2,chk:()=>1.25**100>1e9,
 o:[['#−4#','You used 1 ÷ (1 − 5/4) without checking r. Positive terms 1, 1.25, 1.56 cannot add to a negative number.',''],['4','You used 1 ÷ (5/4 − 1). The formula needs r below 1 in size; 5/4 is above.',''],[['diverges',''],'r = 1.25 is above 1.',''],['#\\frac{4}{5}#','That is 1 ÷ r. Here the terms grow, 1, 1.25, 1.56, so the totals have no ceiling.','']]},
{see:'mist',skill:['Converge?',''],en:'#3 − 3 + 3 − 3 + ...#',ko:'',ok:0,chk:()=>3-3+3===3&&3-3===0,
 o:[[['diverges',''],'Totals 3, 0, 3, 0.',''],['#\\frac{3}{2}#','You used 3 ÷ (1 − (−1)). That needs size of r below 1. The totals jump 3, 0 and never near 1.5.',''],['0','Pairing (3 − 3) gives 0 only for even totals. The odd totals are 3, so there is no single limit.',''],['3','That is the odd totals only. The even totals are 0. A sum needs every late total near one number.','']]}]},
{v:[
{see:'book2',skill:['Decimal',''],en:'#0.444...# equals',ko:'',ok:1,chk:()=>near(sum(n=>4/10**n,20),4/9),
 o:[['#\\frac{4}{10}#','Only the first term 0.4. The digits continue: add 0.04, 0.004 and so on.',''],['#\\frac{4}{9}#','0.4 ÷ 0.9.',''],['#\\frac{4}{99}#','That uses r = 0.01 with a = 0.04: it gives 0.0404..., not 0.444...',''],['#\\frac{44}{100}#','That stops after two digits. 0.44 is less than 0.444...; the endless tail is what the formula adds.','']]},
{see:'book2',skill:['Decimal',''],en:'#0.121212...# equals',ko:'',ok:3,chk:()=>near(sum(n=>12/100**n,20),4/33),
 o:[['#\\frac{12}{100}#','Only the first block 0.12. More blocks follow, each 100 times smaller.',''],['#\\frac{12}{90}#','You used r = 0.1. The block has two digits, so r = 0.01: 12/90 = 0.1333, not 0.1212.',''],['#\\frac{11}{90}#','11/90 = 0.1222..., only one digit repeats there. Use a = 0.12, r = 0.01.',''],['#\\frac{4}{33}#','0.12 ÷ 0.99 = 12/99.','']]}]}]},

hard:{
goals:[['Derive the partial sum and the convergence rule',''],['Use the term test and telescoping',''],['Find for which x a series converges','']],
idea:[
{id:'hstate',t:['The theorem',''],easy:'book2',b:[{say:['For #a != 0#: #Σ_{n=0}^∞ ar^n# converges exactly when #|r| < 1#, to #\\frac{a}{1 − r}#.','']},{q:'S_N = a + ar + ... + ar^{N−1}',walk:[['rS_N = ar + ... + ar^N','Shift by one place.',''],['S_N − rS_N = a − ar^N','The middle cancels.',''],['S_N = \\frac{a(1 − r^N)}{1 − r}','For r not 1.',''],['r^N → 0 ⇔ |r| < 1','So the limit exists then.','']]}]},
{id:'hterm',t:['The term test',''],easy:'mist',b:[{say:['If #Σ a_n# converges, then #a_n → 0#. So if #a_n# does not tend to 0, the series **diverges**.','']},{p:['Proof: #a_n = S_n − S_{n−1} → S − S = 0#.','']},{p:['The converse is false: #Σ \\frac{1}{n}# has terms tending to 0 and still diverges. The test can never prove convergence.','']},{fig:()=>plot({x:[0,21],y:[0,4],h:130,xt:[10,20],yt:[1,2,3],items:[1,2,4,6,8,11,14,17,20].map(n=>['dot',n,sum(k=>1/k,n)])})}]},
{id:'htele',t:['Telescoping',''],b:[{say:['If each term is a difference #b_n − b_{n+1}#, the sum collapses: #S_N = b_1 − b_{N+1}#.','']},{math:'\\frac{1}{n(n + 1)} = \\frac{1}{n} − \\frac{1}{n + 1}'},{p:['Then #S_N = 1 − \\frac{1}{N + 1} → 1#. Split with [[upfrac]], then write out three terms to see what survives.','']}]},
{id:'hshift',t:['Start index and x',''],b:[{say:['Safe form: #\\t{sum} = \\frac{\\t{first term}}{1 − r}#, whatever n starts at.','']},{p:['With x inside, the condition #|r| < 1# becomes a range for x:','']},{math:'Σ_{n=0}^∞ x^n = \\frac{1}{1 − x}, −1 < x < 1'}]}],
steps:[
{id:'hx1',t:['A later start',''],b:[{q:'Σ_{n=2}^∞ \\frac{2^n}{3^n}',walk:[['r = \\frac{2}{3}','One power on both.',''],['\\t{first} = \\frac{4}{9}','Put n = 2.',''],['\\frac{4/9}{1/3}','First over 1 − r.',''],['= \\frac{4}{3}','Check: whole sum 3 minus 1 minus 2/3.','']]}]},
{id:'hx2',t:['Telescoping',''],b:[{q:'Σ_{n=1}^∞ \\frac{2}{n(n + 2)}',walk:[['= \\frac{1}{n} − \\frac{1}{n + 2}','Partial fractions.',''],['(1 − \\frac{1}{3}) + (\\frac{1}{2} − \\frac{1}{4}) + ...','The gap is 2, so two starters survive.',''],['1 + \\frac{1}{2}','Everything later cancels.',''],['= \\frac{3}{2}','The leftover tail tends to 0.','']]}]},
{id:'hx3',t:['Which x work?',''],b:[{q:'Σ_{n=0}^∞ \\frac{(x − 1)^n}{2^n}',walk:[['r = \\frac{x − 1}{2}','Put both under one power.',''],['|x − 1| < 2','The condition on r.',''],['−1 < x < 3','Ends give r = ±1: diverge.',''],['\\t{sum} = \\frac{2}{3 − x}','1 over 1 − r.','']]}]}],
drill:[
{q:'Σ_{n=1}^∞ \\frac{5}{4^n}',chk:()=>near(sum(n=>5/4**n,60),5/3),hint:['What is the first term?',''],
 steps:[['\\t{first} = \\frac{5}{4}, r = \\frac{1}{4}','n = 1.',''],['\\frac{5/4}{3/4}','Formula.',''],['= \\frac{5}{3}','Done.','']],
 help:[{say:['Sum = first term over 1 − r. The first term comes from the smallest n.',''],q:'Σ_{n=1}^∞ \\frac{1}{2^n}',
  steps:[['\\t{first} = \\frac{1}{2}','n = 1.',''],['= 1','Yours has 5 and 4.','']],
  ck:{ask:['First term over 1 − r, starting at n = 1.',''],q:'Σ_{n=1}^∞ \\frac{2}{3^n}',o:['1','3','\\frac{2}{3}'],why:['(2/3) ÷ (2/3) = 1. The 3 starts at n = 0, using 2 as the first term: 2 ÷ (2/3). The 2/3 is just the first term; 2/9 and more follow. Rule: first term from the smallest n, over 1 − r.','']}}]},
{q:'Σ_{n=1}^∞ \\frac{2^n + 3^n}{5^n}',chk:()=>near(sum(n=>.4**n+.6**n,100),13/6),hint:['Split into two series.',''],
 steps:[['(\\frac{2}{5})^n + (\\frac{3}{5})^n','Both converge, so splitting is legal.',''],['\\frac{2/5}{3/5} + \\frac{3/5}{2/5}','Each: first over 1 − r.',''],['\\frac{2}{3} + \\frac{3}{2} = \\frac{13}{6}','Add.','']],
 help:[{say:['Two convergent series may be added term by term. Each here is geometric with its own r.',''],q:'Σ_{n=1}^∞ (\\frac{1}{2^n} + \\frac{1}{3^n})',
  steps:[['1 + \\frac{1}{2}','Two sums.',''],['= \\frac{3}{2}','Yours has other ratios.','']],
  ck:{ask:['Add the two sums, each from n = 0.',''],q:'Σ_{n=0}^∞ (0.5^n + 0.5^n)',o:['4','2','\\frac{4}{3}'],why:['2 + 2 = 4. The 2 is only one series, 1 ÷ 0.5. The 4/3 is 1 ÷ 0.75, as if r = 0.25, but the n = 0 term is 1 + 1 = 2, not 1. Adding does not multiply ratios. Rule: add the two sums separately.','']}}]},
{q:'Σ_{n=1}^∞ \\frac{1}{(n + 1)(n + 2)}',chk:()=>near(sum(n=>1/((n+1)*(n+2)),100000),.5),hint:['Split, then write three terms.',''],
 steps:[['\\frac{1}{n + 1} − \\frac{1}{n + 2}','Partial fractions.',''],['S_N = \\frac{1}{2} − \\frac{1}{N + 2}','Middle cancels.',''],['→ \\frac{1}{2}','Tail to 0.','']],
 help:[{say:['Telescoping: each term is something minus the next something, so neighbours cancel and only the start and end stay.',''],q:'Σ (\\frac{1}{n} − \\frac{1}{n + 1})',
  steps:[['S_N = 1 − \\frac{1}{N + 1}','Cancel.',''],['→ 1','Yours starts at 1/2.','']],
  ck:{ask:['Write two terms and cancel. What is the limit?',''],q:'Σ_{n=3}^∞ (\\frac{1}{n} − \\frac{1}{n + 1})',o:['\\frac{1}{3}','1','0'],why:['The first piece 1/3 survives. The 1 started at n = 1. The 0 says terms tend to 0 so the sum does: the first term alone is 1/12. Rule: write terms out; the first piece survives.','']}}]}],
teach:[
['What is the sum of an infinite series?','','"It is the limit of the partial sums." Example: 1/2 + 1/4 + ... has totals 1 − 1/2^N, which tend to 1. Trap: it is not a last addition; there is no last term.',''],
['Why is the geometric formula true?','','"#S_N − rS_N = a − ar^N#, so #S_N = a(1 − r^N)/(1 − r)#." When |r| < 1, r^N dies and a/(1 − r) stays. Trap: using a/(1 − r) when |r| is 1 or more.',''],
['Terms go to 0. Does the series converge?','','"Not necessarily." A convergent series needs terms tending to 0, but 1/n tends to 0 while its totals pass any number. So the term test only proves divergence.',''],
['What is telescoping?','','"Each term is #b_n# − #b_{n+1}#, so all middle pieces cancel." Then #S_N# = #b_1# − #b_{N+1}#. Trap: keeping too few starters when the gap is 2 or more; write out terms.','']],
mix:[
{v:[
{see:'hterm',skill:['Term test',''],en:'#Σ \\frac{n}{2n + 1}#',ko:'',ok:2,sol:'\\t{terms} → 1/2',chk:()=>near(1e6/(2e6+1),.5),
 steps:[['a_n → \\frac{1}{2}','Not 0.',''],['\\t{diverges}','Term test.','']],
 o:[[['converges to 1/2',''],'1/2 is the limit of the terms, not the sum. Adding about 0.5 forever passes any number.',''],[['converges, terms settle',''],'Settling terms is not enough: they must settle at 0. After 100 terms the total is already about 48.',''],[['diverges',''],'Terms tend to 1/2, not 0.',''],[['test says nothing',''],'It says nothing only when terms tend to 0. Here they tend to 1/2, so divergence is certain.','']]},
{see:'hterm',skill:['Term test',''],en:'#Σ \\frac{1}{n}#',ko:'',ok:0,sol:'\\t{harmonic}',chk:()=>sum(n=>1/n,100000)>12,
 steps:[['\\t{blocks each} >= \\frac{1}{2}','1/3 + 1/4 > 1/2 and so on.','']],
 o:[[['diverges',''],'Harmonic: totals pass any number.',''],[['converges, as 1/n → 0',''],'Terms tending to 0 is necessary, not enough. Blocks 1/3+1/4, 1/5+...+1/8 each exceed 1/2, forever.',''],[['converges to 0',''],'0 is the limit of the terms. The totals start at 1 and only grow.',''],[['converges to 2',''],'The first 4 terms already give 2.08. The totals keep rising without any ceiling.','']]}],
help:[{say:['First ask: do the terms tend to 0? If not, diverge. If yes, you do not know yet and need more work.',''],q:'Σ 1',
  steps:[['\\t{terms} → 1','Not 0.',''],['\\t{diverges}','Check your terms.','']],
  ck:{ask:['Terms tend to 3. The series',''],q:'a_n → 3',o:[['diverges',''],['converges to 3',''],['unknown','']],why:['Adding about 3 forever: 10 terms already give about 30, and it keeps growing. 3 is the limit of the terms, not the total. Unknown applies only when terms tend to 0. Rule: terms not tending to 0 means divergence.','']}}]},
{v:[
{see:'hshift',skill:['Range of x',''],en:'For which x does #Σ (3x)^n# converge?',ko:'',ok:1,sol:'|3x| < 1',chk:()=>Math.abs(3*.3)<1&&Math.abs(3*.34)>1,
 steps:[['|3x| < 1','r = 3x.',''],['|x| < \\frac{1}{3}','Divide.','']],
 o:[['#|x| < 1#','You put the condition on x, not on r = 3x. At x = 0.5, r = 1.5 and terms grow.',''],['#|x| < \\frac{1}{3}#','|3x| < 1.',''],['#|x| < 3#','You multiplied instead of dividing: at x = 1, r = 3. Solve |3x| < 1 by dividing by 3.',''],['#0 < x < \\frac{1}{3}#','Negative x is fine too: x = −0.2 gives r = −0.6, size below 1.','']]},
{see:'hshift',skill:['Range of x',''],en:'For which x does #Σ (x − 4)^n# converge?',ko:'',ok:3,sol:'3 < x < 5',chk:()=>Math.abs(4.9-4)<1&&Math.abs(5.1-4)>1,
 steps:[['|x − 4| < 1','r = x − 4.',''],['3 < x < 5','Open ends.','']],
 o:[['#−1 < x < 1#','That is for r = x. Here r = x − 4; at x = 0, r = −4 and terms grow.',''],['#3 <= x <= 5#','At the ends r = −1 or 1: totals jump or grow. The ends must be left out.',''],['#x < 5#','You dropped the lower side. x = 0 gives r = −4, far too big in size. |x − 4| < 1 has two sides.',''],['#3 < x < 5#','Distance from 4 below 1.','']]}],
help:[{say:['Read off r, write |r| < 1, and solve for x. Then think about the two ends, where the size of r is 1.',''],q:'Σ (2x)^n',
  steps:[['|2x| < 1','r = 2x.',''],['|x| < \\frac{1}{2}','Do the same with your r.','']],
  ck:{ask:['r = x/5. Solve |r| < 1.',''],q:'Σ (\\frac{x}{5})^n',o:['|x| < 5','|x| < \\frac{1}{5}','x < 5'],why:['|x/5| < 1 gives |x| < 5. The 1/5 divided instead of multiplying: x = 1 gives r = 0.2, which works, yet it is left out. x < 5 forgets that x = −10 gives r = −2. Rule: write |r| < 1, then solve on both sides.','']}}]},
{v:[
{see:'htele',skill:['Telescoping',''],en:'#Σ_{n=1}^∞ (\\frac{1}{\\sqrt{n}} − \\frac{1}{\\sqrt{n + 1}})# = ?',ko:'',ok:3,sol:'b₁ = 1',chk:()=>near(sum(n=>1/Math.sqrt(n)-1/Math.sqrt(n+1),1e6),1,.01),
 steps:[['S_N = 1 − \\frac{1}{\\sqrt{N + 1}}','Cancel.',''],['→ 1','Tail to 0.','']],
 o:[['0','Terms tend to 0 but the sum does not: the first term alone is 0.29 and all terms are positive.',''],[['diverges',''],'Each piece alone would diverge, but the differences collapse to 1 − 1/√(N+1). Do not split.',''],['#\\frac{1}{\\sqrt{2}}#','That is the piece that cancels with the next term. The survivor is the first piece, 1.',''],['1','Only the first piece survives.','']]},
{see:'htele',skill:['Telescoping',''],en:'#Σ_{n=1}^∞ (e^{−n} − e^{−n−1})# = ?',ko:'',ok:1,sol:'e⁻¹',chk:()=>near(sum(n=>Math.exp(-n)-Math.exp(-n-1),60),1/Math.E),
 steps:[['S_N = e^{−1} − e^{−N−1}','Cancel.',''],['→ e^{−1}','Tail to 0.','']],
 o:[['1','That would be #b_0#. The series starts at n = 1, so the survivor is e^−1 = 0.37.',''],['#e^{−1}#','First piece survives.',''],['#e^{−2}#','e^−2 is cancelled by the next term. Write two terms: (e^−1 − e^−2) + (e^−2 − e^−3).',''],['0','The terms tend to 0, not the total. The first term alone is 0.23 and every term is positive.','']]}],
help:[{say:['Write two or three terms in brackets and cross out equal pieces with opposite signs. What is left?',''],q:'Σ (\\frac{1}{2^n} − \\frac{1}{2^{n+1}})',
  steps:[['(\\frac{1}{2} − \\frac{1}{4}) + (\\frac{1}{4} − \\frac{1}{8})','Cancel 1/4.',''],['→ \\frac{1}{2}','Same trick on yours.','']],
  ck:{ask:['The series is (b₁ − b₂) + (b₂ − b₃) + ..., with #b_n# → 0.',''],q:'\\t{sum} = ?',o:['b_1','b_2','0'],why:['Try #b_n# = 1/n: totals 1 − 1/(N+1) → 1 = b₁. b₂ cancels with the next bracket. 0 is the limit of #b_n#, not the total. Rule: the first piece survives once the tail goes to 0.','']}}]}],
test:[
{v:[
{see:'hstate',skill:['Partial sum',''],en:'#1 + r + ... + r^{N−1}# for #r != 1# equals',ko:'',ok:0,chk:()=>near(1+2+4,(1-8)/(1-2)),
 o:[['#\\frac{1 − r^N}{1 − r}#','From S − rS.',''],['#\\frac{1}{1 − r}#','That is the infinite sum. N = 1 must give 1, but with r = 2 it gives −1.',''],['#\\frac{1 − r^{N−1}}{1 − r}#','One term short: N = 1 would give 0 instead of 1. There are N terms, so r^N.',''],['#\\frac{r^N}{1 − r}#','That is the tail left out after N terms. Test N = 1, r = 2: it gives −2, not 1.','']]},
{see:'hstate',skill:['Partial sum',''],en:'The tail #ar^N + ar^{N+1} + ...# for #|r| < 1# equals',ko:'',ok:2,chk:()=>near(sum(n=>.5**n,80,3),.25),
 o:[['#\\frac{a}{1 − r}#','That is the whole sum, including the first N terms. The tail starts at ar^N. For halves, the whole sum is 2 but the tail from N = 2 is 0.5.',''],['#\\frac{ar^{N−1}}{1 − r}#','That starts one term early. The first tail term is ar^N. With halves and N = 2 it gives 1, not 0.5.',''],['#\\frac{ar^N}{1 − r}#','First term over 1 − r.',''],['#\\frac{a(1 − r^N)}{1 − r}#','That is the first N terms, the part before the tail. Halves, N = 2: 1.5, while the tail is 0.5.','']]}]},
{v:[
{see:'hshift',skill:['Index',''],en:'#Σ_{n=3}^∞ (\\frac{1}{2})^n = ?#',ko:'',ok:1,chk:()=>near(sum(n=>.5**n,80,3),.25),
 o:[['2','That starts at n = 0. Starting at 3 removes 1 + 1/2 + 1/4 = 1.75.',''],['#\\frac{1}{4}#','(1/8) ÷ (1/2).',''],['1','That starts at n = 1. The first term here is (1/2)^3 = 1/8.',''],['#\\frac{1}{8}#','Only the first term. Later terms 1/16, 1/32, ... add another 1/8.','']]},
{see:'hshift',skill:['Index',''],en:'#Σ_{n=2}^∞ 3^{−n} = ?#',ko:'',ok:3,chk:()=>near(sum(n=>3**-n,60,2),1/6),
 o:[['#\\frac{1}{2}#','That starts at n = 1. The first term here is 1/9, not 1/3.',''],['#\\frac{3}{2}#','That starts at n = 0. Remove 1 + 1/3 to start at n = 2.',''],['#\\frac{1}{9}#','Just the first term. Divide it by 1 − 1/3 to add the rest.',''],['#\\frac{1}{6}#','(1/9) ÷ (2/3).','']]}]},
{v:[
{see:'hterm',skill:['Logic',''],en:'Which statement is true?',ko:'',ok:2,chk:()=>sum(n=>1/n,10000)>9,
 o:[[['#a_n → 0# ⇒ converges',''],'False by 1/n: terms tend to 0, totals grow without end. This is the classic exam trap.',''],[['diverges ⇒ #a_n# not to 0',''],'False again by 1/n: it diverges although its terms tend to 0.',''],[['converges ⇒ #a_n → 0#',''],'#a_n = S_n − S_{n−1} → 0#.',''],[['#a_n → 1# ⇒ sum is 1',''],'Terms near 1 added forever exceed any number, so it diverges.','']]},
{see:'hterm',skill:['Logic',''],en:'#Σ cos(\\frac{1}{n})#',ko:'',ok:0,chk:()=>near(Math.cos(1e-6),1),
 o:[[['diverges',''],'cos(1/n) → cos 0 = 1, not 0.',''],[['converges, since 1/n → 0',''],'The inside tends to 0 but the term is cos of it, which tends to 1. Always test the whole term.',''],[['converges to 1',''],'1 is the limit of the terms. Adding terms near 1 forever grows without end.',''],[['test says nothing',''],'It is silent only if terms tend to 0. These tend to 1, so it decides: diverge.','']]}]}]}
});
}
