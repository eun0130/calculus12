/* University prep day 57. First-order linear equations: the integrating factor. */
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

const tankF=plot({x:[0,4],y:[-.5,6],h:135,xt:[1,2,3],yt:[2,4],items:[['h',2,'dim'],['f',x=>2+3*E(-x),'red'],['f',x=>2-2*E(-x),'blue'],['dot',0,5],['dot',0,0],['t',3.2,2.6,'y = 2']]});

LESSON({id:'u57',min:40,
easy:{
goals:[['Spot a linear equation and put it in standard form',''],['Find the multiplier that makes the left side one derivative',''],['Use the start value and read the long-run level','']],
idea:[
sc('why','When letters do not separate',[say('In Calculus 12 you sorted letters. In #y′ + 2y = x# you cannot: x and y are joined by a plus. A new tool is needed.'),{uses:[['Tanks','','Salt in a tank while water flows in and out.',''],['Circuits','','Current after a switch is closed.',''],['Loans','','A debt with interest and steady payments.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** A **[[ulinode|first-order linear]]** equation is #y′ + p(x) y = q(x)#. Multiply by the **[[uifac|integrating factor]]** #μ = e^{∫p dx}#. Then #(μ y)′ = μ q#.'),p('**Reason.** #μ′ = p μ#, so the [[product]] rule gives #(μ y)′ = μ y′ + p μ y#.'),p('**Tiny check.** For #p = 1#, #μ = e^x# and #(e^x y)′ = e^x y′ + e^x y#.')]),
sc('book2','One full example',[p('**Question.** #y′ + 2y = 6#, #y(0) = 1#.'),p('**Multiplier.** #μ = e^{2x}#.'),p('**One derivative.** #(e^{2x} y)′ = 6e^{2x}#.'),p('**Integrate.** #e^{2x} y = 3e^{2x} + C#.'),p('**Divide.** #y = 3 + Ce^{−2x}#. At 0: #3 + C = 1#, so #C = −2#.')]),
sc('prod','Product rule, backwards',[{math:'(x y)′ = x y′ + y'},{parts:[['x y′','First letter times slope of the second.',''],['+ 1 · y','Slope of x is 1, times y.',''],['(xy)′ = 5','So #x y = 5x + C#: one integral solves it.','']]},p('Our goal is to make every left side look like this.')]),
sc('tank','Curves settle down',[{fig:()=>tankF},say('All solutions of #y′ + y = 2# are #y = 2 + Ce^{−x}#. The part with C dies out, so every curve heads to 2.')]),
sc('mist','The common mistake',[{vs:[{t:['Wrong',''],l:['(e^{2x} y)′ = 6','6 \\t{ not multiplied}']},{t:['Right',''],l:['(e^{2x} y)′ = 6e^{2x}','\\t{both sides}']}]},say('The multiplier goes on the whole equation, left and right. Also divide C by it at the end.')])],
steps:[
sc('s1','A full solve',[walk('y′ + y = 2, y(0) = 5',[['μ = e^x','p is 1, and its antiderivative is x.'],['(e^x y)′ = 2e^x','Multiply both sides; the left is one derivative.'],['e^x y = 2e^x + C','Integrate both sides in x.'],['y = 2 + 3e^{−x}','Divide by #e^x#, then #y(0) = 5# gives #C = 3#.']])]),
sc('s2','Already a product',[walk('x y′ + y = 3x^2, y(1) = 3',[['(x y)′ = 3x^2','The left side is the product rule already.'],['x y = x^3 + C','Integrate both sides.'],['C = 2','At #x = 1#: #1 · 3 = 1 + 2#.'],['y = x^2 + \\frac{2}{x}','Divide every term by x.']])]),
sc('s3','A right side with e',[walk('y′ + 2y = e^x, y(0) = 1',[['(e^{2x} y)′ = e^{3x}','Times #e^{2x}#; powers add on the right.'],['e^{2x} y = \\frac{e^{3x}}{3} + C','Divide by 3, the inside rate.'],['y = \\frac{e^x}{3} + Ce^{−2x}','Divide by #e^{2x}#, C too.'],['C = \\frac{2}{3}','At 0: #1/3 + C = 1#.']])])],
drill:[
D('y′ + 3y = 12, y(0) = 1, y(ln 2) = ?','Multiply by #e^{3x}#.',[['y = 4 + Ce^{−3x}','#(e^{3x}y)′ = 12e^{3x}# integrates to #4e^{3x} + C#.'],['C = −3','At #x = 0# the value #4 + C# must be 1.'],['y(ln 2) = \\frac{29}{8}','#e^{−3 ln 2}# is 1/8, so #4 − 3/8#.']],
 H('For #y′ + ky = b# with numbers k and b, the answer is #y = b/k + Ce^{−kx}#: a resting level plus a fading part.','y′ + 2y = 10',[['y = 5 + Ce^{−2x}','#10 ÷ 2 = 5#.']],'For #y′ + 4y = 8# with #y(0) = 0#, what is y?','y = ?',['2 − 2e^{−4x}','8 − 8e^{−4x}','2 + 2e^{−4x}'],'At 0 it is 0 and it rests at #8/4 = 2#. 8 is not divided by k; #2 + 2e^{−4x}# starts at 4. Rule: level #b/k#, C from the start.'),()=>near(rk((x,y)=>12-3*y,0,1,L(2)),29/8)),
D('y′ − y = 1, y(0) = 0, y(ln 3) = ?','Here #p = −1#.',[['μ = e^{−x}','p carries its minus sign.'],['e^{−x} y = −e^{−x} + C','Integrate #e^{−x}#, inside rate −1.'],['y = e^x − 1, y(ln 3) = 2','#C = 1#, and #e^{ln 3}# is 3.']],
 H('Keep the sign of p. If the equation is #y′ − ky = b#, then #μ = e^{−kx}#.','y′ − 2y = 0',[['μ = e^{−2x}','p is −2.']],'What is #μ# for #y′ − 5y = x#?','μ = ?',['e^{−5x}','e^{5x}','−5x'],'#(e^{−5x}y)′ = e^{−5x}(y′ − 5y)#. #e^{5x}# gives #y′ + 5y#; #−5x# is not a multiplier. Rule: #μ = e^{∫p}#, sign included.'),()=>near(rk((x,y)=>1+y,0,0,L(3)),2)),
D('y′ + \\frac{y}{x} = 4x^2, y(1) = 3, y(2) = ?','#p = 1/x#, so #μ = x#.',[['(x y)′ = 4x^3','Multiply by x on both sides.'],['x y = x^4 + 2','Integrate, then #3 = 1 + C#.'],['y(2) = 9','#(16 + 2) ÷ 2#.']],
 H('When #p = n/x#, the multiplier is #x^n#, because #e^{n ln x} = x^n#.','y′ + \\frac{2y}{x} = 0',[['μ = x^2','#e^{2 ln x} = x^2#.']],'#μ# for #y′ + 3y/x = 1#, #x > 0#?','μ = ?',['x^3','e^{3x}','3 ln x'],'#e^{∫3/x} = e^{3 ln x} = x^3#. #e^{3x}# suits #p = 3#; 3 ln x stops before using e. Rule: #μ = e^{∫p}#.'),()=>near(rk((x,y)=>4*x*x-y/x,1,3,2),9)),
D('y′ + 2x y = 2x, y(0) = 3, y(1) = ?','#p = 2x#, so #μ = e^{x^2}#.',[['(e^{x^2} y)′ = 2x e^{x^2}','Multiply both sides by #μ#.'],['y = 1 + 2e^{−x^2}','The right side integrates to #e^{x^2}#, then #C = 2#.'],['y(1) = 1 + \\frac{2}{e}','Put in #x = 1#.']],
 H('#∫p# can be any antiderivative: for #p = 2x# it is #x²#, so #μ = e^{x²}#.','y′ + 2x y = 0',[['y = Ce^{−x^2}','#(e^{x^2}y)′ = 0#.']],'#μ# for #y′ + 4x^3 y = 1#?','μ = ?',['e^{x^4}','e^{4x^3}','x^4'],'The integral of #4x³# is #x⁴#. #e^{4x³}# skips integrating; #x⁴# forgets e. Rule: integrate p, then raise e to it.'),()=>near(rk((x,y)=>2*x-2*x*y,0,3,1),1+2/E(1)))],
memo:{t:['First-order linear',''],cards:[['#y′ + p y = q#',['standard form','']],['#μ#','#e^{∫p dx}#'],['#(μ y)′#','#μ q#'],['#y′ + ky = b#','#y = \\frac{b}{k} + Ce^{−kx}#']]},
mix:[
{v:[
qq('book1','Multiplier','What is the integrating factor of #y′ + 5y = x#?',1,['#e^{5x}#','#p = 5#, and the integral of 5 is #5x#.'],[
['#e^{x^2/2}#','You integrated #q = x#. Then #μy′ + μxy# does not match #y′ + 5y#: its slope at #x = 1# is 1 times itself, not 5 times. Rule: #μ# comes from p.'],
['#e^{−5x}#','Wrong sign: #(e^{−5x}y)′ = e^{−5x}(y′ − 5y)#, but we have #y′ + 5y#. Rule: #μ = e^{∫p}# with #p = +5#.'],
['#5x#','You stopped before e. #(5xy)′ = 5xy′ + 5y#; at #x = 2# that is #10y′ + 5y#, not a multiple of #y′ + 5y#. Rule: #μ = e^{∫p}#.']],
()=>near(nd(x=>E(5*x),.4),5*E(2)),'μ = e^{5x}',[['p = 5','Read the number in front of y.'],['∫5 dx = 5x','Integrate p, the factor of y.'],['μ = e^{5x}','Raise e to it.']]),
qq('book1','Multiplier','Integrating factor of #y′ + \\frac{y}{x} = 2#, #x > 0#?',2,['#x#','#∫ 1 dx/x = ln x#, and #e^{ln x} = x#.'],[
['#\\frac{1}{x}#','That is p itself. #(y/x)′ = y′/x − y/x²#. At #x = 1# with #y = 1#, #y′ = 0#: this gives −1, but #y′ + y/x = 1#. Rule: #μ = e^{∫p}#.'],
['#e^{1/x}#','You put p in the power without integrating. At #x = 1# its slope is −e, but #pμ = e#. Rule: integrate p first.'],
['#ln x#','You stopped before e. #(y ln x)′ = y′ ln x + y/x#, not #ln x (y′ + y/x)#. At #x = 1# it loses #y′#. Rule: apply e.']],
()=>near(nd(x=>x,2),(1/2)*2),'μ = x',[['p = \\frac{1}{x}','The factor in front of y.'],['∫p dx = ln x','Since #x > 0#.'],['μ = e^{ln x} = x','e undoes ln.']])],
help:[H('The multiplier is e to the antiderivative of p, where p is what multiplies y once #y′# stands alone.','y′ + 2y = 1',[['μ = e^{2x}','#p = 2#.']],'#μ# for #y′ + 7y = 0#?','μ = ?',['e^{7x}','7x','e^{7}'],'#(e^{7x}y)′ = e^{7x}(y′ + 7y)#. #7x# has no e; #e^7# is a constant and changes nothing. Rule: #μ = e^{∫p dx}#.')]},
{v:[
qq('tank','Long run','#y′ + 4y = 8#, #y(0) = 10#. What does y approach?',3,['2','#y = 2 + 8e^{−4x}#, and the second part fades.'],[
['8','You read the right side. At #y = 8# the slope is #8 − 32 = −24#, so y is still moving. Rule: rest means #y′ = 0#, so #4y = 8#.'],
['0','You faded the whole solution. At #y = 0# the slope is 8, pushing up. Rule: only #Ce^{−4x}# fades.'],
['10','10 is the start. Its slope #8 − 40 = −32# is not 0. Rule: the long-run level solves #4y = 8#.']],
()=>near(rk((x,y)=>8-4*y,0,10,5),2),'y → 2',[['y′ = 0','At rest the slope is zero.'],['4y = 8','Then the equation is simple.'],['y = 2','Every solution heads there.']]),
qq('tank','Long run','#y′ + \\frac{y}{2} = 3#. What does every solution approach?',0,['6','At rest #y′ = 0#, so #y/2 = 3# and #y = 6#; the part #Ce^{−x/2}# fades.'],[
['3','You forgot the 1/2. At #y = 3# the slope is #3 − 1.5 = 1.5#, still rising. Rule: solve #y/2 = 3#.'],
['#\\frac{3}{2}#','You multiplied 3 by 1/2. At #y = 1.5# the slope is 2.25, not 0. Rule: level = #q ÷ p#.'],
['0','At #y = 0# the slope is 3, so y leaves 0. Only the fading part #Ce^{−x/2}# goes to 0. Rule: add the resting level.']],
()=>near(rk((x,y)=>3-y/2,0,0,40),6),'y → 6',[['y′ = 0','At rest the slope is zero.'],['\\frac{y}{2} = 3','Solve for y.'],['y = 6','Double both sides.']])],
help:[H('A resting level is where #y′ = 0#. Put #y′ = 0# in the equation and solve for y.','y′ + y = 9',[['y = 9','#0 + y = 9#.']],'Resting level of #y′ + 3y = 12#?','y = ?',['4','12','36'],'#0 + 3y = 12# gives 4. 12 forgets the 3; 36 multiplies. Rule: set #y′ = 0# and solve.')]}],
test:[
{v:[
qq('book1','Spot linear','Which equation is linear in y?',0,['#y′ + x^2 y = sin x#','y and #y′# appear only to the power 1; #x^2# and #sin x# may be anything.'],[
['#y′ + y^2 = x#','#y²# is not first power. Doubling y gives #4y²#, not #2y²#. Rule: y and #y′# must appear alone, to power 1.'],
['#y y′ = x#','y multiplies #y′#. With #y = 2x# the left side is #4x#, four times that of #y = x#; a linear left side would only double. Rule: no products of y and #y′#.'],
['#y′ = cos y#','y is inside cos. #cos(1 + 1) = −0.42#, but #2 cos 1 = 1.08#. Rule: no functions of y.']],
()=>{const lin=F=>near(F(1,3)-F(1,2),F(1,2)-F(1,1));return lin((x,y)=>Math.sin(x)-x*x*y)&&!lin((x,y)=>x-y*y)&&!lin((x,y)=>x/y)&&!lin((x,y)=>Math.cos(y))}),
qq('book1','Spot linear','Which equation is linear in y?',2,['#x y′ = y + x^3#','Divide by x: #y′ − y/x = x^2#.'],[
['#y′ = e^y#','y sits in a power. #e^2 = 7.39# is not #2e = 5.44#. Rule: no functions of y.'],
['#(y′)^2 + y = 0#','The slope is squared. Doubling #y′# gives #4(y′)²#. Rule: #y′# to the first power.'],
['#y′ + \\sqrt{y} = x#','A root of y: #√4 = 2# is not #4√1 = 4#. Rule: y only to the first power.']],
()=>{const lin=F=>near(F(2,3)-F(2,2),F(2,2)-F(2,1));return lin((x,y)=>(y+x**3)/x)&&!lin((x,y)=>E(y))&&!lin((x,y)=>x-R(y))})]},
{v:[
qq('prod','Product','What is #(x^2 y)′#?',1,['#x^2 y′ + 2x y#','Product rule: #x^2# times #y′#, plus #2x# times y.'],[
['#2x y′#','You multiplied the two slopes. With #y = x#: #(x³)′ = 3x²#, but #2x · 1 = 2x#. Rule: #(fg)′ = fg′ + f′g#.'],
['#x^2 y + 2x y′#','The slopes are on the wrong partners. With #y = 1#: #(x²)′ = 2x#, but yours gives #x²#. Rule: each term has one slope.'],
['#2x y#','You forgot y changes. With #y = x#: #(x³)′ = 3x²#, but #2x · x = 2x²#. Rule: add #x² y′#.']],
()=>{const y=Math.sin,x=.7;return near(nd(t=>t*t*y(t),x),x*x*Math.cos(x)+2*x*y(x))}),
qq('prod','Product','What is #(e^{3x} y)′#?',3,['#e^{3x}(y′ + 3y)#','#(e^{3x})′ = 3e^{3x}#, then the product rule.'],[
['#3e^{3x} y′#','You multiplied the two slopes. With #y = 1# the true slope is #3e^{3x}#, yours is 0. Rule: #(fg)′ = fg′ + f′g#.'],
['#e^{3x}(y′ + y)#','The 3 from the chain rule is missing. With #y = 1#: #(e^{3x})′ = 3e^{3x}#. Rule: #e^{kx}# gives a factor k.'],
['#3e^{3x} y#','The #y′# term is gone. With #y = x# the slope at 0 is 1, yours is 0. Rule: keep both terms.']],
()=>{const x=.4;return near(nd(t=>E(3*t)*Math.sin(t),x),E(3*x)*(Math.cos(x)+3*Math.sin(x)))})]},
{v:[
qq('s1','Solve','Solve #y′ + y = 3#, #y(0) = 0#.',2,['#3 − 3e^{−x}#','#y = 3 + Ce^{−x}# and #C = −3#.'],[
['#3 + 3e^{−x}#','C has the wrong sign: at #x = 0# this is 6, not 0. Rule: fit C with #3 + C = y(0)#.'],
['#3x#','You ignored the y term. #y = 3x# gives #y′ + y = 3 + 3x#, not 3. Rule: use the multiplier #e^x#.'],
['#3e^{−x}#','The resting level 3 is lost. #y′ + y = 0# for this, not 3, and #y(0) = 3#. Rule: #y# = level + #Ce^{−x}#.']],
()=>sol((x,y)=>3-y,x=>3-3*E(-x))&&near(3-3*E(0),0)),
qq('s1','Solve','Solve #y′ + 2y = 4#, #y(0) = 5#.',0,['#2 + 3e^{−2x}#','Level #4/2 = 2#, and #2 + C = 5#.'],[
['#4 + e^{−2x}#','You used #q = 4# as the level. Then #y′ + 2y = 8#, not 4. Rule: level = #q ÷ p#.'],
['#5e^{−2x}#','You dropped the right side. It solves #y′ + 2y = 0#, not 4. Rule: add the resting level 2.'],
['#2 + 3e^{2x}#','Wrong sign: slope at 0 is +6, but #4 − 2 · 5 = −6#. Rule: the fading part is #e^{−px}#.']],
()=>sol((x,y)=>4-2*y,x=>2+3*E(-2*x))&&near(2+3,5))]},
{v:[
qq('s2','Product form','#x y′ + y = 2x#, #y(1) = 4#. Find #y(3)#.',1,['4','#x y = x^2 + 3#, so #y(3) = 12/3#.'],[
['6','You wrote #y = 2x# by ignoring #x y′#. Then #x y′ + y = 4x#, not #2x#. Rule: see #(xy)′# on the left.'],
['3','You took #C = 0#: #y = x# gives #y(1) = 1#, not 4. Rule: find C from the start value.'],
['12','That is x y, not y. Divide by #x = 3#. Rule: undo the multiplier at the end.']],
()=>near(rk((x,y)=>2-y/x,1,4,3),4)),
qq('s2','Product form','#y′ + \\frac{2y}{x} = 4x#, #y(1) = 2#. Find #y(2)#.',3,['#\\frac{17}{4}#','#x^2 y = x^4 + 1#, so #y(2) = 17/4#.'],[
['4','You took #C = 0#, giving #y(1) = 1#, not 2. Here #C = 1#. Rule: fit C before using the formula.'],
['17','That is #x² y#. Divide by 4. Rule: divide by #μ# at the end.'],
['5','You wrote #y = x² + 1#: you did not divide C by #x²#. Its #y(2) = 5#, but then #y′ + 2y/x = 2x + 2x + 2/x#. Rule: divide every term by #μ#.']],
()=>near(rk((x,y)=>4*x-2*y/x,1,2,2),17/4))]}]},

hard:{
goals:[['Derive the general formula and say where it holds',''],['Use the structure: particular plus homogeneous',''],['Model a tank whose volume changes','']],
idea:[
sc('hform','The general formula',[say('If p and q are continuous on an interval I, every solution of #y′ + py = q# is #y = \\frac{1}{μ}(∫μ q dx + C)# with #μ = e^{∫p dx}#.','Theorem'),p('**Proof.** #μ# is never 0, so the equation is equivalent to #μy′ + μ′y = μq#, that is #(μy)′ = μq#. Integrate and divide.'),p('Every step reverses, so no solution is lost.')],{easy:'book1'}),
sc('hstruct','Two parts of every answer',[say('#y = y_p + C y_h#: one **particular** solution plus all solutions of #y′ + py = 0#.'),p('**Reason.** If #y_1# and #y_2# both solve the equation, their difference #z# gives #z′ + pz = q − q = 0#.'),p('So a guessed #y_p# plus #Ce^{−∫p}# is the whole answer.')],{easy:'tank'}),
sc('hwhere','How far it lives',[p('For a linear equation the solution exists on the **whole** interval around the start where p and q are continuous. It cannot blow up in the middle.'),p('This is stronger than for #y′ = y^2#, where the blow-up point depends on the start.'),p('**Trap.** Put it in standard form first: divide by the coefficient of #y′#.')],{easy:'why'})],
steps:[
sc('hs1','A power of x',[walk('y′ − \\frac{2y}{x} = x^2, y(1) = 2',[['μ = e^{−2 ln x} = x^{−2}','#p = −2/x#, and #x > 0# from the start.'],['(x^{−2} y)′ = 1','Times #x^{−2}#; the right side becomes 1.'],['x^{−2} y = x + C','Integrate both sides to undo the derivative.'],['y = x^3 + x^2','#y(1) = 2# gives #C = 1#.']])]),
sc('hs2','A tank that fills',[walk('s′ + \\frac{2s}{100 + t} = 6, s(0) = 0',[['V = 100 + t','100 L of water, 3 L/min in of 2 g/L brine, 2 L/min out.'],['μ = (100 + t)^2','#∫2/(100 + t) = 2 ln(100 + t)#.'],['(μs)′ = 6(100 + t)^2','Multiply the right side too.'],['s = 2V − \\frac{2 · 10^6}{V^2}','Here #V = 100 + t#, and #s(0) = 0# fixes C.']])])],
drill:[
D('y′ + y tan x = cos x, y(0) = 2, y(\\frac{π}{3}) = ?','#∫tan x = −ln(cos x)#.',[['μ = \\frac{1}{cos x}','e raised to −ln cos x.'],['(\\frac{y}{cos x})′ = 1','The right side cos x times #μ# is 1.'],['y = (x + 2) cos x','At 0, #C = 2#; at #π/3# the cosine is one half.']],
 H('The integral of tan x is −ln cos x, so the multiplier is #1/cos x#.','y′ + y tan x = 0',[['y = C cos x','#(y/cos x)′ = 0#.']],'#μ# for #y′ + y tan x = 1#?','μ = ?',['\\frac{1}{cos x}','cos x','tan x'],'#(y/cos x)′ = (y′ + y tan x)/cos x#. #(y cos x)′ = cos x(y′ − y tan x)#: at #x = π/4# it subtracts y instead of adding it. #tan x# is p itself. Rule: #μ = e^{∫p}#.'),()=>near(rk((x,y)=>Math.cos(x)-y*Math.tan(x),0,2,Math.PI/3),(Math.PI/3+2)/2)),
D('x y′ + 3y = 5x^2, y(1) = 3, y(2) = ?','Divide by x first.',[['y′ + \\frac{3y}{x} = 5x','Divide so that #y′# stands alone.'],['(x^3 y)′ = 5x^4','#μ = x^3#.'],['y = x^2 + \\frac{2}{x^3}','#x³y = x⁵ + 2#; then #y(2) = 17/4#.']],
 H('Standard form means #y′# has coefficient 1. Only then read p.','x y′ + 2y = 0',[['p = \\frac{2}{x}','Divide by x.']],'p in standard form of #2y′ + 6y = 4#?','p = ?',['3','6','2'],'Divide by 2: #y′ + 3y = 2#. 6 skips the division; 2 is the new q. Rule: divide by the coefficient of #y′#.'),()=>near(rk((x,y)=>5*x-3*y/x,1,3,2),17/4)),
D('y′ + y = e^{−x}, y(0) = 1, y(1) = ?','The forcing matches the fading part.',[['(e^x y)′ = 1','#e^x# times #e^{−x}# is 1.'],['y = (x + 1) e^{−x}','#e^x y = x + C# with #C = 1#.'],['y(1) = \\frac{2}{e}','Put in #x = 1#.']],
 H('When q has the same exponential as #y_h#, the answer gets an extra factor x.','y′ + y = e^{−x}',[['y = x e^{−x}','One particular solution.']],'One solution of #y′ + 2y = e^{−2x}#?','y = ?',['x e^{−2x}','e^{−2x}','\\frac{e^{−2x}}{2}'],'#(xe^{−2x})′ + 2xe^{−2x} = e^{−2x}#. #e^{−2x}# gives 0, and so does half of it. Rule: a match needs a factor x.'),()=>near(rk((x,y)=>E(-x)-y,0,1,1),2/E(1)))],
teach:[
['Where does the integrating factor come from?','','We want the left side #y′ + py# to be a derivative. Multiply by #μ#: #μy′ + pμy#. That is #(μy)′ = μy′ + μ′y# exactly if #μ′ = pμ#. This is separable, so #μ = e^{∫p}#. Example: #p = 2# gives #μ = e^{2x}#.',''],
['Why can we ignore the constant in #∫p#?','','Any antiderivative works. A different constant multiplies #μ# by a nonzero number, and both sides of #(μy)′ = μq# are multiplied by it, so the solutions do not change.',''],
['Why is every solution #y_p# plus a homogeneous one?','','The difference of two solutions solves #y′ + py = 0#, because q cancels. So once one solution is known, adding all solutions of the homogeneous equation gives all of them. Example: #y′ + y = 2#: #2 + Ce^{−x}#.',''],
['How do you model a tank?','','Rate of salt = salt in minus salt out. In: concentration times flow in. Out: #s/V# times flow out, where #V(t)# may change. That gives #s′ + (out/V) s# = in, a linear equation. Trap: using a fixed V when flows differ.','']],
mix:[
{v:[
qq('hstruct','Structure','#y_1, y_2# both solve #y′ + py = q#. Which solves #y′ + py = 0#?',1,['#y_1 − y_2#','Subtracting gives #q − q = 0#.'],[
['#y_1 + y_2#','Adding gives #q + q = 2q#. With #p = 1#, #q = 2#: the right side is 4. Rule: differences cancel q.'],
['#2y_1#','This gives #2q#, not 0. With #q = 2# you get 4. Rule: subtract two solutions.'],
['#y_1 y_2#','The equation is linear in y, but a product is not. With #y_1 = y_2 = 2#: #0 + 4 = 4#, not 0. Rule: only sums and differences behave.']],
()=>sol((x,y)=>-y,x=>(2+E(-x))-(2+3*E(-x))),'y_1 − y_2',[['y_1′ + py_1 = q','The first solution fits the equation.'],['y_2′ + py_2 = q','The second solution fits it too.'],['(y_1 − y_2)′ + p(y_1 − y_2) = 0','Subtract the two lines.']]),
qq('hstruct','Structure','#y_1, y_2# both solve #y′ + py = q# #(q ≠ 0)#. Which also solves it?',3,['#\\frac{y_1 + y_2}{2}#','Each gives q, so the average gives #(q + q)/2 = q#.'],[
['#y_1 + y_2#','This gives #2q#. With #p = 1#, #q = 2#: 4, not 2. Rule: the weights must add to 1.'],
['#y_1 − y_2#','This gives 0, the homogeneous equation, not #q = 2#. Rule: the weights must add to 1.'],
['#2y_1#','Doubling gives #2q = 4#. Linear means scaling the right side too. Rule: weights add to 1.']],
()=>sol((x,y)=>2-y,x=>(2+E(-x)+2+3*E(-x))/2),'\\frac{y_1 + y_2}{2}',[['\\frac{q}{2} + \\frac{q}{2} = q','Half of each equation, added.'],['y_1 + y_2 → 2q','The sum gives twice the right side.'],['y_1 − y_2 → 0','The difference gives 0, not q.']])],
help:[H('Put a combination into the left side. Linear means the right sides combine the same way.','y′ + y = 2, y = 2',[['0 + 2 = 2','Both sides agree, so it works.']],'#y_1# solves #y′ + y = 2#. Right side for #3y_1#?','= ?',['6','2','5'],'#3y_1′ + 3y_1 = 3 · 2 = 6#. 2 ignores the factor, 5 adds it. Rule: scale y, the right side scales.')]},
{v:[
qq('hstruct','Particular','Find the solution of #y′ + 2y = 4x# of the form #Ax + B#.',2,['#2x − 1#','#A + 2Ax + 2B = 4x# gives #A = 2#, #B = −1#.'],[
['#2x#','You matched only the x terms. Then #y′ + 2y = 2 + 4x#, 2 too much. Rule: match the constant terms too.'],
['#4x#','You copied the right side: #4 + 8x#, not #4x#. Rule: solve #2A = 4# and #A + 2B = 0#.'],
['#2x + 1#','Sign slip in B: #y′ + 2y = 4x + 4#. From #2 + 2B = 0#, #B = −1#. Rule: match each power.']],
()=>sol((x,y)=>4*x-2*y,x=>2*x-1),'y = 2x − 1',[['A + 2(Ax + B) = 4x','Put the guess in.'],['2A = 4','Match x terms.'],['A + 2B = 0','Match constants, so #B = −1#.']]),
qq('hstruct','Particular','One solution of #y′ + y = 2e^x# is…',0,['#e^x#','Guess #Ae^x#: #Ae^x + Ae^x = 2e^x#, so #A = 1#.'],[
['#2e^x#','You copied the right side: #2e^x + 2e^x = 4e^x#. Rule: put the guess #Ae^x# in, #2A = 2#.'],
['#2x e^x#','The extra x is only for a match with #y_h = e^{−x}#. Here #y′ + y = 2e^x + 4xe^x#. Rule: guess #Ae^x# first.'],
['#e^{−x}#','That solves #y′ + y = 0#, so the right side is 0, not #2e^x#. Rule: a particular one must give q.']],
()=>sol((x,y)=>2*E(x)-y,x=>E(x)),'y = e^x',[['y = A e^x','Guess the shape of q.'],['2A e^x = 2e^x','Put it in.'],['A = 1','So #y = e^x#.']])],
help:[H('Guess the same shape as the right side with unknown numbers, put it in, and match.','y′ + y = 5',[['y = 5','A constant guess: #0 + A = 5#.']],'Constant solution of #y′ + 3y = 15#?','y = ?',['5','15','45'],'#0 + 3A = 15# gives 5. 15 forgets the 3, 45 multiplies. Rule: put the guess in and solve.')]},
{v:[
qq('hwhere','Interval','#y′ + \\frac{y}{x − 2} = \\frac{1}{x − 5}#, #y(3) = 0#. Where does the solution surely live?',1,['#2 < x < 5#','p and q are both continuous there, and it contains 3.'],[
['all real x','p breaks at 2 and q at 5: #1/(x − 2)# has no value at 2. Rule: stop at the breaks of p and q.'],
['#x > 2#','q breaks at 5: #1/(5 − 5)#. Rule: check both p and q.'],
['#x < 5#','p breaks at 2, between the start 3 and −∞. Rule: take the interval around the start.']],
()=>2<3&&3<5&&!isFinite(1/(2-2))&&!isFinite(1/(5-5)),'2 < x < 5',[['x ≠ 2','p breaks there.'],['x ≠ 5','q breaks there.'],['2 < 3 < 5','Take the piece with the start.']]),
qq('hwhere','Interval','#y′ + y tan x = 1#, #y(0) = 0#. Where does the solution surely live?',3,['#−\\frac{π}{2} < x < \\frac{π}{2}#','tan is continuous between its two breaks around 0.'],[
['all real x','tan breaks at #π/2#: it grows without bound there. Rule: stop at the breaks of p.'],
['#x > 0#','The interval must be around the start on both sides, and #x > 0# crosses #π/2#. Rule: stop at the nearest breaks.'],
['#0 < x < π#','0 is an end, not inside, and #π/2# is a break. Rule: the start must be inside.']],
()=>Math.abs(Math.tan(Math.PI/2-1e-9))>1e8&&Math.tan(0)===0,'|x| < \\frac{π}{2}',[['p = tan x','p is the number multiplying y.'],['x ≠ ±\\frac{π}{2}','tan breaks there.'],['|x| < \\frac{π}{2}','The piece around 0.']])],
help:[H('A linear solution lives on the interval around the start where p and q are continuous.','y′ + \\frac{y}{x} = 1, y(1) = 0',[['x > 0','p breaks only at 0.']],'#y′ + y/(x − 4) = 0#, #y(1) = 2#. Interval?','x = ?',['x < 4','x > 4','x ≠ 4'],'The start 1 is left of the break 4. #x > 4# misses it; #x ≠ 4# is two pieces. Rule: one interval with the start.')]}],
test:[
{v:[
qq('hform','Solve','#y′ + 2x y = 4x#, #y(0) = 5#. Find #y(1)#.',0,['#2 + \\frac{3}{e}#','#μ = e^{x²}# gives #y = 2 + 3e^{−x^2}#; at 1 that is #2 + 3/e#.'],[
['#2 + \\frac{5}{e}#','You used #C = 5 = y(0)#. But #2 + C = 5#, so #C = 3#; yours starts at 7. Rule: include the level when fitting C.'],
['#\\frac{5}{e}#','The level 2 is missing: #y′ + 2xy = 0# for #5e^{−x²}#, not #4x#. Rule: add a particular solution.'],
['#2 + \\frac{3}{e^2}#','You used #μ = e^{2x²}#. The integral of #2x# is #x²#, so at 1 the power is −1. Rule: #μ = e^{∫p}#.']],
()=>near(rk((x,y)=>4*x-2*x*y,0,5,1),2+3/E(1))),
qq('hform','Solve','#y′ − 2x y = x#, #y(0) = \\frac{1}{2}#. Find #y(1)#.',2,['#e − \\frac{1}{2}#','#y = −1/2 + Ce^{x^2}#, #C = 1#.'],[
['#e + \\frac{1}{2}#','The particular solution is −1/2, not +1/2: +1/2 gives #y′ − 2xy = −x#. Rule: test the constant guess.'],
['#\\frac{e}{2}#','You took #y = e^{x²}/2# and ignored the right side x. Its #y′ − 2xy = 0#. Rule: add the particular solution.'],
['#\\frac{1}{2}#','y is not constant: with #y = 1/2#, at #x = 1# the slope is #1 + 2 · 1/2 = 2#, not 0. Rule: solve, do not copy the start.']],
()=>near(rk((x,y)=>x+2*x*y,0,.5,1),E(1)-.5))]},
{v:[
qq('hwhere','Standard form','#x y′ + 4y = x^2#, #x > 0#. The integrating factor is…',3,['#x^4#','Divide by x: #p = 4/x#, so #μ = e^{4 ln x}#.'],[
['#e^{4x}#','You read #p = 4# before dividing by x. Then #(μy)′# does not match: at #x = 2#, p is 2. Rule: standard form first.'],
['#x^{−4}#','Wrong sign: #p = +4/x#. With #y = 1#, #(x^{−4})′# is negative but #μp# is positive. Rule: #μ = e^{∫p}#.'],
['#4x#','You multiplied 4 by x. #(4xy)′ = 4xy′ + 4y#, which is not a multiple of #xy′ + 4y# at #x = 2#. Rule: #μ = e^{∫4/x}#.']],
()=>near(nd(x=>x**4,2),(4/2)*2**4)),
qq('hwhere','Standard form','#(x^2 + 1) y′ + 2x y = 1#, #y(0) = 0#. Find #y(1)#.',1,['#\\frac{1}{2}#','The left side is #((x^2 + 1) y)′#, so #y = x/(x^2 + 1)#.'],[
['1','That is #(x² + 1)y#. Divide by 2. Rule: undo the multiplier at the end.'],
['#\\frac{π}{4}#','You divided the equation and integrated #1/(x² + 1)# alone, ignoring #2xy#. Rule: see the product on the left.'],
['#\\frac{1}{4}#','You divided by #(x² + 1)² = 4#. The product is #(x² + 1)y# to the first power. Rule: divide once.']],
()=>near(rk((x,y)=>(1-2*x*y)/(x*x+1),0,0,1),.5))]},
{v:[
qq('hs2','Tank','50 L with 100 g salt. Pure water in, mix out, 5 L/min. Salt after 10 min?',2,['#\\frac{100}{e}#','#s′ = −\\frac{s}{10}#, so #s = 100e^{−t/10}#.'],[
['50','You removed 5 g per minute. The outflow takes a tenth of the salt each minute, which shrinks. Rule: #s′ = −(out/V) s#.'],
['0','10 g/min for 10 min assumes a constant loss. At 50 g the loss is 5 g/min. Rule: the rate depends on s.'],
['#100 e^{−10}#','You used the rate 1 instead of #5/50 = 0.1#. Then 1 min would lose 63 g, but only 5 L of 50 leave. Rule: rate = flow ÷ volume.']],
()=>near(rk((t,s)=>-s/10,0,100,10),100/E(1))),
qq('hs2','Tank','200 L of pure water. 3 g/L brine in, mix out, 4 L/min. Long-run salt?',0,['600 g','In: 12 g/min. Out: s/50. Rest at #s = 600#.'],[
['3 g','3 g/L is the concentration, not the amount: #3 · 200 = 600 g#. Rule: amount = concentration × volume.'],
['12 g','12 g/min is the inflow rate. At #s = 12# the outflow is 0.24 g/min, far less than 12. Rule: rest needs in = out.'],
['800 g','You used #4 · 200#. The inflow concentration is 3, so the tank ends at 3 g/L: 600. Rule: in = out.']],
()=>near(rk((t,s)=>12-s/50,0,0,600),600,1e-3))]}]}
});
}
