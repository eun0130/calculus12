/* University prep day 59. Systems with eigenvalues: x' = Ax, pairs, fate of the origin. */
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

/* x' = Ax, 2 by 2: state at time t from start v */
const mv=(A,v)=>[A[0][0]*v[0]+A[0][1]*v[1],A[1][0]*v[0]+A[1][1]*v[1]];
const rks=(A,v,t,n=2000)=>{const h=t/n,add=(a,b,c)=>[a[0]+c*b[0],a[1]+c*b[1]];let x=v;for(let i=0;i<n;i++){const a=mv(A,x),b=mv(A,add(x,a,h/2)),c=mv(A,add(x,b,h/2)),d=mv(A,add(x,c,h));x=[x[0]+h*(a[0]+2*b[0]+2*c[0]+d[0])/6,x[1]+h*(a[1]+2*b[1]+2*c[1]+d[1])/6]}return x};
const eig=(A,l,v)=>mv(A,v).every((z,i)=>near(z,l*v[i]))&&(v[0]!==0||v[1]!==0);
const chi=(A,l)=>l*l-(A[0][0]+A[1][1])*l+A[0][0]*A[1][1]-A[0][1]*A[1][0];
const same=(a,b,t=1e-4)=>near(a[0],b[0],t)&&near(a[1],b[1],t);
const PI=Math.PI, M=[[2,1],[1,2]];

/* arrows of x' = Ax as short marks, with two eigen lines */
const field=(A,lines,H_=150)=>{const it=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){if(!i&&!j)continue;const [a,b]=mv(A,[i,j]),n=Math.hypot(a,b)||1;const u=a/n,v=b/n,x=i+.55*u,y=j+.55*v;it.push(['seg',i,j,x,y,'blue'],['seg',x,y,x-.2*u-.12*v,y-.2*v+.12*u,'blue'],['seg',x,y,x-.2*u+.12*v,y-.2*v-.12*u,'blue'])}for(const [a,b] of lines)it.push(['seg',-2.5*a,-2.5*b,2.5*a,2.5*b,'red',true]);return plot({x:[-3,3],y:[-2.8,2.8],h:H_,xt:[],yt:[],items:it})};

LESSON({id:'u59',min:40,
easy:{
goals:[['Write two linked rates as one matrix equation',''],['Build solutions from eigenvalues and eigenvectors',''],['Fit the start and say if things settle or grow','']],
idea:[
sc('why','Two quantities, linked',[say('Often one quantity changes because of another: rabbits and foxes, or two tanks. In Calculus 12 you solved one equation. Now solve two together.'),{uses:[['Ecology','','Predators and prey.',''],['Circuits','','Currents in linked loops.',''],['Chemistry','','Amounts in a chain of reactions.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** A linear **[[usysode|system]]** is #x′ = Ax#, where x is a list of quantities and A a matrix. If #Av = λv# ([[ueigen|eigenvector]]), then #x = e^{λt} v# is a solution.'),p('**Reason.** #x′ = λ e^{λt} v = e^{λt} Av = Ax#.'),p('**Tiny check.** #A = [2, 1; 1, 2]#, #v = (1, 1)#: #Av = (3, 3) = 3v#, so #e^{3t}(1, 1)# works.')]),
sc('book2','One full example',[p('**Question.** #x′ = 2x + y#, #y′ = x + 2y#, start (4, 2).'),p('**Eigen pairs.** 3 with (1, 1), and 1 with (1, −1).'),p('**All solutions.** #C_1 e^{3t}(1, 1) + C_2 e^{t}(1, −1)#.'),p('**Start.** #C_1 + C_2 = 4#, #C_1 − C_2 = 2#: 3 and 1.'),p('**Answer.** #x = 3e^{3t} + e^{t}#, #y = 3e^{3t} − e^{t}#.')]),
sc('field','Arrows and straight roads',[{fig:()=>field(M,[[1,1],[1,-1]])},say('Each blue arrow shows where the point moves next. On the red eigen lines the motion stays straight.')]),
sc('signs','Grow, fade or split',[{table:[[['#λ# values',''],['the origin','']],[['both negative',''],['pulls everything in','']],[['both positive',''],['pushes everything out','']],[['one of each',''],['a saddle: in one way, out another','']]]},p('#e^{λt}# grows for positive #λ# and fades for negative #λ#.')]),
sc('mist','The common mistake',[{vs:[{t:['Wrong',''],l:['x = e^{Ax}','x = e^{3t}']},{t:['Right',''],l:['x = C_1 e^{3t} v','+ C_2 e^{t} w']}]},say('One exponential per eigenvalue, each carrying its own vector. Keep the vector attached.')])],
steps:[
sc('s1','Already separate',[walk('x′ = 2x, y′ = −y',[['x = C e^{2t}','x does not use y, so solve it alone.'],['y = D e^{−t}','Same for y, with #k = −1#.'],['A = [2, 0; 0, −1]','A diagonal matrix: the eigenvalues are 2 and −1.']])]),
sc('s2','A linked pair',[walk('x′ = 2x + y, y′ = x + 2y',[['(2 − λ)^2 − 1 = 0','The determinant of #A − λI# must be 0.'],['λ = 3, 1','Since #2 − λ = ±1#.'],['v = (1, 1), (1, −1)','Solve #(A − λI)v = 0# for each #λ#.'],['x = C_1 e^{3t} + C_2 e^{t}','First entries of the two pieces; y gets a minus.']])]),
sc('s3','Fit a start',[walk('A = [1, 2; 3, 0], x(0) = (3, −2)',[['λ^2 − λ − 6 = 0','Trace 1, determinant −6.'],['λ = 3, v = (1, 1)','Check: #A(1,1) = (3, 3)#.'],['λ = −2, w = (2, −3)','Check: #Aw = (−4, 6) = −2w#.'],['C_1 = 1, C_2 = 1','#v + w = (3, −2)#, the start.']])])],
drill:[
D('x′ = 3x, y′ = y, (x, y)(0) = (2, 5), x(1) = ?','Solve x by itself.',[['x = C e^{3t}','#x′ = 3x# has nothing to do with y.'],['C = 2','At #t = 0#, x is 2.'],['x(1) = 2e^3','Put #t = 1#.']],
 H('A diagonal system splits into separate equations, each with its own exponential.','x′ = 4x, y′ = −y',[['x = Ce^{4t}, y = De^{−t}','One letter each.']],'#x′ = −2x#, #y′ = 3y#. Which is #y(t)# with #y(0) = 4#?','y = ?',['4e^{3t}','4e^{−2t}','e^{3t} + 4'],'y uses only 3. #4e^{−2t}# takes x’s rate; adding 4 breaks #y′ = 3y#. Rule: #y = y(0)e^{kt}#.'),()=>near(rks([[3,0],[0,1]],[2,5],1)[0],2*E(3))),
D('A = [0, 1; 1, 0], x(0) = (2, 0), x(ln 2) = ? \\t{ (first entry)}','Eigenvalues are 1 and −1.',[['(1, 1), (1, −1)','Eigenvectors for 1 and −1.'],['x = e^{t} + e^{−t}','Start (2, 0) splits into one of each.'],['2 + \\frac{1}{2} = \\frac{5}{2}','#e^{ln 2} = 2#.']],
 H('Split the start vector into eigenvectors, then give each its exponential.','(2, 0) = (1, 1) + (1, −1)',[['C_1 = C_2 = 1','Add the two to see it.']],'Write (6, 2) as #C(1,1) + D(1,−1)#.','C, D = ?',['4, 2','6, 2','2, 4'],'#4 + 2 = 6# and #4 − 2 = 2#. 6, 2 copies the start; 2, 4 gives (6, −2). Rule: solve #C + D# and #C − D#.'),()=>near(rks([[0,1],[1,0]],[2,0],Math.log(2))[0],2.5)),
D('A = [4, 1; 2, 3], x(0) = (3, 0), x(ln 2) = ? \\t{ (first entry)}','Trace 7, determinant 10.',[['λ = 5, (1, 1); λ = 2, (1, −2)','From #λ² − 7λ + 10 = 0#.'],['(3, 0) = 2(1, 1) + (1, −2)','So #C_1 = 2# and #C_2 = 1#.'],['2 · 32 + 4 = 68','#e^{5 ln 2} = 32#, #e^{2 ln 2} = 4#.']],
 H('Eigenvalues of a 2 by 2: #λ^2 − (trace)λ + det = 0#.','[4, 1; 2, 3]',[['λ = 5, 2','7 is the sum, 10 the product.']],'Eigenvalues of [3, 1; 1, 3]?','λ = ?',['4, 2','3, 3','6, 8'],'Sum 6 and product 8 give 4 and 2. 3, 3 has product 9; 6 and 8 are trace and det themselves. Rule: solve #λ^2 − trλ + det = 0#.'),()=>near(rks([[4,1],[2,3]],[3,0],Math.log(2))[0],68)),
D('A = [1, 1; 4, 1], x(0) = (2, 0), y(ln 2) = ?','Eigenvalues 3 and −1.',[['(1, 2) \\t{ and } (1, −2)','Eigenvectors for 3 and −1.'],['C_1 = C_2 = 1','Their sum is (2, 0).'],['y = 2·8 − 2·\\frac{1}{2} = 15','y uses the second entries 2 and −2.']],
 H('The second quantity uses the second entries of the eigenvectors.','v = (1, 2), e^{3t}',[['y = 2e^{3t}','Second entry is 2.']],'#x = e^{5t}(3, −1)#. What is #y(t)#?','y = ?',['−e^{5t}','3e^{5t}','e^{−5t}'],'The second entry is −1. #3e^{5t}# is x; #e^{−5t}# moves the sign into the power. Rule: entry times #e^{λt}#.'),()=>near(rks([[1,1],[4,1]],[2,0],Math.log(2))[1],15))],
memo:{t:['Systems',''],cards:[['#x′ = Ax#',['one matrix equation','']],['#Av = λv#','#e^{λt} v#'],['General',['#C_1 e^{λt}v + C_2 e^{μt}w#','']],['All λ < 0',['everything goes to 0','']]]},
mix:[
{v:[
qq('s2','Pure solution','#A = [2, 1; 1, 2]#. Which solves #x′ = Ax#?',0,['#e^{3t}(1, 1)#','#A(1, 1) = (3, 3) = 3(1, 1)#, so the rate 3 goes in the power.'],[
['#e^{3t}(1, −1)#','Wrong partner: #A(1, −1) = (1, −1)#, so this vector needs rate 1, not 3. Rule: keep the pair together.'],
['#e^{t}(1, 1)#','#A(1, 1) = (3, 3)# but the slope is (1, 1) at #t = 0#. Rule: the power is the eigenvalue of that vector.'],
['#3e^{t}(1, 1)#','The eigenvalue went in front. Slope #(3, 3) e^t#, but #Ax = (9, 9)e^t#. Rule: #λ# goes in the power.']],
()=>eig(M,3,[1,1])&&!eig(M,3,[1,-1])&&!eig(M,1,[1,1]),'x = e^{3t}(1, 1)',[['Av = (3, 3)','Multiply the matrix by the vector.'],['= 3v','So #λ = 3#.'],['x = e^{3t} v','Attach the exponential.']]),
qq('s2','Pure solution','#A = [1, 2; 3, 0]#. Which solves #x′ = Ax#?',2,['#e^{−2t}(2, −3)#','#A(2, −3) = (−4, 6) = −2(2, −3)#.'],[
['#e^{2t}(2, −3)#','Sign of #λ#: #A(2, −3)# is −2 times the vector. At #t = 0# the slope must be (−4, 6). Rule: copy the sign.'],
['#e^{−2t}(1, 1)#','#A(1, 1) = (3, 3)#, rate 3, not −2. Rule: each eigenvector has its own eigenvalue.'],
['#e^{3t}(2, −3)#','#A(2, −3) = (−4, 6)#, not (6, −9). Rule: pair #λ = 3# with (1, 1).']],
()=>eig([[1,2],[3,0]],-2,[2,-3])&&!eig([[1,2],[3,0]],2,[2,-3])&&!eig([[1,2],[3,0]],-2,[1,1]),'x = e^{−2t}(2, −3)',[['Av = (−4, 6)','Multiply each row of A into the vector.'],['= −2v','So #λ = −2#.'],['x = e^{−2t} v','The eigenvalue goes into the power.']])],
help:[H('Multiply A by the vector. The result must be a number times the vector; that number is the power.','A = [3, 0; 0, 1], v = (1, 0)',[['Av = (3, 0), so e^{3t}v','#λ = 3#.']],'#A = [2, 0; 0, 5]#. Which solves #x′ = Ax#?','x = ?',['e^{5t}(0, 1)','e^{2t}(0, 1)','e^{5t}(1, 0)'],'#A(0, 1) = (0, 5) = 5(0, 1)#. So #e^{2t}(0, 1)# has the wrong rate, and #A(1, 0) = 2(1, 0)# needs rate 2, not 5. Rule: match vector and #λ#.')]},
{v:[
qq('signs','Fate','Eigenvalues −1 and −4. What happens as #t → ∞#?',3,['#\\t{all go to 0}#','Both #e^{−t}# and #e^{−4t}# fade.'],[
['#\\t{all grow}#','Negative powers shrink: #e^{−4} = 0.018#. Rule: the sign of #λ# decides.'],
['#\\t{they circle}#','Circling needs complex #λ#. −1 and −4 are real, so each piece moves on a straight line, for example #e^{−t}v#. Rule: no i, no turning.'],
['#\\t{saddle}#','A saddle needs one positive and one negative. Here both are below 0. Rule: compare signs.']],
()=>E(-10)<1e-3&&E(-40)<1e-3,'all → 0',[['e^{−t} \\t{ fades}','A negative power shrinks as t grows.'],['e^{−4t} \\t{ fades}','A larger negative rate fades faster.'],['x → 0','Any mix fades.']]),
qq('signs','Fate','Eigenvalues 2 and −3. What is true?',1,['#\\t{saddle}#','#e^{2t}# grows and #e^{−3t}# fades: one direction each.'],[
['#\\t{all go to 0}#','The #e^{2t}# part grows: #e^{10}# is 22000. Only starts on the fading line go to 0. Rule: any positive #λ# escapes.'],
['#\\t{all on lines}#','Only the two eigen lines stay straight. A mix #e^{2t}v + e^{−3t}w# bends. Rule: mixes curve.'],
['#\\t{circles}#','Circles need #λ = ±iω#. 2 and −3 are real, so #e^{2t}v# only stretches along its line. Rule: real #λ# does not turn.']],
()=>E(10)>1e3&&E(-15)<1e-3,'saddle',[['e^{2t} \\t{ grows}','The rate 2 is positive, so it grows.'],['e^{−3t} \\t{ fades}','The rate −3 is negative, so this part shrinks.'],['saddle','Out along one line, in along the other.']])],
help:[H('Positive #λ# grows, negative #λ# fades. One of each is a saddle.','λ = 1, 2',[['moves out','Both eigenvalues are positive, so both grow.']],'#λ = −5#, −6 means…','x → ?',['0','∞','−5'],'#e^{−5t}# and #e^{−6t}# fade to 0. ∞ is for positive #λ#; −5 is a rate, not a place. Rule: sign of #λ#.')]}],
test:[
{v:[
qq('book1','Rewrite','With #v = y′#, #y″ + 3y′ + 2y = 0# becomes #(y, v)′ = A(y, v)#. A = ?',1,['#[0, 1; −2, −3]#','#y′ = v# and #v′ = −2y − 3v#.'],[
['#[0, 1; 2, 3]#','Signs lost: move terms across. At #(1, 0)#, #v′# must be −2; yours gives 2. Rule: solve for #y″# first.'],
['#[0, 1; −3, −2]#','Coefficients swapped: y goes with 2. At (1, 0), #v′ = −2#, not −3. Rule: column 1 belongs to y.'],
['#[1, 0; −2, −3]#','The first row must say #y′ = v#, that is (0, 1). Yours says #y′ = y#. Rule: row 1 is (0, 1).']],
()=>same(mv([[0,1],[-2,-3]],[2,5]),[5,-3*5-2*2])),
qq('book1','Rewrite','With #v = y′#, #y″ − 5y′ + 6y = 0# becomes #(y, v)′ = A(y, v)#. A = ?',3,['#[0, 1; −6, 5]#','From #y″ = 5y′ − 6y#: #y′ = v# and #v′ = −6y + 5v#.'],[
['#[0, 1; 6, −5]#','You did not move the terms: #v′ = 5v − 6y#. At #(1, 0)#, #v′ = −6#, not 6. Rule: solve for #y″#.'],
['#[0, 1; 5, −6]#','Columns swapped. y has the −6: at #(1, 0)#, #v′ = −6#, but yours gives 5. Rule: column 1 is y.'],
['#[0, 1; −6, −5]#','Sign of the #y′# term: moving #−5y′# across gives #+5v#. At #(0, 1)#, #v′ = 5#, yours gives −5. Rule: change sign once.']],
()=>same(mv([[0,1],[-6,5]],[1,4]),[4,5*4-6]))]},
{v:[
qq('s2','Eigenvalues','Eigenvalues of #[1, 2; 2, 1]#?',0,['3, −1','Trace 2, det #1 − 4 = −3#: #λ² − 2λ − 3 = (λ − 3)(λ + 1)#.'],[
['1, 1','You read the diagonal. That works only for triangular matrices. At #λ = 1#: #0 − 4 ≠ 0#. Rule: solve #det(A − λI) = 0#.'],
['3, 1','Sum must be the trace 2, yet #3 + 1 = 4#. At #λ = 1# the determinant is −4. Rule: check the trace.'],
['−3, 1','Signs flipped: #(1 − (−3))² − 4 = 12#. Rule: put each #λ# back.']],
()=>[3,-1].every(l=>chi([[1,2],[2,1]],l)===0)),
qq('s2','Eigenvalues','Eigenvalues of #[4, 1; 2, 3]#?',2,['5, 2','Trace 7, det #12 − 2 = 10#: #λ² − 7λ + 10 = (λ − 5)(λ − 2)#.'],[
['4, 3','The diagonal, but the matrix is not triangular. Product 12, det 10. Rule: use #det(A − λI)#.'],
['6, 1','Sum 7 is right but product 6 is not det 10. Rule: check both trace and det.'],
['−5, −2','Signs flipped: sum −7, trace 7. Rule: trace = sum of eigenvalues.']],
()=>[5,2].every(l=>chi([[4,1],[2,3]],l)===0))]},
{v:[
qq('field','Velocity','#A = [2, 1; 1, 2]#. At the point (1, 3), #x′# = ?',2,['(5, 7)','Multiply: (2·1 + 3, 1 + 2·3).'],[
['(2, 6)','You used only the diagonal. The off terms add 3 and 1. Rule: row times column.'],
['(3, 4)','You added 2 and 1 to the point. A must multiply it: row 1 gives #2 · 1 + 1 · 3 = 5#. Rule: #x′ = Ax#.'],
['(7, 5)','Rows swapped: the first entry is 2·1 + 1·3 = 5. Rule: row 1 gives #x′#.']],
()=>same(mv(M,[1,3]),[5,7])),
qq('field','Velocity','#A = [0, −1; 1, 0]#. At (2, 3), #x′# = ?',1,['(−3, 2)','First row −3, second row 2.'],[
['(3, 2)','The minus in row 1 is lost: 0·2 + (−1)·3 = −3. Rule: keep signs.'],
['(3, −2)','Sign moved to the wrong row. Row 2 is (1, 0): 1·2 = 2. Rule: row by row.'],
['(2, 3)','That is the point itself. #A(2, 3) = (0 · 2 − 1 · 3, 1 · 2 + 0 · 3) = (−3, 2)#: a quarter turn. Rule: multiply by A.']],
()=>same(mv([[0,-1],[1,0]],[2,3]),[-3,2]))]},
{v:[
qq('s3','Constants','#x = C_1 e^{3t}(1, 1) + C_2 e^{t}(1, −1)#, #x(0) = (5, 1)#. #C_1, C_2#?',3,['3, 2','#C_1 + C_2 = 5# and #C_1 − C_2 = 1#.'],[
['5, 1','You copied the start. Then #x(0) = (6, 4)#. Rule: the start must be split into eigenvectors.'],
['2, 3','Swapped: #x(0) = (5, −1)#. Rule: #C_1# goes with (1, 1).'],
['6, 4','You did not halve: #x(0) = (10, 2)#. Rule: #C_1 = (5 + 1)/2#.']],
()=>3+2===5&&3-2===1),
qq('s3','Constants','Same formula with #x(0) = (0, 4)#. #C_1, C_2#?',0,['2, −2','#C_1 + C_2 = 0# and #C_1 − C_2 = 4#.'],[
['0, 4','Copying the start gives #x(0) = (4, −4)#. Rule: solve the two equations.'],
['−2, 2','Swapped signs: #x(0) = (0, −4)#. Rule: check the second entry.'],
['4, −4','Forgot to halve: #x(0) = (0, 8)#. Rule: add the equations: #2C_1 = 4#.']],
()=>2+(-2)===0&&2-(-2)===4)]}]},

hard:{
goals:[['Prove the general solution by diagonalizing',''],['Turn complex eigenvalues into real solutions',''],['Classify the origin from trace and determinant','']],
idea:[
sc('hthm','General solution',[say('If A has n independent eigenvectors #v_k# with eigenvalues #λ_k#, every solution of #x′ = Ax# is #∑ C_k e^{λ_k t} v_k#.','Theorem'),p('**Proof.** Put P = the eigenvectors and #x = Pz#. Then #z′ = P^{−1}APz = Dz#: separate equations #z_k′ = λ_k z_k#. This is [[udiag|diagonalization]].')],{easy:'book1'}),
sc('hcomp','Complex eigenvalues',[say('For real A, complex eigenvalues come as a pair #α ± βi#. The real and imaginary parts of #e^{λt}v# are two real solutions.'),p('So the motion is #e^{αt}# times turning at speed #β#: a spiral, or closed loops when #α = 0#.')],{easy:'signs'}),
sc('hdef','Not enough eigenvectors',[p('#[1, 1; 0, 1]# has eigenvalue 1 twice but only one eigenvector (1, 0).'),p('The second solution gets a factor t: #x = (x_0 + y_0 t) e^{t}#, #y = y_0 e^{t}#.'),p('Same idea as the double root of a spring.')],{easy:'mist'}),
sc('htd','Trace and determinant',[{table:[[['condition',''],['type','']],['det < 0',['saddle','']],['#tr^2 < 4 det#',['spiral or centre','']],['det > 0, tr < 0',['attracting','']]]},p('#λ_1 + λ_2# equals the trace, #λ_1 λ_2# the determinant.')],{easy:'signs'})],
steps:[
sc('hs1','An inward spiral',[walk('A = [−1, −2; 2, −1], x(0) = (1, 0)',[['(λ + 1)^2 = −4','#det(A − λI) = 0#.'],['λ = −1 ± 2i','A negative square gives a complex pair.'],['x = e^{−t}(cos 2t, sin 2t)','Decay times turning.'],['|x| = e^{−t}','The distance from the origin shrinks.']])]),
sc('hs2','A spring as a system',[walk('y″ + 3y′ + 2y = 0',[['(y, v)′ = [0, 1; −2, −3](y, v)','v is the speed #y′#.'],['λ^2 + 3λ + 2 = 0','Same as the characteristic equation.'],['λ = −1, (1, −1)','Eigenvector #(1, λ)#.'],['λ = −2, (1, −2)','Both fade: overdamped.']])]),
sc('hs3','A repeated root',[walk('x′ = x + y, y′ = y',[['y = y_0 e^{t}','Solve the simple one first.'],['x′ − x = y_0 e^{t}','A linear equation for x.'],['(e^{−t}x)′ = y_0','Multiply by the factor #e^{−t}#.'],['x = (x_0 + y_0 t) e^{t}','Integrate and divide.']])])],
drill:[
D('A = [0, 1; −4, 0], x(0) = (1, 0), x_1(\\frac{π}{2}) = ?','This is a spring #y″ = −4y#.',[['λ = ±2i','#λ² + 4 = 0#.'],['x_1 = cos 2t','Start at rest at 1.'],['cos π = −1','Half a swing.']],
 H('Pure imaginary eigenvalues ±wi give cos wt and sin wt.','y″ = −y',[['y = cos t','Start (1, 0).']],'#λ = ±3i#. The motion repeats every…','T = ?',['\\frac{2π}{3}','2π','3π'],'#3t# covers #2π# when #t = 2π/3#. #2π# is for #w = 1#; #3π# multiplies. Rule: #T = 2π ÷ w#.'),()=>near(rks([[0,1],[-4,0]],[1,0],PI/2)[0],-1)),
D('A = [3, 1; 0, 3], x(0) = (0, 1), x_1(1) = ?','One eigenvector only.',[['y = e^{3t}','Solve the second equation first.'],['x = t e^{3t}','#(x_0 + y_0 t)e^{3t}# with #x_0 = 0#.'],['x(1) = e^3','Put #t = 1#.']],
 H('With a repeated #λ# and one eigenvector, the first entry gets t times the second start value.','[2, 1; 0, 2]',[['x = (x_0 + y_0 t)e^{2t}','The missing eigenvector brings a factor t.']],'#A = [1, 1; 0, 1]#, start (2, 3). #x_1(t)# = ?','x_1 = ?',['(2 + 3t)e^t','2e^t','(2 + t)e^t'],'#x′ − x = 3e^t# gives #(2 + 3t)e^t#. #2e^t# ignores y; #(2 + t)e^t# forgets #y_0 = 3#. Rule: #x = (x_0 + y_0 t)e^{λt}#.'),()=>near(rks([[3,1],[0,3]],[0,1],1)[0],E(3),1e-3)),
D('x′ = y − x, y′ = x − y, (6, 2), x → ?','Two tanks exchanging.',[['(x + y)′ = 0','The total 8 stays.'],['(x − y)′ = −2(x − y)','The difference fades.'],['x → 4','Both reach half of 8.']],
 H('Look at the sum and difference when the matrix is symmetric.','x′ = y − x, y′ = x − y',[['λ = 0, −2','(1,1) and (1,−1).']],'Start (10, 4). Limit of each?','x = ?',['7','10','14'],'#(10 + 4)/2 = 7#. 10 is the start, 14 the total. Rule: #λ = 0# part keeps the average.'),()=>near(rks([[-1,1],[1,-1]],[6,2],12)[0],4))],
teach:[
['Why does an eigenvector give a solution?','','If #Av = λv#, put #x = e^{λt}v#. The left side is #λe^{λt}v#, the right is #e^{λt}Av#, the same. On that line the matrix acts like the number #λ#, so the equation is just #x′ = λx#.',''],
['Why do the pieces add?','','The equation is linear: derivatives and matrix multiplication both respect sums. With enough independent eigenvectors any start splits into them, so every start is covered, and uniqueness says there is nothing else.',''],
['What do complex eigenvalues mean?','','No real direction stays straight, so the point turns. #α# says whether it spirals in (negative) or out (positive); #β# is the turning speed. Example: #−1 ± 2i# gives #e^{−t}# times a rotation.',''],
['How does a second-order equation become a system?','','Name #v = y′#. Then #y′ = v# and #v′ = −cy − bv#. The matrix has characteristic equation #λ² + bλ + c#, the same as before, so the two methods agree.','']],
mix:[
{v:[
qq('htd','Classify','Origin for #x′ = Ax#, #A = [1, 2; −2, 1]#?',2,['#\\t{spiral out}#','#λ = 1 ± 2i#: positive real part.'],[
['#\\t{spiral in}#','Real part is +1 (trace #2 > 0#), so #e^{t}# grows. Rule: sign of #α#.'],
['#\\t{saddle}#','A saddle needs det < 0, but det = #1 + 4 = 5#. Rule: check det first.'],
['#\\t{centre}#','A centre needs #α = 0#, that is trace 0. Trace is 2. Rule: trace 0 for closed loops.']],
()=>Math.hypot(...rks([[1,2],[-2,1]],[1,0],2))>5,'spiral out',[['tr = 2, det = 5','Read the matrix.'],['4 < 20','4 is less than 20, so roots are complex.'],['α = 1 > 0','A positive real part makes it grow.']]),
qq('htd','Classify','Origin for #A = [0, 1; −1, 0]#?',0,['#\\t{centre}#','#λ^2 + 1 = 0# gives #λ = ±i#: closed circles.'],[
['#\\t{spiral in}#','Real part is 0, the distance stays. At #t = π# the point (1, 0) is at (−1, 0), still distance 1. Rule: #α = 0# means loops.'],
['#\\t{saddle}#','det = #1 > 0#, not negative. Rule: saddle means det < 0.'],
['#\\t{attracting}#','Attracting needs trace < 0. Here it is 0. Rule: sign of trace.']],
()=>near(Math.hypot(...rks([[0,1],[-1,0]],[1,0],5)),1),'centre',[['tr = 0, det = 1','Read the matrix.'],['λ = ±i','The roots have no real part.'],['|x| \\t{ constant}','With no growth the path closes into circles.']])],
help:[H('det < 0 is a saddle. Otherwise trace decides: negative attracts, positive repels, zero with det > 0 loops.','[−1, 0; 0, −2]',[['attracting','det 2, trace −3.']],'det = −6. The origin is a…','type = ?',['saddle','centre','spiral'],'Product of eigenvalues is negative, so opposite signs. A centre or spiral needs det > 0. Rule: det < 0 is a saddle.')]},
{v:[
qq('htd','All fade','For which A does every solution go to 0?',3,['#[−2, 1; 1, −2]#','Trace −4, det 3: #λ² + 4λ + 3 = 0#, so #λ = −1# and −3, both negative.'],[
['#[1, 0; 0, −5]#','One eigenvalue is 1, so #e^{t}# grows. Rule: all real parts must be negative.'],
['#[0, 1; −1, 0]#','#λ = ±i#: circles of fixed size, they never shrink. Rule: need #α < 0#.'],
['#[2, 1; 1, 2]#','#λ = 3#, 1: both grow. Rule: signs, not size.']],
()=>[-1,-3].every(l=>chi([[-2,1],[1,-2]],l)===0)&&chi([[1,0],[0,-5]],1)===0,'[−2, 1; 1, −2]',[['tr = −4, det = 3','Add the diagonal and compute the determinant.'],['λ = −1, −3','Solve #λ² + 4λ + 3 = 0# for #λ#.'],['x → 0','Both eigenvalues are negative, so both fade.']]),
qq('htd','All fade','Which A gives a saddle?',1,['#[1, 2; 2, 1]#','#det = 1 − 4 = −3 < 0#: eigenvalues 3 and −1 have opposite signs.'],[
['#[−2, 1; 1, −2]#','det = #3 > 0# and trace −4: attracting, not a saddle. Rule: saddle means det < 0.'],
['#[2, 1; 1, 2]#','det = 3, trace 4: pushes out. Rule: check the sign of det.'],
['#[0, −1; 1, 0]#','det = +1, a centre. Rule: saddle needs one positive and one negative #λ#.']],
()=>1*1-2*2<0&&chi([[1,2],[2,1]],3)===0&&chi([[1,2],[2,1]],-1)===0,'det < 0',[['det = 1 − 4','ad − bc: #1 · 1 − 2 · 2#.'],['= −3','A negative det means the two #λ# have opposite signs.'],['\\t{saddle}','One #λ# is positive and one negative.']])],
help:[H('det = ad − bc. A negative det means eigenvalues of opposite sign.','[1, 3; 3, 1]',[['det = −8','A negative det means a saddle.']],'det of [2, 5; 1, 1]?','det = ?',['−3','7','3'],'2·1 − 5·1 = −3. 7 adds, 3 swaps the order. Rule: ad − bc.')]},
{v:[
qq('hthm','Solve a part','#A = [2, 1; 1, 2]#, #x(0) = (1, 0)#. First entry #x(t)#?',0,['#\\frac{e^{3t} + e^{t}}{2}#','#(1, 0) = ((1, 1) + (1, −1))/2#, so #C_1 = C_2 = 1/2#.'],[
['#e^{2t}#','You used the diagonal entry only, as if y stayed 0. But #y′ = x ≠ 0#. Rule: split the start into eigenvectors.'],
['#e^{3t}#','(1, 0) is not an eigenvector: #A(1, 0) = (2, 1)#. Rule: it needs both pieces.'],
['#e^{3t} + e^{t}#','At #t = 0# this is 2, not 1: #C = 1/2# each. Rule: fit the start.']],
()=>near(rks(M,[1,0],.5)[0],(E(1.5)+E(.5))/2),'\\frac{e^{3t} + e^{t}}{2}',[['(1, 0) = \\frac{v + w}{2}','v = (1,1), w = (1,−1).'],['\\frac{e^{3t}v + e^{t}w}{2}','Attach the rates.'],['x = \\frac{e^{3t} + e^{t}}{2}','Read the first entry of the vector sum.']]),
qq('hthm','Solve a part','#A = [0, 1; 1, 0]#, #x(0) = (0, 1)#. First entry #x(t)#?',2,['#\\frac{e^{t} − e^{−t}}{2}#','Split (0, 1) as (v − w)/2.'],[
['#\\frac{e^{t} + e^{−t}}{2}#','At 0 this is 1, but #x(0) = 0#. That is the y entry. Rule: check the start.'],
['#e^{t}#','(0, 1) is not an eigenvector; at 0 this gives 1. Rule: use both.'],
['#t#','#x′ = y# is not constant: y grows too. At #t = 2#, x is 3.6, not 2. Rule: solve with exponentials.']],
()=>near(rks([[0,1],[1,0]],[0,1],2)[0],(E(2)-E(-2))/2),'\\frac{e^{t} − e^{−t}}{2}',[['(0, 1) = \\frac{v − w}{2}','v = (1,1), w = (1,−1).'],['\\frac{e^{t}v − e^{−t}w}{2}','Attach the rates.'],['x = \\frac{e^{t} − e^{−t}}{2}','Read the first entry of the vector sum.']])],
help:[H('Split the start into eigenvectors, attach each exponential, read the wanted entry.','(2, 0) = v + w',[['x = e^{3t} + e^{t}','First entries are 1.']],'(0, 2) as Cv + Dw, v = (1,1), w = (1,−1)?','C, D = ?',['1, −1','0, 2','−1, 1'],'#v − w = (0, 2)#. 0, 2 gives (2, −2); −1, 1 gives (0, −2). Rule: solve both entries.')]}],
test:[
{v:[
qq('hs2','Spring type','#A = [0, 1; −2, −3]#. Solutions…',1,['#\\t{fade, no swing}#','#λ = −1#, −2, both real negative.'],[
['#\\t{fade, swinging}#','#9 − 8 = 1 > 0#, so #λ# real: no cos or sin. Rule: swinging needs #tr^2 < 4 det#.'],
['#\\t{saddle}#','det = 0·(−3) − 1·(−2) = #2 > 0#. Rule: saddle needs det < 0.'],
['#\\t{grow}#','Trace is #−3 < 0#. Rule: both eigenvalues negative here.']],
()=>[-1,-2].every(l=>chi([[0,1],[-2,-3]],l)===0)),
qq('hs2','Spring type','tr #A = 0# and det #A = 4#. Solutions…',3,['#\\t{closed loops}#','#λ² − 0λ + 4 = 0# gives #±2i#: no decay, pure turning.'],[
['#\\t{fade}#','Fading needs negative real part; here it is 0. Rule: sign of trace.'],
['#\\t{saddle}#','det = #4 > 0#. Rule: saddle needs det < 0.'],
['#\\t{spiral out}#','A spiral out needs trace > 0. Rule: trace 0 gives closed loops.']],
()=>chi([[0,1],[-4,0]],0)===4&&near(rks([[0,1],[-4,0]],[1,0],PI)[0],1))]},
{v:[
qq('hs1','Complex','Eigenvalues of #[1, −1; 1, 1]#?',0,['1 ± i','#(1 − λ)² + 1 = 0#, so #1 − λ = ±i# and #λ = 1 ± i#.'],[
['2, 0','You solved #(1 − λ)² = +1#, losing the minus from bc = −1. At #λ = 0# det is 2, not 0. Rule: ad − bc.'],
['±i','You dropped the diagonal 1: trace is 2, ±i has sum 0. Rule: sum of #λ# = trace.'],
['−1 ± i','Sum −2, but the trace is 2. Rule: check the trace.']],
()=>chi([[1,-1],[1,1]],1)+(-1)===0&&chi([[1,-1],[1,1]],0)===2),
qq('hs1','Complex','Eigenvalues of #[3, −2; 4, −1]#?',2,['1 ± 2i','Trace 2, det #−3 + 8 = 5#: #λ² − 2λ + 5 = 0# gives #1 ± 2i#.'],[
['−1 ± 2i','Sum −2, trace 2. Rule: the real part is trace/2.'],
['1 ± 4i','You did not halve the root: #√(4 − 20) = 4i#, divided by 2 is #2i#. Rule: #(tr ± √(tr² − 4det))/2#.'],
['3, −1','The diagonal, but not triangular: det = 5, product −3. Rule: use #det(A − λI)#.']],
()=>chi([[3,-2],[4,-1]],1)===4&&chi([[3,-2],[4,-1]],0)===5)]},
{v:[
qq('hthm','Steady state','#x′ = y − x#, #y′ = x − y#, start (10, 0). #x →# ?',3,['5','#x + y = 10# stays, and #x − y# fades.'],[
['10','x loses to y at rate 10 at the start. At #(10, 0) x′ = −10#. Rule: rest needs #x = y#.'],
['0','x cannot drop to 0 while the total stays 10 with #x = y# at rest. Rule: conserve #x + y#.'],
['20','The total is 10, not 20, and #(x + y)′ = 0#. Rule: the sum never changes.']],
()=>near(rks([[-1,1],[1,-1]],[10,0],10)[0],5)),
qq('hthm','Steady state','Same system, start (9, 3). #x →# ?',1,['6','#x + y = 12# stays and #x − y# fades, so x ends at half of 12.'],[
['9','At #(9, 3) x′ = −6#, still moving. Rule: rest needs #x = y#.'],
['3','x moves to the average #(9 + 3)/2 = 6#, not to y’s start. At #x = 3#, y would be 9 and #x′ = 6 ≠ 0#. Rule: average of the two.'],
['0','#x + y = 12# stays, so both cannot reach 0. Rule: conserve the sum.']],
()=>near(rks([[-1,1],[1,-1]],[9,3],10)[0],6))]}]}
});
}
