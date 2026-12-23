/* University prep day 52. Line integrals: add the push of a field along a path. */
{
const W=l=>l.map(([a,b])=>[a,b,'']);
/* qq: the right option goes to position ok, the three wrong ones fill the rest */
const qq=(see,skill,en,ok,right,wrong,chk,sol,steps)=>{const o=wrong.map(([v,w])=>[v,w,'']);o.splice(ok,0,[right[0],right[1],'']);return{see,skill:[skill,''],en,ko:'',ok,o,chk,...(sol?{sol}:{}),...(steps?{steps:W(steps)}:{})}};
const H=(say,q,steps,ask,cq,o,why)=>({say:[say,''],q,steps:W(steps),ck:{ask:[ask,''],q:cq,o:o.map(v=>/^#[^#]*#$/.test(v)?v.slice(1,-1):v),why:[why,'']}});
const D=(q,hint,steps,help,chk)=>({q,hint:[hint,''],steps:W(steps),help:[help],chk});
const sc=(id,t,b,more)=>({id,t:[t,''],b,...more});
const say=(s,h)=>h?{say:[s,''],head:[h,'']}:{say:[s,'']};
const p=s=>({p:[s,'']});
const walk=(q,l)=>({q,walk:W(l)});
const near=(a,b)=>Math.abs(a-b)<1e-4*Math.max(1,Math.abs(b));
/* Simpson's rule */
const S1=(f,a,b,n=400)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const rate=(r,t,h=1e-5)=>r(t+h).map((v,i)=>(v-r(t-h)[i])/(2*h));
/* ∫_C F · dr along r(t), and ∫_C f ds */
const LI=(F,r,a,b)=>S1(t=>{const v=F(...r(t)),d=rate(r,t);return v[0]*d[0]+v[1]*d[1]},a,b);
const DS=(f,r,a,b)=>S1(t=>f(...r(t))*Math.hypot(...rate(r,t)),a,b);
/* straight pieces through the points */
const poly=(F,...P)=>P.slice(1).reduce((s,[x,y],i)=>{const[u,v]=P[i];return s+LI(F,t=>[u+(x-u)*t,v+(y-v)*t],0,1)},0);
const seg=(F,a,b)=>poly(F,a,b);
const circle=(F,R,a=0,b=2*Math.PI)=>LI(F,t=>[R*Math.cos(t),R*Math.sin(t)],a,b);
const PI=Math.PI, L=Math.log, grad=(f,x,y,h=1e-5)=>[(f(x+h,y)-f(x-h,y))/(2*h),(f(x,y+h)-f(x,y-h))/(2*h)];

/* three paths from (0, 0) to (1, 1) */
const paths=k=>plot({x:[-.5,2.4],y:[-.2,1.3],h:150,xt:[1],yt:[1],items:[...(k===0?[['seg',0,0,1,1,'red']]:k===1?[['seg',0,0,1,0,'red'],['seg',1,0,1,1,'red']]:[['f',x=>x*x,'red',0,1]]),['dot',0,0],['dot',1,1]]});

LESSON({id:'u52',min:40,
easy:{
goals:[['Find the work of a force along a straight step',''],['Add the work along a curved path',''],['Use a potential to skip the path','']],
idea:[
sc('why','Work along a road',[say('**Work** is push times distance moved in the direction of the push. On a winding road the push and the direction keep changing, so we add tiny pieces with an integral.'),{uses:[['Cycling','','Energy spent against a changing wind.',''],['Gravity','','Energy to lift a load up a ramp.',''],['Circuits','','Voltage is work per charge along a wire.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** Let the path be #r(t) = (x(t), y(t))# for #a <= t <= b#. The [[ulineint]] is #∫_C F · dr = ∫_a^b (P x′ + Q y′) dt#.'),p('**Reason.** In a tiny time the path moves #(x′ dt, y′ dt)#. The force times that step is #P x′ dt + Q y′ dt#. Add them all.'),p('**Tiny check.** #F = (2, 3)#, step #(4, 1)#: #2 · 4 + 3 · 1 = 11#.')]),
sc('book2','One full example',[p('**Question.** #F = (y, x)#, path #r = (t, t^2)# from #t = 0# to #1#.'),p('**On the path:** #P = y = t^2# and #Q = x = t#.'),p('**Velocity:** #x′ = 1# and #y′ = 2t# (power rule).'),p('**Add:** #∫_0^1 (t^2 · 1 + t · 2t) dt = ∫_0^1 3t^2 dt = 1#.')]),
sc('dot','Only the matching part counts',[say('#F · d = P d_1 + Q d_2#. A push along the step helps, a push against it is negative, and a sideways push does 0 work.'),{table:[['force','step','work'],['#(5, 0)#','#(2, 0)#','10'],['#(−5, 0)#','#(2, 0)#','−10'],['#(0, 5)#','#(2, 0)#','0']]}]),
sc('param','How to name a path',[{fig:()=>paths(0)},say('Straight from #A# to #B#: #r(t) = A + t(B − A)#, #0 <= t <= 1#. Circle of radius #R#, counterclockwise: #(R cos t, R sin t)#. The velocity #r′# is the derivative of each part.')]),
sc('pic','The road can matter',[{pick:{v:0,o:[[0,['straight','']],[1,['right, up','']],[2,['curve','']]]},live:k=>({fig:paths(k),math:'∫_C (y, 0) · dr = '+['\\frac{1}{2}','0','\\frac{1}{3}'][k],say:['Same start and end, #F = (y, 0)#, three different answers.','']})}]),
sc('cons','When the road does not matter',[say('If #F = ∇f#, the field is [[ucons|conservative]]. Then the work is just #f(\\t{end}) − f(\\t{start})#.'),walk('F = (y, x), (0, 0) → (2, 3)',[['f = xy','Its gradient is #(y, x)#, so #F# is conservative.'],['f(2, 3) − f(0, 0)','End value minus start value.'],['6 − 0 = 6','Subtract the start value, so every path gives 6.']])]),
sc('map','How it connects',[{map:[['ulineint','Today: adding along a path',''],['uvfield','The field being added',''],['ucons','Potential: the shortcut',''],['chain','Used when the path has an inside','']]}])],
steps:[
sc('s1','A straight path',[walk('F = (x, 2), (0, 0) → (4, 3)',[['r = (4t, 3t), r′ = (4, 3)','Start plus #t# times the whole step.'],['F = (4t, 2)','Put the path in: #x# is #4t#.'],['∫_0^1 (16t + 6) dt','Multiply matching parts: #F · r′ = 4t · 4 + 2 · 3#.'],['8 + 6 = 14','The term #16t# integrates to #8t²#, and 6 to #6t#.']])]),
sc('s2','Quarter circle',[walk('F = (−y, x), r = (cos t, sin t)',[['r′ = (−sin t, cos t)','The velocity of the circle.'],['F = (−sin t, cos t)','On the path, #y# is #sin t#.'],['F · r′ = sin^2 t + cos^2 t = 1','Push and motion point the same way.'],['∫_0^{π/2} 1 dt = \\frac{π}{2}','Adding a push of 1 over a quarter turn gives the arc length.']])]),
sc('s3','An inside: chain rule',[walk('r = (cos 2t, sin 2t)',[['x = cos 2t','The inside is #2t#, the outside is cos.'],['x′ = −sin 2t · 2','Chain rule: outside rate, times inside rate 2.'],['y′ = 2 cos 2t','Same for sin. Forgetting the 2 halves the work.']])])],
drill:[
D('F = (2, 7), \\t{ step } (3, 1)','Multiply matching parts and add.',[['2 · 3 = 6','Multiply the sideways push by the sideways part of the step.'],['7 · 1 = 7','Multiply the upward push by the upward part of the step.'],['13','Add the two products to get the total work.']],
 H('For a constant force and a straight step, the work is the first parts multiplied plus the second parts multiplied.','F = (1, 2), \\t{ step } (4, 5)',[['4 + 10','Multiply matching parts first: #1 · 4# and #2 · 5#.'],['14','Add the two products, because work from each direction adds.']],'Multiply matching parts, add. Find the work.','(3, 2) · (5, 1)',['17','11','13'],'#3·5 + 2·1 = 17#. The 11 adds all four numbers. 13 pairs crosswise: #3·1 + 2·5#. Rule: first with first, second with second.'),()=>near(seg(()=>[2,7],[0,0],[3,1]),13)),
D('F = (y, 0), r = (t, t), 0 <= t <= 2','On this path #y = t# and #x′ = 1#.',[['P x′ = t · 1','On this path #y# equals #t#, so replace #y# by #t#.'],['∫_0^2 t dt = 2','Use the power rule backwards: #t²/2# at #t = 2#.'],['2','That integral is the whole work, since #Q# is zero.']],
 H('Replace #x# and #y# by the path, multiply by the velocity, then integrate in #t#.','F = (x, 0), r = (t, t), 0 <= t <= 4',[['x · x′ = t','On the path #x# equals #t# and its velocity is 1.'],['∫_0^4 t dt = 8','The integral is #t²/2#, which is #16 ÷ 2# at #t = 4#.']],'Put the path in first. Find the work.','F = (0, x), r = (t, t), 0 → 6',['18','36','6'],'#Q y′ = t#, so #36 ÷ 2 = 18#. The 36 forgets to halve. The 6 is the value at the end. Rule: integrate along the whole path.'),()=>near(LI((x,y)=>[y,0],t=>[t,t],0,2),2)),
D('F = (−y, x), \\t{ whole unit circle}','#F · r′# is the same all the way round.',[['F · r′ = 1','The dot product is #sin² t + cos² t#, always 1.'],['∫_0^{2π} 1 dt','Add that push of 1 over one full turn of #t#.'],['2π','The work is the circumference times a push of 1.']],
 H('On the circle the field #(−y, x)# points along the motion. So the work is push times distance.','F = (−y, x), \\t{ half circle, radius 1}',[['F · r′ = 1','On the circle #F · r′ = sin² t + cos² t#, which is 1.'],['π','Half the circle has length #π#, and the push is 1.']],'Push 1 along the path. Work over three quarters of the circle?','(cos t, sin t), 0 → \\frac{3π}{2}',['#\\frac{3π}{2}#','#2π#','#\\frac{3}{4}#'],'#3π/2#. #2π# is a whole turn. #3/4# is the fraction of the circle without its length #2π#. Rule: work = push × distance when aligned.'),()=>near(circle((x,y)=>[-y,x],1),2*PI)),
D('F = ∇(x^2 + y), (1, 0) → (3, 5)','No path needed.',[['f(3, 5) = 14','Put the end point into #x² + y#: 9 plus 5.'],['f(1, 0) = 1','Put the start point into #x² + y#: 1 plus 0.'],['14 − 1 = 13','Work by a gradient field is end value minus start value.']],
 H('When #F# is the gradient of #f#, the work is #f# at the end minus #f# at the start.','F = ∇(xy), (1, 1) → (2, 4)',[['8 − 1','Here #f = xy#, so take #f#(end) minus #f#(start).'],['7','This difference is the work along any path.']],'End minus start. Find the work.','F = ∇(x + y^2), (0, 0) → (3, 2)',['7','5','−7'],'#f(3, 2) = 3 + 4 = 7, f(0, 0) = 0#. The 5 adds #3 + 2# without squaring. #−7# is start minus end. Rule: #f#(end) #− f#(start).'),()=>near(seg((x,y)=>[2*x,1],[1,0],[3,5]),13))],
memo:{t:['Line integrals',''],cards:[['#∫_C F · dr#',['add #F · r′ dt# along the path','']],['#A + t(B − A)#',['straight path, #t# from 0 to 1','']],['#f(B) − f(A)#',['work when #F = ∇f#','']],['Reverse the path',['the work changes sign','']]]},
mix:[
{v:[
qq('s1','Straight path','Find #∫_C F · dr# for #F = (x, y)# from #(0, 0)# straight to #(2, 4)#.',0,['10','On #r = (2t, 4t)#, #F · r′ = 2t · 2 + 4t · 4 = 20t#, and #∫_0^1 20t dt = 10#.'],[
['20','You used the end arrow #(2, 4)# for the whole walk: #4 + 16 = 20#. The push grows from 0, so it averages half: 10. Rule: put #r(t)# into #F#, then integrate.'],
['3','You integrated #x + y = 6t# and left out #r′ = (2, 4)#. Moving twice as far must do more work. Rule: dot #F# with the velocity before integrating.'],
['8','You kept only #Q y′ = 16t#, giving 8. The sideways part #P x′ = 4t# adds 2 more. Rule: add both products.']],
()=>near(seg((x,y)=>[x,y],[0,0],[2,4]),10),'∫_0^1 20t dt = 10',[['r = (2t, 4t)','The straight path from the origin is #t# times #(2, 4)#.'],['F · r′ = 4t + 16t','Put the path into #F# and multiply by the velocity #(2, 4)#.'],['10','Integrate #20t# from 0 to 1, which gives #10t² = 10#.']]),
qq('s1','Straight path','Find #∫_C F · dr# for #F = (2y, x)# from #(0, 0)# straight to #(2, 2)#.',2,['6','On #r = (2t, 2t)#, #F = (4t, 2t)# and #F · r′ = 8t + 4t#, so #∫_0^1 12t dt = 6#.'],[
['12','You used the end arrow #(4, 2)#: #8 + 4 = 12#. At the start the arrow is #(0, 0)#, so the average is half. Rule: integrate along the path.'],
['3','You integrated #4t + 2t# and forgot the velocity #(2, 2)#. Each tiny step is #2 dt# long in #x# and in #y#. Rule: multiply by #r′#.'],
['4','You kept only #P x′ = 8t#. The second part #x · y′ = 4t# gives another 2. Rule: #F · r′ = P x′ + Q y′#.']],
()=>near(seg((x,y)=>[2*y,x],[0,0],[2,2]),6),'∫_0^1 12t dt = 6',[['r = (2t, 2t)','The straight path is #t# times the whole step #(2, 2)#.'],['F · r′ = 8t + 4t','#F# on the path is #(4t, 2t)#, dotted with velocity #(2, 2)#.'],['6','Integrate #12t# from 0 to 1, which gives #6t² = 6#.']])],
help:[H('Write the straight path #r = (bt, ct)#, put it into #F#, dot with #(b, c)#, integrate from 0 to 1.','F = (x, 0), (0, 0) → (4, 1)',[['r = (4t, t)','The straight path is #t# times the whole step #(4, 1)#.'],['∫_0^1 16t dt = 8','The dot product is #4t# times the #x# velocity 4.']],'Put #r# in, then dot with #r′#. Find the work.','F = (0, y), (0, 0) → (1, 6)',['18','36','3'],'#∫ 36t dt = 18#. The 36 uses the end push all the way. The 3 forgets #y′ = 6#. Rule: #F(r(t)) · r′#, then integrate.')]},
{v:[
qq('cons','Use the potential','#F = ∇f# with #f = x^2 y#. Find the work from #(1, 1)# to #(2, 3)#.',3,['11','#f(2, 3) − f(1, 1) = 12 − 1#.'],[
['12','You took only the end value. Staying at #(1, 1)# would then give 1 work, but no motion means 0. Rule: subtract the start value.'],
['13','You added the two values, #12 + 1#. Work is the change in #f#, from 1 up to 12. Rule: end minus start.'],
['20','You used the end arrow #(12, 4)# on the step #(1, 2)#. The arrow changes along the way; it was #(2, 1)# at the start. Rule: use #f#, not one arrow.']],
()=>near(seg((x,y)=>[2*x*y,x*x],[1,1],[2,3]),11),'12 − 1 = 11',[['f(2, 3) = 12','Put the end point into #x²y#: 4 times 3.'],['f(1, 1) = 1','Put the start point into #x²y#: 1 times 1.'],['11','Subtract the start value from the end value: #12 − 1#.']]),
qq('cons','Use the potential','#F = ∇f# with #f = xy + y^2#. Find the work from #(0, 1)# to #(3, 2)#.',1,['9','#f(3, 2) − f(0, 1) = 10 − 1#.'],[
['10','You took only #f# at the end. The start value #f(0, 1) = 1# was already there. Rule: subtract it.'],
['−9','You did start minus end. #f# rises from 1 to 10, so the field helps and the work is positive. Rule: #f#(end) #− f#(start).'],
['11','You added #10 + 1#. A change is a difference: #10 − 1 = 9#. Rule: end minus start.']],
()=>near(seg((x,y)=>[y,x+2*y],[0,1],[3,2]),9),'10 − 1 = 9',[['f(3, 2) = 10','Put the end point into #xy + y²#: 6 plus 4.'],['f(0, 1) = 1','Put the start point into #xy + y²#: 0 plus 1.'],['9','Subtract the start value from the end value: #10 − 1#.']])],
help:[H('If #F = ∇f#, compute #f# at both ends and subtract: end minus start.','f = x + y, (1, 2) → (4, 6)',[['10 − 3','Add #x# and #y# at each end: #f#(end) minus #f#(start).'],['7','The difference of the potential is the work done.']],'Subtract the start value. Find the work.','f = xy, (1, 2) → (3, 4)',['10','12','14'],'#12 − 2 = 10#. The 12 forgets the start. The 14 adds the two values. Rule: #f#(end) #− f#(start).')]}],
test:[
{v:[
qq('dot','Constant force','Work of #F = (3, 4)# moving straight from #(1, 1)# to #(3, 6)#?',1,['26','Step #(2, 5)#: #6 + 20#.'],[
['33','You dotted #F# with the end point: #9 + 24#. The step is end minus start, #(2, 5)#. Rule: use the displacement.'],
['35','You used the length of #F#, 5, times #2 + 5# = 35. Only the part of #F# along the step counts. Rule: dot matching parts.'],
['14','You added #3 + 4 + 2 + 5#. Work multiplies push by distance: #3 · 2 + 4 · 5#. Rule: multiply matching parts, then add.']],
()=>near(seg(()=>[3,4],[1,1],[3,6]),26)),
qq('dot','Constant force','Work of #F = (5, −2)# on the step #(4, 3)#?',2,['14','Work multiplies matching parts: #5 · 4 + (−2) · 3 = 20 − 6#.'],[
['26','You lost the minus: #20 + 6#. The force pushes down while the step goes up, so that part is negative. Rule: keep signs.'],
['10','You added #5 − 2 + 4 + 3#. A step of 0 would then still do work. Rule: multiply matching parts.'],
['7','You paired crosswise: #5 · 3 + (−2) · 4 = 7#. Right pairs: #5 · 4# and #(−2) · 3#, giving 14. Rule: #x# with #x#, #y# with #y#.']],
()=>near(seg(()=>[5,-2],[0,0],[4,3]),14))]},
{v:[
qq('dot','Sign of work','Gravity #F = (0, −10)# on a box pushed 6 along flat ground #(6, 0)#. Work by gravity?',0,['0','Gravity is at right angles to the motion: #0 · 6 + (−10) · 0 = 0#.'],[
['−60','You multiplied 10 by 6 although they are at right angles. Nothing moves down, so gravity gives no energy. Rule: perpendicular force does no work.'],
['60','You multiplied the two sizes. The direction matters: #(0, −10) · (6, 0) = 0#. Rule: use the dot product.'],
['−4','You added #−10 + 6#. Work multiplies matching parts: #0 · 6# and #−10 · 0#. Rule: multiply, then add.']],
()=>near(seg(()=>[0,-10],[0,0],[6,0]),0)),
qq('dot','Sign of work','#F = (2, 0)# while moving from #(5, 0)# to #(0, 0)#. Work?',3,['−10','Step #(−5, 0)#: #2 · (−5)#.'],[
['10','You used the distance 5 without direction. The force points right and the motion left, against it. Rule: the step is end minus start.'],
['0','Zero happens only at right angles. These are opposite: #2 · (−5) = −10#. Rule: opposite directions give negative work.'],
['−3','You added #2 + (−5)#. Push times distance is a product. Rule: multiply matching parts.']],
()=>near(seg(()=>[2,0],[5,0],[0,0]),-10))]},
{v:[
qq('param','Name the path','Which path goes straight from #(1, 2)# to #(4, 6)#, #0 <= t <= 1#?',2,['#(1 + 3t, 2 + 4t)#','Start #(1, 2)#, plus #t# times the step #(3, 4)#.'],[
['#(4t, 6t)#','This starts at #(0, 0)#: put #t = 0#. It ends right but begins wrong. Rule: check both #t = 0# and #t = 1#.'],
['#(1 + 4t, 2 + 6t)#','You added the end instead of the step: at #t = 1# it is #(5, 8)#. Rule: multiply #t# by end minus start.'],
['#(3 + t, 4 + 2t)#','You swapped start and step: at #t = 0# it sits at #(3, 4)#. Rule: the constant part is the start.']],
()=>same2([1+3*0,2+4*0],[1,2])&&same2([1+3,2+4],[4,6])),
qq('param','Velocity','For #r(t) = (t^2, 3t)#, what is #r′(2)#?',0,['#(4, 3)#','Differentiate each part: #r′ = (2t, 3)#, then #t = 2# gives #(4, 3)#.'],[
['#(4, 6)#','This is #r(2)#, the place, not the velocity. Between #t = 2# and 2.01, #y# rises 0.03, rate 3. Rule: differentiate, then put #t# in.'],
['#(4, 0)#','You treated #3t# as a constant. It grows by 3 every unit of #t#. Rule: #(ct)′ = c#.'],
['#(2, 3)#','You wrote #(t²)′ = t#. Power rule: #2t#, at #t = 2# that is 4. Rule: bring the power down and lower it by 1.']],
()=>same2(rate(t=>[t*t,3*t],2),[4,3]))]},
{v:[
qq('book2','Curved path','#F = (y, x)# along #r = (t, t^2)#, #0 <= t <= 2#. Work?',3,['8','On the path #F · r′ = t² · 1 + t · 2t = 3t²#, and #∫_0^2 3t^2 dt = 8#.'],[
['12','That is #3t²# at #t = 2#, the push rate at the end. The pieces must be added over #t# from 0 to 2. Rule: integrate.'],
['#\\frac{14}{3}#','You integrated #t² + t# and left out #y′ = 2t#. The #y# step is #2t dt#, not #dt#. Rule: multiply #Q# by #y′#.'],
['24','You wrote #∫ 3t² = 3t³#. Its derivative is #9t²#, three times too big; #t³ = 8# is right. Rule: divide by the new power.']],
()=>near(LI((x,y)=>[y,x],t=>[t,t*t],0,2),8)),
qq('book2','Curved path','#F = (x, 0)# along #r = (t^2, t)#, #0 <= t <= 1#. Work?',1,['#\\frac{1}{2}#','#∫_0^1 t^2 · 2t dt = \\frac{2}{4}#.'],[
['#\\frac{1}{3}#','You integrated #t²# and left out #x′ = 2t#. #P# multiplies #dx = 2t dt#. Rule: always include the velocity.'],
['2','That is #P x′# at #t = 1#. The push starts at 0, so the total is smaller: #2t³# integrates to #1/2#. Rule: integrate.'],
['#\\frac{1}{4}#','You used #x′ = t#, forgetting the 2 of the power rule. #(t²)′ = 2t#. Rule: bring the power down.']],
()=>near(LI((x,y)=>[x,0],t=>[t*t,t],0,1),.5))]}]},

hard:{
goals:[['Define both kinds of line integral',''],['State and prove the theorem for gradient fields',''],['Spot path dependence and orientation','']],
idea:[
sc('hdef','Two line integrals',[say('For a smooth path #r(t)#, #a <= t <= b#: #∫_C f ds = ∫_a^b f(r(t)) |r′(t)| dt# and #∫_C F · dr = ∫_a^b F(r(t)) · r′(t) dt#.','Definition'),p('#ds# is arc length, so #∫_C 1 ds# is the length. Both are independent of how fast you walk. A piecewise smooth path is added piece by piece.')],{easy:'book1'}),
sc('hftc','Theorem for gradients',[say('If #f# has continuous partials and #C# goes from #A# to #B#, then #∫_C ∇f · dr = f(B) − f(A)#.','Theorem'),p('**Proof.** By the chain rule #\\frac{d}{dt} f(r(t)) = f_x x′ + f_y y′ = ∇f · r′#. Integrate from #a# to #b#: #f(r(b)) − f(r(a))#.')],{easy:'cons'}),
sc('hprops','Direction matters',[{table:[['if you','#∫ F · dr#','#∫ f ds#'],['reverse #C#','changes sign','same'],['walk faster','same','same'],['change path','may change','may change']]},p('For a continuous field on a connected open region: conservative ⇔ every closed loop gives 0 ⇔ path independence.')],{easy:'pic'}),
sc('hln','A field with ln',[walk('F = (\\frac{x}{x^2 + y^2}, \\frac{y}{x^2 + y^2})',[['f = \\frac{1}{2} ln(x^2 + y^2)','Chain rule check: #f_x = ½ · 2x# over the box #= x/r²#.'],['= ln r','Since #r² = x² + y²#, half of #ln r²# is #ln r#.'],['∫_C F · dr = ln r_B − ln r_A','Away from the origin, only the distances matter.']])],{easy:'cons'})],
steps:[
sc('hs1','Two paths, two answers',[walk('F = (y, 0), (0, 0) → (1, 1)',[['\\t{along } y = x: ∫_0^1 x dx = \\frac{1}{2}','#y# equals #x# on this path.'],['\\t{right then up: } 0','#y = 0# on the bottom, and #dx = 0# going up.'],['\\t{up then right: } 1','Then #y = 1# while #x# goes 0 to 1.'],['\\t{not conservative}','The test fails, because #P_y = 1# while #Q_x = 0#.']])]),
sc('hs2','With respect to length',[walk('∫_C x ds, (0, 0) → (3, 4)',[['r = (3t, 4t), |r′| = 5','The speed is #√(9 + 16)#, needed to turn #dt# into length.'],['∫_0^1 3t · 5 dt','#f# on the path times speed.'],['\\frac{15}{2}','The average #x# is 1.5 and the length of the path is 5.']])])],
drill:[
D('∫_C y ds, (0, 0) → (6, 8)','Find the speed first.',[['|r′| = 10','The speed is #√(36 + 64)#, the length covered per unit #t#.'],['∫_0^1 8t · 10 dt','On the path #y = 8t#, and #ds = 10 dt#.'],['40','The average #y# is 4 and the path is 10 long.']],
 H('For #ds#, multiply #f# on the path by the speed, the length of #r′#.','∫_C x ds, (0, 0) → (8, 6)',[['|r′| = 10','The speed is the length of the velocity #(8, 6)#.'],['∫_0^1 80t dt = 40','Multiply #x = 8t# by the speed 10, then integrate.']],'Average height times length. Find it.','∫_C 2 ds, (0, 0) → (3, 4)',['10','14','50'],'#2 · 5 = 10#. The 14 uses #3 + 4# as the length. The 50 multiplies by 25, the squared length. Rule: #ds = |r′| dt#.'),()=>near(DS((x,y)=>y,t=>[6*t,8*t],0,1),40)),
D('F = (−y, x), \\t{ circle of radius 3}','#r′# has length 3 too.',[['F · r′ = 9','The dot product is #9 sin² t + 9 cos² t#.'],['∫_0^{2π} 9 dt','Add that push of 9 per unit #t# over one turn.'],['18π','The push has size 3 and the circle has length #6π#.']],
 H('On a circle of radius #R# the field #(−y, x)# has length #R# and points along the path.','F = (−y, x), R = 2',[['F · r′ = 4','On a circle of radius #R# this product is #R² = 4#.'],['8π','The constant 4 over one turn gives 4 times #2π#.']],'Find the loop integral.','F = (−y, x), R = 5',['#50π#','#10π#','#25π#'],'#25 · 2π = 50π#. #10π# is just the circumference. #25π# is the area, half the answer. Rule: push #R# times length #2πR#.'),()=>near(circle((x,y)=>[-y,x],3),18*PI)),
D('F = (y, x + 2y), (1, 0) → (0, 2)','Find a potential.',[['f = xy + y^2','This #f# works, since #f_x = y# and #f_y = x + 2y#.'],['f(0, 2) = 4','Put the end point into the potential: #0 + 4#.'],['4 − 0 = 4','At the start #(1, 0)# the potential is 0, so subtract 0.']],
 H('Test #P_y = Q_x#, integrate to get #f#, then subtract #f# at the ends.','F = (y, x), (1, 1) → (2, 2)',[['f = xy','Its gradient is #(y, x)#, which is exactly #F#.'],['4 − 1 = 3','Subtract the value of #xy# at the start from the end.']],'Find #f#, then subtract.','F = (2x, 1), (0, 0) → (2, 3)',['7','5','11'],'#f = x² + y#: #4 + 3 = 7#. The 5 uses #x + y#. The 11 uses the end arrow #(4, 1)# on the step #(2, 3)#. Rule: #f(B) − f(A)#.'),()=>near(seg((x,y)=>[y,x+2*y],[1,0],[0,2]),4))],
teach:[
['What is a line integral of a field?','','Cut the path into tiny steps, take #F ·# step on each, and add. With a path #r(t)# it is #∫ F · r′ dt#. It is work for a force. Example: #F = (2, 3)# on the step #(4, 1)# gives 11. Trap: forgetting #r′#.',''],
['Why does a potential make the path irrelevant?','','By the chain rule, the rate of #f(r(t))# is #∇f · r′#, the integrand. So the integral is the total change #f(B) − f(A)#. Example: #f = xy# from #(0, 0)# to #(2, 3)# is 6. Trap: #f# must be defined along the whole path.',''],
['How do #ds# and #dr# differ?','','#ds# is a piece of length, never negative, so reversing the path changes nothing. #dr# is a step with direction, so reversing flips the sign. Example: #∫ 1 ds# is the length. Trap: in #ds# you need the speed #|r′|#.',''],
['How do you show a field is not conservative?','','Find two paths with the same ends but different integrals, or a closed loop that is not 0, or #P_y# different from #Q_x#. Example: #(y, 0)# gives #1/2# and 0. Trap: equal answers on two paths prove nothing.','']],
mix:[
{v:[
qq('hs1','Bent path','#F = (0, x)#: go from #(0, 0)# to #(2, 0)#, then to #(2, 3)#. Work?',1,['6','Bottom: 0. Up side: #x = 2#, length 3.'],[
['3','You took the straight diagonal, average #x = 1#. This field depends on the path: on the side #x = 2# it gives #2 · 3#. Rule: follow the given path.'],
['0','Only the bottom piece gives 0, since #dy = 0# there. The side #x = 2# adds #2 · 3#. Rule: add every piece.'],
['10','You used #F# at the end with length #5 = 2 + 3#. On the bottom #dy = 0#, so it adds nothing. Rule: #Q# multiplies only #dy#.']],
()=>near(poly((x,y)=>[0,x],[0,0],[2,0],[2,3]),6),'0 + 2 · 3 = 6',[['\\t{bottom: } dy = 0','Only #Q# is nonzero, and there is no upward movement here.'],['\\t{side: } x = 2','On this piece the upward push is 2 over a height of 3.'],['6','Add the two pieces: 0 from the bottom and 6 from the side.']]),
qq('hs1','Bent path','#F = (y, 0)#: go from #(0, 0)# to #(0, 4)#, then to #(5, 4)#. Work?',3,['20','Up: 0. Across: #y = 4#, length 5.'],[
['10','You took the straight diagonal, average #y = 2#. This field depends on the path: on the top #y# is 4 all along. Rule: follow the given path.'],
['0','Only the upward piece gives 0, since #dx = 0#. The top piece gives #4 · 5#. Rule: add every piece.'],
['36','You multiplied 4 by #9 = 4 + 5#. On the upward piece #dx = 0#, so its length does not count. Rule: #P# multiplies only #dx#.']],
()=>near(poly((x,y)=>[y,0],[0,0],[0,4],[5,4]),20),'0 + 4 · 5 = 20',[['\\t{up: } dx = 0','Only #P# is nonzero, and there is no sideways movement here.'],['\\t{across: } y = 4','On this piece the sideways push is 4 over a length of 5.'],['20','Add the two pieces: 0 going up and 20 going across.']])],
help:[H('Do each straight piece alone. On a flat piece #dy = 0#, on an upright piece #dx = 0#.','F = (0, x), (0, 0) → (1, 0) → (1, 2)',[['0 + 1 · 2','The flat piece gives 0, and the side gives push 1 over length 2.'],['2','Add the pieces to get the work for the whole path.']],'Add the two pieces.','F = (y, 0), (0, 0) → (0, 3) → (2, 3)',['6','3','0'],'#0 + 3 · 2 = 6#. The 3 is the straight diagonal. The 0 stops after the upward piece. Rule: add all pieces of the given path.')]},
{v:[
qq('hs2','Arc length integral','Find #∫_C (x + y) ds# from #(0, 0)# to #(4, 3)#.',0,['#\\frac{35}{2}#','#f = 7t# on the path and the speed is 5: #∫_0^1 35t dt = 35/2#.'],[
['#\\frac{7}{2}#','You left out the speed #|r′| = 5#, which turns #dt# into length. A path 5 long collects 5 times as much. Rule: #ds = |r′| dt#.'],
['35','That is #f# at the end, 7, times length 5. #f# starts at 0, so its average is 3.5. Rule: integrate along the path.'],
['#\\frac{49}{2}#','You used #4 + 3 = 7# as the length. The straight segment has length #√(16 + 9) = 5#. Rule: speed is the root of the sum of squares.']],
()=>near(DS((x,y)=>x+y,t=>[4*t,3*t],0,1),17.5),'∫_0^1 35t dt',[['|r′| = 5','The speed is #√(16 + 9)# for the velocity #(4, 3)#.'],['x + y = 7t','Put #x = 4t# and #y = 3t# into the function.'],['\\frac{35}{2}','Integrate #7t# times the speed 5 from 0 to 1.']]),
qq('hs2','Arc length integral','Find #∫_C y ds# on #(cos t, sin t)#, #0 <= t <= π#.',2,['2','On the unit circle #y = sin t# and #ds = dt#: #∫_0^π sin t dt = 2#.'],[
['0','You integrated cos, or counted the lower half. Here #y = sin t# is never negative on 0 to #π#. Rule: #∫ sin t = −cos t#.'],
['#π#','You integrated #1 ds#, the length of the half circle. The height #y# varies from 0 to 1. Rule: keep #f# inside the integral.'],
['−2','You wrote #∫ sin t dt = cos t#: #cos π − cos 0 = −2#. It is #−cos t#, giving #1 + 1#. Rule: check by differentiating.']],
()=>near(DS((x,y)=>y,t=>[Math.cos(t),Math.sin(t)],0,PI),2),'−cos π + cos 0 = 2',[['|r′| = 1','On the unit circle the velocity always has length 1.'],['∫_0^π sin t dt','The function is #y#, and on this circle #y = sin t#.'],['2','The value is #−cos π + cos 0#, which is #1 + 1#.']])],
help:[H('For #ds#, put the path into #f# and multiply by the speed.','∫_C 1 ds, (0, 0) → (6, 8)',[['|r′| = 10','The speed is #√(36 + 64)# for the velocity #(6, 8)#.'],['10','With #f = 1# the integral is just the length of the path.']],'Speed times average value.','∫_C x ds, (0, 0) → (3, 4)',['7.5','1.5','15'],'#1.5 · 5 = 7.5#. The 1.5 forgets the speed 5. The 15 uses the end value 3. Rule: include #|r′|# and integrate.')]},
{v:[
qq('hln','#ln# potential','#F = ∇(ln r)#. Work from #(1, 0)# to #(3, 4)#?',3,['#ln 5#','#ln 5 − ln 1# with #r = 5#.'],[
['#ln 4#','You did #ln(5 − 1)#, but logs do not subtract that way: #ln 5 − ln 1 = ln 5#. Rule: #ln a − ln b = ln(a/b)#.'],
['#ln 25#','You used #r²# in place of #r#. #r = √(9 + 16) = 5#, and #ln 25 = 2 ln 5# is twice too big. Rule: #r# is the root.'],
['4','You subtracted the distances #5 − 1# and dropped ln. The potential is #ln r#. Rule: apply #f# before subtracting.']],
()=>near(seg((x,y)=>[x/(x*x+y*y),y/(x*x+y*y)],[1,0],[3,4]),L(5)),'ln 5 − ln 1 = ln 5',[['r_A = 1, r_B = 5','Measure how far each end is from the origin.'],['ln 5 − 0','Take #ln# of each distance, and #ln 1# equals 0.'],['ln 5','This difference of potentials is the work done.']]),
qq('hln','#ln# potential','#F = ∇(ln r)#. Work from #(0, 2)# to #(6, 8)#?',1,['#ln 5#','#ln 10 − ln 2 = ln 5#.'],[
['#ln 8#','You did #ln(10 − 2)#. The log law is #ln 10 − ln 2 = ln(10 ÷ 2)#. Rule: a difference of logs is the log of a quotient.'],
['#ln 10#','You forgot the start: #r = 2# there, and #ln 2# is not 0. Rule: subtract #f# at the start.'],
['#ln 20#','You added #ln 10 + ln 2 = ln 20#. Work is a change, so subtract. Rule: #f(B) − f(A)#.']],
()=>near(seg((x,y)=>[x/(x*x+y*y),y/(x*x+y*y)],[0,2],[6,8]),L(5)),'ln 10 − ln 2 = ln 5',[['r_A = 2, r_B = 10','Measure how far each end is from the origin.'],['ln 10 − ln 2','Work is the potential at the end minus at the start.'],['ln 5','A difference of logs is the log of the quotient #10 ÷ 2#.']])],
help:[H('#r# is the distance from the origin. The work is #ln# of the end distance minus #ln# of the start distance.','(1, 0) → (0, 7)',[['ln 7 − ln 1','The distances from the origin are 1 at the start and 7 at the end.'],['ln 7','The natural log of 1 is 0, so only #ln 7# remains.']],'#ln a − ln b = ln(a/b)#. Find the work.','(3, 0) → (0, 12)',['ln 4','ln 9','ln 12'],'#ln 12 − ln 3 = ln 4#. #ln 9# subtracts inside the log. #ln 12# forgets the start. Rule: difference of logs = log of quotient.')]}],
test:[
{v:[
qq('hprops','Reverse the path','#∫_C F · dr = 7# and #∫_C f ds = 4#. On the reversed path, they are?',2,['#−7, 4#','Work has direction, so 7 becomes #−7#; length has none, so 4 stays.'],[
['#−7, −4#','You flipped #ds# as well. #ds# is a length, never negative: a path of length 4 keeps length 4. Rule: only #dr# changes sign.'],
['#7, 4#','You kept the work. Walking back, every step is opposite, so #F · dr# flips. Rule: reversing changes the sign of #dr#.'],
['#7, −4#','You swapped the two rules. Work has direction, length does not. Rule: #dr# flips, #ds# stays.']],
()=>near(seg(()=>[7,0],[1,0],[0,0]),-7)&&near(DS(()=>4,t=>[1-t,0],0,1),4)),
qq('hprops','Reverse the path','For #F = (y, 0)# from #(0, 0)# to #(2, 2)# straight, work is 2. From #(2, 2)# back?',0,['−2','The same road walked backwards turns 2 into #−2#.'],[
['2','You kept the sign. Going back, #dx# is negative while #y# is positive, so every piece is negative. Rule: reversing flips #∫ F · dr#.'],
['0','That is the round trip, #2 + (−2)#. The question asks for the return leg only. Rule: the return is the negative.'],
['−4','You used #y = 2# on the whole way, but #y# falls from 2 to 0, average 1. Rule: integrate along the path.']],
()=>near(seg((x,y)=>[y,0],[2,2],[0,0]),-2))]},
{v:[
qq('hftc','Closed loop','#F = ∇(x^3 y)#. Work once around the unit circle?',3,['0','Start and end are both #(1, 0)#, where #f = 0#, so #0 − 0 = 0#.'],[
['#2π#','That is the loop of #(−y, x)#. A gradient field ends where it began, so #f(B) − f(A) = 0#. Rule: closed loops of gradients give 0.'],
['#π#','You multiplied by the area. No area is needed: #f# at #(1, 0)# is 0 at start and end. Rule: #f(B) − f(A)# with #B = A#.'],
['1','You took one value, #x³# at #(1, 0)#. Work is a change: #f = x³y# is 0 at the start and 0 at the end, so #0 − 0 = 0#. Rule: use both ends.']],
()=>Math.abs(circle((x,y)=>[3*x*x*y,x**3],1))<1e-6),
qq('hftc','Half loop','#F = ∇(x^2)#. Work on the upper unit circle from #(1, 0)# to #(−1, 0)#?',1,['0','#f(−1, 0) − f(1, 0) = 1 − 1#.'],[
['−2','You subtracted the #x# values #−1 − 1#. The potential is #x²#, equal to 1 at both ends. Rule: apply #f# first, then subtract.'],
['2','You added the two end values. A change is a difference: #1 − 1#. Rule: #f(B) − f(A)#.'],
['#π#','That is the length of the half circle. Work by a gradient depends only on the ends. Rule: length plays no part.']],
()=>Math.abs(circle((x,y)=>[2*x,0],1,0,PI))<1e-6)]},
{v:[
qq('hs1','Is it conservative?','Which field has zero work round every closed loop?',0,['#(y, x)#','It is #∇(xy)#: round the unit circle the change in #xy# is #0 − 0#.'],[
['#(y, −x)#','#P_y = 1, Q_x = −1#. Round the unit circle it gives #−2π#. Rule: every loop 0 needs a potential.'],
['#(0, x)#','#P_y = 0, Q_x = 1#. Round a unit square it gives 1. Rule: compare #P_y# with #Q_x#.'],
['#(y, 0)#','Two paths from #(0, 0)# to #(1, 1)# gave 0 and 1, so their loop gives 1. Rule: path dependence breaks it.']],
()=>Math.abs(circle((x,y)=>[y,x],1))<1e-6&&Math.abs(circle((x,y)=>[y,-x],1)+2*PI)<1e-6),
qq('hs1','Is it conservative?','Which field is path dependent?',2,['#(x, x)#','#P_y = 0# but #Q_x = 1#.'],[
['#(x, y)#','This is #∇((x² + y²)/2)#, so every loop gives 0. #P_y = Q_x = 0#. Rule: a potential means path independence.'],
['#(2xy, x^2)#','#P_y = 2x = Q_x#, potential #x²y#. Different letters on each side are fine. Rule: test #P_y = Q_x#.'],
['#(1, 1)#','A constant field is #∇(x + y)#: any path gives the change in #x + y#. Rule: constant fields are conservative.']],
()=>near(poly((x,y)=>[x,x],[0,0],[1,0],[1,1],[0,1],[0,0]),1))]}]}
});
function same2(a,b){return a.every((v,i)=>near(v,b[i]))}
}
