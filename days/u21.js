/* University prep day 21. Sequences: what does an endless list head to? */
{
const near=(a,b,t=1e-3)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b)), L=Math.log, E=Math.exp, S=Math.sin, R=Math.sqrt, N=1e6;
const dots=(f,c,y,yt)=>plot({x:[0,11],y,h:160,xt:[1,5,10],yt,items:[['h',c,'blue'],...[1,2,3,4,5,6,7,8,9,10].map(n=>['dot',n,f(n)])]});
const rfig=r=>plot({x:[0,11],y:[-.3,3],h:150,xt:[1,5,10],yt:[1,2],items:[...[1,2,3,4,5,6,7,8].map(n=>['dot',n,Math.pow(r,n)])]});

LESSON({id:'u21',min:40,
easy:{
goals:[['Read a sequence from its formula',''],['Find the number it heads to',''],['Spot a sequence with no limit','']],
idea:[
{id:'why',t:['A list that never ends',''],b:[{say:['A **sequence** is a numbered list. A computer guessing √2 gives 1.5, 1.4167, 1.41422, ... In Calculus 12 you asked what f(x) does as x gets huge. Now ask it about a list.','']},{uses:[['Computers','','Each step improves the last guess. Where does it end?',''],['Money','','A balance counted month after month.',''],['Next','','Adding forever needs this idea first.','']]}]},
{id:'book1',t:['Terms and the limit',''],b:[{p:['#a_n# means the term number n. The formula #a_n = \\frac{2n + 1}{n}# gives 3, 2.5, 2.33, 2.25, ... : put n = 1, 2, 3, 4.','']},{p:['The **limit** is the number the terms settle near: #\\lim_{n→∞} a_n = L#. Then the sequence **converges**. If no such number exists, it **diverges**.','']},{math:'\\frac{2n + 1}{n} = 2 + \\frac{1}{n} → 2'}]},
{id:'book2',t:['Divide by the biggest power',''],b:[{p:['#\\frac{1}{n}# goes to 0: at n = 10 it is 0.1, at n = 1000 it is 0.001. So in a fraction, divide top and bottom by the biggest power of n.','']},{p:['Example:','']},{math:'\\frac{3n + 1}{n + 2} = \\frac{3 + 1/n}{1 + 2/n} → 3'},{p:['Check n = 1000: 3001 ÷ 1002 = 2.995.','']}]},
{id:'see',t:['Watch the dots',''],b:[{slide:{min:0,max:3,step:1,v:1,t:['Pick r','']},live:i=>{const r=[.5,.8,1,1.1][i];return {fig:rfig(r),math:'a_n = '+r+'^n',read:[['term 8','',r2(Math.pow(r,8),3)]],say:[r<1?'r below 1: the dots sink to 0.':r===1?'r = 1: every term is 1.':'r above 1: the dots keep climbing. No limit.','']}}}]},
{id:'mist',t:['Two common mistakes',''],b:[{vs:[{t:['∞ on ∞ is 1',''],l:['\\frac{3n}{n + 2} → 1']},{t:['Divide by n',''],l:['\\frac{3}{1 + 2/n} → 3']}]},{vs:[{t:['Takes turns, so 0',''],l:['(−1)^n → 0']},{t:['Never settles',''],l:['−1, 1, −1, 1, ...','\\t{diverges}']}]}]},
{id:'one',t:['Say it in one sentence',''],b:[{say:['**A sequence converges when its terms settle near one number and stay there.**','']},{map:[['useq','Today: limit of a sequence',''],['liminf','Limits at infinity',''],['useries','Next: adding the terms','']]}]}],
steps:[
{id:'ex1',t:['Write the terms',''],b:[{q:'a_n = \\frac{n}{n + 1}',walk:[['a_1 = \\frac{1}{2}, a_2 = \\frac{2}{3}','Put n = 1 and n = 2 to see the list.',''],['a_{99} = 0.99','A far term shows the trend.',''],['\\frac{1}{1 + 1/n}','Divide top and bottom by n.',''],['→ 1','1/n goes to 0, leaving 1 over 1.','']]}]},
{id:'ex2',t:['Squares on both',''],b:[{q:'\\frac{4n^2 + n}{2n^2 + 3}',walk:[['\\t{biggest power:} n^2','It decides who wins far out.',''],['\\frac{4 + 1/n}{2 + 3/n^2}','Divide every term by n squared.',''],['→ \\frac{4}{2}','The small pieces go to 0.',''],['= 2','Only the front numbers were left.','']]}]},
{id:'ex3',t:['No limit',''],b:[{q:'a_n = (−1)^n',walk:[['−1, 1, −1, 1','Odd n gives −1, even n gives 1.',''],['\\t{near 1? no}','Every other term is 2 away from 1.',''],['\\t{near 0? no}','Every term is 1 away from 0.',''],['\\t{diverges}','No single number holds all late terms.','']]}]},
{id:'ex4',t:['Halving forever',''],b:[{q:'a_n = 8 × (\\frac{1}{2})^n',walk:[['4, 2, 1, 0.5','Each term is half the one before.',''],['a_{13} ≈ 0.001','It gets tiny fast.',''],['→ 0','Below any small number you name, sooner or later.','']]}]}],
drill:[
{q:'\\lim_{n→∞} \\frac{5n − 2}{n + 4}',chk:()=>near((5*N-2)/(N+4),5),hint:['Divide top and bottom by n.',''],
 steps:[['\\frac{5 − 2/n}{1 + 4/n}','Divide by n.',''],['→ \\frac{5}{1} = 5','The pieces with 1/n vanish.','']],
 help:[{say:['Here n is the term number and it grows forever. Divide top and bottom by n; anything like 1/n becomes 0. Find where the fraction heads.',''],q:'\\frac{2n + 1}{n}',
  steps:[['2 + \\frac{1}{n}','Divide each part by n.',''],['→ 2','Your problem also has a part on the bottom.','']],
  ck:{ask:['Divide by n and drop the 1/n parts: where does this head?',''],q:'\\frac{6n}{n + 1}',o:['6','1','0'],why:['6 ÷ (1 + 1/n) → 6. Saying 1 treats ∞ over ∞ as 1: at n = 100 it is 600/101 = 5.94. The 0 looks only at the growing bottom, but the top grows too: 5.94 is not near 0. Rule: divide by n, then the limit is 6 over 1.','']}}]},
{q:'\\lim_{n→∞} \\frac{3n}{n^2 + 1}',chk:()=>near(3*N/(N*N+1),0),hint:['The biggest power is n squared.',''],
 steps:[['\\frac{3/n}{1 + 1/n^2}','Divide by n squared.',''],['→ \\frac{0}{1} = 0','The bottom grows faster.','']],
 help:[{say:['Divide every part by the biggest power of n in the whole fraction. Each leftover like 1/n goes to 0. Find the limit.',''],q:'\\frac{1}{n + 1}',
  steps:[['\\frac{1/n}{1 + 1/n}','Divide by n.',''],['→ 0','Your problem divides by n squared.','']],
  ck:{ask:['The bottom has the bigger power. Where does this head?',''],q:'\\frac{n}{n^2}',o:['0','1','∞'],why:['n/n^2 = 1/n → 0. The 1 acts as if the powers matched: at n = 10 it is 0.1, not 1. The ∞ looks only at the top: the bottom 100 beats 10. Rule: a bigger power on the bottom gives 0.','']}}]},
{q:'a_n = 7 − \\frac{2}{n^2}',ask:['Find #a_1# and the limit.',''],chk:()=>7-2===5&&near(7-2/(N*N),7),hint:['Put n = 1, then let n grow.',''],
 steps:[['a_1 = 7 − 2 = 5','n = 1.',''],['\\frac{2}{n^2} → 0','The bottom grows.',''],['a_n → 7','7 minus almost nothing.','']],
 help:[{say:['a with a small n under it means that term: put the number in place of n. The limit is where far terms head.',''],q:'a_n = 3 + \\frac{1}{n}',
  steps:[['a_1 = 4','Put 1 for n.',''],['→ 3','Your problem subtracts instead.','']],
  ck:{ask:['Find the limit: what is left when 4/n is almost 0?',''],q:'10 − \\frac{4}{n}',o:['10','6','0'],why:['4/n → 0, so 10 − 0 = 10. The 6 is only the first term, 10 − 4. The 0 sends the whole thing to 0, but only the fraction shrinks: at n = 100 it is 9.96. Rule: only the parts with n shrink; constants stay.','']}}]},
{q:'a_n = 5 × (0.1)^n',chk:()=>5*.1**12<1e-9,hint:['Write three terms.',''],
 steps:[['0.5, 0.05, 0.005','Each step times 0.1.',''],['→ 0','A ratio below 1 shrinks to 0.','']],
 help:[{say:['A term like r^n means r multiplied n times. If r is between 0 and 1, every multiplication makes it smaller.',''],q:'(\\frac{1}{3})^n',
  steps:[['\\frac{1}{3}, \\frac{1}{9}, \\frac{1}{27}','n = 1, 2, 3.',''],['→ 0','Your problem has 5 in front.','']],
  ck:{ask:['Each term is half of the last. Where does it head?',''],q:'6 × (0.5)^n',o:['0','6','3'],why:['3, 1.5, 0.75, ... → 0. The 6 is the number in front, but the power shrinks it: 6 × 0.5^10 = 0.006. The 3 is only the first term, 6 × 0.5. Rule: with r between 0 and 1, c × r^n → 0.','']}}]}],
memo:{t:['Sequences in short',''],cards:[[['Converge?',''],['terms settle near one number','']],['#\\frac{1}{n}#',['goes to 0','']],['#r^n#, |r| < 1',['goes to 0','']],['#(−1)^n#',['jumps: diverges','']]]},
mix:[
{v:[
{see:'book2',skill:['Fraction limit',''],en:'Find the limit of #\\frac{6n + 5}{2n − 1}#.',ko:'',ok:1,sol:'6/2 = 3',chk:()=>near((6*N+5)/(2*N-1),3),
 steps:[['\\frac{6 + 5/n}{2 − 1/n}','Divide by n.',''],['→ 3','6 over 2.','']],
 o:[['1','You called ∞ over ∞ equal to 1. Try n = 100: 605 ÷ 199 = 3.04, not 1. Compare the numbers in front of n: 6 ÷ 2.',''],['3','After dividing by n, only 6 over 2 is left.',''],['−5','You used the constants 5 and −1. Try n = 100: 605 ÷ 199 = 3.04. Constants fade; the n terms decide.',''],['6','You forgot the 2 on the bottom. Try n = 100: 605 ÷ 199 = 3.04, not 6. Keep both front numbers: 6 ÷ 2.','']]},
{see:'book2',skill:['Fraction limit',''],en:'Find the limit of #\\frac{2n + 9}{n^2}#.',ko:'',ok:2,sol:'2/n + 9/n² → 0',chk:()=>near((2*N+9)/(N*N),0),
 steps:[['\\frac{2}{n} + \\frac{9}{n^2}','Split.',''],['→ 0','Both shrink.','']],
 o:[['2','You compared front numbers, but the powers differ. At n = 100: 209 ÷ 10000 = 0.02, not 2. A bigger bottom power gives 0.',''],['9','You kept the constant 9. At n = 100 the value is 0.02. The 9 is divided by n^2 and fades.',''],['0','The bottom grows faster than the top.',''],['∞','You watched only the top grow. At n = 100 the bottom 10000 dwarfs 209. The faster one wins: here the bottom.','']]}],
help:[{say:['n is the term number. Divide top and bottom by the biggest power of n, then every part with n underneath becomes 0.',''],q:'\\frac{n + 8}{4n}',
  steps:[['\\frac{1}{4} + \\frac{2}{n}','Split the fraction.',''],['→ \\frac{1}{4}','Your problem has its own numbers.','']],
  ck:{ask:['Where does this head as n grows?',''],q:'\\frac{4n}{2n + 1}',o:['2','4','1'],why:['4/(2 + 1/n) → 2. The 4 drops the bottom 2: at n = 100 it is 400/201 = 1.99. The 1 says ∞ over ∞ is 1, which the same number disproves. Rule: divide by n; the limit is top front number over bottom front number.','']}}]},
{v:[
{see:'see',skill:['Powers',''],en:'Which sequence converges?',ko:'',ok:3,sol:'0.9ⁿ → 0',chk:()=>Math.pow(.9,400)<1e-12&&Math.pow(1.1,400)>1e12,
 steps:[['0 < 0.9 < 1','Each step shrinks.','']],
 o:[['#1.1^n#','A ratio above 1 grows: 1.1^10 = 2.6, 1.1^50 = 117. It never settles. Only a ratio with size below 1 shrinks.',''],['#(−1)^n#','It jumps −1, 1, −1, 1 and the gap stays 2. Staying bounded is not enough: the terms must settle.',''],['#3n#','3, 6, 9, ... climbs without end: at n = 100 it is 300. A limit must be one finite number.',''],['#0.9^n#','Ratio below 1, so it heads to 0.','']]},
{see:'see',skill:['Powers',''],en:'Which sequence diverges?',ko:'',ok:0,sol:'1.2ⁿ \\t{grows}',chk:()=>Math.pow(1.2,200)>1e12&&near(Math.pow(.99,5000),0),
 steps:[['1.2 > 1','Each step grows.','']],
 o:[['#1.2^n#','Ratio above 1: 1.2^30 = 237 and climbing.',''],['#0.99^n#','It shrinks slowly, but 0.99^1000 = 0.00004, so it converges to 0. Slow is not the same as never.',''],['#\\frac{1}{n}#','1, 0.5, 0.33, ... settles at 0, so it converges. A limit of 0 is a perfectly good limit.',''],['#5 + \\frac{1}{n}#','6, 5.5, 5.33, ... settles at 5. Terms need not reach 5, only get close and stay.','']]}],
help:[{say:['r^n means r times itself n times. Below 1 it shrinks to 0, above 1 it grows without end. Converges means it settles at one number.',''],q:'2^n',
  steps:[['2, 4, 8, 16','It grows.',''],['\\t{diverges}','Do the same test on each choice.','']],
  ck:{ask:['Which of these heads to 0?',''],q:'r^n → 0',o:['0.5^n','2^n','(−1)^n'],why:['0.5, 0.25, 0.125 → 0. 2^n doubles: 2, 4, 8, growing. (−1)^n jumps −1, 1, −1 and never settles. Rule: r^n → 0 only when r is between −1 and 1.','']}}]}],
test:[
{v:[
{see:'book1',skill:['Terms',''],en:'#a_n = \\frac{n^2}{n + 1}#. What is #a_3#?',ko:'',ok:2,chk:()=>9/4===2.25,
 o:[['1.5','You doubled 3 instead of squaring it: 6 ÷ 4 = 1.5. 3^2 means 3 × 3 = 9, so the term is 9 ÷ 4 = 2.25.',''],['1.8','You made the bottom 5: 9 ÷ 5 = 1.8. Put 3 in the bottom too: 3 + 1 = 4, so the term is 9 ÷ 4 = 2.25.',''],['2.25','9 ÷ 4.',''],['3','You cancelled n^2 with n and dropped the 1: 9 ÷ 3 = 3. The bottom is n + 1 = 4, so 9 ÷ 4 = 2.25.','']]},
{see:'book1',skill:['Terms',''],en:'#a_n = (−2)^n#. What is #a_4#?',ko:'',ok:0,chk:()=>(-2)**4===16,
 o:[['16','(−2)(−2)(−2)(−2) = 16.',''],['−16','You kept a minus sign. Pairs of minus make plus: (−2)(−2) = 4, then 4 × 4 = 16. Even powers are positive.',''],['−8','You multiplied −2 by 4. A power repeats the factor: (−2)(−2)(−2)(−2) = 16.',''],['8','You multiplied 2 by 4. Test with n = 2: (−2)^2 = 4, which is two factors multiplied.','']]}]},
{v:[
{see:'book2',skill:['Fraction limit',''],en:'Find the limit of #\\frac{n^2 − 4}{5n^2 + n}#.',ko:'',ok:1,chk:()=>near((N*N-4)/(5*N*N+N),.2),
 o:[['0','You let the big bottom win, but the top has n^2 too. At n = 100: 9996 ÷ 50100 = 0.1995. Equal powers give the front numbers.',''],['#\\frac{1}{5}#','Front numbers: 1 over 5.',''],['5','You flipped the ratio. At n = 100 the value is about 0.2, so top front number over bottom front number: 1 ÷ 5.',''],['1','You ignored the 5 in 5n^2. At n = 100 the bottom is 50100, about 5 times the top. Keep the 5.','']]},
{see:'book2',skill:['Fraction limit',''],en:'Find the limit of #\\frac{8n^3}{2n^3 + 7}#.',ko:'',ok:3,chk:()=>near(8e18/(2e18+7),4),
 o:[['#\\frac{8}{9}#','You added 2 and 7, which is only n = 1. At n = 100 it is 3.99999. The limit is about far terms.',''],['8','You dropped the 2. At n = 100 the bottom is about 2,000,000 and the top 8,000,000: the ratio is 4.',''],['0','Both have n^3, so neither wins. At n = 10: 8000 ÷ 2007 = 3.99. Use 8 ÷ 2.',''],['4','8 ÷ 2 once the 7 fades.','']]}]},
{v:[
{see:'mist',skill:['Diverge',''],en:'The sequence #2, 5, 2, 5, 2, 5, ...#',ko:'',ok:3,chk:()=>5-2===3,
 o:[[['converges to 3.5',''],'3.5 is the average, but every term is 1.5 away from it. A limit needs terms that get close to it and stay.',''],[['converges to 5',''],'Every other term is 2, which is 3 away from 5. All late terms must be near the limit, not only half.',''],[['converges to 2',''],'Every other term is 5. Checking only odd terms misses the even ones. All late terms must settle.',''],[['diverges',''],'It keeps jumping by 3.','']]},
{see:'mist',skill:['Diverge',''],en:'The sequence #a_n = 4 + (−1)^n#',ko:'',ok:1,chk:()=>4+1===5&&4-1===3,
 o:[[['converges to 4',''],'4 is the middle, but terms are 3, 5, 3, 5: always 1 away. Near the limit must mean as near as you like.',''],[['diverges',''],'It jumps between 3 and 5 forever.',''],[['converges to 5',''],'Only even n give 5; odd n give 4 − 1 = 3. One half of the terms cannot decide a limit.',''],[['goes to ∞',''],'Terms never pass 5, so they do not grow. Diverge can also mean jumping: 3, 5, 3, 5.','']]}]},
{v:[
{see:'see',skill:['Powers',''],en:'Find the limit of #(\\frac{2}{3})^n + 1#.',ko:'',ok:0,chk:()=>near(Math.pow(2/3,100)+1,1),
 o:[['1','The power goes to 0 and 1 stays.',''],['0','You sent the whole thing to 0 and lost the + 1. At n = 20 the power is 0.0003, so the value is 1.0003.',''],['#\\frac{5}{3}#','That is only the term n = 1: 2/3 + 1. The limit is about far terms, where the power is nearly 0.',''],['∞','A ratio below 1 shrinks: 2/3, 4/9, 8/27. It would grow only for a ratio above 1.','']]},
{see:'see',skill:['Powers',''],en:'Find the limit of #6 − 3 × (0.2)^n#.',ko:'',ok:2,chk:()=>near(6-3*.2**50,6),
 o:[['3','You took 6 − 3, as if 0.2^n stayed 1. At n = 5 it is 0.00032, so the value is 5.999. The power goes to 0.',''],['5.4','That is only n = 1: 6 − 0.6. Look far out: n = 10 gives 5.9999997.',''],['6','The power dies, 6 stays.',''],['0','Only the part with the power shrinks. 6 has no n in it, so it stays: at n = 10 the value is still about 6.','']]}]}]},

hard:{
goals:[['State the epsilon definition of a limit',''],['Use growth order, ln and squeeze',''],['Prove a recursive sequence converges','']],
idea:[
{id:'hstate',t:['The exact definition',''],easy:'book1',b:[{say:['#a_n → L# means: for every #ε > 0# there is a number N such that #|a_n − L| < ε# for every #n > N#. See [[uquant]].','']},{fig:()=>dots(n=>2+((n%2)?1:-1)*2/n,2,[0,4.5],[2])},{p:['N may depend on ε. A smaller band needs a later N.','']}]},
{id:'htool',t:['Tools that always work',''],easy:'book2',b:[{table:[[['tool',''],['says','']],[['laws',''],'add, times, divide'],[['function',''],'#f(x) → L# gives #f(n) → L#'],[['[[usqueeze|pinch]]',''],'#b_n <= a_n <= c_n#, same ends'],[['inside f',''],'#a_n → L# gives #f(a_n) → f(L)#']]},{p:['Dividing needs a bottom limit that is not 0. The function rule lets you use [[ulhop]] on x, never on n directly. Its converse is false: #sin πn = 0# for all n, but #sin πx# has no limit.','']}]},
{id:'hmono',t:['Monotone and bounded',''],b:[{say:['**Theorem.** A sequence that never decreases and has a ceiling converges. Same for never increasing with a floor.','']},{fig:()=>dots(n=>3-2/n,3,[0,3.5],[1,3])},{p:['Why: the terms have a least upper bound. They get within ε of it, and cannot go back down. It proves a limit exists without telling its value.','']}]},
{id:'hgrow',t:['Who grows fastest',''],b:[{math:'ln n ≪ n^p ≪ r^n ≪ n!'},{p:['For #p > 0# and #r > 1#. Slower over faster goes to 0.','']},{table:[['n','#ln n#','#n^2#','#2^n#'],['10','2.3','100','1024'],['20','3.0','400','1048576']]},{p:['Also #n^{1/n} → 1# and #(1 + \\frac{k}{n})^n → e^k#.','']}]}],
steps:[
{id:'hx1',t:['ln n over n',''],b:[{q:'\\lim_{n→∞} \\frac{ln n}{n}',walk:[['f(x) = \\frac{ln x}{x}','Move to a real variable so derivatives exist.',''],['\\t{type} \\frac{∞}{∞}','That permits the rule.',''],['\\lim_{x→∞} \\frac{1/x}{1} = 0','Differentiate top and bottom separately.',''],['\\frac{ln n}{n} → 0','The sequence follows the function.','']]}]},
{id:'hx2',t:['A power with n in it',''],b:[{q:'a_n = (1 + \\frac{2}{n})^n',walk:[['ln a_n = n ln(1 + \\frac{2}{n})','ln brings the exponent down.',''],['= \\frac{ln(1 + 2t)}{t}, t = \\frac{1}{n}','Now it is 0 over 0 as t goes to 0.',''],['→ \\frac{2}{1 + 0} = 2','The derivative of the top at 0.',''],['a_n → e^2','Undo ln; e^x is continuous.','']]}]},
{id:'hx3',t:['A recursive sequence',''],b:[{q:'a_1 = 1, a_{n+1} = \\sqrt{2 + a_n}',walk:[['a_n < 2 ⇒ a_{n+1} < \\sqrt{4} = 2','Induction gives a ceiling.',''],['a_{n+1}^2 − a_n^2 = 2 + a_n − a_n^2 > 0','For terms between 0 and 2, so it increases.',''],['L = \\sqrt{2 + L}','The limit exists, so both sides have it.',''],['L = 2','Roots are 2 and −1; terms are positive.','']]}]}],
drill:[
{q:'\\frac{1}{n^2} < 0.01',ask:['Find the smallest N so that every n > N works.',''],chk:()=>1/121<.01&&!(1/100<.01),hint:['Solve for n.',''],
 steps:[['n^2 > 100','Flip both sides; all are positive.',''],['n > 10','Square root.',''],['N = 10','n = 10 gives exactly 0.01, not less.','']],
 help:[{say:['ε is the allowed error. N is the point after which every term is closer to the limit than ε. Solve the inequality for n.',''],q:'\\frac{1}{n} < 0.1',
  steps:[['n > 10','Flip.',''],['N = 10','Your problem has n squared.','']],
  ck:{ask:['Find N so that every n > N has 1/n below 0.05.',''],q:'\\frac{1}{n} < 0.05',o:['20','5','0.05'],why:['1/n < 0.05 means n > 20. N = 5 fails: n = 6 gives 1/6 = 0.17, above 0.05. 0.05 is ε, the error, not a term number. Rule: solve the inequality for n; N is where it starts to hold.','']}}]},
{q:'\\lim_{n→∞} \\frac{sin n}{n}',chk:()=>Math.abs(S(N)/N)<1e-5,hint:['sin n stays between −1 and 1.',''],
 steps:[['−\\frac{1}{n} <= \\frac{sin n}{n} <= \\frac{1}{n}','Bound sin.',''],['±\\frac{1}{n} → 0','Both ends.',''],['\\t{limit} = 0','Squeeze.','']],
 help:[{say:['Squeeze: if your sequence sits between two others that head to the same number, it heads there too. cos n is always between −1 and 1.',''],q:'\\frac{cos n}{n^2}',
  steps:[['|...| <= \\frac{1}{n^2}','Bound cos.',''],['→ 0','Your problem has sin and n.','']],
  ck:{ask:['(−1)^n is ±1. Where does this head?',''],q:'\\frac{(−1)^n}{n}',o:['0','1','\\t{none}'],why:['The size 1/n → 0, so the terms do too. The 1 ignores the bottom: at n = 100 the term is ±0.01. None thinks swapping signs always kills a limit, but −0.01, 0.01 settle at 0. Rule: if the size goes to 0, the term does.','']}}]},
{q:'a_1 = 0, a_{n+1} = \\frac{a_n}{2} + 3',chk:()=>{let a=0;for(let i=0;i<60;i++)a=a/2+3;return near(a,6)},ask:['Given that it converges, find L.',''],hint:['Both #a_n# and #a_{n+1}# head to L.',''],
 steps:[['L = \\frac{L}{2} + 3','Take limits of both sides.',''],['\\frac{L}{2} = 3','Collect.',''],['L = 6','Terms 0, 3, 4.5, 5.25 agree.','']],
 help:[{say:['A recursive sequence builds each term from the last. If it has a limit L, replace both terms by L and solve.',''],q:'a_{n+1} = \\frac{a_n}{3} + 2',
  steps:[['L = \\frac{L}{3} + 2','Replace.',''],['L = 3','Your problem uses other numbers.','']],
  ck:{ask:['Replace both terms by L and solve.',''],q:'a_{n+1} = \\frac{a_n}{4} + 6',o:['8','6','4.5'],why:['L − L/4 = 6 gives L = 8: check 8/4 + 6 = 8. The 6 drops the L/4: 6/4 + 6 = 7.5, not 6. The 4.5 is 6 × 3/4: it multiplied instead of dividing. Rule: put L on both sides and solve.','']}}]}],
teach:[
['What does it mean for a sequence to converge?','','"There is a number L such that for any error ε, all terms after some N are within ε of L." Example: 1/n, with ε = 0.01 take N = 100. Trap: being close sometimes is not enough; every late term must be close.',''],
['Why does monotone plus bounded force a limit?','','"Increasing terms under a ceiling have a lowest possible ceiling M. Some term passes M − ε, and later ones stay above it." So all are within ε of M. Trap: bounded alone is not enough, see (−1)^n.',''],
['Why may I not differentiate in n?','','"n jumps in whole steps, so a sequence has no slope." Replace n by a real x, use the rule there, then return. Trap: if the function has no limit, the sequence may still have one, like sin πn.',''],
['How do you handle n in the exponent?','','"Take ln, find the limit of that, then apply e." Example: (1 + 2/n)^n has ln heading to 2, so the limit is e^2. Trap: saying 1^∞ = 1. It is not decided until you compute.','']],
mix:[
{v:[
{see:'hgrow',skill:['Growth',''],en:'Find the limit of #\\frac{n^5}{2^n}#.',ko:'',ok:0,sol:'\\t{exponential beats power}',chk:()=>Math.pow(200,5)/Math.pow(2,200)<1e-40,
 steps:[['n^p ≪ r^n','Growth order.',''],['→ 0','Slower over faster.','']],
 o:[['0','2^n beats any fixed power.',''],['∞','At n = 10 it is 100000/1024 = 98, but at n = 40 it is below 0.0001. Early terms mislead; exponentials win in the end.',''],['#\\frac{5}{2}#','You compared the 5 with the 2. One is a power, the other a base: at n = 40 the value is under 0.0001. Use growth order.',''],['1','Both going to ∞ does not make a ratio 1: at n = 30 it is 0.02. Ask which grows faster.','']]},
{see:'hgrow',skill:['Growth',''],en:'Find the limit of #\\frac{3^n}{n!}#.',ko:'',ok:2,sol:'\\t{factorial beats exponential}',chk:()=>{let a=1;for(let n=1;n<=60;n++)a*=3/n;return a<1e-40},
 steps:[['\\frac{a_{n+1}}{a_n} = \\frac{3}{n + 1}','The factor shrinks.',''],['→ 0','Factorial wins.','']],
 o:[['∞','At n = 3 it is 4.5, but after n = 3 each step multiplies by 3/(n + 1), below 1. By n = 12 it is 0.001.',''],['3','You took the base as the limit. At n = 10: 59049/3628800 = 0.016. The factorial keeps growing past it.',''],['0','n! outgrows 3^n.',''],['1','Top and bottom both grow, but not equally: at n = 10 the ratio is 0.016. Compare speeds first.','']]}],
help:[{say:['Growth order: ln n is slowest, then powers of n, then r^n with r above 1, then n!. Slower over faster goes to 0.',''],q:'\\frac{ln n}{n}',
  steps:[['\\t{ln is slower}','Order.',''],['→ 0','Place your two parts in the order.','']],
  ck:{ask:['Exponential on the bottom. Limit?',''],q:'\\frac{n^2}{3^n}',o:['0','∞','\\frac{2}{3}'],why:['At n = 20: 400 ÷ 3.5 billion, nearly 0. The ∞ trusts the top, but 3^n triples each step: at n = 10, 100 ÷ 59049 = 0.002. The 2/3 mixes a power with a base. Rule: slower over faster goes to 0.','']}}]},
{v:[
{see:'htool',skill:['ln and e',''],en:'Find the limit of #(1 + \\frac{5}{n})^n#.',ko:'',ok:3,sol:'e⁵',chk:()=>near(Math.pow(1+5/1e7,1e7),E(5),1e-3),
 steps:[['n ln(1 + 5/n) → 5','Take ln.',''],['→ e^5','Undo.','']],
 o:[['1','The base heads to 1 but the power heads to ∞: at n = 5 it is 2^5 = 32. Take ln first; 1^∞ is undecided.',''],['∞','The base shrinks to 1 as the power grows, and they balance. At n = 1000 it is about 146. Use ln.',''],['#5e#','The 5 goes in the exponent: e^5 = 148, while 5e = 13.6. At n = 1000 the value is already 146.',''],['#e^5#','ln of it heads to 5.','']]},
{see:'htool',skill:['ln and e',''],en:'Find the limit of #n ln(1 + \\frac{3}{n})#.',ko:'',ok:1,sol:'ln(1 + 3t)/t → 3',chk:()=>near(1e7*L(1+3e-7),3),
 steps:[['\\frac{ln(1 + 3t)}{t}','t = 1/n.',''],['→ 3','Derivative at 0.','']],
 o:[['0','The log heads to 0 but n heads to ∞. At n = 100: 100 × 0.02956 = 2.96. A 0 × ∞ form must be rewritten.',''],['3','ln(1 + 3t)/t → 3.',''],['#e^3#','That is the limit of (1 + 3/n)^n. This one is already the ln of it, so the answer is 3, about 2.96 at n = 100.',''],['∞','You watched only the factor n. The log shrinks like 3/n, so the product stays near 3: at n = 100 it is 2.96.','']]}],
help:[{say:['ln brings an exponent down. For small t, ln(1 + kt) is close to kt. With t = 1/n this gives (1 + k/n)^n heading to e^k.',''],q:'(1 + \\frac{1}{n})^n',
  steps:[['ln: n ln(1 + 1/n) → 1','k = 1.',''],['→ e','Find k in yours.','']],
  ck:{ask:['Use k = 2. What is the limit?',''],q:'(1 + \\frac{2}{n})^n',o:['e^2','1','2e'],why:['At n = 1000 it is 7.37, near e^2 = 7.39. The 1 forgets the huge power: 7.37 is far from 1. 2e = 5.44 puts k outside the exponent. Rule: (1 + k/n)^n → e^k.','']}}]},
{v:[
{see:'hx3',skill:['Recursion',''],en:'#a_{n+1} = \\sqrt{6 + a_n}# converges, #a_1 = 1#. Find L.',ko:'',ok:2,sol:'L² − L − 6 = 0, L = 3',chk:()=>{let a=1;for(let i=0;i<60;i++)a=R(6+a);return near(a,3)},
 steps:[['L^2 = 6 + L','Square.',''],['L = 3','Positive root.','']],
 o:[['−2','It solves L^2 − L − 6 = 0, but every term is a square root, so positive. Reject the negative root.',''],['#\\sqrt{6}#','That drops #a_n# inside the root. Test: √(6 + 2.449) = 2.907, not 2.449. Put L in both places.',''],['3','√(6 + 3) = 3.',''],['6','√(6 + 6) = 3.46, not 6. A limit must reproduce itself in the rule.','']]},
{see:'hx3',skill:['Recursion',''],en:'#a_{n+1} = \\frac{1}{2}(a_n + \\frac{9}{a_n})#, #a_1 = 5#, converges. L = ?',ko:'',ok:0,sol:'L² = 9',chk:()=>{let a=5;for(let i=0;i<30;i++)a=(a+9/a)/2;return near(a,3)},
 steps:[['2L = L + \\frac{9}{L}','Put L in.',''],['L^2 = 9, L = 3','Terms are positive.','']],
 o:[['3','(3 + 3) ÷ 2 = 3.',''],['9','Test 9: (9 + 1) ÷ 2 = 5, not 9. From L = 9/L comes L^2 = 9, then take the root.',''],['4.5','That is 9 ÷ 2, dropping L. Test: (4.5 + 2) ÷ 2 = 3.25, not 4.5.',''],['−3','−3 also solves L^2 = 9, but starting at 5 every term stays positive. The limit cannot be negative.','']]}],
help:[{say:['When the limit L exists, the next term and this term both head to L. Replace both, solve, and keep only a value the terms can reach.',''],q:'a_{n+1} = \\sqrt{2 + a_n}',
  steps:[['L^2 = 2 + L','Replace and square.',''],['L = 2','Positive root. Same plan for yours.','']],
  ck:{ask:['All terms are positive. Find L.',''],q:'L^2 = 12 + L',o:['4','−3','12'],why:['16 = 12 + 4. The −3 also solves it (9 = 12 − 3), but positive terms cannot reach −3. 12 drops the L: 144 is not 12 + 12 = 24. Rule: solve, then keep only the root the terms can reach.','']}}]}],
test:[
{v:[
{see:'hstate',skill:['Definition',''],en:'#a_n → L# means: for every #ε > 0#',ko:'',ok:1,chk:()=>[.1,.01].every(e=>1/(Math.ceil(1/e)+1)<e),
 o:[[['some term is within ε',''],'One lucky term is not enough: (−1)^n hits 1 again and again yet has no limit. Every term past N must be within ε.',''],[['all n > N are within ε',''],'A tail stays inside the band.',''],[['all terms are within ε',''],'Early terms may be far off: 100/n starts at 100 but tends to 0. Only terms past N must be close.',''],[['terms get smaller',''],'2 − 1/n gets bigger and tends to 2. The definition is about distance to L, not size.','']]},
{see:'hstate',skill:['Definition',''],en:'For #a_n = \\frac{1}{n}# and #ε = 0.001#, the smallest N is',ko:'',ok:3,chk:()=>1/1001<.001&&!(1/1000<.001),
 o:[['100','At n = 101 the term is about 0.0099, ten times too big. Solve 1/n < 0.001: n > 1000.',''],['0.001','That is ε, the allowed error. N counts terms: 1/n < 0.001 needs n > 1000.',''],['999','n = 1000 is greater than 999 and gives exactly 0.001, which is not less than ε. So N = 1000.',''],['1000','n > 1000 gives 1/n < 0.001.','']]}]},
{v:[
{see:'htool',skill:['Squeeze',''],en:'Find the limit of #\\frac{cos(n^2)}{\\sqrt{n}}#.',ko:'',ok:0,chk:()=>Math.abs(Math.cos(1e12)/R(1e6))<.0011,
 o:[['0','Size at most 1/√n, which dies.',''],['1','You took cos of something as 1. It swings between −1 and 1, but is divided by √n, which reaches 1000 at n = a million.',''],[['no limit',''],'cos(n^2) alone has no limit, but dividing by √n crushes it: size at most 0.001 at n = a million. Squeeze.',''],['∞','The bottom grows while the top stays within 1, so the ratio shrinks. At n = 100 its size is at most 0.1.','']]},
{see:'htool',skill:['Squeeze',''],en:'Find the limit of #\\frac{2n + sin n}{n}#.',ko:'',ok:2,chk:()=>near((2*N+S(N))/N,2),
 o:[['3','You took sin n as n or as 1 that stays. sin n is at most 1, and 1/100 at n = 100 is tiny: the value is about 2.',''],[['no limit',''],'sin n has no limit, but sin n / n does: it is squeezed to 0. Then 2 + 0 = 2.',''],['2','2 plus sin n / n, which goes to 0.',''],['0','Only the sin n / n part dies. 2n/n = 2 for every n, so the limit is 2.','']]}]},
{v:[
{see:'hmono',skill:['Theorem',''],en:'Which one guarantees convergence?',ko:'',ok:2,chk:()=>(3-2/1e6)<=3&&3-2/11>3-2/10,
 o:[[['bounded',''],'(−1)^n lives between −1 and 1 and never settles. Add monotone to stop the jumping.',''],[['increasing',''],'n is increasing and runs off to ∞. A ceiling is needed too. n = 100, 1000, ... passes any number.',''],[['increasing with a ceiling',''],'Monotone and bounded.',''],[['positive and bounded',''],'2 + (−1)^n gives 1, 3, 1, 3: positive, bounded, no limit. Positivity does not stop jumps.','']]},
{see:'hmono',skill:['Theorem',''],en:'#a_n# decreases and every #a_n > 2#. Then',ko:'',ok:1,chk:()=>2.5+1/1e6>2,
 o:[[['the limit is 2',''],'2 is one floor, maybe not the highest: 3 + 1/n is decreasing, above 2, and tends to 3.',''],[['it converges to some L >= 2',''],'A limit exists, at least 2.',''],[['the limit is greater than 2',''],'2 + 1/n is always above 2 yet tends to exactly 2. Limits can touch the bound.',''],[['it may diverge',''],'Falling terms with a floor cannot run to −∞ and cannot jump back up, so they must settle. Example: 2 + 1/n gives 3, 2.5, 2.33 and settles at 2.','']]}]}]}
});
}
