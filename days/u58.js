/* University prep day 58. Second-order springs: characteristic equation, three cases, forcing. */
{
const W=l=>l.map(([a,b])=>[a,b,'']);
/* qq: the right option goes to position ok, the three wrong ones fill the rest */
const qq=(see,skill,en,ok,right,wrong,chk,sol,steps)=>{const o=wrong.map(([v,w])=>[v,w,'']);o.splice(ok,0,[right[0],right[1],'']);return{see,skill:[skill,''],en,ko:'',ok,o,chk,...(sol?{sol}:{}),...(steps?{steps:W(steps)}:{})}};
const H=(say,q,steps,ask,cq,o,why)=>({say:[say,''],q,steps:W(steps),ck:{ask:[ask,''],q:cq,o,why:[why,'']}});
const D=(q,hint,steps,help,chk)=>({q,hint:[hint,''],steps:W(steps),help:[help],chk});
const sc=(id,t,b,more)=>({id,t:[t,''],b,...more});
const say=(s,h)=>h?{say:[s,''],head:[h,'']}:{say:[s,'']};
const p=s=>({p:[s,'']});
const walk=(q,l)=>({q,walk:W(l)});
const near=(a,b,t=1e-4)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b));
const nd=(F,x)=>(F(x+1e-5)-F(x-1e-5))/2e-5;
/* RK4: value at x1 of y' = F(x,y) starting from (x0,y0) */
const rk=(F,x0,y0,x1,n=4000)=>{const h=(x1-x0)/n;let x=x0,y=y0;for(let i=0;i<n;i++){const a=F(x,y),b=F(x+h/2,y+h*a/2),c=F(x+h/2,y+h*b/2),d=F(x+h,y+h*c);y+=h*(a+2*b+2*c+d)/6;x+=h}return y};
/* does y(x) satisfy y' = F(x,y) at these points? */
const sol=(F,y,xs=[.3,.7,1.1])=>xs.every(x=>near(nd(y,x),F(x,y(x))));
const E=Math.exp, L=Math.log, R=Math.sqrt;

/* y'' = F(x,y,y'): value at x1 from y(x0) = y0, y'(x0) = v0 */
const rk2=(F,x0,y0,v0,x1,n=2000)=>{const h=(x1-x0)/n;let x=x0,y=y0,v=v0;for(let i=0;i<n;i++){const a=v,A=F(x,y,v),b=v+h*A/2,B=F(x+h/2,y+h*a/2,b),c=v+h*B/2,Cc=F(x+h/2,y+h*b/2,c),d=v+h*Cc,Dd=F(x+h,y+h*c,d);y+=h*(a+2*b+2*c+d)/6;v+=h*(A+2*B+2*Cc+Dd)/6;x+=h}return y};
const d2=(F,x)=>(F(x+1e-4)-2*F(x)+F(x-1e-4))/1e-8;
const ok2=(F,y,xs=[.2,.6,1.1])=>xs.every(x=>near(d2(y,x),F(x,y(x),nd(y,x)),1e-3));
const S=Math.sin, C=Math.cos, PI=Math.PI;

const waveF=plot({x:[0,6.6],y:[-1.4,1.4],h:130,xt:[[3.14,'π'],[6.28,'2π']],yt:[-1,1],items:[['f',S,'red',0,6.4],['f',x=>-S(x),'blue',0,6.4,true],['t',1.6,1.2,'y = sin t'],['t',4.7,1.2,'y″ = −y']]});
const dampF=c=>plot({x:[0,6],y:[-1.1,1.2],h:130,xt:[2,4],yt:[-1,1],items:[['f',t=>c<4?E(-c*t/2)*(C(R(4-c*c/4)*t)+(c/2)/R(4-c*c/4)*S(R(4-c*c/4)*t)):c===4?(1+2*t)*E(-2*t):(()=>{const q=R(c*c/4-4),a=-c/2+q,b=-c/2-q;return (-b*E(a*t)+a*E(b*t))/(a-b)})(),'red',0,6]]});
const resF=plot({x:[0,19],y:[-19,19],h:130,xt:[[6.28,'2π'],[12.57,'4π']],yt:[],items:[['f',t=>t*S(t),'red',0,18.8],['f',t=>t,'dim',0,18.8,true],['f',t=>-t,'dim',0,18.8,true]]});

LESSON({id:'u58',min:40,
easy:{
goals:[['Try an exponential and solve for r',''],['Handle two roots, one root and no real root',''],['Use position and speed at the start','']],
idea:[
sc('why','Springs and the second slope',[say('In Calculus 12 the [[second|second derivative]] was acceleration. A spring pulls back harder the farther you stretch it, so its equation contains #y″#.'),{uses:[['Cars','','Shock absorbers stop the bouncing.',''],['Circuits','','Current that swings back and forth.',''],['Buildings','','Swaying in wind or an earthquake.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** For #y″ + by′ + cy = 0# try #y = e^{rx}#. It works exactly when #r^2 + br + c = 0#, the **[[uchareq|characteristic equation]]**.'),p('**Reason.** #y′ = re^{rx}# and #y″ = r^2 e^{rx}#, so every term has #e^{rx}#, which is never 0.'),p('**Tiny check.** #y″ − y = 0#: #r^2 = 1#, so #r = ±1#, and #(e^x)″ = e^x#.')]),
sc('book2','One full example',[p('**Question.** #y″ − 5y′ + 6y = 0#, #y(0) = 2#, #y′(0) = 5#.'),p('**Roots.** #r^2 − 5r + 6 = 0# gives 2 and 3.'),p('**All solutions.** #y = Ae^{2x} + Be^{3x}#.'),p('**Start.** #A + B = 2# and #2A + 3B = 5#, so #A = 1# and #B = 1#.'),p('**Answer.** #y = e^{2x} + e^{3x}#.')]),
sc('wave','When nothing real works',[{fig:()=>waveF},say('#y″ = −y# needs a function whose second slope is its own negative. #sin t# and #cos t# do that. There #r^2 = −1# has no real root.')]),
sc('cases','Three cases',[{table:[[['roots',''],['solution','']],[['two real r, s',''],'#Ae^{rx} + Be^{sx}#'],[['one root r',''],'#(A + Bx)e^{rx}#'],[['#α ± βi#',''],'#e^{αx}(A cos βx + B sin βx)#']]},p('Two unknown letters A and B always need two start facts: position and speed.')]),
sc('damp','Friction changes the shape',[{slide:{min:0,max:6,step:1,v:1,t:['Friction b','']},live:b=>({fig:dampF(b),math:'y″ + '+b+'y′ + 4y = 0',say:[b===0?'No friction: it swings forever at the same size.':b<4?'Below 4 it swings, and friction makes the swings shrink.':b===4?'At 4 it returns fastest without swinging.':'Above 4 it creeps back slowly with no swing.','']})}]),
sc('mist','The common mistake',[{vs:[{t:['Wrong',''],l:['r = 2 \\t{ twice}','Ae^{2x} + Be^{2x}']},{t:['Right',''],l:['r = 2 \\t{ twice}','(A + Bx)e^{2x}']}]},say('The wrong one is just #(A + B)e^{2x}#: one free number, too few for two start facts.')])],
steps:[
sc('s1','Two real roots',[walk('y″ + 3y′ + 2y = 0, y(0) = 1, y′(0) = 0',[['r^2 + 3r + 2 = 0','Each derivative brings down one r.'],['r = −1, −2','Factor (r + 1)(r + 2).'],['A + B = 1, −A − 2B = 0','Position and speed at #x = 0#.'],['y = 2e^{−x} − e^{−2x}','Solve: #B = −1# and #A = 2#.']])]),
sc('s2','A spring',[walk('y″ + 4y = 0, y(0) = 3, y′(0) = 2',[['r^2 = −4, r = ±2i','No real number squares to −4.'],['y = A cos 2t + B sin 2t','Both have second slope −4 times themselves.'],['A = 3','At #t = 0# the sine is 0.'],['2B = 2, y = 3 cos 2t + sin 2t','Slope at 0 is #2B#, by the chain rule.']])]),
sc('s3','A double root',[walk('y″ + 4y′ + 4y = 0, y(0) = 1, y′(0) = 0',[['(r + 2)^2 = 0','Only one root, −2.'],['y = (A + Bx)e^{−2x}','The extra x gives the second solution.'],['A = 1','Put #x = 0#.'],['B − 2A = 0, B = 2','Product rule for the slope at 0.']])])],
drill:[
D('y″ − y′ − 6y = 0, y(0) = 5, y′(0) = 0','Find the two roots first.',[['r = 3, −2','#(r − 3)(r + 2) = 0#.'],['A + B = 5, 3A − 2B = 0','Position and speed.'],['y = 2e^{3x} + 3e^{−2x}','Solve: #A = 2#, #B = 3#.']],
 H('With two real roots r and s, #y = Ae^{rx} + Be^{sx}#; #y(0) = A + B# and #y′(0) = rA + sB#.','y″ − y = 0, y(0) = 2, y′(0) = 0',[['y = e^x + e^{−x}','#A = B = 1#.']],'Roots 1 and 2, #y(0) = 3#, #y′(0) = 4#. A, B?','y = Ae^x + Be^{2x}',['A = 2, B = 1','A = 1, B = 2','A = 3, B = 0'],'#2 + 1 = 3# and #2 + 2 · 1 = 4#. The swap gives speed 5, and 3, 0 gives speed 3. Rule: solve both start equations.'),()=>ok2((x,y,v)=>v+6*y,x=>2*E(3*x)+3*E(-2*x),[.1,.4])),
D('y″ + 9y = 0, y(0) = 0, y′(0) = 6, y(\\frac{π}{6}) = ?','The roots are #±3i#.',[['y = A cos 3t + B sin 3t','Spring with frequency 3.'],['A = 0, 3B = 6','So #y = 2 sin 3t#.'],['y(\\frac{π}{6}) = 2','sin of a quarter turn is 1.']],
 H('For #y″ + w²y = 0# the solutions use cos wt and sin wt, and #y′(0) = Bw#.','y″ + y = 0, y(0) = 0, y′(0) = 4',[['y = 4 sin t','#w = 1#.']],'#y″ + 4y = 0#, #y(0) = 0#, #y′(0) = 8#. y = ?','y = ?',['4 sin 2t','8 sin 2t','4 sin 4t'],'#(4 sin 2t)′ = 8 cos 2t#, 8 at 0. #8 sin 2t# has speed 16; #sin 4t# uses #w²# as w. Rule: B = speed ÷ w.'),()=>near(rk2((x,y)=>-9*y,0,0,6,PI/6),2)),
D('y″ − 6y′ + 9y = 0, y(0) = 2, y′(0) = 7, y(1) = ?','A double root at 3.',[['y = (A + Bx)e^{3x}','#(r − 3)² = 0#.'],['A = 2, B + 3A = 7','So #B = 1#.'],['y(1) = 3e^3','(2 + 1) times #e³#.']],
 H('For a double root r, #y = (A + Bx)e^{rx}# and #y′(0) = B + rA#.','y″ − 2y′ + y = 0, y(0) = 1, y′(0) = 3',[['y = (1 + 2x)e^x','#B + 1 = 3#.']],'Root 2 twice, #y(0) = 1#, #y′(0) = 5#. B = ?','B = ?',['3','5','7'],'#B + 2 · 1 = 5# gives 3. 5 forgets rA, 7 adds it. Rule: #y′(0) = B + rA#.'),()=>near(rk2((x,y,v)=>6*v-9*y,0,2,7,1),3*E(3))),
D('y″ + 2y′ + 5y = 0, y(0) = 1, y′(0) = −1','Complete the square for r.',[['(r + 1)^2 = −4','So #r = −1 ± 2i#.'],['y = e^{−t}(A cos 2t + B sin 2t)','Decay from −1, swing from 2.'],['y = e^{−t} cos 2t','#A = 1#, and #−A + 2B = −1# gives #B = 0#.']],
 H('Roots #α ± βi# give #e^{αt}# times #cos βt# and #sin βt#.','r = −3 ± 5i',[['e^{−3t}(A cos 5t + B sin 5t)','−3 decays, 5 swings.']],'Roots #−2 ± 4i# give…','y = ?',['e^{−2t} cos 4t','e^{4t} cos 2t','e^{−4t} cos 2t'],'The real part −2 is the decay, the imaginary part 4 the frequency. The others swap them. Rule: #e^{αt} cos βt#.'),()=>ok2((x,y,v)=>-2*v-5*y,x=>E(-x)*C(2*x)))],
memo:{t:['Springs',''],cards:[['#y″ + by′ + cy = 0#','#r^2 + br + c = 0#'],['Two real roots','#Ae^{rx} + Be^{sx}#'],['Double root','#(A + Bx)e^{rx}#'],['#α ± βi#','#e^{αx}(A cos βx + B sin βx)#']]},
mix:[
{v:[
qq('s1','Roots','Roots of the characteristic equation of #y″ − 4y′ + 3y = 0#?',0,['1, 3','#r^2 − 4r + 3 = (r − 1)(r − 3)#.'],[
['−1, −3','Signs flipped. Test #r = −1#: #1 + 4 + 3 = 8#, not 0. Rule: put each root back in.'],
['4, −3','You read the numbers off the equation. Test #r = 4#: #16 − 16 + 3 = 3#. Rule: factor, then solve.'],
['0, 4','You dropped the #3y# term. Test #r = 0#: #0 − 0 + 3 = 3#, not 0. Rule: y becomes 1, keep its coefficient.']],
()=>[1,3].every(r=>r*r-4*r+3===0),'r = 1, 3',[['r^2 − 4r + 3 = 0','#y″#, #y′#, y become #r²#, r, 1.'],['(r − 1)(r − 3) = 0','Factor so each bracket gives one root.'],['r = 1, 3','Each factor gives a root.']]),
qq('s1','Roots','Roots of the characteristic equation of #y″ + 5y′ + 4y = 0#?',2,['−1, −4','#r² + 5r + 4 = (r + 1)(r + 4)#, so the roots are −1 and −4.'],[
['1, 4','Signs flipped. Test #r = 1#: #1 + 5 + 4 = 10#, not 0. Rule: #(r + 1) = 0# gives −1.'],
['−5, −4','You copied the coefficients. Test #r = −5#: #25 − 25 + 4 = 4#. Rule: factor first.'],
['5, 4','Same copying with signs changed. Test #r = 4#: #16 + 20 + 4 = 40#. Rule: solve #r² + br + c = 0#.']],
()=>[-1,-4].every(r=>r*r+5*r+4===0),'r = −1, −4',[['r^2 + 5r + 4 = 0','Replace the derivatives by powers of r.'],['(r + 1)(r + 4) = 0','Factor so each bracket gives one root.'],['r = −1, −4','Solve each factor.']])],
help:[H('Replace #y″# by #r²#, #y′# by r and y by 1, then solve the quadratic.','y″ − 3y′ + 2y = 0',[['r = 1, 2','#(r − 1)(r − 2) = 0#.']],'Roots for #y″ − 2y′ − 3y = 0#?','r = ?',['3, −1','−3, 1','2, 3'],'#9 − 6 − 3 = 0# and #1 + 2 − 3 = 0#. −3 gives 12; 2 gives −3. Rule: factor and check.')]},
{v:[
qq('wave','Spring or growth','General solution of #y″ + 16y = 0#?',3,['#A cos 4t + B sin 4t#','#r = ±4i#, so it swings with frequency 4.'],[
['#A cos 16t + B sin 16t#','You used #w²# as w. #(cos 16t)″ = −256 cos 16t#, not #−16 cos 16t#. Rule: #w = √16#.'],
['#Ae^{4t} + Be^{−4t}#','These give #y″ = 16y#, the opposite sign: #y″ + 16y = 32y#. Rule: plus sign means swinging.'],
['#A cos 4t# only','One free letter cannot fit speed. At #t = 0# its speed is 0 for every A. Rule: a second-order answer has two letters.']],
()=>ok2((x,y)=>-16*y,x=>2*C(4*x)+3*S(4*x),[.2,.5]),'A cos 4t + B sin 4t',[['r^2 = −16','From the characteristic equation.'],['r = ±4i','Square root of a negative.'],['A cos 4t + B sin 4t','Cosine and sine give the real solutions.']]),
qq('wave','Spring or growth','General solution of #y″ − 16y = 0#?',1,['#Ae^{4x} + Be^{−4x}#','#r^2 = 16#, so #r = 4# or −4.'],[
['#A cos 4x + B sin 4x#','These give #y″ = −16y#, so #y″ − 16y = −32y#. Rule: minus sign means growth and decay.'],
['#Ae^{16x} + Be^{−16x}#','You forgot the square root: #(e^{16x})″ = 256 e^{16x}#. Rule: #r = ±√16#.'],
['#(A + Bx)e^{4x}#','That is for a double root. Here #(xe^{4x})″ − 16xe^{4x} = 8e^{4x}#, not 0. Rule: two roots, two exponentials.']],
()=>ok2((x,y)=>16*y,x=>E(4*x)+2*E(-4*x),[.1,.3]),'Ae^{4x} + Be^{−4x}',[['r^2 = 16','Put #e^{rx}# in and cancel it.'],['r = ±4','Two real roots.'],['Ae^{4x} + Be^{−4x}','One exponential each.']])],
help:[H('#r² = a# negative number gives cos and sin; #r² = a# positive number gives two exponentials.','y″ + 25y = 0',[['A cos 5t + B sin 5t','#r = ±5i#.']],'Which solves #y″ + 49y = 0#?','y = ?',['cos 7t','e^{7t}','cos 49t'],'#(cos 7t)″ = −49 cos 7t#. #e^{7t}# gives #+49y#; #cos 49t# gives #−2401y#. Rule: w is the square root.')]}],
test:[
{v:[
qq('wave','Which solves','Which function solves #y″ = −y#?',1,['#sin x#','#(sin x)″ = −sin x#: at #x = π/2# both sides are −1.'],[
['#e^x#','#(e^x)″ = e^x#, which is +y. At #x = 0#: 1, not −1. Rule: put the function in.'],
['#e^{−x}#','Two minus signs make a plus: #(e^{−x})″ = e^{−x}#. At 0 that is 1, not −1. Rule: differentiate twice.'],
['#x^2#','#(x²)″ = 2#, but #−y = −x²#. At #x = 1#: 2 versus −1. Rule: test a number.']],
()=>ok2((x,y)=>-y,S)&&!ok2((x,y)=>-y,x=>E(-x))),
qq('wave','Which solves','Which function solves #y″ = 4y#?',2,['#e^{−2x}#','Each derivative brings down −2, and #(−2)² = 4#: #(e^{−2x})″ = 4e^{−2x}#.'],[
['#sin 2x#','#(sin 2x)″ = −4 sin 2x#, the wrong sign. At #x = π/4#: −4, not 4. Rule: put it in.'],
['#e^{4x}#','#(e^{4x})″ = 16e^{4x}#. At 0: 16, not 4. Rule: #r² = 4# gives #r = ±2#.'],
['#2x^2#','#(2x²)″ = 4#, but #4y = 8x²#. At #x = 1#: 4 versus 8. Rule: test a number.']],
()=>ok2((x,y)=>4*y,x=>E(-2*x))&&!ok2((x,y)=>4*y,x=>S(2*x)))]},
{v:[
qq('mist','Double root','General solution of #y″ − 2y′ + y = 0#?',3,['#(A + Bx)e^x#','#(r − 1)² = 0#: one root, so the second solution has an x.'],[
['#Ae^x + Be^x#','This is just #(A + B)e^x#, one free number. It cannot fit #y(0) = 0#, #y′(0) = 1#. Rule: add the factor x.'],
['#Ae^x + Be^{−x}#','#e^{−x}# gives #1 + 2 + 1 = 4# times itself, not 0. Rule: only the root 1.'],
['#A cos x + B sin x#','That is for r = ±i. For cos x the left side is 2 sin x. Rule: solve the quadratic first.']],
()=>ok2((x,y,v)=>2*v-y,x=>(2+3*x)*E(x))),
qq('mist','Double root','General solution of #y″ + 6y′ + 9y = 0#?',0,['#(A + Bx)e^{−3x}#','#r² + 6r + 9 = (r + 3)²#: one root −3, so the second solution has an x.'],[
['#(A + Bx)e^{3x}#','Sign of the root. For #e^{3x}#: #9 + 18 + 9 = 36#, not 0. Rule: #r + 3 = 0# gives −3.'],
['#Ae^{−3x} + Be^{3x}#','#e^{3x}# gives #36e^{3x}#, not 0. Only −3 is a root. Rule: factor the square.'],
['#Ae^{−3x}# only','One letter cannot fit two start facts: speed is forced to #−3y(0)#. Rule: add #Bxe^{−3x}#.']],
()=>ok2((x,y,v)=>-6*v-9*y,x=>(2+3*x)*E(-3*x),[.1,.4]))]},
{v:[
qq('s2','Period','Period of the swing #y″ + 4y = 0#?',0,['π','Frequency 2, so the period is #2π/2#.'],[
['2π','That is the period of sin t. Here #sin 2t# repeats twice as fast. Rule: period = #2π ÷ w#.'],
['#\\frac{π}{2}#','You divided by 4, the #w²#. #sin 2t# at #π/2# is at half a swing, #sin π#. Rule: #w = √4#.'],
['4π','You multiplied by w. #sin 2t# is back at its start already at #t = π#: #sin 2π = 0#. A faster spring has a shorter period. Rule: period = #2π ÷ w#.']],
()=>near(S(2*(.3+PI)),S(.6))&&!near(S(2*(.3+PI/2)),S(.6))),
qq('s2','Period','Period of the swing #y″ + π^2 y = 0#?',2,['2','#w = √(π²) = π#, so the period is #2π ÷ π = 2#.'],[
['π','#π# is the frequency w itself. #cos π(t + π) ≠ cos πt# at #t = 0#: −0.9. Rule: period = #2π ÷ w#.'],
['2π','That is for #w = 1#. Here #w = π#. Rule: divide #2π# by w.'],
['1','After 1 second, #cos π = −1#: half a swing only. Rule: a full swing is angle #2π#.']],
()=>near(C(PI*2),1)&&near(C(PI*1),-1))]},
{v:[
qq('s1','Start values','#y″ − y = 0#, #y(0) = 3#, #y′(0) = 1#. y = ?',1,['#2e^x + e^{−x}#','#A + B = 3# and #A − B = 1#.'],[
['#e^x + 2e^{−x}#','Letters swapped: its speed at 0 is #1 − 2 = −1#, not 1. Rule: #y′(0) = A − B#.'],
['#3e^x#','You used only position. Its speed is 3, not 1. Rule: two facts fix two letters.'],
['#3 cos x + sin x#','Those solve #y″ + y = 0#. Here #y″ − y# would be #−2y#. Rule: check the sign.']],
()=>near(rk2((x,y)=>y,0,3,1,1),2*E(1)+E(-1))),
qq('s2','Start values','#y″ + y = 0#, #y(0) = 2#, #y′(0) = 5#. y = ?',3,['#2 cos x + 5 sin x#','At 0 the value is A and the slope is B.'],[
['#5 cos x + 2 sin x#','Swapped: at 0 this is 5, not 2. Rule: the cosine carries the position.'],
['#2e^x + 5e^{−x}#','Those solve #y″ − y = 0#, not #y″ + y = 0#: it gives #2y#. Rule: plus sign gives cos and sin.'],
['#2 cos x − 5 sin x#','Sign of speed: slope at 0 is −5. Rule: #(sin x)′ = +cos x#.']],
()=>near(rk2((x,y)=>-y,0,2,5,1),2*C(1)+5*S(1)))]}]},

hard:{
goals:[['State the structure theorem and why two letters',''],['Derive the complex case from Euler’s formula',''],['Solve forced equations and explain resonance','']],
idea:[
sc('hthm','Structure theorem',[say('For #y″ + by′ + cy = 0# with constant b, c, each pair #y(0), y′(0)# gives exactly one solution. So the solutions form a **2-dimensional** space.','Theorem'),p('Two solutions form a basis when neither is a multiple of the other. Then #Ay_1 + By_2# is everything.'),p('**Why linear works.** Derivatives respect sums and constant factors.')],{easy:'book1'}),
sc('hcomp','Where cos and sin come from',[say('Euler’s formula: #e^{iθ} = cos θ + i sin θ#. So #e^{(α + βi)x} = e^{αx}(cos βx + i sin βx)#.'),p('The equation has real coefficients, so the real part and imaginary part each solve it.'),p('That gives #e^{αx} cos βx# and #e^{αx} sin βx#.')],{easy:'cases'}),
sc('hforce','Forcing and resonance',[{fig:()=>resF},say('With a right side f, the answer is one particular solution plus the homogeneous ones. Pushing #y″ + y# with #2 cos t# gives #t sin t#: it grows.')],{easy:'wave'})],
steps:[
sc('hs1','Complex roots',[walk('y″ + 2y′ + 10y = 0, y(0) = 1, y′(0) = 2',[['r = −1 ± 3i','#(r + 1)² = −9#.'],['y = e^{−x}(A cos 3x + B sin 3x)','Real part decays, imaginary part swings.'],['A = 1, 3B − A = 2','Product rule for the slope at 0.'],['y = e^{−x}(cos 3x + sin 3x)','So #B = 1#.']])]),
sc('hs2','A polynomial push',[walk('y″ − 3y′ + 2y = 4x',[['y_p = Ax + B','Guess the same shape as the right side.'],['−3A + 2Ax + 2B = 4x','Put it in; the second slope is 0.'],['A = 2, B = 3','Match x terms, then constants.'],['y = C e^x + D e^{2x} + 2x + 3','Add every homogeneous solution.']])]),
sc('hs3','Resonance',[walk('y″ + y = 2 cos t',[['\\t{guess } t(A cos t + B sin t)','A plain guess gives 0 on the left.'],['y_p″ + y_p = 2(B cos t − A sin t)','Only the terms from differentiating t survive.'],['A = 0, B = 1','Match 2 cos t.'],['y_p = t sin t','The size grows like t.']])])],
drill:[
D('y″ + 4y′ + 13y = 0, y(0) = 0, y′(0) = 3, y(\\frac{π}{6}) = ?','Roots are #−2 ± 3i#.',[['y = e^{−2x}(A cos 3x + B sin 3x)','#(r + 2)² = −9#.'],['A = 0, 3B = 3','So #y = e^{−2x} sin 3x#.'],['y = e^{−π/3}','At #π/6# the sine is 1 and #−2x = −π/3#.']],
 H('When #y(0) = 0# only the sine stays, and #y′(0) = βB#.','y″ + 2y′ + 2y = 0, y(0) = 0, y′(0) = 1',[['y = e^{−x} sin x','#β = 1#.']],'Roots #−1 ± 2i#, #y(0) = 0#, #y′(0) = 4#. B = ?','B = ?',['2','4','8'],'#2B = 4#. 4 forgets #β = 2#, 8 multiplies. Rule: #B = y′(0) ÷ β#.'),()=>near(rk2((x,y,v)=>-4*v-13*y,0,0,3,PI/6),E(-PI/3))),
D('y″ − y = x, y(0) = 0, y′(0) = 0, y(1) = ?','Find a line first.',[['y_p = −x','#0 − (−x) = x#.'],['y = \\frac{e^x − e^{−x}}{2} − x','#A + B = 0# and #A − B = 1#.'],['y(1) = \\frac{e − e^{−1}}{2} − 1','This is about #2.350 ÷ 2# minus 1, or 0.175.']],
 H('Fit the start values only after adding the particular solution.','y″ − y = −1, y(0) = 1, y′(0) = 0',[['y = 1','The constant particular solution already fits.']],'One particular solution of #y″ − y = 3#?','y = ?',['−3','3','0'],'#0 − (−3) = 3#. #y = 3# gives −3, and 0 gives 0. Rule: put the guess in.'),()=>near(rk2((x,y)=>y+x,0,0,0,1),(E(1)-E(-1))/2-1)),
D('y″ + 4y = 8, y(0) = 0, y′(0) = 0, y(\\frac{π}{2}) = ?','A constant push shifts the resting point.',[['y_p = 2','#0 + 4 · 2 = 8#.'],['y = 2 − 2 cos 2t','#y(0) = 0# gives #A = −2#, speed 0 gives #B = 0#.'],['y(\\frac{π}{2}) = 4','#cos π = −1#.']],
 H('A constant right side d gives a resting point #d/c#, and the spring swings around it.','y″ + y = 3',[['y = 3 + A cos t + B sin t','Rest at 3.']],'Resting point of #y″ + 9y = 18#?','y = ?',['2','18','162'],'#9 · 2 = 18#. 18 forgets 9, 162 multiplies. Rule: rest = #d ÷ c#.'),()=>near(rk2((x,y)=>8-4*y,0,0,0,PI/2),4))],
teach:[
['Why try #y = e^{rx}#?','','Its derivatives are multiples of itself, so the equation becomes #e^{rx}(r² + br + c) = 0#. Since #e^{rx}# is never 0, we only need the quadratic. Example: #r² − 5r + 6 = 0# gives #e^{2x}# and #e^{3x}#.',''],
['Why does a double root give #x e^{rx}#?','','One root gives only one solution but two start facts need two. Writing #y = u e^{rx}# turns the equation into #u″ = 0#, so #u = A + Bx#. Example: #(r + 2)²# gives #(A + Bx)e^{−2x}#. Test: it is not a multiple of #e^{−2x}#.',''],
['What do the three cases mean for a spring?','','Two real negative roots: overdamped, creeps back. Double root: critical, fastest return without swinging. Complex roots: underdamped, swings that shrink like #e^{αt}#. It depends on the sign of #b² − 4c#.',''],
['What is resonance?','','Forcing at the natural frequency. The plain guess already solves the unforced equation, so the particular solution gets a factor t and grows. Example: #y″ + y = 2cos t# gives t sin t. Real friction keeps it finite but large.','']],
mix:[
{v:[
qq('hs1','Damping','For #y″ + by′ + 4y = 0#, which #b > 0# is critical damping?',2,['4','Double root needs #b² = 16#.'],[
['2','At #b = 2#, #b² − 16 = −12#: complex roots, it swings. Rule: critical means #b² = 4c#.'],
['16','16 is #b²#. #b = 16# gives two real roots, overdamped. Rule: take the root.'],
['8','You doubled c. #b² − 16 = 48 > 0#, overdamped. Rule: #b = 2√c#.']],
()=>4*4-4*4===0&&2*2-16<0&&8*8-16>0,'b = 4',[['b^2 − 4 · 4 = 0','A double root has zero discriminant.'],['b^2 = 16','Move the 16 to the right side.'],['b = 4','b is positive.']]),
qq('hs1','Damping','For which k does #y″ + 2y′ + ky = 0# swing?',0,['#k > 1#','Swinging needs complex roots: #4 − 4k < 0#.'],[
['#k > 4#','You compared k with #b²#, not #b²/4#. At #k = 2#: #4 − 8 < 0#, it already swings. Rule: #b² < 4c#.'],
['#k < 1#','Reversed: at #k = 0# the roots are 0 and −2, real. Rule: swinging needs a strong spring.'],
['#k > 0#','At #k = 0.5# the discriminant #4 − 2 = 2# is positive: no swing. Rule: check #b² − 4c < 0#.']],
()=>4-4*2<0&&4-4*.5>0,'k > 1',[['r = −1 ± \\sqrt{1 − k}','The quadratic formula gives both roots.'],['1 − k < 0','Need a negative under the root.'],['k > 1','So it swings.']])],
help:[H('Discriminant #b² − 4c#: positive gives two real roots, zero a double root, negative swinging.','y″ + 2y′ + y = 0',[['4 − 4 = 0','A zero discriminant means critical damping.']],'#y″ + 2y′ + 5y = 0# is…','b^2 − 4c',['−16','16','24'],'#4 − 20 = −16#, so it swings. 16 flips the sign, 24 adds. Rule: #b² − 4c#.')]},
{v:[
qq('hcomp','Long run','What do solutions of #y″ + 2y′ + 5y = 0# do as #t → ∞#?',1,['#\\t{swing, fade}#','#r = −1 ± 2i#: #e^{−t}# times a swing.'],[
['#\\t{swing, grow}#','The real part is −1, so the factor #e^{−t}# shrinks: at #t = 5# it is 0.007. Rule: sign of the real part.'],
['#\\t{creep to 0}#','Imaginary part 2 means swinging: #y = e^{−t} sin 2t# changes sign. Rule: #β ≠ 0# swings.'],
['#\\t{swing forever}#','That needs #α = 0#. Here friction #2y′# removes energy. Rule: #b > 0# damps.']],
()=>Math.abs(E(-10)*S(20))<1e-3&&4-20<0,'r = −1 ± 2i',[['(r + 1)^2 = −4','Complete the square.'],['r = −1 ± 2i','A negative square gives a complex pair.'],['e^{−t} \\t{ fades}','Negative real part.']]),
qq('hcomp','Long run','What do solutions of #y″ + 5y′ + 4y = 0# do as #t → ∞#?',3,['#\\t{fade, no swing}#','Roots −1 and −4: two decaying exponentials.'],[
['#\\t{swing, fade}#','#25 − 16 = 9 > 0#, so the roots are real and there is no sine. Rule: swinging needs #b² < 4c#.'],
['#\\t{grow}#','Both roots are negative: #e^{−5} = 0.007#. Rule: negative roots decay.'],
['#\\t{approach 1}#','The only resting point is #y = 0#, since #4y = 0#. Rule: set #y′ = y″ = 0#.']],
()=>[-1,-4].every(r=>r*r+5*r+4===0),'r = −1, −4',[['25 − 16 > 0','Two real roots.'],['r = −1, −4','Factor so each bracket gives one root.'],['y → 0','Both exponentials fade.']])],
help:[H('The real part of r decides growth or decay; an imaginary part means swinging.','r = 1 ± i',[['grows, swings','Real part 1.']],'Which fades to 0?','r = ?',['−3, −2','3, −2','±5i'],'Both negative parts fade. 3 gives #e^{3t}#, which grows; #±5i# swings forever. Rule: all real parts negative.')]},
{v:[
qq('hforce','Particular','A particular solution of #y″ + y = 3e^{2x}#?',2,['#\\frac{3}{5}e^{2x}#','Guess #Ae^{2x}#: #y″ = 4Ae^{2x}#, so #4A + A = 3# and #A = 3/5#.'],[
['#3e^{2x}#','You copied the right side: #y″ + y = 15e^{2x}#. Rule: guess #Ae^{2x}# and solve for A.'],
['#\\frac{3}{4}e^{2x}#','You dropped the y term: then #4A = 3#, and the left side is #15/4 e^{2x}#. Rule: include every term.'],
['#\\frac{3}{2}e^{2x}#','You solved #2A = 3#, as if #(e^{2x})″ = 2e^{2x}# with no y term. Then #y″ + y = 7.5e^{2x}#. Rule: each derivative gives a factor 2.']],
()=>ok2((x,y)=>3*E(2*x)-y,x=>.6*E(2*x),[.1,.4]),'y = \\frac{3}{5}e^{2x}',[['y = Ae^{2x}','Guess the same shape as the push.'],['4A + A = 3','Put it in.'],['A = \\frac{3}{5}','Divide both sides to find A.']]),
qq('hforce','Particular','A particular solution of #y″ − 4y = e^{2x}#?',0,['#\\frac{x}{4}e^{2x}#','#e^{2x}# already solves #y″ − 4y = 0#, so multiply by x.'],[
['#\\frac{1}{4}e^{2x}#','This gives #e^{2x} − e^{2x} = 0#. Rule: a match with the homogeneous solution needs a factor x.'],
['#e^{2x}#','Left side #4e^{2x} − 4e^{2x} = 0#, not #e^{2x}#. Rule: multiply the guess by x.'],
['#x e^{2x}#','#(xe^{2x})″ − 4xe^{2x} = 4e^{2x}#, four times too much. Rule: solve for the number: #A = 1/4#.']],
()=>ok2((x,y)=>4*y+E(2*x),x=>x*E(2*x)/4,[.1,.4]),'y = \\frac{x}{4}e^{2x}',[['y = Axe^{2x}','#e^{2x}# is already a solution, so add x.'],['y″ − 4y = 4Ae^{2x}','Differentiate twice and subtract #4y#.'],['A = \\frac{1}{4}','Both sides must have the same number.']])],
help:[H('Guess the shape of the right side; if it already solves the zero equation, add a factor x.','y″ − y = e^x',[['y = \\frac{x}{2}e^x','#e^x# alone gives 0.']],'Particular solution of #y″ − y = 3e^{2x}#?','y = ?',['e^{2x}','3e^{2x}','x e^{2x}'],'#4A − A = 3# gives #A = 1#. #3e^{2x}# gives #9e^{2x}#; 2 is no root, so no x. Rule: solve for A.')]}],
test:[
{v:[
qq('hcomp','Complex form','#y″ − 2y′ + 2y = 0#, #y(0) = 0#, #y′(0) = 1#. y = ?',0,['#e^x sin x#','#(r − 1)² = −1# gives #r = 1 ± i#; #y(0) = 0# makes #A = 0#, and #y′(0) = B = 1#.'],[
['#e^{−x} sin x#','Sign of the real part: roots are 1 ± i, from #(r − 1)² = −1#. Rule: complete the square.'],
['#sin x#','#y = sin x# gives #−2 cos x + sin x#, not 0. The factor #e^x# is missing. Rule: #e^{αx}# multiplies.'],
['#e^x cos x#','At #x = 0# it is 1, not 0. Rule: #y(0) = 0# keeps only the sine.']],
()=>near(rk2((x,y,v)=>2*v-2*y,0,0,1,1),E(1)*S(1))),
qq('hcomp','Complex form','General solution of #y″ + 6y′ + 25y = 0#?',2,['#e^{−3x}(A cos 4x + B sin 4x)#','#(r + 3)² = −16#, so #r = −3 ± 4i#: decay 3, swing 4.'],[
['#e^{3x}(A cos 4x + B sin 4x)#','Sign of #α#: #(r + 3)² = −16#. Friction must decay. Rule: #α = −b/2#.'],
['#e^{−4x}(A cos 3x + B sin 3x)#','#α# and #β# swapped: the real part is −3, the imaginary 4. Rule: #e^{αx} cos βx#.'],
['#Ae^{−3x} + Be^{4x}#','Two real roots would need #b² > 4c#: #36 < 100#. Rule: check the discriminant.']],
()=>ok2((x,y,v)=>-6*v-25*y,x=>E(-3*x)*(C(4*x)+2*S(4*x)),[.1,.3]))]},
{v:[
qq('hforce','Resonance','Which push makes #y″ + 9y = f# resonate?',1,['#cos 3t#','The natural frequency is 3.'],[
['#cos 9t#','9 is #w²#, not w. The natural solutions are #cos 3t# and #sin 3t#. Rule: #w = √9#.'],
['#e^{3t}#','#e^{3t}# grows by itself but #9 + 9 = 18 ≠ 0#, so no match: particular #e^{3t}/18#. Rule: match cos or #sin 3t#.'],
['#sin t#','Frequency #1 ≠ 3#: the answer sin t/8 stays bounded. Rule: resonance needs the same frequency.']],
()=>ok2((x,y)=>C(3*x)-9*y,x=>x*S(3*x)/6,[.2,.5])),
qq('hforce','Resonance','A particular solution of #y″ + 4y = cos 2t#?',3,['#\\frac{t}{4} sin 2t#','#(t sin 2t)″ + 4t sin 2t = 4 cos 2t#.'],[
['#\\frac{1}{4} cos 2t#','#cos 2t# solves the zero equation: left side is 0. Rule: add a factor t.'],
['#t sin 2t#','This gives #4 cos 2t#, four times too much. Rule: solve for the number.'],
['#\\frac{1}{4} sin 2t#','#(sin 2t)″ = −4 sin 2t#, so the left side is #−sin 2t + sin 2t = 0# again. Rule: a resonant guess needs t.']],
()=>ok2((x,y)=>C(2*x)-4*y,x=>x*S(2*x)/4,[.2,.5]))]},
{v:[
qq('hthm','Two points','#y″ + y = 0#, #y(0) = 0#, #y(π) = 0#. How many solutions?',2,['infinitely many','#y = B sin x# is 0 at 0 and at #π# for every B, such as 1 or 5.'],[
['one','#y = 0# works, but so does sin x, as #sin π = 0#. Rule: two points are not the same as start values.'],
['none','#y = 0# satisfies both. Rule: test the zero function.'],
['two','If sin x works, so does 5 sin x. Rule: linear solutions scale.']],
()=>[1,5].every(B=>Math.abs(B*S(PI))<1e-9)),
qq('hthm','Two points','#y″ + y = 0#, #y(0) = 0#, #y(\\frac{π}{2}) = 3#. Find #y(\\frac{π}{6})#.',0,['#\\frac{3}{2}#','#y = 3 sin x#, and #sin(π/6) = 1/2#.'],[
['3','That is the value at #π/2#. At #π/6# the sine is half. Rule: put the asked x in.'],
['1','You used a straight line: #3 · (π/6) ÷ (π/2)#. The curve is a sine. Rule: solve first.'],
['#\\frac{1}{2}#','You forgot #B = 3#, fixed by the second point. Rule: use both conditions.']],
()=>near(3*S(PI/6),1.5))]}]}
});
}
