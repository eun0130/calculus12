/* University prep day 60. Weekly test: separable, linear, springs, systems. */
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

const rk2=(F,x0,y0,v0,x1,n=2000)=>{const h=(x1-x0)/n;let x=x0,y=y0,v=v0;for(let i=0;i<n;i++){const a=v,A=F(x,y,v),b=v+h*A/2,B=F(x+h/2,y+h*a/2,b),c=v+h*B/2,Cc=F(x+h/2,y+h*b/2,c),d=v+h*Cc,Dd=F(x+h,y+h*c,d);y+=h*(a+2*b+2*c+d)/6;v+=h*(A+2*B+2*Cc+Dd)/6;x+=h}return y};
const mv=(A,v)=>[A[0][0]*v[0]+A[0][1]*v[1],A[1][0]*v[0]+A[1][1]*v[1]];
const chi=(A,l)=>l*l-(A[0][0]+A[1][1])*l+A[0][0]*A[1][1]-A[0][1]*A[1][0];
const same2=(a,b)=>near(a[0],b[0])&&near(a[1],b[1]);
const d2=(F,x)=>(F(x+1e-4)-2*F(x)+F(x-1e-4))/1e-8;
const S=Math.sin, C=Math.cos, PI=Math.PI, LN2=Math.LN2;

LESSON({id:'u60',min:40,
easy:{
goals:[['Pick the right method: separable, linear, spring or system',''],['Get ln, e and the chain rule right',''],['Use start values to fix the constants','']],
idea:[
sc('week','The week on one page',[{table:[[['type',''],['method','']],['#y′ = g(x)h(y)#',['sort, ln','']],['#y′ + py = q#',['times #e^{∫p}#','']],['#y″ + by′ + cy = 0#','#r^2 + br + c = 0#'],['#x′ = Ax#','#e^{λt}v#']]},{say:['First name the type, then use its method, then fit the start values, then check by differentiating.','']},{map:[['usepde','Separate and use ln',''],['uifac','Integrating factor',''],['uchareq','Springs',''],['usysode','Systems','']]}]),
sc('mistakes','Three commonest mistakes',[{vs:[{t:['Wrong',''],l:['y = e^{2x} + C']},{t:['Right',''],l:['y = Ce^{2x}']}]},{vs:[{t:['Wrong',''],l:['(e^{2x}y)′ = 6']},{t:['Right',''],l:['(e^{2x}y)′ = 6e^{2x}']}]},{vs:[{t:['Wrong',''],l:['(e^{3x})′ = e^{3x}']},{t:['Right',''],l:['(e^{3x})′ = 3e^{3x}']}]},{say:['Constants multiply after ln, the multiplier goes on both sides, and the chain rule brings down the inside slope.','']}])],
mix:[
{v:[
qq('week','Name the type','Which method solves #y′ + 3y = x# directly?',2,['#\\t{factor } e^{3x}#','It is linear with #p = 3#; sorting is impossible.'],[
['#\\t{sort letters}#','#y′ = x − 3y# is not an x part times a y part: #F(1,1)F(2,2) = 8# but #F(1,2)F(2,1) = 5#. Rule: a sum does not separate.'],
['#\\t{r = −3 only}#','#e^{−3x}# solves #y′ + 3y = 0#, not x: it gives 0 on the right. Rule: the right side needs a multiplier.'],
['#\\t{integrate x}#','#y = x²/2# gives #y′ + 3y = x + 1.5x²#, not x. Rule: you cannot drop #3y#.']],
()=>sol((x,y)=>x-3*y,x=>x/3-1/9+E(-3*x)),'μ = e^{3x}',[['p = 3','p is what multiplies y here.'],['μ = e^{3x}','e to #∫p#.'],['(μy)′ = μx','The left side is now one derivative.']]),
qq('week','Name the type','Which method fits #y′ = y(1 + x)# best?',0,['#\\t{separate}#','It is #(1 + x)# times #y#: an x part times a y part.'],[
['#r^2 + br + c#','That is for #y″# with constant numbers. Here there is one derivative and #1 + x# varies. Rule: count derivatives.'],
['#\\t{eigenvalues}#','Eigenvalues need a system #x′ = Ax# with a constant matrix, say 2 by 2. This is one equation with one unknown. Rule: match the shape.'],
['#\\t{integrate } 1 + x#','#y = x + x²/2# has slope #1 + x#, not #y(1 + x)#: at #x = 1# it gives 2 vs 3. Rule: y is on the right.']],
()=>sol((x,y)=>y*(1+x),x=>E(x+x*x/2)),'\\frac{dy}{y} = (1 + x) dx',[['h(y) = y','The y part.'],['g(x) = 1 + x','The x part.'],['\\t{separate}','Sort and integrate.']])],
help:[H('Look for the shape: product #g(x)h(y)# means separate; y and #y′# to power one means linear.','y′ = xy',[['separate','x times y.']],'Which is separable?','y′ = ?',['x y^2','x + y^2','x + y'],'#x · y²# is a product. #x + y# is a sum: #F(1,1)F(2,2) = 8# but #F(1,2)F(2,1) = 9#, so it does not factor. Rule: separable means a product.')]},
{v:[
qq('week','ln and e','#ln|y| = 3x + C# and #y(0) = 2#. y = ?',1,['#2e^{3x}#','#y = Ae^{3x}# with #A = 2#.'],[
['#e^{3x} + 2#','You added C outside. At 0 this is 3, not 2. Rule: C becomes a factor.'],
['#e^{3x + 2}#','You used 2 as C. At 0 it is #e² = 7.39#. Rule: the factor is #y(0)#.'],
['#2e^{x}#','The 3 is lost: its slope at 0 is 2, but the equation gives #3 · 2 = 6#. Rule: keep the inside number.']],
()=>sol((x,y)=>3*y,x=>2*E(3*x)),'y = 2e^{3x}',[['|y| = e^{3x + C}','Raise e to both sides to undo ln.'],['y = Ae^{3x}','Split the power.'],['A = 2','At #x = 0# the factor equals #y(0)#.']]),
qq('week','ln and e','#ln|y| = −x^2 + C# and #y(0) = 5#. y = ?',3,['#5e^{−x^2}#','#y = Ae^{−x^2}# with #A = 5#.'],[
['#e^{−x^2} + 5#','At 0 this is 6, not 5. Rule: after e, C multiplies.'],
['#5e^{x^2}#','The minus sign is lost: at #x = 1# it grows to 13.6, but #ln|y|# went down by 1. Rule: copy signs into the power.'],
['#−x^2 + ln 5#','That is ln y, not y: at 0 it is 1.6. Rule: undo ln with e.']],
()=>near(5*E(0),5)&&[0,1,2].every(x=>near(L(5*E(-x*x))+x*x,L(5))),'y = 5e^{−x^2}',[['|y| = e^C e^{−x^2}','Raise e to both sides to undo ln.'],['y = Ae^{−x^2}','One new constant.'],['A = 5','At #x = 0#.']])],
help:[H('e undoes ln, and #e^{a + C} = e^C e^a#. So the constant is a factor equal to #y(0)#.','ln y = x + C, y(0) = 4',[['y = 4e^x','The start value 4 is the factor.']],'#ln y = 2x + C#, #y(0) = 9#. y = ?','y = ?',['9e^{2x}','e^{2x} + 9','e^{2x + 9}'],'At 0: #9 · 1 = 9#. The second gives 10, the third #e^9 = 8103#. Rule: #y = y(0)e^{F(x)}#.')]},
{v:[
qq('mistakes','Chain rule','#(e^{5x^2})′ = ?#',0,['#10x e^{5x^2}#','Outside e, times the inside slope #10x#.'],[
['#e^{5x^2}#','The chain rule is missing. At #x = 1# the true slope is #10e^5#, not #e^5#. Rule: multiply by the inside slope.'],
['#5x^2 e^{5x^2 − 1}#','That is the power rule on e. At #x = 1# it gives #5e^4 = 273#, but the true slope is #10e^5 = 1484#. The base is e and the power moves. Rule: #(e^u)′ = e^u u′#.'],
['#10x e^{10x}#','You also changed the power. At #x = 1# this is #10e^{10}#, but the true slope is #10e^5#. Keep #e^{5x²}# as it is. Rule: the outside keeps the inside.']],
()=>near(nd(x=>E(5*x*x),.5),10*.5*E(1.25)),'10x e^{5x^2}',[['u = 5x^2','This is the inside of the function.'],['u′ = 10x','Differentiate the inside by itself.'],['e^u u′','Outside times inside slope.']]),
qq('mistakes','Chain rule','#(ln(x^2 + 1))′ = ?#',2,['#\\frac{2x}{x^2 + 1}#','Inside slope #2x# over the inside #x^2 + 1#.'],[
['#\\frac{1}{x^2 + 1}#','The inside slope #2x# is missing. At #x = 0# the true slope is 0, yours is 1. Rule: #(ln u)′ = u′/u#.'],
['#\\frac{1}{2x}#','You put the inside slope in the bottom. At #x = 2# it is 0.25, but the true slope is #4/5 = 0.8#. Rule: #u′# on top, u below.'],
['#2x ln(x^2 + 1)#','You multiplied by ln. At #x = 1# this is #2 ln 2 = 1.39#, but the true slope is #2/2 = 1#. Rule: #(ln u)′ = u′/u#.']],
()=>near(nd(x=>L(x*x+1),2),.8),'\\frac{2x}{x^2 + 1}',[['u = x^2 + 1','This is the inside of the function.'],['u′ = 2x','Differentiate the inside by itself.'],['\\frac{u′}{u}','Rule for ln.']])],
help:[H('#(e^u)′ = e^u u′# and #(ln u)′ = u′/u#, where u is the inside.','(e^{2x})′',[['2e^{2x}','#u′ = 2#.']],'#(ln(3x + 1))′# = ?','y′ = ?',['\\frac{3}{3x + 1}','\\frac{1}{3x + 1}','\\frac{3}{x}'],'#u′ = 3# over #u = 3x + 1#. The second forgets #u′#; #3/x# changes the inside. Rule: #u′/u#.')]}],
test:[
{v:[
qq('week','Separable','#y′ = 2x(y + 1)#, #y(0) = 1#. y = ?',3,['#2e^{x^2} − 1#','#ln|y + 1| = x² + C#, so #y + 1 = 2e^{x²}#.'],[
['#e^{x^2}#','You solved #y′ = 2xy#. At #x = 1# its slope is #2e = 5.4#, but #2x(y + 1) = 2(e + 1) = 7.4#. Rule: keep the whole bracket #y + 1#.'],
['#2e^{x^2} + 1#','At 0 this is 3, not 1. Rule: move the 1 back with a minus: #y = Ae^{x²} − 1#.'],
['#x^2 + 1#','You integrated #2x# only, ignoring #y + 1#. At #x = 1# slope 2, needed #2 · (2 + 1) = 6#. Rule: divide by #y + 1# first.']],
()=>sol((x,y)=>2*x*(y+1),x=>2*E(x*x)-1)&&near(2*E(0)-1,1)),
qq('week','Separable','#y′ = \\frac{y}{x}#, #y(2) = 6#, #x > 0#. y = ?',1,['#3x#','#ln y = ln x + C#, so #y = Ax#, #A = 3#.'],[
['#6x#','You used #A = y(2)#. At #x = 2# this gives 12. Rule: solve #6 = A · 2#.'],
['#x + 4#','You added C after ln. Its slope is 1, but #y/x = 6/2 = 3# at #x = 2#. Rule: #ln x + C# gives #y = Ax#.'],
['#3e^{x}#','That solves #y′ = y#, not #y/x#: at #x = 2# slope 22 but #y/x = 11#. Rule: the right side has #1/x#.']],
()=>sol((x,y)=>y/x,x=>3*x)&&3*2===6)]},
{v:[
qq('mistakes','Linear','#y′ + 2y = 6#, #y(0) = 0#. y = ?',0,['#3 − 3e^{−2x}#','Level #6 ÷ 2 = 3#, and #3 + C = 0# gives #C = −3#.'],[
['#6 − 6e^{−2x}#','You used 6 as the level. At rest #2y = 6#, so 3. Rule: level = #q ÷ p#.'],
['#3 + 3e^{−2x}#','C has the wrong sign: at 0 it is 6, not 0. Rule: #3 + C = y(0)#.'],
['#3 − 3e^{2x}#','At #x = 1# it is −19: y should rise to 3. Rule: the fading part is #e^{−px}#.']],
()=>sol((x,y)=>6-2*y,x=>3-3*E(-2*x))&&near(3-3,0)),
qq('mistakes','Linear','#x y′ + y = 4x^3#, #y(1) = 3#. y = ?',2,['#x^3 + \\frac{2}{x}#','#(xy)′ = 4x³#, so #xy = x⁴ + 2#.'],[
['#x^3#','You took #C = 0#: #y(1) = 1#, not 3. Rule: fit C.'],
['#x^4 + 2#','That is xy. At #x = 2# it gives 18, but #y(2) = 8 + 1 = 9#. Divide by x. Rule: divide the whole side by #μ#.'],
['#x^3 + 2#','C was not divided by x: then #xy′ + y = 4x³ + 2#. Rule: divide every term.']],
()=>sol((x,y)=>(4*x**3-y)/x,x=>x**3+2/x))]},
{v:[
qq('week','Spring','#y″ − 3y′ + 2y = 0#, #y(0) = 0#, #y′(0) = 1#. y = ?',2,['#e^{2x} − e^{x}#','#r = 1#, 2; #A + B = 0# and slope 1.'],[
['#e^{x} − e^{2x}#','Swapped: its slope at 0 is #1 − 2 = −1#. Rule: check speed.'],
['#e^{2x} + e^{x}#','At 0 it is 2, not 0. Rule: #y(0) = A + B#.'],
['#e^{−2x} − e^{−x}#','Sign of the roots: #r² − 3r + 2 = 0# gives +1, +2. Test #r = −1#: 6, not 0. Rule: put roots back.']],
()=>near(rk2((x,y,v)=>3*v-2*y,0,0,1,1),E(2)-E(1))),
qq('week','Spring','#y″ + 16y = 0#, #y(0) = 3#, #y′(0) = 0#. y = ?',0,['#3 cos 4t#','At rest at 3, frequency 4.'],[
['#3 cos 16t#','Frequency is #√16 = 4#: #(cos 16t)″ = −256 cos 16t#. Rule: #w = √c#.'],
['#3 sin 4t#','At 0 the sine is 0, not 3. Rule: position goes with cos.'],
['#3e^{4t}#','#y″ = +16y#, wrong sign: #y″ + 16y = 96# at 0. Rule: plus sign means swing.']],
()=>near(rk2((x,y)=>-16*y,0,3,0,1),3*C(4)))]},
{v:[
qq('week','Eigen solution','#A = [3, 0; 0, −1]#. Which solves #x′ = Ax#?',1,['#e^{−t}(0, 1)#','#A(0, 1) = (0, −1) = −1 · (0, 1)#, so the rate is −1.'],[
['#e^{3t}(0, 1)#','#A(0, 1) = (0, −1)#, so the rate is −1, not 3. Rule: the #λ# of that vector.'],
['#e^{t}(0, 1)#','Sign of #λ# lost. Slope at 0 is (0, 1), but #Ax = (0, −1)#. Rule: keep the minus.'],
['#e^{−t}(1, 0)#','#A(1, 0) = (3, 0)#, rate 3. Rule: pair vector and #λ#.']],
()=>same2(mv([[3,0],[0,-1]],[0,1]),[0,-1])),
qq('week','Eigen solution','#A = [1, 2; 2, 1]#. Which solves #x′ = Ax#?',3,['#e^{3t}(1, 1)#','#A(1, 1) = (3, 3) = 3(1, 1)#, so the rate 3 goes in the power.'],[
['#e^{t}(1, 1)#','#A(1, 1) = 3(1, 1)#, not 1 times. Rule: #λ# goes in the power.'],
['#e^{3t}(1, −1)#','#A(1, −1) = (−1, 1)#, rate −1. Rule: match the pair.'],
['#3e^{t}(1, 1)#','3 in front is a constant, not a rate. Slope #3e^t(1, 1)#, but #Ax = 9e^t(1, 1)#. Rule: put #λ# in the power.']],
()=>same2(mv([[1,2],[2,1]],[1,1]),[3,3]))]},
{v:[
qq('mistakes','Half-life','Half-life 5 years. What fraction is left after 15 years?',3,['#\\frac{1}{8}#','#15 ÷ 5 = 3# halvings: #(1/2)^3 = 1/8#.'],[
['#\\frac{1}{3}#','You divided by the number of halvings. Each one halves: 1/2 after 5 years, 1/4 after 10, 1/8 after 15. Rule: #(1/2)^n#.'],
['#\\frac{1}{6}#','You multiplied 2 by 3. Count it: 1/2 after 5 years, 1/4 after 10, 1/8 after 15. Rule: multiply ½ once per half-life.'],
['0','A third halving still leaves half of ¼. Decay never reaches 0. Rule: each step keeps half.']],
()=>near(E(-LN2/5*15),1/8)),
qq('mistakes','Doubling','#y′ = 0.1y#. Time to double?',1,['#10 ln 2#','#e^{0.1T} = 2# gives #0.1T = ln 2#, so #T = 10 ln 2 ≈ 6.9#.'],[
['#2 ln 10#','Swapped the numbers: #e^{0.1 · 4.6} = 1.58#, not 2. Rule: #T = ln 2 ÷ k#.'],
['20','That is #2 ÷ 0.1#; #e^2 = 7.4#. Rule: take ln of 2 first.'],
['#0.1 ln 2#','Multiplied: #e^{0.0069}# ≈ 1.007. Rule: divide ln 2 by k.']],
()=>near(E(.1*10*LN2),2))]},
{v:[
qq('week','Check a solution','Which solves #y′ = 2y# and #y(0) = 3#?',0,['#3e^{2x}#','Slope #6e^{2x} = 2 · 3e^{2x} = 2y#, and #y(0) = 3#.'],[
['#2e^{3x}#','Swapped: slope #6e^{3x}#, but #2y = 4e^{3x}#, and at 0, #y = 2#. Rule: k in power, start in front.'],
['#3 + 2x#','Straight line: slope 2 but #2y = 6# at 0. Rule: growth uses e.'],
['#e^{2x} + 3#','#y(0) = 4#, not 3. Rule: factor, not added.']],
()=>sol((x,y)=>2*y,x=>3*E(2*x))&&near(3*E(0),3)),
qq('week','Check a solution','Which solves #y′ = x + y# and #y(0) = 0#?',2,['#e^x − x − 1#','#y′ = e^x − 1#, and #x + y = e^x − 1# too; #y(0) = 1 − 0 − 1 = 0#.'],[
['#\\frac{x^2}{2}#','#y′ = x# but #x + y = x + x²/2#. At #x = 1#: 1 vs 1.5. Rule: y is on the right too.'],
['#e^x − 1#','#y′ = e^x#, #x + y = x + e^x − 1#. At #x = 2#: 7.4 vs 8.4. Rule: test a point.'],
['#x e^x#','#y′ = e^x(1 + x)# vs #x + xe^x#: at #x = 0#: 1 vs 0. Rule: put it in.']],
()=>sol((x,y)=>x+y,x=>E(x)-x-1)&&near(E(0)-0-1,0))]},
{v:[
qq('mistakes','Constant line','Constant solution of #y′ = 4 − y#?',1,['#y = 4#','At #y = 4# the slope is #4 − 4 = 0#, as a constant needs.'],[
['#y = 0#','At #y = 0# the slope is 4. Rule: set the right side to 0.'],
['#y = −4#','#4 − (−4) = 8#. Rule: solve #4 − y = 0#.'],
['#y = 1#','#4 − 1 = 3#, still moving. Rule: constant means slope 0.']],
()=>4-4===0&&4-(-4)!==0),
qq('mistakes','Constant line','Constant solutions of #y′ = y^2 − 9#?',3,['#y = ±3#','Slope 0 needs #y² − 9 = 0#, so #y = 3# or #y = −3#.'],[
['#y = 9#','#81 − 9 = 72#, not 0. Rule: solve #y² = 9#.'],
['#y = 3# only','−3 works too: #9 − 9 = 0#. Rule: a square has two roots.'],
['#y = 0#','#0 − 9 = −9#. Rule: set #h(y) = 0#.']],
()=>[3,-3].every(c=>c*c-9===0))]}]},

hard:{
goals:[['Choose methods and check the conditions',''],['Spot lost solutions, intervals and stability',''],['Link springs, systems and eigenvalues','']],
idea:[
sc('hweek','The week in university form',[{table:[[['topic',''],['key fact','']],['separable',['find #h(y) = 0# first','']],['linear',['whole interval of p, q','']],['springs',['2-dim solution space','']],['systems',['Σ #C e^{λt} v#','']]]},{say:['Existence and uniqueness lets you trust one curve per start; linearity lets you add solutions.','']},{map:[['uuniq','One curve per start',''],['ulinode','Linear structure',''],['uresonance','Resonance',''],['uphase','Stability','']]}]),
sc('hmist','Three university traps',[{vs:[{t:['Lost',''],l:['y′ = y^2','y = \\frac{−1}{x + C} \\t{ only}']},{t:['Kept',''],l:['\\t{also } y = 0']}]},{vs:[{t:['Wrong',''],l:['\\t{interval: all } x']},{t:['Right',''],l:['\\t{stop at blow-up}']}]},{vs:[{t:['Wrong',''],l:['r = 2, 2','Ae^{2x} + Be^{2x}']},{t:['Right',''],l:['(A + Bx)e^{2x}']}]}])],
mix:[
{v:[
qq('hweek','Conditions','Where is #y′ + \\frac{y}{x} = ln x#, #y(1) = 0# sure to exist?',1,['#x > 0#','#p = 1/x# and ln x are continuous there.'],[
['all real x','p breaks at 0 and ln x needs #x > 0#: ln(−1) is not real. Rule: check p and q.'],
['#x ≠ 0#','ln x needs #x > 0#, and the start 1 is positive. Rule: one interval around the start.'],
['#x > 1#','1 is where we start, and #x < 1# is fine too: p is continuous. Rule: the break is at 0.']],
()=>near(rk((x,y)=>L(x)-y/x,1,0,2),L(2)-.5+.125),'x > 0',[['p = \\frac{1}{x}','Breaks at 0.'],['q = ln x','Needs #x > 0#.'],['x > 0','Around #x = 1#.']]),
qq('hweek','Conditions','Where is #y′ + \\frac{y}{x − 3} = 0#, #y(0) = 1# sure to exist?',2,['#x < 3#','p breaks only at 3, and the start 0 is on its left, so the interval is #x < 3#.'],[
['#x > 3#','The start 0 is left of 3. Rule: the interval holds the start.'],
['#x ≠ 3#','Two pieces are two different curves: #y = 3/(3 − x)# is −3 at #x = 4#, a curve the start 0 never reaches. Rule: one interval.'],
['#x < 0#','0 itself must be inside. Rule: include the start.']],
()=>near(rk((x,y)=>-y/(x-3),0,1,2),3),'x < 3',[['p = \\frac{1}{x − 3}','p is what multiplies y here.'],['x ≠ 3','The bottom is 0 there, so p breaks.'],['x < 3','This piece holds the start point 0.']])],
help:[H('Linear equations live on the whole interval of continuity of p and q around the start.','y′ + \\frac{y}{x} = 1, y(2) = 0',[['x > 0','Break at 0.']],'#y′ + y/(x + 1) = 0#, #y(0) = 2#. Interval?','x = ?',['x > −1','x < −1','x ≠ −1'],'0 is right of −1. #x < −1# misses it. Rule: one interval with the start.')]},
{v:[
qq('hmist','Blow-up','#y′ = y^2#, #y(0) = 2#. The solution exists for…',0,['#x < \\frac{1}{2}#','#−1/y = x − 1/2# gives #y = 2/(1 − 2x)#, which blows up at #x = 1/2#.'],[
['all x','At #x = 1/2# the bottom is 0. Rule: stop at the blow-up.'],
['#x < 2#','The blow-up is at #1/y(0) = 1/2#, not #y(0)#. Test #x = 1#: #y = −2# has jumped. Rule: solve #1 − 2x = 0#.'],
['#x > \\frac{1}{2}#','That side does not contain 0. Rule: keep the start.']],
()=>near(rk((x,y)=>y*y,0,2,.25),4),'x < \\frac{1}{2}',[['−\\frac{1}{y} = x − \\frac{1}{2}','The start value fixes the constant.'],['y = \\frac{2}{1 − 2x}','Solve for y by moving #2x# over.'],['x < \\frac{1}{2}','The bottom #1 − 2x# is 0 at #x = 1/2#.']]),
qq('hmist','Blow-up','#y′ = 1 + y^2#, #y(0) = 0#. Where does it blow up first?',3,['#x = \\frac{π}{2}#','#y = tan x#, and #cos x = 0# first at #π/2#.'],[
['#x = π#','#tan π = 0#, no blow-up; it happens earlier at #π/2#. Rule: find the first break.'],
['#x = 1#','#tan 1 = 1.56#, finite. Rule: solve #cos x = 0#.'],
['never','The solution is #y = tan x#, and #tan 1.5 = 14#, #tan 1.57 = 1256#. Since #1 + y² > y²#, it grows faster than #y′ = y²#, which already blows up. Rule: superlinear growth can end in finite time.']],
()=>Math.tan(PI/2-1e-6)>1e5,'y = tan x',[['arctan y = x','Sort and integrate.'],['y = tan x','Take tan of both sides to free y.'],['x = \\frac{π}{2}','tan first breaks at a quarter turn.']])],
help:[H('A blow-up happens where the formula divides by 0, going forward from the start.','y = \\frac{1}{3 − x}',[['x = 3','The bottom #3 − x# is 0 there.']],'#y = 1/(1 − 4x)# blows up at…','x = ?',['\\frac{1}{4}','4','1'],'#1 − 4x = 0# at 1/4. 4 flips it, 1 ignores the 4. Rule: solve bottom = 0.')]},
{v:[
qq('hweek','Stability','#x′ = Ax#, tr #A = −4#, det #A = 3#. The origin…',2,['#\\t{attracts}#','#λ² + 4λ + 3 = 0# gives #λ = −1#, −3: both negative, so all fade.'],[
['#\\t{saddle}#','det #3 > 0#, not negative. Rule: saddle means det < 0.'],
['#\\t{repels}#','Trace #−4 < 0#, both #λ# negative. Rule: sign of trace.'],
['#\\t{loops}#','Loops need trace 0. Rule: trace 0 and det > 0.']],
()=>chi([[-2,1],[1,-2]],-1)===0&&chi([[-2,1],[1,-2]],-3)===0,'λ = −1, −3',[['λ^2 + 4λ + 3 = 0','From trace and det.'],['λ = −1, −3','Factor the quadratic to read both roots.'],['\\t{attracts}','Both roots are negative, so all fade.']]),
qq('hweek','Stability','tr #A = 1#, det #A = −6#. The origin…',0,['#\\t{saddle}#','#λ² − λ − 6 = 0# gives #λ = 3#, −2: one grows, one fades.'],[
['#\\t{attracts}#','det < 0 means opposite signs; one #λ# is +3. Rule: det first.'],
['#\\t{repels}#','Repels needs det > 0 too. #λ = −2# fades. Rule: det first.'],
['#\\t{loops}#','Loops need trace 0 and det > 0. Rule: check both.']],
()=>[3,-2].every(l=>l*l-l-6===0),'det < 0',[['λ^2 − λ − 6 = 0','Use #λ^2 − trλ + det = 0#.'],['λ = 3, −2','Factor the quadratic to read both roots.'],['\\t{saddle}','One root grows and one fades.']])],
help:[H('det = product of #λ#, trace = sum. det < 0 saddle; else trace sign.','tr = 3, det = 2',[['repels','#λ = 1#, 2.']],'tr = −5, det = 6. The origin…','type = ?',['attracts','repels','saddle'],'#λ = −2#, −3, both negative. Repels needs positive; saddle needs det < 0. Rule: det then trace.')]}],
test:[
{v:[
qq('hmist','Lost solution','#y′ = y^2#, #y(0) = 0#. #y(1)# = ?',1,['0','#y = 0# is the constant solution.'],[
['1','From #y = 1/(1 − x)# you would need #y(0) = 1#. Here 0. Rule: check #h(y) = 0#.'],
['#−1#','#y = −1/x# has no value at 0, so it cannot fit. Rule: constant solutions first.'],
['no solution','#y = 0# works: #0 = 0²#. Rule: dividing loses it.']],
()=>near(rk((x,y)=>y*y,0,0,1),0)),
qq('hmist','Lost solution','#y′ = (y − 5) cos x#, #y(0) = 5#. #y(π)# = ?',3,['5','At #y = 5# the slope is #(5 − 5) cos x = 0#, so y stays 5.'],[
['0','y cannot leave 5: slope #(5 − 5) cos x = 0#. Rule: check #h(y0)#.'],
['−5','You guessed #y = 5 cos x#. At #x = π/3# its slope is −4.33, but #(2.5 − 5) · 0.5 = −1.25#. At the start the slope is #(5 − 5) cos 0 = 0#, so y never moves. Rule: check #h(y(0))# first.'],
['10','#y = 5 + Ae^{sin x}# with #A = 0#, not 5. Rule: fit A from #y(0) − 5#.']],
()=>near(rk((x,y)=>(y-5)*C(x),0,5,PI),5))]},
{v:[
qq('hweek','Exact method','#y′ + y cot x = cos x#, #y(\\frac{π}{2}) = 0#. y = ?',2,['#\\frac{sin x}{2} − \\frac{1}{2 sin x}#','#(y sin x)′ = sin x cos x#, and #y(π/2) = 0# gives #C = −1/2#.'],[
['#\\frac{sin x}{2}#','At #π/2# this is 1/2, not 0. Rule: fit C.'],
['#−\\frac{cos^2 x}{2}#','That is #y sin x#, not y. At #x = \\frac{π}{6}# it is −0.375, but y is −0.75. Rule: divide by #μ# at the end.'],
['#sin x − \\frac{1}{sin x}#','You took #y sin x = sin^2 x − 1#. But #(sin^2 x)′ = 2 sin x cos x#, twice too big. Rule: #∫ sin x cos x dx = \\frac{sin^2 x}{2}#.']],
()=>near(rk((x,y)=>C(x)-y*C(x)/S(x),PI/2,0,1),S(1)/2-1/(2*S(1)))),
qq('hweek','Exact method','#y′ = \\frac{y}{x} + 1#, #x > 0#, #y(1) = 0#. y = ?',0,['#x ln x#','Standard form #y′ − y/x = 1#, #μ = 1/x#: #(y/x)′ = 1/x#, so #y/x = ln x#.'],[
['#x − 1#','#y′ = 1# but #y/x + 1 = 2 − 1/x#, equal only at #x = 1#. Rule: use the multiplier #1/x#.'],
['#ln x#','That is #y/x#. Test #x = e#: #ln x# has slope #1/e = 0.37#, but #y/x + 1 = 1.37#. Multiply by x. Rule: undo #μ#.'],
['#x ln x + x#','#y(1) = 1#, not 0. Rule: fit C.']],
()=>sol((x,y)=>y/x+1,x=>x*L(x))&&near(1*L(1),0))]},
{v:[
qq('hmist','Double root','#y″ + 2y′ + y = 0#, #y(0) = 1#, #y′(0) = 1#. #y(1)# = ?',0,['#\\frac{3}{e}#','#(r + 1)² = 0#: #y = (A + Bx)e^{−x}#, #A = 1#, #B − A = 1#, so #y = (1 + 2x)e^{−x}#.'],[
['#\\frac{1}{e}#','#y = e^{−x}# has speed −1, not 1. Rule: add #x e^{−x}#.'],
['#\\frac{2}{e}#','You took #B = 1#. #B − A = y′(0)# gives #B = 2#. Rule: product rule at 0.'],
['#3e#','Root sign: #(r + 1)²# gives −1. #e^{+x}# fails: #1 + 2 + 1 = 4#. Rule: put r back.']],
()=>near(rk2((x,y,v)=>-2*v-y,0,1,1,1),3/E(1))),
qq('hmist','Double root','#y″ − 4y′ + 4y = 0#, #y(0) = 0#, #y′(0) = 2#. y = ?',3,['#2x e^{2x}#','#(r − 2)² = 0#: #y = (A + Bx)e^{2x}#; #y(0) = 0# gives #A = 0#, #y′(0) = B = 2#.'],[
['#e^{2x} − e^{−2x}#','−2 is not a root: #(r − 2)²#. #e^{−2x}# gives #16e^{−2x}#. Rule: factor.'],
['#2e^{2x}#','#y(0) = 2#, not 0. Rule: #A = y(0)#.'],
['#x e^{2x}#','Its speed at 0 is 1, not 2. Rule: #B + 2A = y′(0)#.']],
()=>near(rk2((x,y,v)=>4*v-4*y,0,0,2,1),2*E(2)))]},
{v:[
qq('hweek','Resonance','A particular solution of #y″ + y = 2 sin t#?',2,['#−t cos t#','#(−t cos t)″ + (−t cos t) = 2 sin t#.'],[
['#−sin t#','#−sin t# solves the zero equation: the left side is 0, not #2 sin t#. Rule: a resonant guess needs t.'],
['#t cos t#','Sign: left side −2 sin t. Rule: check one derivative.'],
['#t sin t#','That gives 2 cos t. Rule: the guess pairs cos with sin.']],
()=>near(d2(x=>-x*C(x),.8)-.8*C(.8),2*S(.8),1e-3)),
qq('hweek','Resonance','A particular solution of #y″ − y = 2e^{x}#?',1,['#x e^x#','#e^x# solves #y″ − y = 0#, so guess #Axe^x#: #(xe^x)″ − xe^x = 2e^x#, so #A = 1#.'],[
['#e^x#','Left side 0, since #e^x# solves the zero equation. Rule: add x.'],
['#2x e^x#','Twice too big: #4e^x#. Rule: solve #2A = 2#.'],
['#x^2 e^x#','#(x²e^x)″ − x²e^x = (4x + 2)e^x#. Rule: x for a single root.']],
()=>near(d2(x=>x*E(x),.5)-.5*E(.5),2*E(.5),1e-3))]},
{v:[
qq('hweek','System value','#x′ = 2x#, #y′ = x + y#, start (1, 0). #y(1)# = ?',3,['#e^2 − e#','#x = e^{2t}#; #(e^{−t}y)′ = e^{t}#.'],[
['#e^2#','You dropped C: #y(0)# would be 1. Rule: fit #y(0) = 0#.'],
['#e^2 + e#','#y(0) = 2#. Rule: #C = −1# here.'],
['#e^2 − 1#','You subtracted 1, not #e^{t}#. Then #y′ = 2e^{2t}#, but #x + y = 2e^{2t} − 1#. The other part of y is #−e^{t}#. Rule: keep the exponential.']],
()=>near(rk2((t,y,v)=>3*v-2*y,0,0,1,1),E(2)-E(1))),
qq('hweek','System value','#x′ = −x#, #y′ = x − y#, start (1, 0). #y(1)# = ?',1,['#\\frac{1}{e}#','#y = t e^{−t}#, so #y(1) = 1/e#.'],[
['0','y starts at 0 but x feeds it: #y′(0) = 1#. Rule: solve with #x = e^{−t}#.'],
['#\\frac{2}{e}#','#y = (t + 1)e^{−t}# gives #y(0) = 1#, not 0. Rule: #C = y(0)#.'],
['1','1 is #e^t y# at #t = 1#, not y: #y′ + y = e^{−t}# has factor #e^t#, so #(e^t y)′ = 1#. Then divide by #e^t#. Rule: divide at the end.']],
()=>near(rk2((t,y,v)=>-2*v-y,0,0,1,1),1/E(1)))]},
{v:[
qq('hmist','Logistic','#y′ = y(2 − y)#, #y(0) = 1#. Fastest growth is when y = ?',0,['1','#y(2 − y)# peaks halfway.'],[
['2','At #y = 2# the rate is 0. Rule: the peak is midway between the walls.'],
['0','Rate 0 at #y = 0#. Rule: maximize #y(2 − y)#.'],
['#\\frac{1}{2}#','Rate there 0.75, at 1 it is 1. Rule: vertex at #y = 1#.']],
()=>1*(2-1)>.5*1.5&&1*(2-1)>1.5*.5),
qq('hmist','Logistic','#y′ = y(2 − y)#, #y(0) = 1#. Limit as #t → ∞#?',2,['2','It starts at 1 and rises to the constant solution #y = 2#.'],[
['1','The rate at 1 is #1 > 0#, so it moves. Rule: limits solve #h = 0#.'],
['0','0 repels when y is positive. Rule: follow the sign.'],
['∞','Above 2 the rate is negative: it cannot pass. Rule: walls.']],
()=>near(rk((t,y)=>y*(2-y),0,1,10),2))]},
{v:[
qq('hweek','Structure','Dimension of the solution space of #x′ = Ax# for a #3 × 3# A?',1,['3','A start vector has 3 free numbers, one solution each.'],[
['1','One exponential is one solution. A start needs 3 numbers. Rule: dimension = size of the start.'],
['9','9 is the number of entries of A. Rule: count start numbers.'],
['2','2 is for second-order equations. Here there are 3 quantities. Rule: one per quantity.']],
()=>{const s=[1,2,3].map((l,k)=>[0,1,2].map(j=>j===k?E(l):0));return Math.abs(s[0][0]*s[1][1]*s[2][2])>1&&s.length===3}),
qq('hweek','Structure','Dimension of the solution space of #y″ + 7y = 0#?',3,['2','Position and speed: 2 free numbers.'],[
['1','Only one number cannot fit #y(0)# and #y′(0)#. Rule: order = number of start facts.'],
['7','7 is the spring constant. Rule: count derivatives.'],
['0','There are nonzero solutions such as #cos √7 t#. Rule: order 2 means 2.']],
()=>{const w=R(7),y=[t=>C(w*t),t=>S(w*t)],W=y[0](.4)*nd(y[1],.4)-y[1](.4)*nd(y[0],.4);return near(W,w)&&y.length===2})]}]}
});
}
