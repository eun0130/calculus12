/* University prep day 56 (star). Separable equations and ln. */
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

const fam=plot({x:[-2,2],y:[-4.5,4.5],h:140,xt:[-1,1],yt:[-3,3],items:[...[-2,-1,1,2].map(C=>['f',x=>C*E(x*x/2),C>0?'red':'blue']),['f',()=>0,'dim']]});
const absLn=plot({x:[-4,4],y:[-2.5,2],h:130,xt:[-2,2],yt:[-1,1],items:[['f',x=>L(x),'red',.09,4],['f',x=>L(-x),'blue',-4,-.09],['t',2,1.4,'ln x'],['t',-2,1.4,'ln(−x)']]});
const logi=plot({x:[0,8],y:[-.2,6],h:140,xt:[2,4,6],yt:[2,4],items:[['h',4,'dim'],['f',t=>4/(1+3*E(-t)),'red'],['f',t=>4/(1-E(-t)/3),'blue'],['dot',0,1],['dot',0,6]]});
const two=plot({x:[-1,2],y:[-.5,4],h:130,xt:[1],yt:[1],items:[['f',x=>x*x*x,'red',0,2],['f',()=>0,'blue'],['dot',0,0,'(0, 0)']]});
const blow=plot({x:[-2,1],y:[0,8],h:130,xt:[-1,1],yt:[1,4],items:[['f',x=>1/(1-x),'red',-2,.88],['v',1,'dim'],['dot',0,1]]});

LESSON({id:'u56',min:40,
easy:{
goals:[['Sort the letters and integrate both sides',''],['Undo ln with e and find C from a start value',''],['Catch the constant solutions that dividing can lose','']],
idea:[
sc('why','One method, many laws',[say('In Calculus 12 you solved #y′ = ky# by sorting letters and using ln. The same trick solves a whole family of **differential equations**: equations that contain a derivative.'),{uses:[['Cooling','','How fast a hot drink loses heat.',''],['Population','','Growth that slows when space runs out.',''],['Tanks','','Salt leaving a stirred tank.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** An equation is **[[usepde|separable]]** when #\\frac{dy}{dx} = g(x) h(y)#: one x part times one y part. Where #h(y) ≠ 0#, #∫ \\frac{dy}{h(y)} = ∫ g(x) dx + C#.'),p('**Reason.** By the [[chain]] rule, differentiating the left side in x gives #y′/h(y)#, and that equals #g(x)#.'),p('**Tiny check.** #y′ = 2x#: integrating gives #y = x^2 + C#. At #x = 3# its slope is #6 = 2 · 3#.')]),
sc('book2','One full example',[p('**Question.** #y′ = 2xy#, #y(0) = 3#.'),p('**Sort.** #dy/y = 2x dx#.'),p('**Integrate.** #ln|y| = x^2 + C#.'),p('**Undo ln.** #y = Ae^{x^2}#, where A is a new constant.'),p('**Start value.** #3 = Ae^0#, so #A = 3# and #y = 3e^{x^2}#.'),p('**Check.** #y′ = 3e^{x^2} · 2x = 2xy#.')]),
sc('pic','One constant, many curves',[{fig:()=>fam},say('All these curves solve #y′ = xy#. Each value of A is one curve #y = Ae^{x^2/2}#. A start value picks exactly one of them.')]),
sc('lny','Why ln shows up',[{fig:()=>absLn},say('The slope of #ln|y|# is #1/y# on both sides of 0. So #∫ dy/y = ln|y| + C#. The power rule cannot do this: it would give #y^0/0#.')]),
sc('undo','Undoing the ln',[{math:'ln|y| = x + C'},{parts:[['|y| = e^{x+C}','Raise e to both sides: e undoes ln.',''],['= e^C · e^x','Added powers split into a product.',''],['y = Ae^x','#A = ±e^C# swallows the sign and C.','']]},p('Test: #e^{0+1} = 2.72#, but #e^0 + 1 = 2#. The constant multiplies, it does not add.')]),
sc('lost','Solutions that get lost',[say('To sort we **divide** by #h(y)#. That is only allowed when it is not 0.'),p('For #y′ = y − 2# the line #y = 2# has slope 0 and #y − 2 = 0#. So #y = 2# is a **constant solution**. Always solve #h(y) = 0# first.'),p('Check: left side 0, right side #2 − 2 = 0#.')]),
sc('mist','The common mistake',[{vs:[{t:['Wrong',''],l:['ln|y| = x + C','y = e^x + C']},{t:['Right',''],l:['ln|y| = x + C','y = Ae^x']}]},say('Test the wrong one in #y′ = y# with #C = 5#: slope at 0 is 1, but y is 6.')]),
sc('one','Say it in one sentence',[say('Move every y to the dy side and every x to the dx side, integrate both, undo ln with e, then use the start value.'),p('Before dividing, note where the divided part is 0.')]),
sc('map','Look back',[{map:[['usepde','Today: separable equations',''],['sepvar','Sorting letters from Calculus 12',''],['dln','Slope of ln, a weak spot',''],['loglaw','Log laws',''],['enum','The number e',''],['chain','Why the method is allowed','']]}])],
steps:[
sc('s1','Find A from a start value',[walk('y′ = 2y, y(0) = 5',[['\\frac{dy}{y} = 2 dx','Sort: all y on the left, so each side can be integrated.'],['ln|y| = 2x + C','The left side gives ln because it is #1/y#.'],['y = Ae^{2x}','e undoes ln, and the added C becomes a factor.'],['A = 5, y = 5e^{2x}','At #x = 0# the power is #e^0 = 1#, so A is the start value.'],['y′ = 10e^{2x} = 2y','Check by differentiating, so we know it is right.']])]),
sc('s2','A square root answer',[walk('\\frac{dy}{dx} = \\frac{x}{y}, y(0) = 3',[['y dy = x dx','Multiply by y dx so each side has one letter.'],['\\frac{y^2}{2} = \\frac{x^2}{2} + C','Power rule backwards on both sides, so no ln appears.'],['y^2 = x^2 + 9','Double, then at #x = 0# the value 3 gives 9.'],['y = \\sqrt{x^2 + 9}','Take the plus root because y starts at +3.'],['y(4) = 5','#16 + 9 = 25#, and the root of 25 is 5.']])]),
sc('s3','Extra: x-squared in the rate',[walk('y′ = 3x^2 y, y(0) = 2',[['\\frac{dy}{y} = 3x^2 dx','Sort: divide by y, which keeps #y = 0# as a side note.'],['ln|y| = x^3 + C','Power rule backwards: the slope of #x^3# is #3x^2#.'],['y = Ae^{x^3}','Undo ln so y stands alone.'],['y = 2e^{x^3}','The start value gives #A = 2# since #e^0 = 1#.'],['y(1) = 2e ≈ 5.44','Put in #x = 1# to use the answer.']])]),
sc('s4','Extra: shifted by a number',[walk('y′ = 2(y − 5), y(0) = 8',[['\\frac{dy}{y − 5} = 2 dx','Divide by the whole bracket, since that is the y part.'],['ln|y − 5| = 2x + C','The inside #y − 5# has slope 1, so ln still works.'],['y − 5 = Ae^{2x}','e undoes ln for the whole bracket.'],['A = 3','At #x = 0# the bracket is #8 − 5 = 3#.'],['y = 5 + 3e^{2x}','Move 5 back. The line #y = 5# is the constant solution.']])])],
drill:[
D('y′ = 4y, y(0) = 3, y(1) = ?','Sort, integrate, undo ln.',[['ln|y| = 4x + C','From #dy/y = 4 dx#, integrate both sides.'],['y = 3e^{4x}','Undo ln; the start value is the factor.'],['y(1) = 3e^4','Put #x = 1# into the power, giving about 164.']],
 H('#y′ = ky# means the rate is k times the amount. Its solution is #y = A e^{kx}#, where A is the value at #x = 0#.','y′ = 2y, y(0) = 7',[['y = 7e^{2x}','#k = 2# goes in the power and 7 is the start.']],'For #y′ = 5y# with #y(0) = 2#, what is y?','y = ?',['2e^{5x}','e^{5x} + 2','5e^{2x}'],'At 0 it is 2 and its slope #10e^{5x}# equals #5y#. #e^{5x} + 2# starts at 3; #5e^{2x}# starts at 5. Rule: #y = y(0) e^{kx}#.'),()=>near(rk((x,y)=>4*y,0,3,1),3*E(4))),
D('y′ = \\frac{y}{x^2}, y(1) = 1, y(2) = ?','Sort: #dy/y = x^{−2} dx#.',[['ln|y| = −\\frac{1}{x} + C','Power rule: #x^{−2}# integrates to #−x^{−1}#.'],['0 = −1 + C, C = 1','At #x = 1#, #y = 1# and #ln 1 = 0#.'],['y(2) = e^{1/2}','At #x = 2# the power is #−1/2 + 1 = 1/2#.']],
 H('A negative power is integrated by the power rule: add 1 to the power and divide by it.','∫ x^{−2} dx',[['\\frac{x^{−1}}{−1} = −\\frac{1}{x}','#−2 + 1 = −1#, then divide by −1.']],'What is #∫ x^{−3} dx#, plus C?','∫ x^{−3} dx',['−\\frac{1}{2x^2}','\\frac{1}{2x^2}','ln|x^3|'],'#x^{−2}/(−2)# has slope #x^{−3}#. The plus version has slope #−x^{−3}#; ln is only for the power −1. Rule: add 1, then divide.'),()=>near(rk((x,y)=>y/(x*x),1,1,2),R(E(1)))),
D('y′ = \\frac{2x}{y}, y(0) = 1, y(2) = ?','Sort: #y dy = 2x dx#.',[['\\frac{y^2}{2} = x^2 + C','Integrate y and #2x# with the power rule.'],['y^2 = 2x^2 + 1','Double, then #y(0) = 1# gives the constant 1.'],['y(2) = \\sqrt{9} = 3','#2 · 4 + 1 = 9#, take the plus root.']],
 H('When y sits under the fraction bar, multiply it to the dy side. Then #∫ y dy = y²/2#.','y′ = \\frac{1}{y}',[['y^2 = 2x + C','#y dy = dx# gives #y²/2 = x + C#.']],'For #y′ = 4/y# with #y(0) = 3#, what is #y²#?','y^2 = ?',['8x + 9','4x + 9','8x + 3'],'#y²/2 = 4x + C#, so #y² = 8x + 9#; its slope #2yy′ = 8#. #4x + 9# does not double 4, #8x + 3# forgets to square 3. Rule: double, then fit #y(0)²#.'),()=>near(rk((x,y)=>2*x/y,0,1,2),3)),
D('y′ = y^2, y(0) = \\frac{1}{4}, y(2) = ?','The integral of #y^{−2}# is a power, not ln.',[['y^{−2} dy = dx','Divide by #y^2#, the y part.'],['−\\frac{1}{y} = x − 4','Power rule, then #y(0) = 1/4# gives #C = −4#.'],['y(2) = \\frac{1}{2}','#−1/y = −2#, so y is one half.']],
 H('Only #1/y# to the first power gives ln. #1/y²# is #y^{−2}#, and the power rule gives #−1/y#.','∫ y^{−2} dy',[['−\\frac{1}{y}','Add 1 to −2 and divide by −1.']],'For #y′ = y²# with #y(0) = 1#, which line is right?','y = ?',['\\frac{1}{1 − x}','e^x','\\frac{1}{1 + x}'],'Slope of #1/(1 − x)# is #1/(1 − x)² = y²#. #e^x# has slope y, not #y²#; #1/(1 + x)# has slope #−y²#. Rule: #∫ y^{−2} dy = −1/y#.'),()=>near(rk((x,y)=>y*y,0,.25,2),.5)),
D('y′ = x(y − 1), y(0) = 3, y(2) = ?','Treat #y − 1# as one block.',[['ln|y − 1| = \\frac{x^2}{2} + C','Divide by #y − 1#; x integrates to #x^2/2#.'],['y − 1 = 2e^{x^2/2}','At #x = 0# the block is #3 − 1 = 2#.'],['y(2) = 1 + 2e^2','#x = 2# gives the power 2, then add 1 back.']],
 H('For a rate like #x(y − a)#, the block #y − a# behaves like a plain y. At #x = 0# the factor is #y(0) − a#.','y′ = y − 1, y(0) = 3',[['y = 1 + 2e^x','The block #y − 1# starts at 2.']],'For #y′ = y − 4# with #y(0) = 10#, what is y?','y = ?',['4 + 6e^x','4 + 10e^x','10e^x − 4'],'At 0: #4 + 6 = 10# and #y′ = 6e^x = y − 4#. #4 + 10e^x# starts at 14; #10e^x − 4# has slope #y + 4#. Rule: factor = #y(0) − a#.'),()=>near(rk((x,y)=>x*(y-1),0,3,2),1+2*E(2),1e-3))],
memo:{t:['Separable equations',''],cards:[['#y′ = g(x) h(y)#',['sort, then integrate both sides','']],['#∫ \\frac{dy}{y}#','#ln|y| + C#'],['#ln|y| = F(x) + C#','#y = Ae^{F(x)}#'],['#h(y) = 0#',['gives constant solutions','']]]},
mix:[
{v:[
qq('s1','Sort and solve','Solve #y′ = 2xy# with #y(0) = 5#.',0,['#5e^{x^2}#','#ln|y| = x^2 + C#, so #y = Ae^{x^2}# and #y(0) = A = 5#.'],[
['#5e^{2x}#','You integrated #2x# as #2x#. At #x = 0# this has slope 10, but #2xy = 0#. The integral of #2x# is #x²#. Rule: integrate the x side with the power rule.'],
['#e^{x^2} + 5#','You added C after undoing ln. At #x = 0# this is 6, not 5: #e^0 + 5 = 6#. Rule: the constant becomes a factor, #y = Ae^{x²}#.'],
['#5e^{x}#','You wrote #∫2x dx = x#. Its slope at #x = 1# is #5e = 13.6#, but #2xy = 2 · 5e = 27.2#. Rule: check by differentiating.']],
()=>sol((x,y)=>2*x*y,x=>5*E(x*x))&&near(5*E(0),5),'y = 5e^{x^2}',[['\\frac{dy}{y} = 2x dx','Sort, so each side has one letter.'],['ln|y| = x^2 + C','Integrate: the slope of #x²# is #2x#.'],['y = 5e^{x^2}','Undo ln and use #y(0) = 5#.']]),
qq('s3','Sort and solve','#y′ = 3x^2 y# and #y(0) = 4#. Find #y(1)#.',2,['#4e#','#y = 4e^{x^3}#, and at #x = 1# the power is 1: #4e# ≈ 10.87.'],[
['#4e^3#','You used #e^{3x²}# without integrating. #3x²# integrates to #x³#, which is 1 at #x = 1#, not 3. Check #4e³# ≈ 80, far above #4e#. Rule: integrate before using e.'],
['#e + 3#','You wrote #y = e^{x³} + 3# to make #y(0) = 4#. At #x = 0# its slope is 0 but at #x = 1# slope #3e#, while #3x²y = 3(e + 3)#. Rule: C multiplies, #y = Ae^{x³}#.'],
['4','You put #x = 0# instead of 1. The slope #3x²y# is positive for #x > 0#, so y must rise above 4, e.g. #y(1) = 4e#. Rule: substitute the asked x.']],
()=>near(rk((x,y)=>3*x*x*y,0,4,1),4*E(1)),'y(1) = 4e',[['ln|y| = x^3 + C','Sort by dividing by y, then integrate.'],['y = 4e^{x^3}','Undo ln and fit #y(0) = 4#.'],['y(1) = 4e','Put #x = 1#, so the power is 1.']])],
help:[H('Solve #y′ = g(x) y# by sorting: #dy/y = g(x) dx#. Then #y = A e^{G(x)}# where G is an antiderivative of g and A fits the start value.','y′ = 2xy, y(0) = 1',[['y = e^{x^2}','#x²# is the antiderivative of #2x# and #A = 1#.']],'For #y′ = y# with #y(0) = 8#, what is y?','y = ?',['8e^x','e^x + 8','e^{8x}'],'#8e^x# has slope #8e^x = y# and starts at 8. #e^x + 8# starts at 9; #e^{8x}# starts at 1. Rule: #y = y(0) e^x#.')]},
{v:[
qq('lost','Constant solutions','Which constant functions solve #y′ = y(y − 3)#?',1,['#y = 0, y = 3#','A constant has slope 0, so #y(y − 3) = 0#: #y = 0# or #y = 3#.'],[
['#y = 3# only','You divided by y and lost #y = 0#. Test #y = 0#: slope 0 and #0 · (−3) = 0#, so it works. Rule: every factor of #h(y)# gives a solution.'],
['#y = 0# only','You missed the second factor. Test #y = 3#: #3 · (3 − 3) = 0# and the slope of 3 is 0. Rule: set each factor to 0.'],
['#y = \\frac{3}{2}#','You took the middle of 0 and 3. There #y(y − 3) = 1.5 · (−1.5) = −2.25#, but a constant has slope 0. Rule: solve #h(y) = 0#.']],
()=>[0,3].every(c=>c*(c-3)===0)&&1.5*(1.5-3)!==0,'y(y − 3) = 0',[['y′ = 0','A constant function never changes.'],['y(y − 3) = 0','So the right side must be 0 too.'],['y = 0, 3','Each factor gives one line.']]),
qq('lost','Constant solutions','Which constant function solves #y′ = x(y − 2)#?',3,['#y = 2#','Then #y − 2 = 0#, so the right side is 0 for every x, matching slope 0.'],[
['#y = 0#','You guessed 0. Test #y = 0#: the right side is #x(−2) = −2x#, which is −2 at #x = 1#, but the slope of 0 is 0. Rule: solve #h(y) = 0#.'],
['#x = 0#','#x = 0# is not a function y of x. It makes the slope 0 only at one point. Test #x = 1#, #y = 5#: slope 3, not 0. Rule: set the y part to 0.'],
['#y = −2#','You flipped the sign. Test #y = −2#: #x(−2 − 2) = −4x#, which is −4 at #x = 1#, not 0. Rule: #y − 2 = 0# gives #y = 2#.']],
()=>[1,2,3].every(x=>x*(2-2)===0)&&1*(-2-2)!==0,'y − 2 = 0',[['y′ = 0','Constant functions have zero slope.'],['x(y − 2) = 0','This must hold for every x.'],['y = 2','So the y factor must be 0.']])],
help:[H('A constant solution is a horizontal line #y = c#. Its slope is 0, so c must make the y part #h(c)# equal to 0.','y′ = y − 6',[['y = 6','#6 − 6 = 0# matches slope 0.']],'Constant solution of #y′ = y + 1#?','y = ?',['−1','1','0'],'#−1 + 1 = 0#, the slope of a constant. #y = 1# gives 2, #y = 0# gives 1. Rule: solve #h(y) = 0#.')]}],
test:[
{v:[
qq('book1','Spot separable','Which equation is separable?',2,['#y′ = xy + x#','It factors as #x(y + 1)#: an x part times a y part.'],[
['#y′ = x + y#','A sum cannot be split. At (1,1) it is 2, and a product #g(x)h(y)# would need #F(1,1)F(2,2) = F(1,2)F(2,1)#: 8 versus 9. Rule: separable means a product.'],
['#y′ = xy + 1#','The +1 blocks factoring. #F(1,1)F(2,2) = 2 · 5 = 10#, but #F(1,2)F(2,1) = 3 · 3 = 9#. Rule: it must be #g(x)# times #h(y)#.'],
['#y′ = sin(xy)#','x and y are locked inside one sine. #F(1,1)F(2,2)# is not #F(1,2)F(2,1)#: −0.64 versus 0.83. Rule: a product of one x part and one y part.']],
()=>{const s=F=>near(F(1,1)*F(2,2),F(1,2)*F(2,1));return s((x,y)=>x*y+x)&&!s((x,y)=>x+y)&&!s((x,y)=>x*y+1)&&!s((x,y)=>Math.sin(x*y))}),
qq('book1','Spot separable','Which equation is separable?',0,['#y′ = e^{x + y}#','#e^{x + y} = e^x e^y#: an x part times a y part. At (1, 1) both sides are #e^2 = 7.39#.'],[
['#y′ = ln(x + y)#','ln of a sum does not split. #F(1,1)F(2,2) = ln 2 · ln 4 = 0.96#, but #F(1,2)F(2,1) = (ln 3)² = 1.21#. Rule: check for a product.'],
['#y′ = x^2 + y^2#','A sum of squares has no product form. #F(1,1)F(2,2) = 16#, but #F(1,2)F(2,1) = 25#. Rule: separable means #g(x)h(y)#.'],
['#y′ = e^{xy}#','The power xy does not split. #F(1,1)F(2,2) = e^5 = 148#, but #F(1,2)F(2,1) = e^4 = 55#. Rule: only added powers split.']],
()=>{const s=F=>near(F(1,1)*F(2,2),F(1,2)*F(2,1));return s((x,y)=>E(x+y))&&!s((x,y)=>L(x+y))&&!s((x,y)=>x*x+y*y)&&!s((x,y)=>E(x*y))})]},
{v:[
qq('s2','Root solutions','#y′ = \\frac{x}{y}#, #y(0) = 4#. Find #y(3)#.',1,['5','#y^2 = x^2 + 16#, and #9 + 16 = 25#.'],[
['7','You added: #y = x + 4#. At #x = 3# its slope is 1, but #x/y = 3/7#. Rule: integrate both sides, #y²/2 = x²/2 + C#.'],
['#\\sqrt{13}#','You used #C = 4# in #y² = x² + C#. At #x = 0# that gives #y = 2#, not 4: the constant is #4² = 16#. Rule: C must fit #y(0)²#.'],
['25','You stopped at #y²#. If #y = 25#, then #y² = 625#, not #9 + 16 = 25#. Take the root: #√25 = 5#. Rule: solve for y, not #y²#.']],
()=>near(rk((x,y)=>x/y,0,4,3),5)),
qq('s2','Root solutions','#y′ = −\\frac{x}{y}#, #y(0) = 10#. Find #y(6)#.',3,['8','#y^2 = 100 − x^2#, and #100 − 36 = 64#.'],[
['4','You subtracted #10 − 6#. The slope #−x/y# starts at 0, so it is not a slope −1 line. #y² + x² = 100#: #16 + 36 = 52#, not 100. Rule: integrate #y dy = −x dx#.'],
['64','You stopped at #y²#. If #y = 64#, then #y² = 4096#, not #100 − 36 = 64#. y is the root, 8. Rule: solve for y, not #y²#.'],
['#\\sqrt{136}#','You dropped the minus sign: #y² = 100 + 36#. A negative slope must make y fall below 10, but #√136 = 11.7#. Rule: keep the sign when integrating.']],
()=>near(rk((x,y)=>-x/y,0,10,6),8))]},
{v:[
qq('s1','Exponential','#y′ = −2y#, #y(0) = 7#. Find #y(1)#.',3,['#7e^{−2}#','#y = 7e^{−2x}#, at #x = 1# about 0.95.'],[
['#7e^{2}#','You lost the minus sign. #y = 7e^{2x}# has slope +14 at 0, but #−2 · 7 = −14#. Rule: k keeps its sign in #e^{kx}#.'],
['#e^{−2} + 6#','You added C to make #y(0) = 7#. At 0 its slope is −2, not −14. Rule: the constant multiplies.'],
['5','You did #7 − 2#, a straight line. The rate #−2y# changes as y shrinks: at #y = 5# it is −10, not −2. Rule: #y′ = ky# gives #y = Ae^{kx}#.']],
()=>near(rk((x,y)=>-2*y,0,7,1),7*E(-2))),
qq('s1','Exponential','#y′ = \\frac{y}{2}#, #y(0) = 6#. Find #y(2)#.',0,['#6e#','#y = 6e^{x/2}#, and at #x = 2# the power is 1.'],[
['#6e^4#','You used #k = 2# in place of 1/2. Then #y′# at 0 is 12, but #y/2 = 3#. Rule: k is what multiplies y.'],
['#6e^2#','You used #k = 1#. That slope at 0 is 6, but #y/2 = 3#. Rule: #y′ = ky# gives #e^{kx}# with #k = 1/2#.'],
['12','You kept the slope 3 for 2 steps: #6 + 6#. The slope grows with y: at #y = 12# it is 6. Rule: solve with e, not a straight line.']],
()=>near(rk((x,y)=>y/2,0,6,2),6*E(1)))]},
{v:[
qq('undo','Undo ln','#ln|y| = x^2 + C# and #y(0) = 3#. Which is y?',2,['#3e^{x^2}#','#|y| = e^C e^{x^2}#, so #y = Ae^{x^2}# with #A = 3#.'],[
['#e^{x^2} + 3#','You added C outside. At #x = 0# this is #1 + 3 = 4#, not 3. Rule: C becomes a factor after e.'],
['#e^{x^2 + 3}#','You put 3 in the power as C. At #x = 0# it is #e^3 = 20#, not 3: C is ln 3. Rule: #y(0)# is the factor A.'],
['#x^2 + ln 3#','You did not undo the ln. That is ln y, not y: at 0 it gives 1.1, not 3. Rule: raise e to both sides.']],
()=>near(3*E(0),3)&&[0,.5,1].every(x=>near(L(3*E(x*x))-x*x,L(3)))),
qq('undo','Undo ln','#ln|y| = 2x + C# and #y(0) = −5#. Which is y?',1,['#−5e^{2x}#','#y = Ae^{2x}#, and A may be negative: #A = −5#.'],[
['#5e^{2x}#','You kept only the positive sign. At #x = 0# this is +5, but #y(0) = −5#. Rule: #A = ±e^C# can be negative.'],
['#e^{2x} − 6#','You added a constant. #y(0) = −5# works, but #ln|y| − 2x# must stay fixed: it is #ln 5 = 1.61# at 0 and #ln 1.39 − 2 = −1.67# at 1. Rule: the constant multiplies.'],
['#−e^{2x + 5}#','You used #C = 5#. At #x = 0# it is #−e^5 = −148#, not −5. Rule: the factor A equals #y(0)#.']],
()=>near(-5*E(0),-5)&&[0,.5,1].every(x=>near(L(Math.abs(-5*E(2*x)))-2*x,L(5))))]}]},

hard:{
goals:[['State when the method is valid and why it works',''],['Know when a solution is unique and how far it lives',''],['Solve the logistic equation with partial fractions','']],
idea:[
sc('hthm','Exact statement',[say('Let g be continuous on an interval I and h continuous and nonzero on an interval J. If #G′ = g# and #H′ = 1/h#, a function y with values in J solves #y′ = g(x)h(y)# exactly when #H(y(x)) = G(x) + C#.','Theorem'),p('**Proof.** Differentiate #H(y(x))# with the chain rule: #H′(y) y′ = y′/h(y)#. It equals #g = G′# exactly when #H(y) − G# is constant.')],{easy:'book1'}),
sc('hexist','Uniqueness can fail',[{fig:()=>two},say('For #y′ = 3y^{2/3}#, #y(0) = 0#, both #y = 0# and #y = x^3# work. **Picard:** if F and #∂F/∂y# are continuous near the start point, there is exactly one solution.')],{easy:'lost'}),
sc('hcross','What uniqueness gives',[p('When Picard holds, two solution curves never cross or touch.'),p('So a constant solution is a wall. With #y′ = y(y − 3)# and #y(0) = 1#, the curve stays between 0 and 3 for all time.'),p('This is why the sign of #y − a# never flips along one solution, and why A in #y − a = Ae^{kx}# has one sign.')],{easy:'lost'}),
sc('hint','How long does it live?',[{fig:()=>blow},say('The **interval of validity** is the largest interval around the start where the solution exists. #y′ = y^2#, #y(0) = 1# gives #y = 1/(1 − x)#, only for #x < 1#.')],{easy:'pic'}),
sc('hlog','The logistic curve',[{fig:()=>logi},say('#y′ = y(4 − y)/4# grows fast when y is small and stops at 4. Above 4 the slope is negative, so curves fall back to 4.')],{easy:'why'})],
steps:[
sc('hs1','Logistic by partial fractions',[walk('y′ = y(1 − y), y(0) = \\frac{1}{3}',[['(\\frac{1}{y} + \\frac{1}{1 − y}) dy = dt','[[upfrac|Partial fractions]] split #1/(y(1 − y))# into two easy logs.'],['ln y − ln(1 − y) = t + C','The second has inside slope −1, so it gets a minus.'],['\\frac{y}{1 − y} = Ae^t, A = \\frac{1}{2}','Combine logs, undo with e, then use #y(0)#.'],['y = \\frac{1}{1 + 2e^{−t}}','Solve for y; it tends to 1 as t grows.']])]),
sc('hs2','An implicit solution',[walk('y′ = \\frac{2x}{3y^2 + 1}, y(0) = 1',[['(3y^2 + 1) dy = 2x dx','Sort so each side is one letter.'],['y^3 + y = x^2 + C','Integrate both sides with the power rule.'],['C = 2','At #x = 0#, #y = 1#: #1 + 1 = 2#.'],['y^3 + y = x^2 + 2','No neat formula for y, and that is allowed.']])]),
sc('hs3','Where it blows up',[walk('y′ = 1 + y^2, y(0) = 0',[['\\frac{dy}{1 + y^2} = dx','The y part is never 0, so no solutions are lost.'],['arctan y = x + C','The slope of arctan y is this fraction.'],['y = tan x','#C = 0# since #tan 0 = 0#.'],['−\\frac{π}{2} < x < \\frac{π}{2}','Tan goes to infinity at both ends.']])])],
drill:[
D('y′ = y(1 − y), y(0) = \\frac{1}{3}, y(ln 2) = ?','Use #y/(1 − y) = Ae^t#.',[['\\frac{y}{1 − y} = \\frac{1}{2} e^t','A is the start ratio (1/3)/(2/3).'],['= \\frac{1}{2} · 2 = 1','e to the ln 2 is 2.'],['y = \\frac{1}{2}','A ratio of 1 means y equals #1 − y#.']],
 H('For #y′ = y(1 − y)#, the odds #y/(1 − y)# grow like #e^t#.','\\frac{y}{1 − y} = e^t',[['y = \\frac{1}{2}','At #t = 0# the odds are 1.']],'Odds #y/(1 − y)# equal 3. What is y?','y = ?',['\\frac{3}{4}','3','\\frac{1}{3}'],'#0.75/0.25 = 3#. #y = 3# gives odds −1.5, #y = 1/3# gives odds 0.5. Rule: #y = odds/(1 + odds)#.'),()=>near(rk((x,y)=>y*(1-y),0,1/3,L(2)),.5)),
D('y′ = −\\frac{x}{y}, y(0) = 5, y(3) = ?','The curves are circles.',[['y dy = −x dx','Sort both letters.'],['x^2 + y^2 = 25','Integrate, double, fit (0, 5).'],['y(3) = 4','#25 − 9 = 16#, plus root as y starts positive.']],
 H('#y′ = −x/y# is solved by circles #x² + y² = r²#, with r fixed by a point.','y(0) = 2',[['x^2 + y^2 = 4','The radius is 2.']],'Circle through (0, 13). y at #x = 5#?','y = ?',['12','8','\\sqrt{194}'],'#25 + 144 = 169#. 8 is #13 − 5#, not a circle; 194 adds instead of subtracting. Rule: #y = √(r² − x²)#.'),()=>near(rk((x,y)=>-x/y,0,5,3),4)),
D('y′ = y ln y, y(0) = e, y(1) = ?','Sort: #dy/(y ln y)# and put #u = ln y#.',[['u = ln y, u′ = u','#du = dy/y#, so the equation becomes #u′ = u#.'],['u = e^x','#u(0) = ln e = 1#.'],['y(1) = e^{e}','#y = e^u# and #u(1) = e#.']],
 H('A log of y can be the new unknown #u = ln y#. Its slope is #u′ = y′/y#.','y′ = y ln y',[['u′ = u','Divide the equation by y.']],'With #u = ln y# and #u = 2#, what is y?','y = ?',['e^2','ln 2','2e'],'#ln(e²) = 2#. ln(ln 2) is negative, and #ln(2e) = 1.69#. Rule: #y = e^u#.'),()=>near(rk((x,y)=>y*L(y),0,E(1),1),E(E(1)),1e-3)),
D('y′ = e^{x − y}, y(0) = 0, y(1) = ?','#e^{x − y} = e^x e^{−y}#.',[['e^y dy = e^x dx','Multiply by #e^y# to sort.'],['e^y = e^x + 0','At (0, 0) both sides are 1.'],['y = x, y(1) = 1','So this solution is a straight line.']],
 H('Split a power of a difference into a product before sorting: #e^{x − y} = e^x · e^{−y}#.','y′ = e^{−y}',[['e^y = x + C','Multiply by #e^y#, then integrate.']],'For #y′ = e^{−y}#, #y(0) = 0#, what is y?','y = ?',['ln(x + 1)','e^{−x}','ln x + 1'],'#e^y = x + 1# at (0,0). #e^{−x}# starts at 1; #ln x + 1# does not exist at 0. Rule: integrate, then take ln of all of it.'),()=>near(rk((x,y)=>E(x-y),0,0,1),1))],
teach:[
['When may we separate variables?','','The right side must be a product #g(x)h(y)#. Where #h(y)# is not 0 we divide and integrate both sides; this is the chain rule run backwards. The zeros of h give constant solutions that must be listed separately. Example: #y′ = y − 2# has #y = 2 + Ae^x#, and #A = 0# covers #y = 2#.',''],
['Why does #dy/dx# split into dy and dx?','','It is shorthand. The honest statement is that #y′/h(y) = g(x)#. The left side is the derivative of #H(y(x))# by the chain rule, so integrating both sides in x gives #H(y) = G(x) + C#. The dy and dx notation just keeps track of this.',''],
['When is a solution unique?','','Picard: if #F(x, y)# and its partial derivative in y are continuous near the start, exactly one solution passes through it. It fails for #y′ = 3y^{2/3}# at #y = 0#, where the partial derivative #2y^{−1/3}# blows up, so both #y = 0# and #y = x³# work.',''],
['What is the interval of validity?','','The largest interval containing the start point on which the solution is defined and differentiable. #y′ = y²#, #y(0) = 1# gives #1/(1 − x)#, valid for #x < 1# only. The formula on #x > 1# is a different curve that the start point never reaches.',''],
['Explain the logistic equation.','','#y′ = ky(1 − y/M)#: growth is proportional to the amount and to the room left. Partial fractions give #y = M/(1 + Be^{−kt})#. It has constant solutions 0 and M, and every positive start tends to M. Growth is fastest at #y = M/2#, where #y(1 − y/M)# peaks.','']],
mix:[
{v:[
qq('hlog','Long run','#y′ = y(4 − y)#, #y(0) = 1#. What is #\\lim_{t→∞} y#?',1,['4','y starts between 0 and 4, so it rises and levels off at the constant solution 4.'],[
['0','0 is a constant solution but it repels: at #y = 1# the slope is #1 · 3 = 3 > 0#, so y moves away from 0. Rule: follow the sign of #h(y)#.'],
['2','At #y = 2# the slope is 4, the fastest growth, not 0. It passes through. Rule: a limit must be a zero of #h(y)#.'],
['∞','You assumed exponential growth. At #y = 5# the slope is #5 · (−1) = −5#, so y cannot pass 4. Rule: the factor #4 − y# brakes growth.']],
()=>near(rk((t,y)=>y*(4-y),0,1,10),4),'\\lim y = 4',[['y(4 − y) > 0','Between 0 and 4 the slope is positive.'],['y ≠ 4','Uniqueness: it cannot cross the constant solution.'],['\\lim y = 4','A rising bounded curve must level at a zero of h.']]),
qq('hlog','Long run','#y′ = 2y(1 − \\frac{y}{10})#, #y(0) = 15#. What is #\\lim_{t→∞} y#?',3,['10','Above 10 the factor 1 − y/10 is negative, so y falls to 10.'],[
['0','At #y = 15# the slope is #30 · (−0.5) = −15#, but at #y = 5# it is +5, so y cannot sink to 0. Rule: it stops at the first zero of h.'],
['2','2 is the rate constant k, not a level. At #y = 2# the slope is #2 · 2 · 0.8 = 3.2#, not 0. Rule: limits solve #h(y) = 0#.'],
['5','5 is the fastest-growth level M/2, where the slope is 5. It is not an equilibrium. Rule: equilibria are #y = 0# and #y = M#.']],
()=>near(rk((t,y)=>2*y*(1-y/10),0,15,12),10),'\\lim y = 10',[['1 − 1.5 < 0','At #y = 15# the slope is negative.'],['y ≠ 10','The curve cannot cross #y = 10#.'],['\\lim y = 10','It falls and levels at 10.']])],
help:[H('A limit of an autonomous equation #y′ = h(y)# is a zero of h. The sign of h tells which way y moves.','y′ = 3 − y, y(0) = 0',[['y → 3','#y′ > 0# below 3.']],'Limit for #y′ = 5 − y# with #y(0) = 9#?','\\lim y = ?',['5','9','0'],'At 9 the slope is −4, so y falls to 5 where the slope is 0. At 9 it is not at rest; 0 has slope 5. Rule: limits are zeros of h.')]},
{v:[
qq('hint','Interval','#y′ = y^2#, #y(0) = \\frac{1}{3}#. Largest interval of validity?',0,['#x < 3#','#y = 1/(3 − x)#, which exists up to #x = 3#.'],[
['all real x','You read the formula as fine everywhere. At #x = 3# it divides by 0: #1/(3 − 3)#. Rule: the interval stops at a blow-up.'],
['#x < \\frac{1}{3}#','You used #y(0)# as the blow-up point. At #x = 1# the formula gives 1/2, perfectly fine. Rule: find where the bottom is 0.'],
['#x > 3#','That side does not contain #x = 0#, where the start value sits. #y(0) = 1/3# has #x = 0 < 3#. Rule: keep the piece with the start point.']],
()=>near(rk((x,y)=>y*y,0,1/3,2),1)&&near(1/(3-2),1),'y = \\frac{1}{3 − x}',[['−\\frac{1}{y} = x − 3','Sort, integrate, fit #y(0)#.'],['y = \\frac{1}{3 − x}','Solve for y.'],['x < 3','Stop where the bottom becomes 0.']]),
qq('hint','Interval','#y′ = −\\frac{x}{y}#, #y(0) = 2#. Largest interval of validity?',2,['#−2 < x < 2#','#y = \\sqrt{4 − x^2}#; at #x = ±2#, #y = 0# and the slope is not defined.'],[
['all real x','At #x = 3# the root is #√(−5)#, not a real number. The curve is only half a circle. Rule: the root needs #4 − x² > 0#.'],
['#x < 2#','The left end also matters: at #x = −3#, #4 − 9 < 0#. Rule: check both sides of the start.'],
['#−4 < x < 4#','You used the radius squared. At #x = 3#, #4 − 9 = −5# has no real root. Rule: the radius is 2, the root of 4.']],
()=>near(rk((x,y)=>-x/y,0,2,1.9),R(4-3.61),1e-3)&&4-9<0,'y = \\sqrt{4 − x^2}',[['x^2 + y^2 = 4','Sort and integrate.'],['y = \\sqrt{4 − x^2}','y starts positive.'],['−2 < x < 2','y must stay above 0 for the slope to exist.']])],
help:[H('The solution stops where the formula blows up or where the equation itself breaks down, going out from the start point.','y = \\frac{1}{1 − x}',[['x < 1','It blows up at 1.']],'#y = 1/(5 − x)# with start at #x = 0#. Interval?','x = ?',['x < 5','x > 5','x ≠ 5'],'The start #x = 0# is left of 5. #x > 5# misses it, and #x ≠ 5# joins two pieces. Rule: one interval around the start.')]},
{v:[
qq('hexist','Uniqueness','Which problem has more than one solution?',3,['#y′ = 3y^{2/3}, y(0) = 0#','Both #y = 0# and #y = x³# solve it: #∂F/∂y# is infinite at #y = 0#.'],[
['#y′ = y, y(0) = 0#','#F = y# has #∂F/∂y = 1#, continuous, so only #y = 0#. #y = Ae^x# forces #A = 0#. Rule: Picard gives uniqueness.'],
['#y′ = y^2, y(0) = 0#','#F = y²# has #∂F/∂y = 2y#, continuous, so only #y = 0#: #1/(C − x)# never equals 0. Rule: smooth F means one solution.'],
['#y′ = 3y^{2/3}, y(0) = 1#','Away from #y = 0# the partial derivative #2y^{−1/3}# is finite, at #y = 1# it is 2. One solution near the start. Rule: check #∂F/∂y# at the start.']],
()=>sol((x,y)=>3*Math.cbrt(y*y),x=>x*x*x)&&sol((x,y)=>3*Math.cbrt(y*y),()=>0),'y = 0 \\t{ and } y = x^3',[['\\frac{∂F}{∂y} = 2y^{−1/3}','This blows up at #y = 0#, so uniqueness is not promised there.'],['y = 0 \\t{ works}','Slope 0 equals 3 times 0.'],['y = x^3 \\t{ works}','Its slope #3x²# equals 3 times #x²#.']]),
qq('hexist','Uniqueness','For #x >= 0#, how many solutions has #y′ = 2\\sqrt{y}#, #y(0) = 0#?',1,['infinitely many','Stay at 0 until any time c, then follow #(x − c)²#.'],[
['exactly one','You found #y = 0# only. But #y = x²# also works: its slope #2x# equals #2√(x²)#. Rule: at #y = 0# Picard fails here.'],
['exactly two','#y = 0# and #x²# are two, but #(x − 1)²# after #x = 1# (0 before) also works: at #x = 2# slope #2 = 2√1#. Rule: the wait time is free.'],
['none','#y = 0# works: slope #0 = 2√0#. So at least one exists. Rule: continuity of F gives existence.']],
()=>[0,.5,1].every(c=>sol((x,y)=>2*R(y),x=>x>c?(x-c)**2:0,[c+.3,c+.8])),'y = (x − c)^2 \\t{ for } x > c',[['y = 0 \\t{ until } x = c','The zero line solves the equation.'],['y = (x − c)^2','After c the slope 2(x − c) equals twice the root.'],['c >= 0 \\t{ is free}','Every c gives one more solution.']])],
help:[H('To test a claimed solution, differentiate it and put it in the equation, and check the start value.','y′ = 2y^{1/2}, y = x^2',[['2x = 2x','Both sides agree for #x ≥ 0#.']],'Which also solves #y′ = 2√y# with #y(0) = 0#?','y = ?',['0','x','x^3'],'0 has slope #0 = 2√0#. #y = x# has slope 1, not #2√x#; #x³# has slope #3x²#, not #2x^{1.5}#. Rule: substitute and compare.')]}],
test:[
{v:[
qq('hs2','Implicit form','Solve #y′ = \\frac{2x}{3y^2 + 1}#.',0,['#y^3 + y = x^2 + C#','Sort: #(3y² + 1) dy = 2x dx#, then integrate both.'],[
['#y^3 = x^2 + C#','You dropped the 1: its integral is y. Differentiating gives #y′ = 2x/(3y²)#, not #2x/(3y² + 1)#. Rule: integrate every term.'],
['#3y^2 + 1 = x^2 + C#','You did not integrate the y side. Differentiating gives #6y y′ = 2x#, so #y′ = x/(3y)#. Rule: both sides are integrated.'],
['#ln(3y^2 + 1) = x^2 + C#','ln is for #1/y#, but here dy is multiplied by #3y² + 1#, not divided. At #y = 1# its slope gives #y′ = 4x/3#. Rule: use the power rule.']],
()=>near(rk((x,y)=>2*x/(3*y*y+1),0,1,2)**3+rk((x,y)=>2*x/(3*y*y+1),0,1,2),6)),
qq('hs2','Implicit form','Solve #y′ = \\frac{cos x}{2y + e^y}#.',2,['#y^2 + e^y = sin x + C#','Integrate #2y + e^y# on the left, cos x on the right.'],[
['#y^2 + e^y = −sin x + C#','You used #∫cos x = −sin x#. The slope of −sin x is −cos x, which at 0 is −1, not 1. Rule: #∫cos x = sin x#.'],
['#y^2 = sin x + C#','You dropped #e^y#. Its derivative gives #y′ = cos x/(2y)#, missing #e^y# in the bottom. Rule: integrate every term.'],
['#2 + e^y = sin x + C#','You differentiated #2y# instead of integrating: slope of 2 is 0, not #2y#. Rule: #∫2y dy = y²#.']],
()=>{const y=rk((x,y)=>Math.cos(x)/(2*y+E(y)),0,1,1);return near(y*y+E(y),Math.sin(1)+1+E(1))})]},
{v:[
qq('hs1','Logistic value','#y′ = y(1 − y)#, #y(0) = \\frac{1}{2}#. Find #y(ln 3)#.',1,['#\\frac{3}{4}#','Odds start at 1 and triple: 3, so #y = 3/4#.'],[
['#\\frac{3}{2}#','You grew y like #e^t#: #0.5 · 3#. Logistic curves stay below 1. Rule: grow the odds #y/(1 − y)#, not y.'],
['#\\frac{1}{4}#','You tripled the odds the wrong way, to 1/3. The slope is positive at 0.5, so y must rise. Rule: odds = #Ae^{t}#.'],
['1','1 is the limit, never reached: at #t = ln 3#, #y = 0.75#. Rule: the limit is only approached.']],
()=>near(rk((t,y)=>y*(1-y),0,.5,L(3)),.75)),
qq('hs1','Logistic value','#y′ = y(1 − y)#, #y(0) = \\frac{1}{4}#. Find #y(ln 3)#.',3,['#\\frac{1}{2}#','Odds 1/3 times #3 = 1#, so #y = 1/2#.'],[
['#\\frac{3}{4}#','You tripled y itself: #0.25 · 3#. The odds triple, 1/3 to 1, giving #y = 1/2#. Rule: grow the odds.'],
['#\\frac{1}{10}#','You divided the odds by 3 to get 1/9, so #y = 1/10#. y rises here. Rule: odds multiply by #e^{t}#.'],
['1','1 is the limit as #t → ∞#, not the value at ln 3. At that time odds are only 1. Rule: compute the odds first.']],
()=>near(rk((t,y)=>y*(1-y),0,.25,L(3)),.5))]},
{v:[
qq('hthm','Lost solution','#y′ = x(y − 1)^2#, #y(0) = 1#. Find #y(2)#.',2,['1','#y = 1# is a constant solution through the start, so y stays 1.'],[
['#\\frac{1}{2}#','You used #y = 1 − 1/(x²/2)# with #C = 0#, but that formula has no value at #x = 0#, so it cannot fit #y(0) = 1#. Rule: check constant solutions.'],
['3','You added #x²/2# to the start: #1 + 2#. At #y = 1# the slope is #x · 0 = 0#, so y does not move. Rule: compute the slope at the start.'],
['no solution','The division formula fails, but #y = 1# works: slope #0 = x · 0²#. Rule: dividing loses constant solutions.']],
()=>near(rk((x,y)=>x*(y-1)**2,0,1,2),1)),
qq('hthm','Lost solution','#y′ = y^2 − 4#, #y(0) = −2#. Find #y(5)#.',0,['#−2#','#y = −2# makes #y² − 4 = 0#, so it is the constant solution.'],[
['2','#y = 2# is another constant solution, but the start is −2 and y cannot jump. Rule: the start picks the line.'],
['0','At #y = 0# the slope is −4, but y never leaves −2 where the slope is 0. Rule: zero slope at start means stays.'],
['21','You computed #5^2 − 4 = 21#, putting x where y belongs in the rate. At #y = −2# the slope is 0. Rule: test #h(y(0))# first.']],
()=>near(rk((x,y)=>y*y-4,0,-2,5),-2))]}]}
});
}
