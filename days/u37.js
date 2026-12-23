/* University prep day 37. Span, basis, dimension. Vectors are written (x, y); a matrix [a, b; c, d] row by row. */
{
const W=l=>l.map(([a,b])=>[a,b,'']);
/* qq: the right option goes to position ok, the three wrong ones fill the rest */
const qq=(see,skill,en,ok,right,wrong,chk,sol,steps)=>{const o=wrong.map(([v,w])=>[v,w,'']);o.splice(ok,0,[right[0],right[1],'']);return{see,skill:[skill,''],en,ko:'',ok,o,chk,...(sol?{sol}:{}),...(steps?{steps:W(steps)}:{})}};
const H=(say,q,steps,ask,cq,o,why)=>({say:[say,''],q,steps:W(steps),ck:{ask:[ask,''],q:cq,o:o.map(v=>/^#[^#]*#$/.test(v)?v.slice(1,-1):/[A-Za-z]{2}/.test(v)&&!v.includes('\\')?[v,'']:v),why:[why,'']}});
const D=(q,hint,steps,help,chk)=>({q,hint:[hint,''],steps:W(steps),help:[help],chk});
const sc=(id,t,b,more)=>({id,t:[t,''],b,...more});
const say=(s,h)=>h?{say:[s,''],head:[h,'']}:{say:[s,'']};
const p=s=>({p:[s,'']});
const walk=(q,l)=>({q,walk:W(l)});
/* rank of a list of vectors by row reduction */
const rank=V=>{const A=V.map(v=>v.slice());let r=0;for(let c=0;c<A[0].length&&r<A.length;c++){let k=r;while(k<A.length&&Math.abs(A[k][c])<1e-9)k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];for(let i=r+1;i<A.length;i++){const f=A[i][c]/A[r][c];A[i]=A[i].map((x,j)=>x-f*A[r][j])}r++}return r};
/* a u + b v + ... */
const comb=(c,V)=>V[0].map((_,i)=>V.reduce((s,v,k)=>s+c[k]*v[i],0));
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>Math.abs(x-b[i])<1e-9);

/* two arrows u, v and the point a u + b v */
const mix2=(u,v,a,b,h=180)=>plot({x:[-4,10],y:[-2,6],h,items:[['seg',0,0,a*u[0],a*u[1],'red'],['seg',a*u[0],a*u[1],a*u[0]+b*v[0],a*u[1]+b*v[1],'blue'],['dot',a*u[0]+b*v[0],a*u[1]+b*v[1],'('+neg(a*u[0]+b*v[0])+', '+neg(a*u[1]+b*v[1])+')']]});
const lineFig=(h=170)=>plot({x:[-6,8],y:[-4,6],h,items:[['f',x=>x/2,'sky'],['seg',0,0,2,1,'red'],['dot',2,1,'(2, 1)'],['dot',4,2],['dot',6,3],['dot',-4,-2,'(−4, −2)']]});

LESSON({id:'u37',min:40,init:{},
easy:{
goals:[['Mix vectors with numbers and find the point',''],['Tell if vectors reach a line or the whole plane',''],['Say what a basis and a dimension are','']],
idea:[
sc('why','Where can you get to?',[say('You have a few arrows. You may stretch each one by any number and add them. Which points can you reach?'),{uses:[['Colour','','Every screen colour is a mix of red, green, blue.',''],['Equations','','Is there a solution at all?',''],['Data','','How few directions describe the data?','']]},p('A vector here is a pair like (2, 1): 2 right, 1 up.')]),
sc('book1','The idea, in full',[p('**Statement.** A **combination** of u and v is #a u + b v#. All combinations form the [[uspan]] of u and v.'),p('**Reason.** #a# slides you along u and #b# along v. If v is just a copy of u, you never leave one line.'),p('**Tiny check.** #u = (1, 0)#, #v = (0, 1)#: then #a u + b v = (a, b)#, every point of the plane. With #v = (2, 0)# you only get points #(a + 2b, 0)#.')]),
sc('book2','One full example',[p('**Question.** Can (8, 9) be made from (2, 1) and (1, 3)?'),p('**Set up.** #a (2, 1) + b (1, 3) = (8, 9)#, so #2a + b = 8# and #a + 3b = 9#.'),p('**Solve.** From the first, #b = 8 − 2a#. Then #a + 24 − 6a = 9#, so #a = 3# and #b = 2#.'),p('**Check.** #3 (2, 1) + 2 (1, 3) = (6, 3) + (2, 6) = (8, 9)#.')]),
sc('live','Mix two arrows',[{slide:{min:-1,max:3,step:1,v:2,t:['Number a (b stays 1)',''],},live:a=>({fig:mix2([2,1],[1,2],a,1),say:['Red is a × (2, 1), blue is (1, 2). Changing a slides the point along a line.','']})}]),
sc('line','Same direction: only a line',[{fig:lineFig},say('(2, 1), (4, 2), (−4, −2) all lie on one line. Mixing copies of one arrow never leaves it. Such vectors are **dependent**.')]),
sc('basis','Basis and dimension',[{table:[['vectors','reach','basis?'],['(1, 0)','a line','not of the plane'],['(1, 0), (0, 1)','plane','yes'],['(1, 0), (0, 1), (1, 1)','plane','no, one spare']]},say('A [[ubasis|basis]] reaches everything with nothing spare. The **dimension** is how many vectors it has: the plane has 2.')]),
sc('test2','A quick test for two arrows',[p('Put them as columns of a matrix and use the [[udet]].'),{math:'\\t{det } [a, b; c, d] = ad − bc'},p('Not 0: the two arrows fill the plane (a basis). Zero: they lie on one line.'),p('Example: (2, 1), (1, 3): #6 − 1 = 5#, a basis. (2, 4), (3, 6): #12 − 12 = 0#, one line.')]),
sc('map','How it connects',[{map:[['uspan','Today: what you can reach',''],['ubasis','Today: nothing spare',''],['udet','Tests two vectors in the plane',''],['ueigen','Next: special directions','']]}])],
steps:[
sc('s1','Build a point',[walk('a (2, 1) + b (1, 3) = (7, 11)',[['2a + b = 7','The x parts must match: a times 2 plus b times 1 is 7.'],['a + 3b = 11','The y parts must match: a times 1 plus b times 3 is 11.'],['b = 7 − 2a, a + 21 − 6a = 11','Use the first equation to remove b, leaving one unknown.'],['a = 2, b = 3','Check: (4, 2) + (3, 9) = (7, 11).']])]),
sc('s2','One line or the plane?',[walk('(2, 4) \\t{ and } (3, 6)',[['2 · 6 − 3 · 4 = 0','The determinant of the columns.'],['(3, 6) = 1.5 · (2, 4)','6 ÷ 4 = 1.5 and 3 ÷ 2 = 1.5, the same factor in both parts.'],['\\t{span is a line}','All mixes are multiples of (1, 2).']])]),
sc('s3','Three in space',[walk('(1, 0, 1), (0, 1, 1), (1, 1, 2)',[['(1, 0, 1) + (0, 1, 1)','Test whether the third vector can be built from the other two.'],['= (1, 1, 2)','It adds no new direction, so it is spare.'],['\\t{dimension } 2','Only two directions are new, so they fill a flat plane.']])])],
drill:[
D('3 (1, 2) − 2 (2, 1) = ?','Multiply each, then subtract part by part.',[['(3, 6) − (4, 2)','Each vector is scaled before anything is subtracted.'],['(−1, 4)','Subtract x from x, y from y.']],
 H('Multiply every part of a vector by the number, then add matching parts.','2 (1, 3) + (4, 0)',[['(2, 6) + (4, 0) = (6, 6)','x adds to x (2 + 4) and y to y (6 + 0).']],'Find 2 (3, 1) − (1, 1).','2 (3, 1) − (1, 1)',['(5, 1)','(4, 0)','(7, 3)'],'(6, 2) − (1, 1) = (5, 1). (4, 0) subtracts first and doubles after, 2 · (2, 0); (7, 3) adds. Check x: 2 · 3 − 1 = 5. Rule: scale each vector first, then subtract part by part.'),()=>eq(comb([3,-2],[[1,2],[2,1]]),[-1,4])),
D('a (1, 1) + b (1, −1) = (7, 3): a, b = ?','Write one equation per coordinate.',[['a + b = 7, a − b = 3','One equation for the x parts and one for the y parts.'],['2a = 10, a = 5','Adding the equations cancels b.'],['b = 2','Put a = 5 back into a + b = 7.']],
 H('A combination gives one equation for x and one for y. Solve the pair.','a (1, 0) + b (0, 1) = (4, 9)',[['a = 4, b = 9','Each arrow moves one coordinate.']],'a (1, 1) + b (1, −1) = (4, 0). Find a.','a + b = 4, a − b = 0',['2','4','0'],'Adding the equations gives 2a = 4, so a = 2 (and b = 2). The 4 is a + b, the 0 is a − b. Check: 2 (1, 1) + 2 (1, −1) = (4, 0). Rule: solve both equations, then put the answer back.'),()=>eq(comb([5,2],[[1,1],[1,-1]]),[7,3])),
D('(3, k) \\t{ and } (6, 8) \\t{ are dependent}: k = ?','Dependent means the determinant is 0.',[['3 · 8 − 6 · k = 0','Dependent means det = 0 for the columns (3, k) and (6, 8).'],['k = 4','24 = 6k, and (6, 8) is then twice (3, 4).']],
 H('Two vectors are dependent when one is a multiple of the other, so ad − bc = 0.','(1, k), (2, 6)',[['1 · 6 − 2k = 0, k = 3','det = 6 − 2k is 0 at k = 3, where (2, 6) = 2 (1, 3).']],'For which k are (2, k) and (4, 10) on one line?','20 − 4k = 0',['5','20','10'],'2 · 10 − 4k = 0 gives 4k = 20, so k = 5. The 20 is 4k, not k; the 10 copies an entry: det = 20 − 40 = −20. Check: (4, 10) = 2 (2, 5). Rule: one line means ad − bc = 0.'),()=>rank([[3,4],[6,8]])===1),
D('\\t{dimension of span of } (1, 2), (2, 4), (3, 6)','Count new directions.',[['(2, 4) = 2 (1, 2)','It is 2 times the first, so it adds nothing new.'],['(3, 6) = 3 (1, 2)','It is 3 times the first, so it adds nothing new.'],['\\t{dimension } 1','Only one direction is left, (1, 2).']],
 H('Dimension counts independent directions, not how many vectors you were given.','(1, 0), (5, 0)',[['(5, 0) = 5 (1, 0)','Only one direction: dimension 1.']],'Dimension of the span of (0, 1), (0, 4), (0, −2)?','?',['1','3','2'],'(0, 4) = 4 (0, 1) and (0, −2) = −2 (0, 1): one direction, dimension 1. The 3 counts vectors, the 2 counts coordinates. Rule: dimension counts independent directions.'),()=>rank([[1,2],[2,4],[3,6]])===1)],
memo:{t:['Span and basis',''],cards:[['Span',['all #a u + b v#','']],['Dependent',['one is a mix of others','']],['Basis',['reaches all, nothing spare','']],['Dimension',['size of a basis','']]]},
mix:[
{v:[
qq('basis','Finding a basis','Which pair is a basis of the plane?',0,['(1, 2), (2, 1)','det = 1 · 1 − 2 · 2 = −3 ≠ 0, so they point different ways and fill the plane.'],[
['(1, 2), (2, 4)','(2, 4) is 2 × (1, 2), so both sit on one line: det = 4 − 4 = 0. You saw two vectors and counted two directions. Rule: a basis needs independent vectors.'],
['(1, 0), (0, 1), (1, 1)','Three vectors, but (1, 1) = (1, 0) + (0, 1) is spare. A basis has nothing spare, and the plane needs exactly 2. Rule: basis = spans with no waste.'],
['(3, 1) alone','One arrow reaches only its line: (3, 1) times any number never gives (0, 1). The plane needs 2 independent vectors. Rule: basis size = dimension.']],
()=>rank([[1,2],[2,1]])===2&&rank([[1,2],[2,4]])===1,'1 · 1 − 2 · 2 = −3',[['\\t{det} = 1 − 4 = −3','A nonzero det means the two arrows point different ways.'],['\\t{two independent}','Two independent arrows in the plane reach every point.']]),
qq('line','Outside the span','Which point is NOT in the span of (2, 1)?',3,['(6, 4)','6 = 3 · 2 needs y = 3, not 4.'],[
['(4, 2)','It is 2 × (2, 1), so you can reach it with a = 2. Rule: in the span means some number a gives a (2, 1) = the point.'],
['(−2, −1)','Negative numbers are allowed: a = −1 gives (−2, −1). A span goes both ways along the line. Rule: a may be any real number.'],
['(0, 0)','a = 0 gives (0, 0), so the start is in every span. Check: 0 × (2, 1) = (0, 0). Rule: the zero vector always belongs.']],
()=>rank([[2,1],[6,4]])===2&&rank([[2,1],[4,2]])===1,'6 = 2a, a = 3, but 3 · 1 = 3 != 4',[['a = 3','The first coordinate says 2a = 6.'],['y = 3 != 4','With a = 3 the second coordinate is 3, but the point needs 4.']])],
help:[H('A point is in the span of one arrow if one number a works for both coordinates.','(9, 3) \\t{ from } (3, 1)',[['a = 3 \\t{for} x, 3 · 1 = 3','One number works for both coordinates, so the point is reached.']],'Is (10, 4) in the span of (5, 2)?','(10, 4) = 2 (5, 2)',['yes','no','only x matches'],'a = 2 gives 2 (5, 2) = (10, 4): both parts match, so yes. "No" and "only x" skip y: 4 ÷ 2 = 2, the same number as 10 ÷ 5. Rule: in the span when one number works for both coordinates.')]},
{v:[
qq('basis','Dimension','Dimension of the span of (1, 0, 0), (0, 1, 0), (2, 3, 0)?',1,['2','The third is 2 × first + 3 × second.'],[
['3','You counted the vectors. (2, 3, 0) = 2 (1, 0, 0) + 3 (0, 1, 0), so it adds nothing new: only 2 directions. Rule: dimension counts independent vectors.'],
['1','You saw one common feature, the zero third part. (1, 0, 0) and (0, 1, 0) point different ways, so at least 2. Rule: two vectors that are not multiples give dimension 2.'],
['0','You saw many zeros and said nothing is there. But (1, 0, 0) is a real arrow, so the span holds at least a line. Rule: only the zero vector alone has dimension 0.']],
()=>rank([[1,0,0],[0,1,0],[2,3,0]])===2,'(2, 3, 0) = 2 e_1 + 3 e_2',[['(2, 3, 0) = 2(1, 0, 0) + 3(0, 1, 0)','The third is a mix of the first two, so it is spare.'],['\\t{dimension } 2','The two that remain are not multiples of each other.']]),
qq('line','Dimension','Dimension of the span of (1, 1, 1), (2, 2, 2), (−1, −1, −1)?',2,['1','All are multiples of (1, 1, 1).'],[
['3','You counted three vectors. (2, 2, 2) = 2 × (1, 1, 1) and (−1, −1, −1) = −1 × it. One direction only. Rule: copies do not add dimension.'],
['2','You counted the minus as a new direction. A negative multiple stays on the same line. Check: −1 × (1, 1, 1) gives it. Rule: a line has dimension 1.'],
['0','Perhaps you added them and saw a small total. Span is all mixes, and (1, 1, 1) alone is already a line. Rule: dimension 0 means every vector is zero.']],
()=>rank([[1,1,1],[2,2,2],[-1,-1,-1]])===1,'\\t{all on one line}',[['(2, 2, 2) = 2(1, 1, 1)','It is 2 times the first, so it adds no direction.'],['\\t{dimension } 1','All three lie on the line through (1, 1, 1).']])],
help:[H('Look for vectors that are a mix of the others, cross them out, then count what is left.','(2, 0), (4, 0), (0, 1)',[['(4, 0) = 2 (2, 0)','(4, 0) is twice (2, 0), so removing it loses no point.']],'Dimension of the span of (1, 2), (3, 6)?','?',['1','2','0'],'(3, 6) = 3 (1, 2), so one line: dimension 1. The 2 counts vectors, but det = 6 − 6 = 0. The 0 would need every vector zero. Rule: cross out copies, then count.')]}],
test:[
{v:[
qq('book1','Combinations','What is #2 (3, 1) − (1, 4)#?',0,['(5, −2)','Scale first, (6, 2), then subtract (1, 4) part by part.'],[
['(4, −6)','You subtracted first and doubled after: 2 × (2, −3) = (4, −6). Only (3, 1) is doubled: (6, 2) − (1, 4) = (5, −2). Rule: scale each vector before adding.'],
['(5, 2)','You lost the sign on the second part: 2 − 4 = −2, not 2. Check 2 − 4 on a number line. Rule: subtract part by part, keeping signs.'],
['(7, 6)','You added (6, 2) and (1, 4), though the sign between them is minus. Check x: 6 − 1 = 5, not 7. Rule: a u − b v means subtract every part.']],
()=>eq(comb([2,-1],[[3,1],[1,4]]),[5,-2])),
qq('book2','Find the number','If #a (2, 0) + b (1, 1) = (7, 3)#, what is a?',3,['2','b = 3 from y, then 2a + 3 = 7.'],[
['3','This is b, taken from the second coordinate (0 · a + 1 · b = 3). The question asks a: 2a + 3 = 7 gives 2. Rule: solve both equations and answer what is asked.'],
['#\\frac{7}{2}#','You ignored b in the first equation: 2a = 7. The first is 2a + b = 7 with b = 3. Check: 7 (1, 0) is not (7, 3). Rule: include every arrow in both coordinates.'],
['5','You added 2 + 3 or 7 − 2. Put it back: 5 (2, 0) + 3 (1, 1) = (13, 3), not (7, 3). Rule: check the numbers in both coordinates.']],
()=>eq(comb([2,3],[[2,0],[1,1]]),[7,3]))]},
{v:[
qq('line','Kind of span','The span of (1, 3) and (2, 6) is…',2,['a line','(2, 6) = 2 (1, 3), so one direction.'],[
['the whole plane','You saw two vectors and assumed two directions. (2, 6) = 2 (1, 3): det = 6 − 6 = 0. Rule: two vectors fill the plane only if det is not 0.'],
['a single point','A point would mean both vectors are zero. a (1, 3) moves along a whole line as a changes: a = 2 gives (2, 6). Rule: one non-zero arrow spans a line.'],
['two points','The span is not the list of the given vectors. Any numbers are allowed, so it includes (0.5, 1.5) and (100, 300). Rule: span = all combinations.']],
()=>rank([[1,3],[2,6]])===1),
qq('test2','Kind of span','The span of (1, 3) and (2, 5) is…',1,['the whole plane','det = 1 · 5 − 2 · 3 = −1 ≠ 0, so they point different ways.'],[
['a line','(2, 5) is not 2 × (1, 3) = (2, 6). Because det = 1 · 5 − 2 · 3 = −1, they point different ways. Rule: det not 0 means the plane.'],
['two points','Span means all mixes with any a and b, not just the two given. (3, 8) = sum is one of them. Rule: span = all combinations.'],
['a solid box','Two vectors in the flat plane can fill at most the plane, and a box has 3 directions. Check: every point is a (1, 3) + b (2, 5). Rule: span dimension ≤ number of coordinates.']],
()=>rank([[1,3],[2,5]])===2&&eq(comb([-5,3],[[1,3],[2,5]]),[1,0]))]},
{v:[
qq('test2','Dependence','Which pair is dependent?',1,['(2, −4), (−1, 2)','The first is −2 × the second.'],[
['(2, 3), (3, 2)','The numbers are swapped, but det = 4 − 9 = −5, not 0. Swapping parts does not make a copy. Rule: dependent means one is a multiple of the other.'],
['(1, 0), (1, 1)','They share a first part, yet det = 1 − 0 = 1, not 0. Check: (1, 1) is no multiple of (1, 0). Rule: test ad − bc.'],
['(4, 1), (1, 4)','Same digits, different directions: det = 16 − 1 = 15. No number times (4, 1) gives (1, 4). Rule: dependent only if det = 0.']],
()=>rank([[2,-4],[-1,2]])===1&&rank([[2,3],[3,2]])===2),
qq('test2','Dependence','For which k are (2, 5) and (4, k) dependent?',2,['10','The factor from 2 to 4 is 2, so k = 2 · 5 = 10: (4, 10) = 2 (2, 5).'],[
['8','You doubled the 4 from the second vector. The first parts give the factor 4 ÷ 2 = 2, so k = 2 · 5 = 10. At k = 8, det = 16 − 20 = −4. Rule: same factor for both parts.'],
['7','You added 2 to 5, as the first parts differ by 2. Dependent means times, not plus: (4, 7) gives det 14 − 20 = −6. Rule: use one common factor.'],
['#\\frac{5}{2}#','You divided 5 by 2 instead of multiplying: (4, 2.5) has det 5 − 20 = −15. The factor from 2 to 4 is 2: k = 10. Rule: apply the factor the same way.']],
()=>rank([[2,5],[4,10]])===1&&rank([[2,5],[4,8]])===2)]},
{v:[
qq('basis','Facts about bases','How many vectors are in any basis of the plane?',2,['2','(1, 0) and (0, 1) for example.'],[
['1','One vector reaches only a line: a (1, 0) never gives (0, 1). Rule: a basis must reach every point, and the plane needs 2.'],
['3','Three vectors in the plane always have a spare one: (1, 1) = (1, 0) + (0, 1). A basis has no spare. Rule: basis size = dimension = 2.'],
['any number','Every basis of the same space has the same size. Check: (1, 1), (1, −1) is also a basis, again 2. Rule: the dimension is fixed.']],
()=>rank([[1,0],[0,1]])===2),
qq('basis','Facts about bases','Can 3 vectors in the plane be independent?',0,['No, never','The plane has dimension 2, and 3 is more than 2.'],[
['Yes, always','(1, 0), (0, 1), (1, 1): the third is the sum of the others. The plane only has 2 directions. Rule: more vectors than the dimension are dependent.'],
['Yes, if none is zero','Non-zero is not enough: (1, 0), (2, 0), (3, 0) are all on one line. In the plane three can never be independent. Rule: at most 2.'],
['Yes, if all differ','Being different is not being independent: (1, 0), (0, 1), (5, 7) has (5, 7) = 5 (1, 0) + 7 (0, 1). Rule: at most dim vectors are independent.']],
()=>rank([[1,0],[0,1],[5,7]])===2)]}]},

hard:{
goals:[['State span, independence, basis and dimension exactly',''],['Use the rank of a matrix and rank–nullity',''],['Find coordinates in a basis','']],
idea:[
sc('hdef','The exact definitions',[say('Vectors #v_1, ..., v_k# are **independent** if #c_1 v_1 + ... + c_k v_k = 0# forces every #c = 0#. The **span** is the set of all combinations. A **basis** is independent and spans.','Definitions'),p('**Dimension theorem.** All bases of a space have the same size; that size is the dimension.'),p('With n vectors in a space of dimension n, independent is enough to be a basis.')],{easy:'book1'}),
sc('hproof','Coordinates are unique',[p('Suppose #v = a_1 b_1 + a_2 b_2# and also #v = c_1 b_1 + c_2 b_2# for a basis #b_1, b_2#.'),p('Subtract: #0 = (a_1 − c_1) b_1 + (a_2 − c_2) b_2#.'),p('Independence forces both brackets to be 0, so #a_1 = c_1# and #a_2 = c_2#. The numbers are the **coordinates** of v in the basis.')],{easy:'basis'}),
sc('hrank','Rank and nullity',[say('For an m by n matrix A: the **rank** is the dimension of the span of the columns, the **nullity** the dimension of the solutions of #Ax = 0#.','[[urank]]'),{math:'\\t{rank} + \\t{nullity} = n'},p('Row reduce: pivot columns count the rank, free columns count the nullity.')],{easy:'test2'}),
sc('hsub','Subspaces',[p('A **subspace** contains 0 and is closed: sums and multiples of members stay inside.'),p('Lines and planes through 0 are subspaces; a line not through 0 is not.'),p('Every span is a subspace. #Ax = 0# solutions are one; solutions of #Ax = b# with #b != 0# are not (0 is missing).')],{easy:'line'})],
steps:[
sc('hs1','Three vectors in space',[walk('(1, 2, 3), (4, 5, 6), (7, 8, 9)',[['2 · (4, 5, 6) − (1, 2, 3)','Try to build the third from the others.'],['= (7, 8, 9)','The mix gives the third vector exactly, so it is spare.'],['\\t{dimension } 2','The first two are not multiples, so they span a plane.']])]),
sc('hs2','Null space',[walk('\\t{rows } (1 2 3), (2 4 6): Ax = 0',[['x + 2y + 3z = 0','Row 2 is twice row 1, so one equation.'],['x = −2y − 3z','There is 1 equation for 3 unknowns, so 2 can be chosen freely.'],['(−2, 1, 0), (−3, 0, 1)','Set (y, z) = (1, 0), then (0, 1).'],['\\t{rank} 1, \\t{nullity } 2','Rank 1 plus nullity 2 gives the number of columns, 3.']])]),
sc('hs3','Coordinates in polynomials',[walk('p(x) = (x + 1)^2 \\t{ in } 1, x, x^2',[['= 1 + 2x + x^2','Expand the square to see how much of each basis member it uses.'],['\\t{coordinates } (1, 2, 1)','The numbers in front of the basis.'],['\\t{dimension } 3','1, x and x² are 3 independent members.']])])],
drill:[
D('\\t{rank of rows } (1 2 1), (2 4 3), (3 6 4)','Is one row a mix of others?',[['(1, 2, 1) + (2, 4, 3) = (3, 6, 4)','Row 3 is the sum of rows 1 and 2, so it adds nothing.'],['\\t{rows 1, 2 independent}','Neither row is a multiple of the other, so both count.'],['\\t{rank } 2','3 columns − rank 2 leaves nullity 1.']],
 H('Rank = number of independent rows (it equals the column rank). Remove any row that is a mix of the others.','(1 1), (2 2), (0 1)',[['(2 2) = 2 (1 1)','The second row is twice the first, so only two directions remain.']],'Rank of rows (1 0), (0 1), (3 4)?','?',['2','3','1'],'(3, 4) = 3 (1, 0) + 4 (0, 1) adds nothing: rank 2. The 3 counts rows; the 1 misses that (1, 0) and (0, 1) differ. Rule: rank = number of independent rows.'),()=>rank([[1,2,1],[2,4,3],[3,6,4]])===2),
D('A \\t{ is 3 by 5 with rank 3: nullity = ?}','Use rank + nullity = columns.',[['3 + \\t{nullity} = 5','Rank plus nullity equals the number of columns, 5.'],['\\t{nullity} = 2','5 − 3 = 2 unknowns can be chosen freely.']],
 H('The number of columns is the number of unknowns: rank of them are fixed, the rest are free.','4 \\t{ columns, rank } 1',[['4 − 1 = 3','4 unknowns with 1 fixed leaves 3 free.']],'6 columns, rank 4. Nullity?','6 − 4',['2','10','4'],'6 − 4 = 2 free unknowns. The 10 adds 6 + 4; the 4 is the rank, the fixed ones. Check: 6 columns with rank 6 leave 0 free. Rule: nullity = columns − rank.'),()=>5-rank([[1,0,0,1,1],[0,1,0,1,0],[0,0,1,0,1]])===2),
D('\\t{coordinates of } (5, 1) \\t{ in basis } (1, 1), (1, −1)','Solve #a b_1 + b b_2 = (5, 1)#.',[['a + b = 5, a − b = 1','x parts give a + b, y parts give a − b.'],['a = 3, b = 2','Adding gives 2a = 6, then b = 5 − 3.']],
 H('Coordinates are the numbers in front of the basis vectors, found by solving equations.','(4, 0) \\t{ in } (2, 0), (0, 1)',[['a = 2, b = 0','The first basis vector alone reaches (4, 0).']],'Coordinates of (3, 3) in (1, 0), (1, 1)?','a (1, 0) + b (1, 1)',['(0, 3)','(3, 3)','(3, 0)'],'y needs b = 3, then a + 3 = 3 gives a = 0. (3, 3) keeps the standard coordinates; (3, 0) gives 3 (1, 0) = (3, 0), not (3, 3). Check: 0 (1, 0) + 3 (1, 1) = (3, 3). Rule: coordinates are the numbers in front of the basis.'),()=>eq(comb([3,2],[[1,1],[1,-1]]),[5,1]))],
teach:[
['What is linear independence?','','Vectors are independent when the only way to mix them into the zero vector is with all numbers 0. Equivalently none is a combination of the others. Example: (1, 0), (0, 1). Trap: pairwise non-parallel is not enough for 3 vectors.',''],
['What are a basis and a dimension?','','A basis spans the space and is independent, so every vector has exactly one set of coordinates. All bases have the same size, which is the dimension. The plane has dimension 2, polynomials up to degree 3 have dimension 4.',''],
['Explain rank plus nullity.','','For an m by n matrix, each of the n unknowns is either a pivot, fixed by the equations, or free. Pivots count the rank, free ones the nullity, so they add to n. Trap: use the number of columns, not rows.',''],
['Is every set of solutions a subspace?','','Only for Ax = 0. Sums and multiples of solutions of Ax = 0 are solutions, and 0 is one. For Ax = b with b not 0, x = 0 fails, so it is a shifted plane, not a subspace.','']],
mix:[
{v:[
qq('hrank','Rank and nullity','A is 4 by 6 and #Ax = 0# has 3 free unknowns. Rank of A?',1,['3','Rank + nullity = columns, so 6 − 3 = 3.'],[
['1','You used the rows: 4 − 3 = 1. Unknowns are the columns: 6. Check: 6 unknowns, 3 free, 3 fixed. Rule: rank + nullity = number of columns.'],
['6','You gave the number of columns. Free unknowns take away from the rank: 6 − 3 = 3. Rule: rank = columns − nullity.'],
['4','You took the number of rows as the rank. The rank is at most 4 here, but 3 free unknowns force 6 − 3 = 3. Rule: rank = columns − free.']],
()=>6-3===3&&rank([[1,0,0,0,0,0],[0,1,0,0,0,0],[0,0,1,0,0,0],[1,1,1,0,0,0]])===3,'6 − 3 = 3',[['\\t{columns } 6','The unknowns of Ax = 0 are counted by the columns.'],['6 − 3 = 3','Subtract the free unknowns from the columns to get the pivots.']]),
qq('hrank','Rank and nullity','#A = [1, 2; 3, 6]#. What is the nullity?',3,['1','Rank 1, columns 2, so 2 − 1.'],[
['0','You thought only x = 0 solves it. But (−2, 1) works: −2 + 2 = 0 and −6 + 6 = 0. Since row 2 = 3 × row 1, one unknown is free. Rule: det 0 means non-zero solutions exist.'],
['2','You counted the columns, or both rows as free. The first equation x + 2y = 0 is real, so only one unknown is free. Rule: nullity = columns − rank.'],
['4','You counted the entries of the matrix. Nullity is at most the number of columns, 2. Here 2 − 1 = 1. Rule: nullity = columns − rank.']],
()=>2-rank([[1,2],[3,6]])===1,'2 − 1 = 1',[['\\t{rank } 1','Row 2 is 3 times row 1, so there is only one real equation.'],['2 − 1 = 1','2 columns minus rank 1 leaves 1 free unknown.']])],
help:[H('Count unknowns (columns). Count independent equations (rank). The difference is how many are free.','x + y + z = 0',[['3 − 1 = 2','One equation fixes one unknown of the three.']],'x − y = 0 with 2 unknowns. Free unknowns?','2 − 1',['1','2','0'],'One equation fixes one of 2 unknowns: 2 − 1 = 1 free. The 2 ignores the equation; the 0 forgets (1, 1), which solves 1 − 1 = 0. Rule: free unknowns = columns − rank.')]},
{v:[
qq('hsub','Subspaces','Which set is a subspace of the plane?',2,['the line #y = 3x#','Contains 0, sums and multiples stay.'],[
['the line #y = x + 1#','It misses (0, 0): at x = 0 the line gives y = 1. Also (0, 1) doubled is (0, 2), off the line. Rule: a subspace must contain 0 and be closed.'],
['the quadrant #x >= 0, y >= 0#','(1, 1) times −1 is (−1, −1), outside. Closed under multiples fails. Rule: every real multiple must stay inside.'],
['the parabola #y = x^2#','(1, 1) is on it, but 2 × (1, 1) = (2, 2) is not, since 2² = 4, not 2. Curves are not closed. Rule: sums and multiples must stay.']],
()=>[[1,3],[-4,-12],[0,0]].every(([x,y])=>y===3*x)&&!(0===0+1)&&!(2===4),'y = 3x \\t{ through 0}',[['(0, 0) \\t{ on it}','A subspace must contain zero, and 0 = 3 · 0 holds.'],['\\t{closed}','Adding two points with y = 3x, or scaling one, keeps y = 3x.']]),
qq('hsub','Subspaces','Which set is NOT a subspace of space?',0,['#x + y + z = 1#','At (0, 0, 0): 0 + 0 + 0 = 0, not 1, so 0 is missing.'],[
['#x + y + z = 0#','It contains 0, and sums of solutions still sum to 0: (1, −1, 0) + (0, 1, −1) gives 0. Rule: Ax = 0 solutions form a subspace.'],
['#x = 0#','This is a flat plane through 0: (0, 2, 3) × 5 = (0, 10, 15) still has x = 0. Rule: a plane through 0 is a subspace.'],
['the span of (1, 2, 3)','A span is always a subspace: a line through 0, and multiples of multiples are multiples. Rule: every span is closed.']],
()=>!(0+0+0===1)&&1-1+0===0,'0 + 0 + 0 != 1',[['(0, 0, 0): \\t{sum } 0 != 1','The zero vector does not satisfy the equation: 0 is not 1.'],['\\t{not a subspace}','A set without the zero vector cannot be a subspace.']])],
help:[H('Test three things: is 0 inside, do two members add to a member, does any number times a member stay?','y = 2x',[['0, \\t{sums}, \\t{multiples stay}','The line y = 2x passes all three tests.']],'Is y = 2x + 3 a subspace?','(0, 0) \\t{ on it?}',['no','yes','only for x > 0'],'At x = 0, y = 3, so (0, 0) is missing: no. "Yes" skips the zero test; "only for x > 0" still misses 0. Also 2 (1, 5) = (2, 10), but the line has (2, 7). Rule: a subspace must contain 0.')]},
{v:[
qq('hdef','Independence test','For which k are (1, 1, 0), (0, 1, 1), (1, 0, k) dependent?',3,['−1','det of the three columns is k + 1, which is 0 at k = −1.'],[
['1','You solved k − 1 = 0, losing a sign in the expansion. At k = 1 the determinant is 2, so they are independent. Rule: put the vectors as columns and take det.'],
['0','You guessed that a zero entry causes dependence. At k = 0 det = 1, not 0. Check: (1, 0, 0) is not a mix of the other two. Rule: solve det = 0.'],
['2','You chose the third as the sum of the others: that sum is (1, 2, 1), not (1, 0, k). The mix is the difference: (1, 1, 0) − (0, 1, 1) = (1, 0, −1). Rule: solve det = 0.']],
()=>rank([[1,1,0],[0,1,1],[1,0,-1]])===2&&rank([[1,1,0],[0,1,1],[1,0,1]])===3,'(1, 0, −1) = (1, 1, 0) − (0, 1, 1)',[['\\t{det} = k + 1','Expanding the determinant of the three columns gives k + 1.'],['k = −1','Then the third is first minus second.']]),
qq('hdef','Independence test','For which k are (1, 2, 1), (2, 4, k), (0, 0, 1) NOT independent?',1,['any k','Column 2 = 2 × column 1 + (k − 2)(0, 0, 1).'],[
['only k = 2','At k = 2 the second is 2 × the first. But for k = 5: (2, 4, 5) = 2 (1, 2, 1) + 3 (0, 0, 1), still a mix. Rule: check combinations of all vectors.'],
['only k = 0','At k = 0: (2, 4, 0) = 2 (1, 2, 1) − 2 (0, 0, 1). But this works for other k too. Rule: a general k gives the factor k − 2.'],
['no k','Take k = 2: (2, 4, 2) = 2 (1, 2, 1), clearly dependent. Rule: 3 vectors are dependent when one is a mix of the rest.']],
()=>[0,2,5,-3].every(k=>rank([[1,2,1],[2,4,k],[0,0,1]])===2),'v_2 = 2v_1 + (k − 2)v_3',[['2(1, 2, 1) = (2, 4, 2)','Twice column 1 already matches the first two parts of column 2.'],['(k − 2)(0, 0, 1)','Only the third part is off, by k − 2, and (0, 0, 1) repairs it.'],['\\t{dependent for all k}','The mix exists whatever k is, so they are always dependent.']])],
help:[H('Vectors are dependent when a mix with not all zero numbers gives 0, or one is a mix of the others.','(1, 0), (0, 1), (1, 1)',[['(1, 1) = \\t{sum}','One vector is a mix of the others, which is dependence.']],'Are (1, 0, 0), (0, 1, 0), (1, 1, 0) independent?','v_3 = v_1 + v_2',['no','yes','only two are'],'#v_1 + v_2 − v_3 = 0# with numbers 1, 1, −1, not all zero: dependent, so no. "Yes" skips this test; "only two are" is true of pairs, not of all three. Rule: dependent if a mix with not all zero numbers gives 0.')]}],
test:[
{v:[
qq('hdef','Dimension of spaces','Dimension of polynomials of degree at most 3?',2,['4','Basis 1, x, x², x³: four free coefficients.'],[
['3','You matched the degree. The constant 1 also counts: basis 1, x, x², x³ has 4 members. Rule: degree n gives dimension n + 1.'],
['2','You counted only even and odd parts. To build x³ − x² + x − 1 you need 4 independent pieces. Rule: dimension = size of a basis.'],
['∞','All polynomials have infinite dimension, but these stop at x³. Four coefficients decide one. Rule: bounded degree n gives n + 1.']],
()=>rank([[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]])===4),
qq('hdef','Dimension of spaces','Dimension of 2 by 2 symmetric matrices [a, b; b, c]?',1,['3','3 free numbers a, b, c, so 3 basis matrices.'],[
['4','You counted the 4 entries. Symmetry makes two of them equal to b, so only 3 numbers are free. Rule: dimension = number of free parameters.'],
['2','You counted the diagonal only. The off-diagonal b is free too: [0, 1; 1, 0] is symmetric. Rule: count a, b and c.'],
['1','Only multiples of one matrix would give dimension 1. [1, 0; 0, 0] and [0, 0; 0, 1] are already independent. Rule: count the free letters.']],
()=>rank([[1,0,0,0],[0,1,1,0],[0,0,0,1]])===3)]},
{v:[
qq('hdef','Facts','4 vectors in space (3 coordinates) are…',0,['always dependent','Space has dimension 3, and 4 is more than 3.'],[
['always independent','Four arrows cannot be independent with only 3 directions: e.g. (1,0,0), (0,1,0), (0,0,1), (1,1,1) with the last the sum. Rule: more than dim vectors are dependent.'],
['a basis','You counted 4 as enough. A basis of space has exactly 3 vectors, so a fourth is spare: (1, 1, 1) = (1, 0, 0) + (0, 1, 0) + (0, 0, 1). Rule: every basis of space has size 3.'],
['sometimes independent','There is no choice: 4 columns with 3 rows always leave a free unknown, so a non-zero combination gives 0. Rule: n vectors in dim m < n are dependent.']],
()=>rank([[1,0,0],[0,1,0],[0,0,1],[2,5,7]])===3),
qq('hdef','Facts','2 vectors in space (3 coordinates) can…',2,['never span space','Span has dimension at most 2.'],[
['span all of space','Two arrows give at most a plane: (1,0,0), (0,1,0) never reach (0,0,1). Rule: span dimension ≤ number of vectors.'],
['never be independent','(1,0,0) and (0,1,0) are independent: a (1,0,0) + b (0,1,0) = 0 forces a = b = 0. Rule: 2 non-parallel vectors are independent.'],
['be a basis','A basis of space needs 3 vectors. Two cannot reach (0,0,1). Rule: basis size = dimension.']],
()=>rank([[1,0,0],[0,1,0]])===2)]},
{v:[
qq('hrank','Solution spaces','Dimension of the solutions of #x + y + z = 0#?',3,['2','One equation (rank 1) and 3 unknowns: 3 − 1 = 2.'],[
['1','You counted the equations. The solutions are a plane: (1, −1, 0) and (0, 1, −1) are independent. Rule: dimension = unknowns − rank.'],
['3','All of space would need no equation. (1, 1, 1) sums to 3, not 0. Rule: each independent equation removes one dimension.'],
['0','You thought only (0, 0, 0) solves it. But (1, −1, 0) also works. Rule: with more unknowns than equations there are non-zero solutions.']],
()=>3-rank([[1,1,1]])===2),
qq('hrank','Solution spaces','Dimension of solutions of #x − y = 0, z = 0# in space?',1,['1','All multiples of (1, 1, 0).'],[
['2','You removed one equation only. Both are independent: x = y and z = 0, so 3 − 2 = 1. Rule: subtract the rank.'],
['0','(1, 1, 0) solves both, so the solutions are a whole line, not only 0. Rule: unknowns − rank = dimension.'],
['3','Without equations it would be 3. (1, 0, 0) breaks x = y. Rule: each independent equation cuts one dimension.']],
()=>3-rank([[1,-1,0],[0,0,1]])===1)]}]}
});
}
