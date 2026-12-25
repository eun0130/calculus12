/* Day 7. Easy: what a log asks, from zero. Hard: exact statement, domain and shifts, change of base, nested logs. English only. */
{
const E=s=>[s,''];
const W=(m,w)=>[m,w,''];
const O=(t,w)=>[t,w,''];
const P=s=>({p:E(s)});
const SAY=(s,h)=>({say:E(s),...(h?{head:E(h)}:{})});
const WK=rows=>({walk:rows.map(([m,w])=>W(m,w))});
const S=(id,t,b,extra)=>({id,t:E(t),b,...(extra||{})});
const Qk=(see,skill,en,ok,o,chk,steps)=>({see,skill:E(skill),en,ko:'',ok,o,chk,...(steps?{steps:steps.map(([m,w])=>W(m,w))}:{})});
const H=(say,q,steps,ask,cq,o,why)=>({say:E(say),q,steps:steps.map(([m,w])=>W(m,w)),ck:{ask:E(ask),q:cq,o,why:E(why)}});
const D=(ask,q,hint,steps,chk,help)=>({ask:E(ask),q,hint:E(hint),steps:steps.map(([m,w])=>W(m,w)),chk,help});
const near=(a,b)=>Math.abs(a-b)<1e-9;
const lg=(b,y)=>Math.log(y)/Math.log(b);
/* power function and its mirror: the point (k, 2^k) and the swapped point (2^k, k) */
const inv=k=>{const y=2**k;return {fig:plot({x:[-2,9],y:[-2,9],h:200,xt:[-1,1,2,4,8],yt:[-1,1,2,4,8],items:[['f',t=>t,'dim',-2,9,1],['f',t=>2**t,'red'],['f',t=>Math.log2(t),'blue',0.01,9],['dot',k,y],['dot',y,k]]}),
 read:[['Red point','',`(${k}, ${r2(y)})`],['Blue point','',`(${r2(y)}, ${k})`]],
 say:[`#2^{${k}} = ${r2(y)}#, so #log_2 ${r2(y)} = ${k}#. The log swaps the two numbers of the point. The picture is a mirror in the dashed line #y = x#.`,'']}};
/* log_2 x slider with the whole powers marked */
const sand=x=>{const l=Math.log2(x),k=Math.floor(l+1e-9),ex=Number.isInteger(l);
 return {fig:plot({x:[0,17],y:[-1,5],h:170,xt:[2,4,8,16],yt:[1,2,3,4],items:[['f',t=>Math.log2(t),'blue',0.05,17],['seg',x,0,x,l,'ink',1],['seg',0,l,x,l,'ink',1],['dot',x,l]]}),
 read:[['Number','',x],['log base 2','',r2(l,3)]],
 say:ex?[`#${x} = 2^${k}#, so #log_2 ${x} = ${k}# exactly.`,'']:[`#${x}# sits between #2^${k} = ${2**k}# and #2^${k+1} = ${2**(k+1)}#. So #log_2 ${x}# is between ${k} and ${k+1}.`,'']}};
/* hard: domain and wall of four log functions */
const dm=v=>{const G=[null,t=>Math.log2(t),t=>Math.log2(t-3),t=>Math.log2(5-t),t=>Math.log2(t*t)],A=[0,0,3,5,0];
 return {fig:plot({x:[-4,8],y:[-4,4],h:170,xt:[-2,2,4,6],yt:[-2,2],items:[...(v>1&&v<4?[['f',t=>Math.log2(t),'dim',0.01,8,1]]:[]),['f',G[v],'red'],['v',A[v],'green']]}),
 say:[null,'Inside the log must be above 0, so #x > 0#. The curve lives right of the wall #x = 0#.',
 '#x − 3 > 0#, so #x > 3#. The whole curve moved right 3, and so did the wall: #x = 3#.',
 '#5 − x > 0#, so #x < 5#. The minus flips the curve left to right. It lives left of the wall #x = 5#.',
 '#x^2# is above 0 for every #x# except 0. Two branches, and the domain is all #x != 0#.'].map((s,i)=>i?[s,'']:s)[v]}};
LESSON({id:'d7',min:40,
easy:{
goals:[E('Say what #log_2 8# asks and answer it'),E('Switch between log form and power form'),E('Know the log of 1, of the base, of a fraction, and why not of 0')],
idea:[
S('why','Why logs?',[P('You know #2^3 = 8#: 2 and a power give 8. Now turn it round: 8 is given. **2 to which power makes 8?** That question is a [[log]].'),{uses:[['Quakes','','Each step on the scale is a wave 10 times bigger. Step 7 is 100 times step 5.',''],['Doubling','','How many doublings turn 1 into 1000? A log answers it.',''],['Solving','','To solve #2^x = 20#, the unknown is in the power. Logs free it.','']]}]),
S('climb','Climb the powers you know',[{table:[[E('Power'),E('Result'),E('Power'),E('Result')],['#2^1#','2','#2^4#','16'],['#2^2#','4','#2^5#','32'],['#2^3#','8','#2^6#','64']]},P('Powers of 3 climb too: #3^1 = 3#, #3^2 = 9#, #3^3 = 27#, #3^4 = 81#. Each step multiplies by the base once more.'),SAY('Now turn it round. **2 to which power gives 16?** Find 16 in the list: it sits on the row of #2^4#. So the power is 4.')]),
S('ask','What a log asks',[P('A log is a question about powers. #log_2 8# asks: **2 to which power gives 8?**'),{math:'log_2 8 = 3'},{parts:[['2','Base: the number we keep multiplying.',''],['8','The number we want to reach.',''],['3','The answer: how many 2s we multiply.','']]},SAY('From the climb: 2, 4, 8 is three steps. Check: #2^3 = 2 · 2 · 2 = 8#. The answer of a log is **a power**, not the 8.')]),
S('text1','The exact meaning of a log',[P('**Definition.** Take a base b that is positive and not 1, and a number a that is positive. Then #log_b a# is the power c for which #b^c = a#. The **base** is the number that gets multiplied by itself, and the **power** (also called exponent) tells how many copies are multiplied. So #log_2 8 = 3# means "2 multiplied three times gives 8".'),P('**Check with numbers.** Climb the powers of 2: #2^1 = 2#, #2^2 = 4#, #2^3 = 8#. We reach 8 after three steps, so #log_2 8 = 3#. In the same way #10 · 10 · 10 = 1000# gives #log_{10} 1000 = 3#, and #3 · 3 · 3 · 3 = 81# gives #log_3 81 = 4#. A log never gives a new kind of number: it only reads the power off a power fact you already know.')]),
S('back','The function run backwards',[P('The function #2^k# takes 3 and gives 8. The log function takes 8 and gives 3 back. Move the slider.'),{slide:{min:-1,max:3,step:1,v:3,t:E('Power k')},live:inv}]),
S('form','Log form and power form',[{table:[[E('Log form'),E('Power form')],['#log_2 8 = 3#','#2^3 = 8#'],['#log_{10} 100 = 2#','#10^2 = 100#'],['#log_3 9 = 2#','#3^2 = 9#']]},SAY('The base stays the base. The log answer becomes the power. The number inside the log is what the power makes.')]),
S('text2','Why log 1 = 0 and log b = 1',[P('Why is the log of 1 equal to 0? Start from powers of 3 and walk down: #3^3 = 27#, #3^2 = 9#, #3^1 = 3#. Each step down divides by 3. The next step is 3 ÷ 3 = 1, so #3^0 = 1#. Therefore #log_3 1 = 0#. This works for every base, because every base divided by itself is 1.'),P('Why is the log of the base equal to 1? Because #3^1 = 3#, so #log_3 3 = 1#. Keep walking down: #3^{−1} = 1 ÷ 3 = 1/3#, so #log_3 \\frac{1}{3} = −1#. So the numbers below 1 have a negative log, 1 has log 0, and the numbers above 1 have a positive log. Check: #log_3 9 = 2# and #log_3 \\frac{1}{9} = −2#.')]),
S('special','Special logs',[{table:[[E('Log'),E('Asks'),E('Answer')],['#log_5 1#','#5^? = 1#','0'],['#log_5 5#','#5^? = 5#','1'],['#log_2 \\frac{1}{8}#','#2^? = \\frac{1}{8}#','−3'],['#log_9 3#','#9^? = 3#','#\\frac{1}{2}#']]},P('Any number to the power 0 is 1. A negative power flips ([[negexp]]). A half power is a root ([[fracexp]]): #9^{1/2} = 3#.')]),
S('nolog','Why no log of 0?',[{fig:()=>plot({x:[-2,9],y:[-4,4],h:160,xt:[1,2,4,8],yt:[-2,2],items:[['f',t=>Math.log2(t),'blue',0.001,9],['v',0,'green'],['dot',1,0,'(1, 0)'],['dot',4,2,'(4, 2)']]})},SAY('Ask: 2 to which power makes 0? Or −4? #2^x# is always above 0, so no power works. The curve of #log_2 x# lives right of the wall #x = 0#.')]),
S('mist','The commonest mistake',[{vs:[{t:E('Wrong'),l:['log_2 8 = 8 ÷ 2 = 4','2^4 = 16','16 != 8']},{t:E('Right'),l:['2^3 = 8','log_2 8 = 3']}]},SAY('A log answers one question: **which power?** #log_2 8 = 3# because #2^3 = 8#.','In one sentence')])],
steps:[
S('text3','Worked example: a decimal',[P('Find #log_{10} 0.001#. The number inside is below 1, so we expect a negative answer.'),WK([['10^? = 0.001','Write the question in power form: 10 to which power gives 0.001?'],['0.001 = \\frac{1}{1000}','Read the decimal as a fraction: 0.001 is one thousandth.'],['\\frac{1}{1000} = \\frac{1}{10^3} = 10^{−3}','1000 is 10 · 10 · 10 = #10^3#. One over a power is the negative power. See [[negexp]].'],['log_{10} 0.001 = −3','The power that gives 0.001 is −3. Check: #10^{−3} = 1 ÷ 1000 = 0.001#.']])]),
S('text4','Worked example: doublings',[P('Start with 1 bacterium. It doubles every hour. How many hours until there are about 1000?'),WK([['2^? = 1000','We want the power of 2 that gives 1000. That is the question #log_2 1000#.'],['2^9 = 512','Climb the powers of 2: 2, 4, 8, 16, 32, 64, 128, 256, 512. That is nine doublings, and 512 is less than 1000.'],['2^{10} = 1024','One more doubling gives 1024, which is more than 1000.'],['9 < log_2 1000 < 10','1000 sits between 512 and 1024, so the power is between 9 and 10. A little under 10 hours, since 1000 is close to 1024.']])]),
S('sa','Find a log',[P('Find #log_3 81#.'),WK([['3^1 = 3, 3^2 = 9','Ask "3 to which power?" and climb the powers of 3 one by one.'],['3^3 = 27, 3^4 = 81','We reached 81 at the fourth power.'],['log_3 81 = 4','The answer is the power, 4. It is not 81 and not 3.']])]),
S('sb','Switch to solve',[P('Solve #log_5 x = 3#.'),WK([['5^3 = x','Switch to power form: the base 5, the power 3, and the number is x.'],['x = 5 · 5 · 5','The power 3 means three 5s multiplied.'],['x = 125','Check: 5 to the power 3 is 125, so #log_5 125 = 3#.']])]),
S('sc','A fraction inside',[P('Find #log_2 \\frac{1}{8}#.'),WK([['2^? = \\frac{1}{8}','Write the question in power form first.'],['2^3 = 8','We know the power that gives 8. We need the flip of 8.'],['2^{−3} = \\frac{1}{8}','A negative power flips: #2^{−3} = 1 ÷ 2^3#. See [[negexp]].'],['log_2 \\frac{1}{8} = −3','A negative answer is fine: the number is below 1.']])]),
S('sd','Earthquake scale',[P('One step up the scale makes the wave 10 times bigger. How many times bigger is a magnitude 7 quake than a magnitude 5?'),WK([['7 − 5 = 2','Count the steps on the scale: from 5 to 7 is two steps.'],['10 · 10','Each step multiplies by 10. Two steps, so 10 twice.'],['10^2 = 100','So 100 times bigger. Not 2 times, and not 7 ÷ 5.'],['log_{10} 100 = 2','Going back: the scale number is the log. 100 times is 2 steps.']])]),
S('se','Power form to log form',[P('Write #4^3 = 64# as a log.'),WK([['4^3 = 64','Start from the power fact and name the three seats: base 4, power 3, result 64.'],['log_4','The log keeps the base: write log with a small 4 underneath.'],['log_4 64','The result 64 goes inside the log, after the base.'],['log_4 64 = 3','The power 3 is the log answer. Read it back: 4 to which power gives 64? Three.']])])],
drill:[
D('What does it ask, and what is the answer?','log_4 64','4 to which power makes 64? Climb: 4, 16, 64.',
 [['4^? = 64','A log asks for a power. Write the question in power form.'],['4^1 = 4, 4^2 = 16, 4^3 = 64','Climb the powers of 4 until you reach 64.'],['log_4 64 = 3','Three 4s multiplied. The answer is 3, not 64 and not 4.']],
 ()=>4**3===64,
 [H('A log asks for a power. #log_3 9# asks: 3 to which power makes 9? Count how many 3s you multiply to get 9.','log_3 9',[['3^1 = 3','One 3 is not enough.'],['3^2 = 9','Two 3s make 9. So the answer is 2. Your problem is the same with 4 and 64.']],'3 to which power makes 9?','log_3 9 = ?',['2','3','27'],'Choosing 3 only repeats the base. Choosing 27 is #3^3 = 27#, one power too many. Check: 3 · 3 = 9 uses two 3s. Rule: a log answer counts how many times the base is multiplied.')]),
D('Find the value.','log_3 \\frac{1}{9}','The number is below 1. Do you need a negative power?',
 [['3^? = \\frac{1}{9}','Power form of the question.'],['3^2 = 9','Two 3s give 9. We need 1 over that.'],['3^{−2} = \\frac{1}{9}','A negative power flips it.'],['log_3 \\frac{1}{9} = −2','Check: #3^{−2} = 1 ÷ 9#.']],
 ()=>near(3**-2,1/9),
 [H('A negative power means one over the positive power: #2^{−1} = 1 ÷ 2#. So a log of a fraction is negative.','log_2 \\frac{1}{2}',[['2^1 = 2','One 2 gives 2, not one half.'],['2^{−1} = \\frac{1}{2}','The flip needs the power −1. So the answer is −1. Your problem flips #3^2#.']],'10 to which power makes one tenth?','log_{10} \\frac{1}{10} = ?',['−1','1','10'],'Choosing 1 loses the minus sign: #10^1 = 10#, not 0.1. Choosing 10 repeats the base. Check: #10^{−1} = 1 ÷ 10 = 0.1#. Rule: a number below 1 needs a negative power, because a negative power flips.')]),
D('Find the base #x#.','log_x 36 = 2','Switch to power form. What number squared makes 36?',
 [['x^2 = 36','Base x, power 2, result 36.'],['x = 6','6 · 6 = 36. A base must be positive, so we skip −6.'],['log_6 36 = 2','Check by switching back.']],
 ()=>6**2===36,
 [H('Switch to power form. The unknown base sits under the power. #log_x 25 = 2# says: some number, squared, gives 25.','log_x 25 = 2',[['x^2 = 25','Base x, power 2, result 25.'],['x = 5','5 · 5 = 25. Your problem has 36, so the number is 6.']],'Find the base.','log_x 9 = 2',['3','4.5','81'],'Choosing 4.5 halves 9 (9 ÷ 2) instead of undoing the square. Choosing 81 squares 9. Check: #3^2 = 9#, but #4.5^2 = 20.25#. Rule: #log_x 9 = 2# means #x^2 = 9#, so x is the number that squares to 9.')]),
D('Find the value. The answer is a fraction.','log_9 3','9 to which power gives 3, a smaller number? Think of a root.',
 [['9^? = 3','Power form of the question.'],['9^1 = 9','We want a smaller result, so the power is between 0 and 1.'],['9^{1/2} = \\sqrt{9} = 3','A half power is a square root. See [[fracexp]].'],['log_9 3 = \\frac{1}{2}','Check: half power of 9 is 3.']],
 ()=>near(9**.5,3),
 [H('A half power is a square root: #4^{1/2} = \\sqrt{4} = 2#. So the log of a root is a fraction. Take #log_4 2#.','log_4 2',[['4^? = 2','2 is smaller than 4, so the power is below 1.'],['4^{1/2} = 2','The root of 4 is 2, so the answer is one half. Your problem is the same with 9 and 3.']],'25 to which power makes 5?','log_{25} 5 = ?',['\\frac{1}{2}','5','2'],'Choosing 5 copies the number inside: #25^5# is huge. Choosing 2 flips the half: #25^2 = 625#, not 5. Check: #25^{1/2} = \\sqrt{25} = 5#. Rule: a smaller result needs a power below 1, and a half power is a square root.')]),
D('Find the number of days.','50 · 2^d = 800','A video has 50 views and doubles every day. How many days until 800 views? First: how many times bigger is 800 than 50?',
 [['800 ÷ 50 = 16','The views must grow 16 times in total. Divide to find that factor.'],['2^d = 16','Each day multiplies by 2, so d days multiply by #2^d#. Write it as a power equation.'],['d = log_2 16 = 4','Climb: 2, 4, 8, 16 is four 2s. Check: 50, 100, 200, 400, 800 is four days.']],
 ()=>50*2**4===800,
 [H('Each week multiplies by 2, so after w weeks the factor is #2^w#. A log counts the 2s: how many doublings make the factor? A plant grows 3 cm, 6, 12, 24.','3 → 6 → 12 → 24',[['24 ÷ 3 = 8','The plant became 8 times bigger. That is the total factor.'],['2^w = 8, w = 3','Three 2s make 8, so 3 weeks. Your problem has factor 16, so four 2s.']],'A plant of 5 cm doubles each week. After how many weeks is it 40 cm?','5 · 2^w = 40',['3','8','35'],'Choosing 8 gives the factor 40 ÷ 5 = 8, not the number of weeks. Choosing 35 subtracts 40 − 5, but doubling multiplies. Check: 5, 10, 20, 40 is three doublings. Rule: divide to get the factor, then the log of the factor counts the doublings.')])],
memo:{t:E('A log asks: which power?'),cards:[['#log_2 8 = 3#',E('2 to the power 3 makes 8')],['#log_b 1 = ?#',E('0, since #b^0 = 1#')],['#log_b b = ?#',E('1, since #b^1 = b#')],[E('Log of 0 or a negative?'),E('Does not exist. #b^x# is always above 0')]]},
mix:[
{v:[
Qk('sd','Doublings','A culture starts at 100 cells and doubles each hour. After how many hours is it 800?',2,[
 O('8','You gave the factor 800 ÷ 100 = 8, not the number of hours. Check: 8 hours would give 100 · #2^8 = 25600#, far over 800. Rule: divide to get the factor, then the answer is #log_2 8 = 3#.'),
 O('4','You took 8 ÷ 2 = 4, but nothing says to halve. Check: 4 hours give 100 · #2^4 = 1600#, not 800. Rule: count the doublings: 100, 200, 400, 800 is three.'),
 O('3','800 ÷ 100 = 8 and #2^3 = 8#, so #log_2 8 = 3#: three doublings (100, 200, 400, 800).'),
 O('700','You subtracted 800 − 100, but growth multiplies. Check: after only 1 hour there are already 200 cells, so 700 hours is far too many. Rule: divide to get the factor 8, then take #log_2 8 = 3#.')],
 ()=>100*2**3===800,[['800 ÷ 100 = 8','How many times bigger must it get?'],['2^? = 8','Each hour multiplies by 2. How many 2s make 8?'],['log_2 8 = 3','Three hours. Check: 100, 200, 400, 800.']]),
Qk('sd','Halvings','A medicine of 80 mg halves every 3 hours. After how many halvings is 5 mg left?',0,[
 O('4','80, 40, 20, 10, 5: four halvings, and #2^4 = 16 = 80 ÷ 5#.'),
 O('16','You gave 80 ÷ 5 = 16, how many times smaller, not the number of halvings. Check: 16 halvings would leave 80 ÷ 65536, nearly nothing. Rule: the factor 16 is #2^4#, so #log_2 16 = 4# halvings.'),
 O('75','You subtracted 80 − 5 = 75, but halving divides by 2. Check: one halving leaves 40, so 75 halvings would leave almost nothing. Rule: halving divides; the factor 16 gives #log_2 16 = 4#.'),
 O('12','You multiplied 4 halvings by 3 hours, but the question asks for halvings, not hours. Check: 12 halvings leave 80 ÷ 4096, not 5. Rule: answer with the log of the factor: 4.')],
 ()=>80/2**4===5,[['80 ÷ 5 = 16','The amount became 16 times smaller.'],['2^? = 16','Each halving divides by 2. How many 2s make 16?'],['log_2 16 = 4','Four halvings. Check: 80, 40, 20, 10, 5.']])],
 help:[H('Doubling again and again asks a log question: how many 2s are multiplied? Start at 1 and double until you reach 8.','1 → 2 → 4 → 8',[['1 · 2 = 2, 2 · 2 = 4','Two doublings so far.'],['4 · 2 = 8','Three doublings: #log_2 8 = 3#. Your problem first divides 800 by 100 to get 8.']],'How many doublings take 1 to 16?','log_2 16 = ?',['4','8','16'],'Choosing 8 halves 16 instead of counting the doublings. Choosing 16 repeats the number. Check: 1, 2, 4, 8, 16 is four steps, and #2^4 = 16#. Rule: a log counts how many times the base is multiplied.')]},
{v:[
Qk('sb','Solve a log','Solve #log_2 x = −2#.',0,[
 O('#\\frac{1}{4}#','#2^{−2} = 1 ÷ 2^2 = 1/4#. A negative power flips.'),
 O('#−4#','You computed 2 · (−2) = −4, but a log answer is the power, not a product. Check: #2^x# is never negative, so no x makes −4. Rule: #log_2 x = −2# means #x = 2^{−2}#.'),
 O('4','You dropped the minus sign: #2^2 = 4#, but the power here is −2. Check: #log_2 4 = 2#, not −2. Rule: a negative power flips, so #2^{−2} = 1/4#.'),
 O('#\\frac{1}{2}#','You flipped a single 2: #2^{−1} = 1/2#. Check: #log_2 \\frac{1}{2} = −1#, not −2. Rule: the power −2 flips two 2s, #2^{−2} = 1 ÷ (2 · 2) = 1/4#.')],
 ()=>near(2**-2,.25),[['2^{−2} = x','Switch to power form: base 2, power −2, number x.'],['2^{−2} = \\frac{1}{2^2}','A negative power flips the number over.'],['x = \\frac{1}{4}','2 · 2 = 4, so one quarter.']]),
Qk('sb','Solve a log','Solve #log_3 x = 4#.',3,[
 O('12','You computed 3 · 4, but a power repeats the multiplying: four 3s. Check: #3^2 = 9#, not 3 · 2 = 6, so 3 · 4 is not #3^4#. Rule: #log_3 x = 4# means #x = 3 · 3 · 3 · 3#.'),
 O('64','You computed #4^3 = 64#: base and power swapped. Check: #log_4 64 = 3#, not #log_3 x = 4#. Rule: the base of the log stays the base, so #x = 3^4#.'),
 O('7','You added 3 + 4, but a power multiplies. Check: #log_3 7# is about 1.77, not 4, since #3^4 = 81#. Rule: #x = 3 · 3 · 3 · 3 = 81#.'),
 O('81','#3^4 = 3 · 3 · 3 · 3 = 81#.')],
 ()=>3**4===81,[['3^4 = x','Switch to power form: base 3, power 4, number x.'],['3 · 3 · 3 · 3','Four 3s multiplied.'],['x = 81','9 · 9 = 81.']])],
 help:[H('To solve a log equation, switch to power form: the base, raised to the answer, equals the number inside. Take #log_2 x = 3#.','log_2 x = 3',[['2^3 = x','Base 2, power 3.'],['x = 8','2 · 2 · 2 = 8. Your problem does the same with another base and power.']],'Solve.','log_5 x = 2',['25','10','7'],'Choosing 10 multiplies 5 · 2, and 7 adds 5 + 2, but neither raises the base to a power. Check: #5^2 = 5 · 5 = 25#, and #log_5 25 = 2#. Rule: #log_5 x = 2# means #x = 5^2#: multiply the base by itself 2 times.')]}],
test:[
{v:[
Qk('ask','Evaluate','What is #log_2 32#?',1,[
 O('16','You divided 32 ÷ 2, but a log asks for the power, not a quotient. Check: #2^{16} = 65536#, not 32. Rule: count the 2s: #2 · 2 · 2 · 2 · 2 = 32#, so the answer is 5.'),
 O('5','#2^5 = 32#: five 2s. The answer is the power.'),
 O('64','You multiplied 32 · 2, which goes the wrong way. Check: #2^{64}# is enormous, not 32. Rule: the answer is how many 2s multiply to 32, which is 5.'),
 O('2','You gave the base. Check: #2^2 = 4#, not 32. Rule: the answer is the power: 2 multiplied five times makes 32, so 5.')],
 ()=>2**5===32),
Qk('ask','Evaluate','What is #log_{10} 10000#?',2,[
 O('1000','You divided 10000 ÷ 10, but a log counts the 10s. Check: #10^{1000}# is far more than 10000. Rule: #10^4 = 10 · 10 · 10 · 10 = 10000#, so the answer is 4.'),
 O('5','You counted digits: 10000 has five digits but only four 10s are multiplied. Check: #10^5 = 100000#, not 10000. Rule: the log of a 1 followed by zeros counts the zeros: 4.'),
 O('4','#10^4 = 10 · 10 · 10 · 10 = 10000#: four 10s.'),
 O('10','You gave the base. Check: #10^{10}# is ten billion, not 10000. Rule: the answer is the power: four 10s multiply to 10000, so 4.')],
 ()=>10**4===10000)]},
{v:[
Qk('form','Switch forms','Which statement says the same as #log_4 16 = 2#?',3,[
 O('#4^{16} = 2#','You put the log answer 2 in the result seat and 16 in the power. Check: #4^{16}# is huge, not 2. Rule: base 4, power 2 (the answer), result 16 (inside the log): #4^2 = 16#.'),
 O('#16^2 = 4#','You made 16 the base. Check: #16^2 = 256#, not 4. Rule: the base of the log stays the base: #4^2 = 16#.'),
 O('#2^{16} = 4#','You put the numbers in the wrong seats. Check: #2^{16} = 65536#, not 4. Rule: #log_4 16 = 2# has base 4, power 2, result 16, so it says #4^2 = 16#.'),
 O('#4^2 = 16#','Base 4, power 2 (the log answer), result 16 (inside the log).')],
 ()=>4**2===16&&4**16!==2),
Qk('form','Switch forms','Which log says the same as #7^2 = 49#?',1,[
 O('#log_2 49 = 7#','You used 2 as the base, which is the power. Check: #2^7 = 128#, not 49. Rule: the base of the power is the base of the log: #log_7#.'),
 O('#log_7 49 = 2#','Base 7, the number 49 inside, and the power 2 as the answer.'),
 O('#log_{49} 7 = 2#','You swapped base and result. Check: #49^2 = 2401#, not 7. Rule: the base stays 7, and 49 goes inside.'),
 O('#log_7 2 = 49#','You swapped inside and answer. Check: #7^{49}# is enormous, not 2. Rule: the power 2 is the log answer, and 49 is inside.')],
 ()=>7**2===49)]},
{v:[
Qk('special','Special logs','What is #log_7 1#?',0,[
 O('0','#7^0 = 1#. Any base to the power 0 is 1.'),
 O('1','You answered as if it were #log_7 7#. Here the inside is 1, so ask: 7 to which power gives 1? Check: #7^1 = 7#, not 1. Rule: #7^0 = 1#, so #log_7 1 = 0#.'),
 O('7','You gave the base. Check: #7^7# is huge, not 1. Rule: any base to the power 0 is 1, so the answer is 0.'),
 O(E('Not defined'),'You thought 1 is not allowed. But a log only needs a positive number, and 1 is positive. Check: #7^0 = 1#, so #log_7 1 = 0#. Rule: logs fail only for 0 and negatives.')],
 ()=>7**0===1),
Qk('special','Special logs','What is #log_5 \\frac{1}{25}#?',3,[
 O('2','You forgot the minus sign. Check: #5^2 = 25#, not 1/25. Rule: a number below 1 needs a negative power, so #5^{−2} = 1/25#.'),
 O('−25','You used the number 25 as the answer, but the answer is a power of 5. Check: #5^{−25}# is tiny, not 1/25. Rule: flip #5^2 = 25# to get #5^{−2} = 1/25#.'),
 O('5','You gave the base. Check: #5^5 = 3125#, not 1/25. Rule: the answer is the power that turns 5 into 1/25, which is −2.'),
 O('−2','#5^{−2} = 1 ÷ 25#.')],
 ()=>near(5**-2,1/25))]},
{v:[
Qk('nolog','No log of 0','Which of these is not defined?',2,[
 O('#log_2 \\frac{1}{4}#','You treated 1/4 as not allowed. But #2^{−2} = 1/4#, so #log_2 \\frac{1}{4} = −2#. Rule: a log needs a positive number inside, and fractions are positive; only 0 and negatives fail.'),
 O('#log_{10} 0.01#','You thought 0.01 is too small. But #10^{−2} = 0.01#, so #log_{10} 0.01 = −2#. Check: 0.01 is above 0. Rule: small positive numbers are fine; only 0 and negatives fail.'),
 O('#log_2 (−4)#','No power of 2 makes −4. Check: #2^3 = 8#, #2^0 = 1#, #2^{−3} = 1/8#, never negative. Rule: #2^x# is always above 0.'),
 O('#log_3 1#','You thought 1 is not allowed. But #3^0 = 1#, so #log_3 1 = 0#. Check: 1 is above 0. Rule: the number inside only has to be positive.')],
 ()=>[-5,0,3].every(x=>2**x>0)),
Qk('nolog','No log of 0','Why is #log_3 0# not defined?',1,[
 O('#3^0 = 0#','You think #3^0# is 0, but #3^0 = 1#. Check: #3^1 = 3#, and dividing by 3 gives #3^0 = 1#. That is why #log_3 1 = 0#. Rule: #3^x# is always above 0, so no power gives 0.'),
 O(E('No power of 3 makes 0'),'#3^x# is always above 0. It gets near 0 for very negative x, like #3^{−10} = 1/59049#, but never reaches it.'),
 O(E('#3^x# can be negative'),'You thought #3^x# can be negative. Check: #3^{−2} = 1/9# and #3^{−10}# are tiny but still above 0. Rule: a positive base to any power stays positive, so 0 and negatives have no log.'),
 O(E('0 cannot be divided by 3'),'You turned the log into a division. But #0 ÷ 3 = 0# works, and a log asks for a power. Check: #3^{−10}# is tiny but above 0. Rule: no power of 3 makes 0, so #log_3 0# is not defined.')],
 ()=>3**-30>0&&3**-30<1e-10)]}],
},
hard:{
goals:[E('State exactly what a log means, with its conditions'),E('Find the domain of a log and the wall of its graph'),E('Change the base, and place a log between two whole numbers')],
idea:[
S('hwhy','The exact statement',[{math:'log_b a = c \\t{ exactly when } b^c = a'},P('The log undoes the power. The point (3, 8) on #2^x# swaps to (8, 3) on #log_2 x#: a mirror in the line #y = x#.'),{fig:()=>plot({x:[-2,9],y:[-2,9],h:170,xt:[1,2,4,8],yt:[1,2,4,8],items:[['f',t=>t,'dim',-2,9,1],['f',t=>2**t,'red',-2,3.2],['f',t=>Math.log2(t),'blue',0.01,9],['dot',3,8,'(3, 8)'],['dot',8,3,'(8, 3)']]})},SAY('Conditions: #a > 0# (a positive base never reaches 0 or below), #b != 1# (1 to any power is 1), #b > 0# (a negative base breaks half powers).')],{easy:'ask'}),
S('htext1','Log and power undo each other',[{math:'log_b (b^x) = x \\t{ and } b^{log_b a} = a'},P('**Statement.** For #b > 0#, #b != 1#: #log_b (b^x) = x# for every real x, and #b^{log_b a} = a# for every a > 0. **Why.** #log_b (b^x)# asks: b to which power gives #b^x#? The power x, by definition. And #log_b a# is a power of b that gives a, so putting it back as the power gives a.'),P('**Numbers.** #log_2 (2^5) = log_2 32 = 5#, and #2^{log_2 8} = 2^3 = 8#. **Example.** #log_3 (3^{x+1}) = x + 1#. **Trap.** #2^{log_2 (−4)}# is not −4: #log_2 (−4)# does not exist, so the second rule needs a > 0.')],{easy:'text1'}),
S('hdom','Domain and moved graphs',[{pick:{v:1,o:[[1,'log_2 x'],[2,'log_2 (x − 3)'],[3,'log_2 (5 − x)'],[4,'log_2 x^2']]},live:dm},P('The green wall is where the inside is 0. The log is only defined where the inside is above 0.')],{easy:'nolog'}),
S('htext2','Log is not linear',[P('**Trap.** A log does not split over addition: #log_b (x + y) != log_b x + log_b y# in general. **Counterexample.** Take x = y = 4 and base 2. Left: #log_2 (4 + 4) = log_2 8 = 3#. Right: #log_2 4 + log_2 4 = 2 + 2 = 4#. They differ. What is true is the rule for a product: #log_2 (4 · 4) = log_2 16 = 4 = 2 + 2#. Multiplying inside adds outside (proved on day 9).'),P('**Why.** The log counts copies of the base. Multiplying 4 · 4 joins two groups of two 2s, so the counts add. Adding 4 + 4 does not join groups of 2s: it gives 8, which is only one more 2 than 4. Likewise #log_2 (3x) != 3 log_2 x#: at x = 2, #log_2 6 ≈ 2.58# but #3 · 1 = 3#.')],{easy:'mist'}),
S('hbase','Change of base',[{math:'log_b a = \\frac{log_c a}{log_c b}'},SAY('#log_b a# counts how many #b#s make #a#. Count in 2s instead. #log_4 8#: 8 holds three 2s, and each 4 holds two 2s. So 3 ÷ 2 = 1.5 fours.'),P('It is like feet and metres: the same length counted in another unit, divided by the size of one new unit. Any positive #c# except 1 works. Proof on day 9.')],{easy:'form'}),
S('htext3','Base above or below 1',[{fig:()=>plot({x:[0,9],y:[-4,4],h:150,xt:[1,3,9],yt:[-2,2],items:[['f',t=>Math.log(t)/Math.log(3),'red',0.05,9],['f',t=>Math.log(t)/Math.log(0.5),'blue',0.05,9],['dot',1,0,'(1, 0)']]})},P('Every log passes (1, 0), because #b^0 = 1#. Red is #log_3 x#: base above 1, it rises, with #log_3 3 = 1# and #log_3 9 = 2#. Blue is #log_{1/2} x#: base between 0 and 1, it falls. **Why:** powers of 1/2 shrink, so #(1/2)^{−3} = 8# gives #log_{1/2} 8 = −3#. Both live right of #x = 0#.')],{easy:'back'}),
S('hsand','Between two whole numbers',[{slide:{min:1,max:16,step:1,v:5,t:E('The number')},live:sand},P('To place #log_2 x# without a calculator, find the powers of 2 on each side of #x#.')],{easy:'back'}),
S('hvs','The commonest mistake',[{vs:[{t:E('Wrong: double the log'),l:['log_2 16 = 2 · log_2 8','= 6']},{t:E('Right: one more 2'),l:['16 = 2^4','log_2 16 = 4']}]},{uses:[['A negative answer?','','Yes, below 1: #log_2 \\frac{1}{8} = −3#.',''],['Why not base 1?','','#1^c# is always 1: it only makes 1.','']]},SAY('A log counts powers: doubling the inside adds 1 to #log_2#, it does not double the log.','In one sentence')],{easy:'mist'})],
steps:[
S('hs1','Domain of a log',[{q:'f(x) = log_2 (x^2 − x − 6)',...WK([['x^2 − x − 6 > 0','The inside must be above 0. Not 0 either, since there is no log of 0.'],['(x − 3)(x + 2) > 0','Factor to see where the sign can change. See [[factor]].'],['x = 3, x = −2','The product is 0 here. These two numbers cut the line into three parts.'],['(−∞, −2) ∪ (3, ∞)','Test one number in each part: x = −3 gives 6, x = 0 gives −6, x = 4 gives 6. Only the outer parts work.']])}],{easy:'nolog'}),
S('hs2','Change of base at work',[{q:'log_8 32',...WK([['log_2 32 = 5, log_2 8 = 3','Count in a base we know. 32 holds five 2s and 8 holds three 2s.'],['\\frac{5}{3}','How many 8s fit? Five 2s, in groups of three 2s: 5 ÷ 3.'],['8^{5/3} = (2^3)^{5/3} = 2^5','Check: 8 is #2^3#, and the powers multiply: 3 · 5/3 = 5.'],['= 32','So #log_8 32 = 5/3#. The calculator key log (base 10) agrees: #1.505 ÷ 0.903 ≈ 1.667#.']])}],{easy:'form'}),
S('hs3','Solve log_x 8 = 3/2',[{q:'log_x 8 = \\frac{3}{2}',...WK([['x^{3/2} = 8','Switch to power form: base x, power 3/2, result 8.'],['x = 8^{2/3}','Undo the power 3/2 with its flip 2/3: #(x^{3/2})^{2/3} = x^1#. See [[fracexp]].'],['8^{2/3} = (\\root{3}{8})^2 = 2^2','A 2/3 power is a cube root, then a square. The cube root of 8 is 2.'],['x = 4','Check: #4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8#. The base 4 is positive and not 1, so it is allowed.']])}],{easy:'sb'}),
S('hs4','Solve 2^x = 20 by trapping',[{q:'2^x = 20',...WK([['2^4 = 16, 2^5 = 32','Climb the powers of 2 until you pass 20.'],['16 < 20 < 32','20 sits between two powers of 2.'],['4 < x < 5','So the power is between 4 and 5: x is not a whole number.'],['x = log_2 20 = \\frac{log 20}{log 2}','Name the exact answer as a log, and change the base so a calculator can do it.'],['x ≈ 1.301 ÷ 0.301 ≈ 4.32','Check: #2^{0.32}# is about 1.25, and 16 · 1.25 = 20.']])}],{easy:'climb'})],
drill:[
D('Find the domain.','f(x) = log_3 (4 − 2x)','The inside must be above 0. Which way does the sign turn when you divide by −2?',
 [['4 − 2x > 0','Inside the log, above 0.'],['4 > 2x','Add #2x# to both sides, so no division by a negative.'],['x < 2','Divide by 2. Test: x = 0 gives 4, fine. x = 3 gives −2, not allowed.']],
 ()=>4-2*1>0&&4-2*3<0&&4-2*2===0,
 [H('The inside of a log must be above 0. For #log_2 (x − 1)#, ask: for which #x# is #x − 1# above 0? Try x = 3 and x = 0.','x − 1 > 0',[['x = 3: 2','Positive, so 3 is allowed.'],['x = 0: −1','Negative, so 0 is not allowed. The border is x = 1, so x > 1. Your problem has 4 − 2x instead.']],'Domain of #log_2 (x + 5)#?','x + 5 > 0 → ?',['x > −5','x > 5','x < −5'],'Choosing x > 5 flips the sign: it solves x − 5 > 0. Choosing x < −5 turns the inequality round. Check: x = 0 gives #log_2 5#, fine, and 0 is in x > −5 only. Rule: the inside must be above 0, so x + 5 > 0 gives x > −5.')]),
D('Which is bigger? No calculator.','log_2 9, log_3 20','Find the whole powers on each side of the inner number.',
 [['8 < 9 < 16','Powers of 2: #2^3 = 8# and #2^4 = 16#. So #log_2 9# is between 3 and 4.'],['9 < 20 < 27','Powers of 3: #3^2 = 9# and #3^3 = 27#. So #log_3 20# is between 2 and 3.'],['log_2 9 > 3 > log_3 20','3 sits between the two ranges. The first is above 3, the second below.']],
 ()=>lg(2,9)>3&&lg(3,20)<3,
 [H('To compare, trap each log between two whole numbers using powers. Take #log_2 5#. The powers of 2 are 4 and 8.','4 < 5 < 8',[['2^2 = 4, 2^3 = 8','5 sits between them.'],['2 < log_2 5 < 3','The log is between the two powers. Do the same to both numbers in your problem.']],'#log_2 5# is between which whole numbers?','log_2 5',[E('2 and 3'),E('1 and 2'),E('4 and 5')],'1 and 2 uses #2^1 = 2# and #2^2 = 4#, both below 5. 4 and 5 uses the numbers 4 and 5 themselves, not powers. Check: #2^2 = 4 < 5 < 8 = 2^3#. Rule: trap the inside between two powers of the base; the exponents are the answer.')]),
D('Change the base to find the value.','log_9 27','9 and 27 are both powers of 3. Count in 3s.',
 [['log_3 27 = 3','27 holds three 3s.'],['log_3 9 = 2','9 holds two 3s.'],['\\frac{3}{2}','Three 3s in groups of two 3s: 3 ÷ 2. Check: #9^{3/2} = (\\sqrt{9})^3 = 27#.']],
 ()=>near(9**1.5,27),
 [H('Count in a base both numbers share. 4 and 8 are both powers of 2. #log_4 8#: 8 holds three 2s, 4 holds two 2s.','log_4 8',[['log_2 8 = 3, log_2 4 = 2','Count the 2s in each.'],['\\frac{3}{2}','3 ÷ 2. Same method for 27 and 9, counting 3s.']],'Count the 2s in 4 and in 8, then divide. Value of #log_8 4#?','log_8 4',['\\frac{2}{3}','\\frac{3}{2}','2'],'Choosing 3/2 flips the fraction: #8^{3/2}# is about 22.6, not 4. Choosing 2 only counts the 2s in 4 and forgets to divide by 3: #8^2 = 64#. Check: #8^{2/3} = 2^2 = 4#. Rule: 2 ÷ 3, the 2s in 4 over the 2s in 8.')]),
D('Find x.','log_2 (log_3 x) = 1','Peel the outside log first. Switch it to power form.',
 [['log_3 x = 2^1 = 2','The outer log has base 2 and answer 1, so what is inside it equals #2^1#.'],['x = 3^2 = 9','Now switch the inner log: base 3, power 2, result x.'],['log_3 9 = 2, log_2 2 = 1','Check from the inside out: #log_3 9 = 2#, then #log_2 2 = 1#.']],
 ()=>near(lg(2,lg(3,9)),1),
 [H('A log equation switches to power form: the base, raised to the answer, equals what is inside. Start with one log: #log_3 x = 2# says #x = 3^2#. Your problem has a log inside a log, so peel twice.','log_3 x = 2',[['x = 3^2','Base 3, answer 2 as the power.'],['x = 9','3 · 3 = 9. In your problem, switch the outer log first, then this step.']],'Solve for x.','log_3 (x − 1) = 2',['10','7','8'],'Choosing 7 computes 3 · 2 + 1, multiplying base and answer. Choosing 8 computes #3^2 − 1#, subtracting 1 where #x − 1 = 9# means adding 1. Check: #log_3 (10 − 1) = log_3 9 = 2#. Rule: switch first: #3^2 = x − 1#, so x = 10.')])],
teach:[
['What does #log_2 8# ask?','','"It is a question, not a calculation: 2 to which power gives 8? Climb the powers of 2: 2, 4, 8. That takes three steps, so the answer is 3, because #2^3 = 2 · 2 · 2 = 8#. So #log_2 8 = 3# and #2^3 = 8# say the same fact in two forms. The trap: the answer is the power 3, not 8, and not 8 ÷ 2 = 4."',''],
['Why is the log of 1 always 0?','','"Ask: b to which power gives 1? Look at the pattern #5^2 = 25#, #5^1 = 5#. Each step down divides by 5, so the next is 5 ÷ 5 = 1, which is #5^0#. Hence #log_5 1 = 0#, and the same for every base, for example #log_7 1 = 0#. The trap: it is not 1. #log_7 7 = 1# is the one where the inside equals the base, since #7^1 = 7#."',''],
['Why can the base of a log not be 1?','','"1 to any power is 1. So log base 1 of 5 would ask: 1 to which power gives 5? No power works. And log base 1 of 1 would have every power as an answer, so it has no single answer. A log must give exactly one answer, so the base cannot be 1. It must also be positive, because a negative base breaks half powers like #(−4)^{1/2}#. The trap: base 1 looks harmless."',''],
['Why is there no log of 0 or a negative number?','','"A positive base to any power stays positive: #2^3 = 8#, #2^0 = 1#, #2^{−3} = 1/8#. Going far to the left, #2^x# gets near 0 but never reaches it. So no power of 2 gives 0 or −4, and #log_2 0# and #log_2 (−4)# do not exist. On the graph this is the wall #x = 0#. The trap: #2^{−3}# is a small positive number, not a negative one."',''],
['Why do logs grow so slowly?','','"Each doubling adds only 1 to #log_2#: #log_2 8 = 3#, #log_2 16 = 4#, #log_2 1024 = 10# since #2^{10} = 1024#. One million is only about 20, because #2^{20} = 1048576#. So the number must grow hugely to move the log a little. That is why logs measure huge ranges, like quakes. The trap: #log_2 x# is not x ÷ 2."',''],
['Why does the earthquake scale use logs?','','"Quakes range from tiny to enormous, so one step on the scale must multiply, not add. Each step is a wave 10 times bigger. Magnitude 7 against 5 is two steps: 10 · 10 = 100 times bigger, and the scale number is a log: #log_{10} 100 = 2#. Magnitude 8 against 5 is #10^3 = 1000# times. The trap: magnitude 7 is not 7 ÷ 5 = 1.4 times magnitude 5."','']],
mix:[
{v:[
Qk('hdom','Domain','What is the domain of #log_2 (x + 4)#?',1,[
 O('#x >= −4#','You allowed x = −4, but then the inside is 0 and #log_2 0# does not exist. Rule: the inside must be strictly above 0, so #x + 4 > 0# gives #x > −4# with no equals.'),
 O('#x > −4#','The inside #x + 4# must be above 0, so #x > −4#.'),
 O('#x > 4#','You moved the 4 with the wrong sign. Check: x = 0 is allowed since #log_2 4 = 2#, but 0 > 4 is false. Rule: subtract 4 from both sides of #x + 4 > 0#, giving #x > −4#.'),
 O('#x < −4#','You turned the inequality round. Check: x = −10 gives #log_2 (−6)#, not defined, while x = 0 gives #log_2 4 = 2#. Rule: the inside is above 0, so #x > −4#.')],
 ()=>[-3.9,0,5].every(x=>x+4>0)&&!(-4+4>0),[['x + 4 > 0','The inside of a log must be above 0.'],['x > −4','Take 4 from both sides.'],['x = −4 is out','There the inside is 0, which has no log. The graph has a wall there.']]),
Qk('hdom','Domain','What is the domain of #log_5 (6 − x)#?',3,[
 O('#x > 6#','You flipped the direction. Check: x = 7 gives 6 − 7 = −1, and #log_5 (−1)# is not defined, while x = 5 gives 1. Rule: #6 − x > 0# means #6 > x#.'),
 O('#x <= 6#','You allowed x = 6, but then the inside is 0 and #log_5 0# does not exist. Rule: the inside must be strictly above 0, so #x < 6#.'),
 O('#x > −6#','You treated 6 − x like x + 6. Check: x = 10 is above −6, yet 6 − 10 = −4 is negative. Rule: solve #6 − x > 0# itself: #x < 6#.'),
 O('#x < 6#','#6 − x > 0# gives #6 > x#.')],
 ()=>[5.9,0,-3].every(x=>6-x>0)&&!(6-6>0),[['6 − x > 0','The inside of a log must be above 0.'],['6 > x','Add x to both sides. No division by a negative needed.'],['x < 6','Read it from the other side: x is below 6. The wall is at x = 6.']])],
 help:[H('The inside of a log must be above 0. Which numbers make #x − 2# above 0? Test 5 and 0.','x − 2 > 0',[['x = 5: 3','Positive: allowed.'],['x = 0: −2','Negative: not allowed. The border is x = 2, so x > 2.']],'Domain of #log_3 (x − 1)#?','x − 1 > 0 → ?',['x > 1','x > −1','x >= 1'],'Choosing x > −1 subtracts 1 instead of adding: x = 0 gives #log_3 (−1)#, not defined. Choosing x >= 1 allows x = 1, where the inside is 0. Check: x = 2 gives #log_3 1 = 0#. Rule: #x − 1 > 0#, add 1 to both sides, x > 1.')]},
{v:[
Qk('hs2','Change of base','What is #log_4 32#?',0,[
 O('#\\frac{5}{2}#','32 holds five 2s, and 4 holds two 2s: 5 ÷ 2.'),
 O('8','You divided 32 ÷ 4, but a log counts powers. Check: #4^8 = 65536#, not 32. Rule: count the 2s: five in 32, two in 4, so 5 ÷ 2.'),
 O('#\\frac{2}{5}#','You flipped the fraction. Check: #4^{2/5}# is about 1.74, not 32. Rule: 32 has more 2s than 4, so the answer is above 1: 5/2.'),
 O('3','You answered #log_2 8 = 3#, a different question. Check: #4^3 = 64#, not 32. Rule: #4^{5/2} = (\\sqrt{4})^5 = 2^5 = 32#, so #log_4 32 = 5/2#.')],
 ()=>near(4**2.5,32),[['log_2 32 = 5','32 is #2^5#.'],['log_2 4 = 2','4 is #2^2#.'],['5 ÷ 2 = \\frac{5}{2}','Check: #4^{5/2} = (\\sqrt{4})^5 = 2^5 = 32#.']]),
Qk('hs2','Change of base','What is #log_{27} 9#?',2,[
 O('#\\frac{3}{2}#','You flipped the fraction. Check: #27^{3/2}# is about 140, not 9. Rule: 27 has more 3s than 9, so the answer is below 1: 2/3.'),
 O('3','You computed 27 ÷ 9 = 3, a quotient. Check: #27^3 = 19683#, not 9. Rule: count the 3s: two in 9, three in 27, so 2 ÷ 3.'),
 O('#\\frac{2}{3}#','9 holds two 3s and 27 holds three 3s: 2 ÷ 3.'),
 O('#\\frac{1}{3}#','You counted one 3 in 9: that is #log_{27} 3#. Check: #27^{1/3} = 3#, not 9. Rule: 9 holds two 3s and 27 holds three, so #27^{2/3} = 9# and the answer is 2/3.')],
 ()=>near(27**(2/3),9),[['log_3 9 = 2','9 is #3^2#.'],['log_3 27 = 3','27 is #3^3#.'],['\\frac{2}{3}','Check: #27^{2/3} = (\\root{3}{27})^2 = 3^2 = 9#.']])],
 help:[H('Count in a shared base. 9 and 3 are both powers of 3. #log_9 3#: 3 holds one 3, and 9 holds two 3s.','log_9 3',[['log_3 3 = 1, log_3 9 = 2','Count the 3s in each.'],['\\frac{1}{2}','1 ÷ 2. Same method for your problem.']],'Value of #log_8 2#?','log_8 2',['\\frac{1}{3}','3','\\frac{1}{2}'],'Choosing 3 flips the fraction: #8^3 = 512#, not 2. Choosing 1/2 uses a square root: #8^{1/2}# is about 2.83, not 2. Check: #8^{1/3} = 2#. Rule: 2 holds one 2 and 8 holds three, so 1 ÷ 3.')]},
{v:[
Qk('hsand','Between numbers','Which number lies between 2 and 3?',2,[
 O('#log_3 7#','You may think 7 is big, but base 3 climbs 3, 9, so 7 is below #3^2 = 9#. Check: #3^1 = 3 < 7 < 9#, so it is between 1 and 2. Rule: trap the inside between two powers of its own base.'),
 O('#log_2 20#','You placed 20 too low. Check: #2^4 = 16 < 20 < 32 = 2^5#, so #log_2 20# is between 4 and 5, not 2 and 3. Rule: a larger inside number pushes the log up; count the powers of the base to place it.'),
 O('#log_2 7#','#2^2 = 4 < 7 < 8 = 2^3#, so it is between 2 and 3.'),
 O('#log_5 7#','You thought base 5 gives a log above 2, but a bigger base makes a smaller log. Check: #5^1 = 5 < 7 < 25 = 5^2#, so it is between 1 and 2. Rule: trap 7 between two powers of 5.')],
 ()=>[lg(2,7)>2&&lg(2,7)<3,lg(3,7)<2,lg(2,20)>4,lg(5,7)<2].every(Boolean),[['2^2 = 4, 2^3 = 8','Look for numbers between 4 and 8 inside a log base 2.'],['4 < 7 < 8','So #log_2 7# is between 2 and 3.'],['log_2 20 > 4, log_3 7 < 2','Trap the others the same way. #log_5 7# is below 2 too.']]),
Qk('hsand','Between numbers','Which number lies between 1 and 2?',0,[
 O('#log_5 20#','#5^1 = 5 < 20 < 25 = 5^2#, so between 1 and 2.'),
 O('#log_2 20#','You thought a small base gives a small log, but it needs more steps. Check: #2^4 = 16 < 20 < 32 = 2^5#, so #log_2 20# is between 4 and 5. Rule: count the powers of the base to place the log.'),
 O('#log_3 100#','You counted too few steps of 3. Check: #3^4 = 81 < 100 < 243 = 3^5#, so #log_3 100# is between 4 and 5, not 1 and 2. Rule: count the powers of 3 until you pass 100.'),
 O('#log_{10} 5#','You placed it between 1 and 2, but 5 is below the base 10. Check: #10^1 = 10 > 5#, so the power is under 1. Rule: an inside below the base gives a log between 0 and 1.')],
 ()=>lg(5,20)>1&&lg(5,20)<2&&lg(10,5)<1,[['5^1 = 5, 5^2 = 25','Look for a number between 5 and 25 inside a log base 5.'],['5 < 20 < 25','So #log_5 20# is between 1 and 2.'],['log_2 20 > 4, log_{10} 5 < 1','Trap the others the same way. #log_3 100# is above 4 too.']])],
 help:[H('Trap the log between powers. #log_2 6#: the powers of 2 near 6 are 4 and 8. So the log sits between the powers 2 and 3.','4 < 6 < 8',[['2^2 = 4, 2^3 = 8','The powers on both sides of 6.'],['2 < log_2 6 < 3','The exponents are the whole numbers. Do this for each choice in your problem.']],'#log_3 10# is between?','log_3 10',[E('2 and 3'),E('3 and 4'),E('1 and 2')],'3 and 4 mixes the base 3 with exponents: #3^3 = 27# and #3^4 = 81# are both far above 10. 1 and 2 stops too early: #3^2 = 9# is still below 10. Check: #3^2 = 9 < 10 < 27 = 3^3#. Rule: the answer lies between the exponents of the two powers around 10.')]}],
test:[
{v:[
Qk('hdom','Vertical wall','Where is the vertical asymptote of #y = log_2 (x − 3)#?',3,[
 O('#x = 0#','You gave the wall of plain #log_2 x#, but the inside is #x − 3#. Check: x = 1 is right of 0, yet 1 − 3 = −2 is negative, so the log is not defined. Rule: the wall is where the inside #x − 3# is 0.'),
 O('#x = −3#','You solved x + 3 = 0, a sign slip. Check: x = −3 makes the inside −6, already not defined, while x = 3 makes it 0. Rule: #x − 3 = 0# gives #x = 3#.'),
 O('#y = 3#','You gave a horizontal line, but a log wall is vertical. Check: x = 3.0001 gives #log_2 0.0001 ≈ −13.3#, plunging down along a vertical line. Rule: the asymptote is #x =# where the inside is 0.'),
 O('#x = 3#','The inside #x − 3# is 0 at #x = 3#. The curve starts there.')],
 ()=>Math.log2(3.0001-3)<-10&&isNaN(Math.log2(2.9-3))),
Qk('hdom','Vertical wall','Where is the vertical asymptote of #y = log_3 (x + 1) + 2#?',2,[
 O('#x = 1#','You solved x − 1 = 0, a sign slip. Check: x = 1 gives #log_3 2 + 2#, an ordinary number, so there is no wall there. Rule: #x + 1 = 0# gives #x = −1#.'),
 O('#x = 2#','You moved the wall by the +2, but +2 is outside the log: it lifts the curve only. Check: x = 2 gives #log_3 3 + 2 = 3#, ordinary. Rule: the wall is where the inside #x + 1# is 0.'),
 O('#x = −1#','The wall is where the inside #x + 1# is 0. The +2 only lifts the curve.'),
 O('#y = 2#','You gave a horizontal line, but the curve has no horizontal wall. Check: x = 80 gives #log_3 81 + 2 = 6#, and it keeps rising. Rule: a log has a vertical asymptote where the inside is 0.')],
 ()=>isNaN(Math.log(-1.1+1))&&Math.log(-.9999+1)<-5)]},
{v:[
Qk('hdom','Domain','What is the domain of #y = log_2 x^2#?',0,[
 O('#x != 0#','#x^2# is above 0 for every #x# except 0. Negative x work too.'),
 O('#x > 0#','You assumed the inside needs x above 0, but the inside is #x^2#. Check: x = −2 gives #x^2 = 4# and #log_2 4 = 2#. Rule: #x^2# is above 0 for every x except 0.'),
 O(E('All real numbers'),'You forgot x = 0. Check: x = 0 gives #log_2 0#, which does not exist. Rule: #x^2 > 0# holds for every x except 0.'),
 O('#x >= 0#','You dropped the negatives that work and kept 0, which fails. Check: x = −3 gives #log_2 9#, fine, but x = 0 gives #log_2 0#. Rule: #x^2 > 0# for every x except 0, so the domain is all x except 0.')],
 ()=>Math.log2((-2)**2)===2&&!isFinite(Math.log2(0))),
Qk('hs1','Domain','What is the domain of #y = log_5 (x^2 − 9)#?',1,[
 O('#−3 < x < 3#','You picked the middle part, which is where it fails. Check: x = 0 gives 0 − 9 = −9, negative. Rule: #x^2 − 9 > 0# holds on the outer two parts.'),
 O(E('#x < −3# or #x > 3#'),'#x^2 > 9# holds on the outer two parts only.'),
 O('#x > 3#','You forgot the negatives: squares forget the sign. Check: x = −4 gives 16 − 9 = 7, fine. Rule: #x < −3# also works.'),
 O('#x != ±3#','You only removed the zeros of the inside. Check: x = 0 is not 3 or −3, yet gives −9. Rule: the inside must be above 0, not just non-zero.')],
 ()=>[-4,4].every(x=>x*x-9>0)&&[-2,0,2].every(x=>x*x-9<0))]},
{v:[
Qk('hs3','Find the base','Solve #log_x \\frac{1}{8} = −3#.',1,[
 O('#x = −2#','You allowed a negative base, but a base must be positive. Check: #(−2)^{−3} = −1/8#, not 1/8. Rule: #x^{−3} = 1/8# gives #x^3 = 8#, so x = 2.'),
 O('#x = 2#','#x^{−3} = 1/8#, so #x^3 = 8#, and x = 2.'),
 O('#x = \\frac{1}{2}#','You flipped one time too many. Check: #(1/2)^{−3} = 2^3 = 8#, not 1/8. Rule: #x^{−3} = 1/8# means #x^3 = 8#, so x = 2.'),
 O('#x = 8#','You used the number inside as the base. Check: #8^{−3} = 1/512#, not 1/8. Rule: the unknown is the base, and #x^3 = 8# gives x = 2.')],
 ()=>near(2**-3,1/8)),
Qk('hwhy','Find the value','What is #log_{1/2} 8#?',0,[
 O('−3','#(1/2)^{−3} = 2^3 = 8#. A fraction base flips the sign.'),
 O('3','You used a positive power: #(1/2)^3 = 1/8#, not 8. Check: a fraction base shrinks as the power grows. Rule: we need the negative power, #(1/2)^{−3} = 2^3 = 8#, so the log is −3.'),
 O('#−\\frac{1}{3}#','You mixed the power up with a root. Check: #(1/2)^{−1/3} = 2^{1/3}#, about 1.26, not 8. Rule: the answer is the whole number −3.'),
 O('−8','You used the number inside as the answer. Check: #(1/2)^{−8} = 2^8 = 256#, not 8. Rule: ask which power of 1/2 gives 8: #(1/2)^{−3} = 8#.')],
 ()=>near(.5**-3,8))]}]}});
}
