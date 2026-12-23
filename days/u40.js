/* University prep day 40. Weekly test: determinants, span and basis, eigenvalues, diagonalization. */
{
const W=l=>l.map(([a,b])=>[a,b,'']);
/* qq: the right option goes to position ok, the three wrong ones fill the rest */
const qq=(see,skill,en,ok,right,wrong,chk,sol,steps)=>{const o=wrong.map(([v,w])=>[v,w,'']);o.splice(ok,0,[right[0],right[1],'']);return{see,skill:[skill,''],en,ko:'',ok,o,chk,...(sol?{sol}:{}),...(steps?{steps:W(steps)}:{})}};
const H=(say,q,steps,ask,cq,o,why)=>({say:[say,''],q,steps:W(steps),ck:{ask:[ask,''],q:cq,o:o.map(v=>/^#[^#]*#$/.test(v)?v.slice(1,-1):/[A-Za-z]{2}/.test(v)&&!v.includes('\\')?[v,'']:v),why:[why,'']}});
const M_=s=>s.split(';').map(r=>r.split(',').map(Number));
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const mv=(A,v)=>A.map(r=>r.reduce((s,x,i)=>s+x*v[i],0));
const pw=(A,n)=>n===1?A:mm(A,pw(A,n-1));
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
/* rank by row reduction */
const rank=V=>{const A=V.map(v=>v.slice());let r=0;for(let c=0;c<A[0].length&&r<A.length;c++){let k=r;while(k<A.length&&Math.abs(A[k][c])<1e-9)k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];for(let i=r+1;i<A.length;i++){const f=A[i][c]/A[r][c];A[i]=A[i].map((x,j)=>x-f*A[r][j])}r++}return r};
const near=(a,b)=>Math.abs(a-b)<1e-9;
const eig=(A,l,v)=>v.some(x=>x!==0)&&mv(A,v).every((x,i)=>near(x,l*v[i]));
const roots=(A,...L)=>L.every(l=>near(det(A.map((r,i)=>r.map((x,j)=>i===j?x-l:x))),0));

LESSON({id:'u40',min:40,
easy:{
goals:[['Use the determinant for area and flatness',''],['Tell what vectors span, and count a basis',''],['Find eigenvalues and use them for powers','']],
idea:[
{id:'week',t:['The week on one page',''],b:[{table:[[['day',''],['idea',''],['example','']],['36',['area factor',''],'#ad − bc#'],['37',['reach, no waste',''],'#a u + b v#'],['38',['kept directions',''],'#A v = λ v#'],['39',['powers by splitting',''],'#PD^n P^{−1}#']]},{say:['det A = 0: flat, dependent columns, 0 is an eigenvalue. These are one fact said three ways.','']}]},
{id:'mistakes',t:['The 3 commonest mistakes',''],b:[{vs:[{t:['Add the diagonals',''],l:['ad + bc']},{t:['Subtract',''],l:['ad − bc']}]},{vs:[{t:['Diagonal = λ, always',''],l:['λ = a, d']},{t:['Only if triangular',''],l:['\\t{det}(A − λI) = 0']}]},{vs:[{t:['D in any order',''],l:['D = [1, 0; 0, 3]']},{t:['Match the columns of P',''],l:['D = [3, 0; 0, 1]']}]}]}],
mix:[
{v:[
qq('week','Area and flatness','#A = [2, 4; 1, k]# squashes the plane. A square of area 3 goes through #[2, 4; 1, 5]#. Find k and that area.',0,['k = 2, area 18','Flat means 2k − 4 · 1 = 0, so k = 2; det [2, 4; 1, 5] = 6, so 3 · 6 = 18.'],[
['k = 2, area 9','You added 3 + 6 for the area. The factor det [2, 4; 1, 5] = 10 − 4 = 6 multiplies: 3 · 6 = 18. Rule: new area = |det| × old area.'],
['k = 8, area 18','You paired along the rows: 2 · 4 − 1 · k = 0 gives k = 8. The diagonals pair 2 with k and 4 with 1. Check k = 8: det = 16 − 4 = 12, not 0. Rule: det = ad − bc.'],
['k = −2, area 42','You added the diagonals: 2k + 4 = 0 and 10 + 4 = 14. det subtracts: 2k − 4 = 0 and 10 − 4 = 6. Rule: det = ad − bc.']],
()=>det(M_('2,4;1,2'))===0&&Math.abs(det(M_('2,4;1,5')))*3===18,'2k − 4 = 0, 3 · 6 = 18',[['2k − 4 = 0, k = 2','A squashing matrix has det 2k − 4 = 0.'],['\\t{det} [2, 4; 1, 5] = 6','ad − bc = 10 − 4 gives the area factor.'],['3 · 6 = 18','The old area 3 grows 6 times.']]),
qq('week','Area and flatness','#\\t{det} A = −4#, #\\t{det} B = 5#. A shape of area 2 goes through B, then A. New area?',3,['40','B makes the area 2 · 5 = 10, then A multiplies by |−4| = 4: 40.'],[
['−40','You kept the sign of det A. Areas cannot be negative: the minus says A flips, the size 4 scales: 2 · 5 · 4 = 40. Rule: use |det| for area.'],
['18','You added the factors: (4 + 5) · 2 = 18. Machines in a row multiply: after B 2 · 5 = 10, after A 10 · 4 = 40. Rule: det(AB) = det A · det B.'],
['10','You stopped after B: 2 · 5 = 10. A then multiplies by |−4| = 4, giving 40. Rule: every machine in the row scales the area.']],
()=>Math.abs(det(mm(M_('-4,0;0,1'),M_('5,0;0,1'))))*2===40,'2 · 5 · 4 = 40',[['2 · 5 = 10','B multiplies every area by |det B| = 5.'],['10 · 4 = 40','A multiplies by |−4| = 4, and the minus only flips.']])],
help:[H('The determinant size is the area factor. Flat means det = 0.','[3, 0; 0, 2], \\t{area } 5',[['\\t{det} 6, \\t{area} 30','det 6 times area 5 gives the new area.']],'det [1, 2; 2, k] = 0?','k − 4 = 0',['4','1','−4'],'1 · k − 2 · 2 = k − 4 = 0, so k = 4. The 1 solves k − 1 = 0, dropping the 2 · 2; −4 solves k + 4 = 0, adding bc. Check k = 4: 4 − 4 = 0. Rule: flat means ad − bc = 0.')]},
{v:[
qq('week','Span and eigen','#A = [4, 2; 1, 3]#. Eigenvalues, and the rank of A?',1,['2, 5; rank 2','λ² − 7λ + 10 = (λ − 2)(λ − 5); det 10 ≠ 0, so both columns count: rank 2.'],[
['4, 3; rank 2','You read the diagonal as eigenvalues, but 2 and 1 sit off it. Check λ = 4: det(A − 4I) = 0 · (−1) − 2 · 1 = −2, not 0. Rule: solve det(A − λI) = 0.'],
['2, 5; rank 1','Rank 1 means det 0, but det = 12 − 2 = 10. The columns (4, 1) and (2, 3) point different ways. Rule: det ≠ 0 gives full rank.'],
['7, 10; rank 2','7 and 10 are trace and det, the numbers in λ² − 7λ + 10. Its roots are 2 and 5. Rule: solve the equation.']],
()=>roots(M_('4,2;1,3'),2,5)&&rank(M_('4,2;1,3'))===2,'λ^2 − 7λ + 10 = 0, \\t{rank} 2',[['\\t{trace} 7, \\t{det} 10','These two numbers build the equation λ² − 7λ + 10 = 0.'],['λ = 2, 5','The numbers with sum 7 and product 10.'],['\\t{det} != 0','A nonzero det means both columns count, so rank 2.']]),
qq('week','Span and eigen','#A = [1, 2; 3, 6]#. Its eigenvalues and rank?',2,['0, 7; rank 1','det = 6 − 6 = 0 and trace 7 give λ = 0, 7; row 2 = 3 × row 1, so rank 1.'],[
['1, 6; rank 2','You read the diagonal. Check: 1 · 6 = 6, but det = 6 − 6 = 0, so one λ is 0 and the rank is below 2. Rule: trace = sum, det = product.'],
['0, 7; rank 2','Eigenvalues right, rank not: (3, 6) is 3 × (1, 2), so the rows are dependent. Rule: λ = 0 means rank below 2.'],
['0, 6; rank 1','You took the 6 from the matrix. The sum must be the trace 1 + 6 = 7: 0 + 7 = 7 and 0 · 7 = 0 = det. Rule: sum = trace.']],
()=>roots(M_('1,2;3,6'),0,7)&&rank(M_('1,2;3,6'))===1,'λ^2 − 7λ = 0',[['\\t{det} = 0, \\t{trace} = 7','These are the product and sum of the eigenvalues.'],['λ = 0, 7','λ(λ − 7) = 0 has these roots.'],['\\t{rank } 1','The second row is 3 times the first, so only one row is new.']])],
help:[H('λ₁ + λ₂ = trace, λ₁ λ₂ = det. If det = 0 one eigenvalue is 0 and rank < 2.','[2, 2; 1, 1]',[['\\t{det} 0, \\t{trace} 3: 0, 3','One eigenvalue is 0, so the rank is below 2.']],'[1, 1; 1, 1]: eigenvalues?','\\t{det} 0, \\t{trace} 2',['0 and 2','1 and 1','0 and 1'],'det 1 − 1 = 0 and trace 2, so 0 + 2 = 2 and 0 · 2 = 0. "1 and 1" reads the diagonal: product 1, not 0; "0 and 1" adds to 1, not 2. Rule: sum = trace, product = det.')]},
{v:[
qq('week','Diagonalization','A has #u = (1, 1)#, λ = 2 and #w = (1, −1)#, λ = −1. #A^3 (3, 1)# is?',0,['(15, 17)','(3, 1) = 2u + w, so 16u − w = (16 − 1, 16 + 1).'],[
['(24, 8)','You multiplied v = (3, 1) by 2³, as if v were an eigenvector. Check one step: v = 2u + w gives Av = 4u − w = (3, 5), not 2v = (6, 2). Rule: split v first, then scale each part by its own λ.'],
['(17, 15)','You took (−1)³ as +1: 16u + w = (17, 15). But (−1)(−1)(−1) = −1, so it is 16u − w = (15, 17). Rule: an odd power keeps the minus sign of λ.'],
['(16, 16)','You kept only 16u and dropped w. Its size does not shrink: |(−1)³| = 1, so −w = (−1, 1) stays. Rule: every eigen part gets its own λⁿ and stays in the sum.']],
()=>mv(pw([[.5,1.5],[1.5,.5]],3),[3,1]).join()==='15,17','16u − w = (15, 17)',[['(3, 1) = 2(1, 1) + (1, −1)','A acts simply on u and w, so split v first.'],['A^3 v = 2 · 8 u + (−1) w','A three times multiplies u by 8 and w by −1.'],['(16 − 1, 16 + 1)','16u − w is (16, 16) − (1, −1).']]),
qq('week','Diagonalization','A has #u = (2, 1)#, λ = 1 and #w = (1, 1)#, λ = 3. #A^2 (3, 2)# is?',1,['(11, 10)','(3, 2) = u + w, so A²v = 1²u + 3²w = (2, 1) + (9, 9) = (11, 10).'],[
['(27, 18)','You did 9 (3, 2). v = u + w is not an eigenvector: only the w part gets 9: u + 9w = (11, 10). Rule: split into eigen parts.'],
['(5, 4)','You used 3 for w instead of 3²: u + 3w = (5, 4). Two steps give 3 · 3 = 9: u + 9w = (11, 10). Rule: λⁿ with n = 2.'],
['(10, 11)','You swapped x and y. u + 9w = (2 + 9, 1 + 9) = (11, 10): the y part is 1 + 9 = 10. Rule: add x to x and y to y, and write (x, y) in that order.']],
()=>{const A=mm(mm(M_('2,1;1,1'),M_('1,0;0,3')),[[1,-1],[-1,2]]);return mv(pw(A,2),[3,2]).join()==='11,10'},'u + 9 w = (11, 10)',[['(3, 2) = u + w','x gives 2 + 1 = 3 and y gives 1 + 1 = 2.'],['u + 9w','u is multiplied by 1² and w by 3² = 9.'],['(11, 10)','(2, 1) + (9, 9) adds part by part.']])],
help:[H('Write v as a mix of eigenvectors, multiply each part by λⁿ, and add.','v = u, λ = 2, A^3 v',[['8u','An eigenvector gets the factor 2 once for each of the three steps.']],'v = u + w, λ = 1 and 2. A²v = ?','u + 4w',['u + 4w','4u + 4w','u + 2w'],'1² = 1 and 2² = 4, so u + 4w. 4u + 4w powers both with 2; u + 2w runs A once. Check w: one step 2w, two steps 4w. Rule: each part gets its own λⁿ.')]}],
test:[
{v:[
qq('week','Determinant','#\\t{det} [5, 3; 2, 4]#?',0,['14','ad − bc = 5 · 4 − 3 · 2 = 20 − 6 = 14.'],[
['26','You added 20 + 6. The second product is taken away: 20 − 6 = 14. Check [1, 1; 1, 1] must give 0. Rule: det = ad − bc.'],
['−14','You did bc − ad = 6 − 20. Check the identity [1, 0; 0, 1]: that order gives −1, but it keeps area, det 1. Rule: main diagonal first, ad − bc.'],
['7','You paired along the rows, 5 · 3 − 2 · 4 = 7. The pairs are the diagonals, 5 · 4 and 3 · 2. Check [3, 0; 0, 2]: rows give 0, but the area is 6. Rule: det = ad − bc.']],
()=>det(M_('5,3;2,4'))===14),
qq('week','Determinant','#\\t{det} [2, −3; 4, 5]#?',3,['22','ad − bc = 2 · 5 − (−3) · 4 = 10 + 12 = 22.'],[
['−2','You did 10 − 12, losing the minus on −3. bc = (−3) · 4 = −12, and 10 − (−12) = 22. Rule: keep signs.'],
['−22','You subtracted in reverse: bc − ad = −12 − 10. Check the identity: that order gives −1, not 1. Rule: main diagonal first, 10 − (−12) = 22.'],
['10','You used only ad = 2 · 5. The other diagonal still counts: −(−3) · 4 = +12, so 22. Check [1, 1; 1, 1] is flat: ad alone gives 1, not 0. Rule: det = ad − bc.']],
()=>det(M_('2,-3;4,5'))===22)]},
{v:[
qq('week','Span','Do (1, 2) and (3, 6) span the plane?',1,['No, only a line','(3, 6) = 3 (1, 2), so every mix is a multiple of (1, 2): a line.'],[
['Yes, two vectors','You counted the vectors. det = 1 · 6 − 3 · 2 = 0, so every mix is a multiple of (1, 2) and (1, 0) is never reached. Rule: the plane needs det ≠ 0.'],
['No, only a point','You thought the copies cancel. (1, 2) alone reaches a whole line: 2 (1, 2) = (2, 4), −1 (1, 2) = (−1, −2). Rule: a non-zero vector spans a line.'],
['Yes, if a, b differ','You thought new numbers leave the line. a (1, 2) + b (3, 6) = (a + 3b)(1, 2): a = 1, b = 2 gives (7, 14), still on it. Rule: dependent vectors add nothing.']],
()=>rank([[1,2],[3,6]])===1),
qq('week','Span','Is (7, 3) in the span of (1, 1) and (1, −1)?',2,['Yes: 5 and 2','a + b = 7 and a − b = 3 give a = 5, b = 2: 5 (1, 1) + 2 (1, −1) = (7, 3).'],[
['Yes: 7 and 3','You used the target numbers as the mix: 7 (1, 1) + 3 (1, −1) = (10, 4), not (7, 3). Solve a + b = 7, a − b = 3. Rule: solve for the numbers, then check.'],
['No','You thought (7, 3) is off both arrows. det [1, 1; 1, −1] = −1 − 1 = −2 ≠ 0, so every point is reached: 5 (1, 1) + 2 (1, −1) = (7, 3). Rule: an independent pair spans the plane.'],
['Yes: 2 and 5','You swapped a and b: 2 (1, 1) + 5 (1, −1) = (7, −3), wrong y part. a − b = 3 needs a larger: 5 − 2 = 3. Rule: check both coordinates.']],
()=>mv(M_('1,1;1,-1'),[5,2]).join()==='7,3')]},
{v:[
qq('week','Basis and dimension','Dimension of the span of (1, 0, 1), (0, 1, 1), (1, 1, 2)?',0,['2','(1, 0, 1) + (0, 1, 1) = (1, 1, 2), so only 2 are new.'],[
['3','You counted vectors. (1, 0, 1) + (0, 1, 1) = (1, 1, 2), so the third is spare. Rule: count independent ones.'],
['1','You treated them as one direction. (0, 1, 1) is no multiple of (1, 0, 1): matching the first part 0 needs the factor 0, giving (0, 0, 0). Rule: two non-parallel vectors give dimension 2.'],
['0','You thought dependent means nothing is left. (1, 0, 1) ≠ 0, so 2 (1, 0, 1) = (2, 0, 2) and all its multiples form a line. Rule: dimension 0 is just the point 0.']],
()=>rank([[1,0,1],[0,1,1],[1,1,2]])===2),
qq('week','Basis and dimension','Which is a basis of space (3 coordinates)?',2,['(1,0,0), (1,1,0), (1,1,1)','3 independent vectors: the determinant is 1 · 1 · 1 = 1.'],[
['(1,0,0), (0,1,0)','You stopped at two. a (1, 0, 0) + b (0, 1, 0) = (a, b, 0) never reaches (0, 0, 1): its third part is 0. Rule: a basis of space needs 3 vectors.'],
['(1,1,0), (0,1,1), (1,2,1)','The third is the sum: (1, 1, 0) + (0, 1, 1) = (1, 2, 1), so these span only a plane. Rule: basis vectors must be independent.'],
['(1,0,0), (0,1,0), (0,0,0)','You counted three vectors. (0, 0, 0) adds no direction: 5 · (0, 0, 0) = 0 is a non-zero mix giving 0, so the set is dependent and misses (0, 0, 1). Rule: no zero vector in a basis.']],
()=>rank([[1,0,0],[1,1,0],[1,1,1]])===3&&rank([[1,1,0],[0,1,1],[1,2,1]])===2)]},
{v:[
qq('week','Eigenvector','Which is an eigenvector of #[5, 1; 0, 2]#?',3,['(1, 0)','A(1, 0) = (5, 0) = 5 (1, 0): same line, so λ = 5.'],[
['(0, 1)','You chose an axis without testing. A(0, 1) = (1, 2): a multiple of (0, 1) needs first part 0, but it is 1. Rule: Av = λv in every part.'],
['(1, 1)','You chose (1, 1) without testing. A(1, 1) = (6, 2): 6 ÷ 1 = 6 but 2 ÷ 1 = 2, two different λ. Rule: one λ for both parts.'],
['(0, 0)','You took the zero vector. A(0, 0) = (0, 0) = λ (0, 0) for every λ, so it tells nothing and is excluded. Rule: eigenvectors are non-zero.']],
()=>eig(M_('5,1;0,2'),5,[1,0])&&!eig(M_('5,1;0,2'),2,[0,1])),
qq('week','Eigenvector','#[3, 1; 1, 3]# has λ = 2 for which vector?',1,['(1, −1)','A(1, −1) = (3 − 1, 1 − 3) = (2, −2) = 2 (1, −1).'],[
['(1, 1)','You found the other eigenvector: A(1, 1) = (4, 4) = 4 (1, 1), so its λ is 4, not 2. Rule: each λ has its own direction.'],
['(1, 0)','You chose an axis. A(1, 0) = (3, 1): the 1 would need λ · 0 = 1, impossible. Rule: test by multiplying back.'],
['(2, 1)','You guessed. A(2, 1) = (7, 5): 7 ÷ 2 = 3.5 but 5 ÷ 1 = 5, two different λ. Rule: solve (A − 2I)v = 0, here x + y = 0.']],
()=>eig(M_('3,1;1,3'),2,[1,-1]))]},
{v:[
qq('week','Eigenvalues','Eigenvalues of #[3, 1; 2, 2]#?',2,['1 and 4','Trace 5, det 6 − 2 = 4: λ² − 5λ + 4 = (λ − 1)(λ − 4).'],[
['3 and 2','You read the diagonal, but 1 and 2 sit off it. Check λ = 3: det(A − 3I) = 0 · (−1) − 1 · 2 = −2, not 0. Rule: solve det(A − λI) = 0.'],
['−1 and −4','You factored as (λ + 1)(λ + 4) = λ² + 5λ + 4. Ours has −5λ. Check λ = −1: 1 + 5 + 4 = 10, not 0. Rule: check the middle sign by expanding.'],
['5 and 4','You gave trace 5 and det 4, the numbers in λ² − 5λ + 4, not its roots. The roots add to 5 and multiply to 4: 1 and 4. Rule: solve the equation.']],
()=>roots(M_('3,1;2,2'),1,4)),
qq('week','Eigenvalues','A 2 by 2 has trace 2 and det −8. Eigenvalues?',0,['4 and −2','λ² − 2λ − 8 = (λ − 4)(λ + 2): sum 2 = trace, product −8 = det.'],[
['−4 and 2','You put the minus on the wrong one. Product −8 fits, but −4 + 2 = −2, not the trace 2. Rule: sum = trace, product = det.'],
['4 and 2','You dropped the minus of det: 4 · 2 = +8, not −8. One λ must be negative: 4 · (−2) = −8. Rule: product = det, with its sign.'],
['8 and −1','You matched only the product: 8 · (−1) = −8, but 8 + (−1) = 7, not 2. Rule: sum = trace and product = det must both hold.']],
()=>4+-2===2&&4*-2===-8)]},
{v:[
qq('week','Power of A','#D = [2, 0; 0, −1]#. #D^4#?',1,['#[16, 0; 0, 1]#','Each diagonal entry is powered: 2⁴ = 16 and (−1)⁴ = 1.'],[
['#[16, 0; 0, −1]#','You kept the minus. (−1)⁴ = (−1)(−1)(−1)(−1) = +1: the signs cancel in pairs. Rule: even powers of a negative are positive.'],
['#[8, 0; 0, −4]#','You multiplied by 4: 2 · 4 = 8. A power repeats the number: 2 · 2 · 2 · 2 = 16. Rule: Dⁿ raises each diagonal entry to n.'],
['#[16, 16; 1, 1]#','You powered into every position. Row 1 · column 2 of D² is 2 · 0 + 0 · (−1) = 0, so zeros stay zero. Rule: Dⁿ stays diagonal.']],
()=>JSON.stringify(pw(M_('2,0;0,-1'),4))==='[[16,0],[0,1]]'),
qq('week','Power of A','#A = P D P^{−1}#. #A^3# equals?',3,['#P D^3 P^{−1}#','The two inner pairs P⁻¹P become I, leaving P D³ P⁻¹.'],[
['#P^3 D^3 P^{−3}#','You powered each matrix. PDP⁻¹PDP⁻¹PDP⁻¹: inner P⁻¹P = I, leaving PD³P⁻¹. Rule: only D is powered.'],
['#3 P D P^{−1}#','You multiplied by 3: that is 3A. A³ means A · A · A. Check A = [2, 0; 0, 2]: 3A has 6, A³ has 8. Rule: Aⁿ = PDⁿP⁻¹.'],
['#D^3#','You dropped P. D³ = A³ only if P = I. Check A = [2, 1; 0, 3], D = [2, 0; 0, 3]: A³ has top right 19, D³ has 0. Rule: keep P and P⁻¹.']],
()=>{const P=M_('1,1;0,1'),Pi=M_('1,-1;0,1'),D=M_('2,0;0,3'),A=mm(mm(P,D),Pi);return JSON.stringify(pw(A,3))===JSON.stringify(mm(mm(P,pw(D,3)),Pi))})]},
{v:[
qq('week','Diagonalizable?','Which is NOT diagonalizable?',2,['#[1, 1; 0, 1]#','A − I = [0, 1; 0, 0] leaves only (1, 0): 1 vector, 2 needed.'],[
['#[1, 0; 0, 1]#','You thought a repeated λ always fails. It is diagonal already: λ = 1 twice, with 2 eigenvectors (1, 0) and (0, 1). Rule: a repeated λ is fine if there are enough eigenvectors.'],
['#[1, 1; 0, 2]#','You saw the 1 above the diagonal. λ = 1 and 2 differ: A(1, 0) = (1, 0), A(1, 1) = (2, 2) = 2 (1, 1). Rule: distinct λ always work.'],
['#[2, 1; 1, 2]#','You saw the off-diagonal 1s. It is symmetric: A(1, 1) = (3, 3), A(1, −1) = (1, −1), two directions. Rule: symmetric real matrices diagonalize.']],
()=>rank([[0,1],[0,0]])===1&&2-rank([[0,1],[0,0]])===1),
qq('week','Diagonalizable?','A 2 by 2 has two different eigenvalues. Then it is…',0,['diagonalizable','2 different λ give 2 independent vectors.'],[
['not diagonalizable','You reversed the rule. diag(1, 2) has λ 1 and 2 with vectors (1, 0), (0, 1): independent, so P exists. Rule: distinct λ suffice.'],
['invertible','You mixed up two ideas. One λ may be 0: diag(0, 2) has λ 0 and 2 but det 0 · 2 = 0. Rule: invertible needs every λ ≠ 0.'],
['symmetric','You turned the symmetric rule around. [1, 1; 0, 2] has λ 1 and 2, yet top right 1 ≠ bottom left 0. Rule: symmetry is enough, not needed.']],
()=>det(M_('0,0;0,2'))===0&&roots(M_('1,1;0,2'),1,2))]}]},

hard:{
goals:[['Combine determinant, rank and eigenvalue facts',''],['Apply the rank–nullity and power rules',''],['Spot the standard exam traps','']],
idea:[
{id:'hweek',t:['The week on one page',''],easy:'week',b:[{table:[[['fact',''],['statement','']],['#\\t{det}(AB)#','det A · det B'],['rank + nullity','number of columns'],['trace, det','sum, product of λ'],['#A^n#','#PD^n P^{−1}#']]},{say:['Invertible ⇔ det ≠ 0 ⇔ full rank ⇔ 0 is not an eigenvalue ⇔ columns independent.','']}]},
{id:'hmist',t:['The traps',''],easy:'mistakes',b:[{vs:[{t:['Wrong',''],l:['\\t{det}(2A) = 2 \\t{det} A']},{t:['Right',''],l:['2^n \\t{det} A']}]},{vs:[{t:['Wrong',''],l:['\\t{rank} + \\t{nullity} = \\t{rows}']},{t:['Right',''],l:['= \\t{columns}']}]},{vs:[{t:['Wrong',''],l:['\\t{repeated} λ ⇒ \\t{fails}']},{t:['Right',''],l:['\\t{count eigenvectors}']}]}]}],
mix:[
{v:[
qq('hweek','Links','3 by 3 A has λ = 0, 2, 3. Rank of A?',0,['2','One λ is 0, so one direction is crushed: nullity 1 and rank 3 − 1 = 2.'],[
['3','You assumed full rank. det = 0 · 2 · 3 = 0, so A is singular and its λ = 0 vector goes to 0. Rule: a 0 eigenvalue lowers the rank.'],
['1','You lost two directions, not one. Only one λ is 0: diag(0, 2, 3) has two non-zero rows, rank 2. Rule: rank + nullity = 3.'],
['0','You took singular as rank 0. That is the zero matrix, all λ = 0. Here Av = 2v ≠ 0 for the λ = 2 vector. Rule: each non-zero λ keeps a direction.']],
()=>rank(M_('0,0,0;0,2,0;0,0,3'))===2,'\\t{nullity } 1, 3 − 1 = 2',[['λ = 0 \\t{ once}','A diagonalizable matrix has one null direction for this single zero.'],['\\t{nullity } 1','Only the eigenvector of 0 is sent to zero.'],['3 − 1 = 2','Rank plus nullity is the size 3.']]),
qq('hweek','Links','2 by 2 A has λ = 3 and −2. #\\t{det}(2A)#?',3,['−24','det A = 3 · (−2) = −6, and 2A doubles both rows: 2² · (−6).'],[
['−12','You doubled det once: 2 · (−6). Both rows are doubled. Check diag(3, −2): 2A = diag(6, −4), det −24. Rule: det(kA) = kⁿ det A.'],
['24','You dropped the sign: det A = 3 · (−2) = −6, and 4 · (−6) = −24. Rule: det = product of λ, signs included.'],
['4','You used the trace: (3 + (−2)) · 4 = 4. det is the product 3 · (−2) = −6, so 4 · (−6). Rule: det = product, trace = sum.']],
()=>det(M_('6,0;0,-4'))===-24,'2^2 · (−6) = −24',[['\\t{det} A = 3 · (−2) = −6','det is the product of the eigenvalues.'],['4 · (−6) = −24','2A doubles both rows, so det gets 2 twice.']])],
help:[H('det = product of λ; rank = n − number of zero eigenvalues (when diagonalizable).','λ = 0, 4',[['\\t{det} 0, \\t{rank} 1','One zero eigenvalue means one direction is lost.']],'2 by 2, λ = 2, 5. det?','2 · 5',['10','7','25'],'det = 2 · 5 = 10. The 7 is the trace 2 + 5; the 25 squares 5. Check diag(2, 5): 2 · 5 − 0 = 10. Rule: det = product of λ.')]},
{v:[
qq('hweek','Rank and nullity','A is 3 by 5 with rank 2. Nullity?',1,['3','The 5 columns are the unknowns; rank 2 are fixed, so 5 − 2 = 3 are free.'],[
['1','You used the rows: 3 − 2. The unknowns are the 5 columns: 2 fixed, 3 free. Rule: rank + nullity = columns.'],
['2','You gave the rank again. The free unknowns are 5 − 2 = 3. Rule: nullity = columns − rank.'],
['5','You counted every column as free, which needs rank 0. Rank 2 fixes two: 5 − 2 = 3. Rule: nullity = n − rank.']],
()=>5-rank([[1,0,0,0,0],[0,1,0,0,0],[1,1,0,0,0]])===3,'5 − 2 = 3',[['\\t{columns } 5','Every column is one unknown.'],['5 − 2 = 3','The unknowns not fixed by the rank are free.']]),
qq('hweek','Rank and nullity','#Ax = 0# has nullity 0 for 4 by 4 A. det A is…',2,['not zero','Nullity 0 means rank 4, so det is not 0.'],[
['zero','You mixed up nullity and det. det 0 would give some x ≠ 0 with Ax = 0, nullity ≥ 1. Here rank 4 − 0 = 4. Rule: nullity 0 ⇔ invertible ⇔ det ≠ 0.'],
['1','You pictured the identity. 2I also has nullity 0 but det 2⁴ = 16. Rule: nullity 0 only says det ≠ 0.'],
['negative','You read a sign into it. 2I has det +16, diag(−1, 1, 1, 1) has det −1, both nullity 0. Rule: nullity 0 only gives det ≠ 0.']],
()=>det(M_('2,0,0,0;0,2,0,0;0,0,2,0;0,0,0,2'))===16,'\\t{rank } 4',[['\\t{rank} = 4','Rank plus nullity 0 must give 4 columns.'],['\\t{det} != 0','Full rank means the matrix has an inverse, so det is not 0.']])],
help:[H('rank + nullity = number of columns. Invertible means rank = n.','2 \\t{ by } 4, \\t{rank } 2',[['4 − 2 = 2','4 columns minus rank 2.']],'3 columns, rank 3. Nullity?','3 − 3',['0','3','6'],'3 − 3 = 0 free unknowns. The 3 is the rank; the 6 adds 3 + 3. Check the identity: only x = 0 solves Ix = 0. Rule: nullity = columns − rank.')]},
{v:[
qq('hweek','Powers','A = #[2, 1; 0, 3]#. Top right of #A^2#?',0,['5','Row 1 (2, 1) times column 2 (1, 3): 2 · 1 + 1 · 3 = 5.'],[
['1','You squared only the diagonal. The top right of A² is row 1 · column 2: 2 · 1 + 1 · 3 = 5. Rule: matrix products mix rows and columns.'],
['2','You doubled the 1. Row 1 (2, 1) · column 2 (1, 3) = 2 + 3 = 5. Rule: an entry of A² is a row times a column.'],
['6','You multiplied the diagonal entries 2 · 3. Row 1 (2, 1) · column 2 (1, 3) = 2 · 1 + 1 · 3 = 5. Rule: an entry of A² is a row times a column.']],
()=>pw(M_('2,1;0,3'),2)[0][1]===5,'2 · 1 + 1 · 3 = 5',[['\\t{row} 1 (2, 1)','The top right entry of A² uses row 1 of the left matrix.'],['\\t{column} 2 (1, 3)','It uses column 2 of the right matrix.'],['2 + 3 = 5','Multiply matching entries and add: 2 · 1 + 1 · 3.']]),
qq('hweek','Powers','A has λ = 1, −1, so #A^{10}# is (diagonalizable)…',2,['I','D¹⁰ has 1¹⁰ = 1 and (−1)¹⁰ = 1, so D¹⁰ = I and A¹⁰ = PIP⁻¹ = I.'],[
['−I','You kept the minus. (−1)¹⁰ = +1: ten minus signs cancel in pairs, so D¹⁰ = I. Rule: even powers are positive.'],
['A','You mixed up odd and even. (−1)¹¹ = −1, so A¹¹ = A; but (−1)¹⁰ = 1, so A¹⁰ = PIP⁻¹ = I. Rule: Aⁿ = PDⁿP⁻¹.'],
['0','You thought powers die out. Only |λ| < 1 shrinks: 0.5¹⁰ ≈ 0.001, but 1¹⁰ = 1. Rule: |λ| = 1 keeps size 1.']],
()=>{const A=mm(mm(M_('1,1;1,-1'),M_('1,0;0,-1')),[[.5,.5],[.5,-.5]]),B=pw(A,10);return near(B[0][0],1)&&near(B[0][1],0)&&near(B[1][1],1)},'D^{10} = I',[['D^{10} = I','1 and −1 to an even power are both 1.'],['A^{10} = P I P^{−1} = I','P times its inverse is the identity.']])],
help:[H('Aⁿ = P Dⁿ P⁻¹: only the eigenvalues are powered.','D = [1, 0; 0, −1], D^2',[['I','Two minus signs make a plus.']],'(−1)^7 = ?','\\t{odd power}',['−1','1','−7'],'Seven minus signs: pairs cancel and one is left, so −1. The 1 is for even powers, (−1)⁶; −7 multiplies −1 · 7. Rule: (−1)ⁿ = −1 for odd n.')]}],
test:[
{v:[
qq('hweek','Determinant','det of rows (2 0 0), (5 3 0), (1 4 4)?',0,['24','All entries above the diagonal are 0 (triangular), so det = 2 · 3 · 4.'],[
['9','You added the diagonal: 2 + 3 + 4 = 9 is the trace. det multiplies: 2 · 3 · 4 = 24. Rule: triangular det = product of the diagonal.'],
['120','You multiplied the 5 in as well: 2 · 3 · 4 · 5 = 120. The 5 sits below the diagonal and meets a 0 in every term. Rule: a triangular det is the diagonal product, 24.'],
['0','You thought the zeros force 0. Expand along row 1: 2 · (3 · 4 − 0 · 4) = 24. det is 0 only if a diagonal entry is 0. Rule: triangular det = diagonal product.']],
()=>det(M_('2,0,0;5,3,0;1,4,4'))===24),
qq('hweek','Determinant','det A = 3, A is 4 by 4. #\\t{det}(−A)#?',2,['3','−A multiplies all 4 rows by −1: (−1)⁴ · 3 = 3.'],[
['−3','You assumed det(−A) = −det A. Four rows each give a minus: (−1)⁴ = +1. Rule: det(−A) = (−1)ⁿ det A.'],
['12','You multiplied by n = 4: 4 · 3. Each of the 4 rows gives a factor −1, and (−1)⁴ = 1. Rule: det(kA) = kⁿ det A.'],
['−12','You combined both slips: −4 · 3. Check −I (4 by 4): det (−1)⁴ = 1, so neither sign nor size changes. Rule: det(−A) = (−1)ⁿ det A.']],
()=>det(M_('-3,0,0,0;0,-1,0,0;0,0,-1,0;0,0,0,-1'))===3)]},
{v:[
qq('hweek','Independence','For which k are (1, 2), (k, 8) dependent?',1,['4','As columns, det = 1 · 8 − k · 2 = 0, so k = 4: (4, 8) = 4 (1, 2).'],[
['16','You multiplied 8 · 2. det = 1 · 8 − 2 · k = 0 gives k = 4. Check k = 16: 8 − 32 = −24. Rule: ad − bc = 0.'],
['2','You copied the 2 from (1, 2). At k = 2: det = 8 − 4 = 4, not 0. Rule: solve 8 − 2k = 0.'],
['8','You copied the 8. At k = 8: det = 8 − 16 = −8. (k, 8) must be 4 × (1, 2) = (4, 8). Rule: one factor for both parts.']],
()=>rank([[1,2],[4,8]])===1),
qq('hweek','Independence','Vectors (1,1,0), (1,0,1), (0,1,1) are…',3,['independent','det = 1(0 − 1) − 1(1 − 0) + 0 = −2 ≠ 0, so independent.'],[
['dependent','You guessed from the pattern. det [1, 1, 0; 1, 0, 1; 0, 1, 1] = −2, not 0, so only all-zero numbers give 0. Rule: det ≠ 0 means independent.'],
['dependent: third = sum','You assumed a sum: (1, 1, 0) + (1, 0, 1) = (2, 1, 1), not (0, 1, 1). Rule: check a claimed mix part by part.'],
['a basis of a plane','You thought they lie in a plane. det = −2 ≠ 0 gives rank 3, so they span all of space. Rule: 3 independent vectors are a basis of space.']],
()=>det(M_('1,1,0;1,0,1;0,1,1'))===-2)]},
{v:[
qq('hweek','Eigen facts','3 by 3: trace 6, eigenvalues 1, 2, μ. det?',0,['6','The trace gives μ = 6 − 1 − 2 = 3, then det = 1 · 2 · 3 = 6.'],[
['3','You gave μ = 6 − 1 − 2 = 3. det is the product 1 · 2 · 3 = 6. Rule: det = product of λ.'],
['2','You multiplied only 1 · 2 and forgot μ = 3: 2 · 3 = 6. Rule: use all eigenvalues.'],
['18','You multiplied the trace 6 by μ = 3. det is 1 · 2 · 3 = 6. Rule: det = product of λ, not trace × λ.']],
()=>det(M_('1,0,0;0,2,0;0,0,3'))===6),
qq('hweek','Eigen facts','2 by 2 has trace 4 and det 4. What can you say?',2,['λ = 2 twice','λ² − 4λ + 4 = (λ − 2)², so 2 twice; trace and det alone cannot decide more.'],[
['λ = 4 and 1','You matched only the product: 4 · 1 = 4, but 4 + 1 = 5, not the trace 4. Rule: solve λ² − 4λ + 4 = 0.'],
['diagonalizable','You assumed it is fine. [2, 1; 0, 2] has trace 4 and det 4 but only the vector (1, 0). Rule: a repeated λ needs checking.'],
['not diagonalizable','You assumed a repeat fails. 2I has trace 4, det 4, and every vector is an eigenvector. Rule: count eigenvectors.']],
()=>roots(M_('2,1;0,2'),2)&&det(M_('2,1;0,2'))===4)]},
{v:[
qq('hweek','Shift','A has λ = 2, 4. Eigenvalues of #A^{−1} + I#?',3,['#\\frac{3}{2}# and #\\frac{5}{4}#','(A⁻¹ + I)v = (1/λ + 1)v: ½ + 1 = 3/2 and ¼ + 1 = 5/4.'],[
['#\\frac{1}{3}# and #\\frac{1}{5}#','You inverted A + I: 1 ÷ (2 + 1). The order is inverse first, then add 1: ½ + 1 = 3/2. Rule: apply the steps to λ in the same order.'],
['3 and 5','You added I to A: 2 + 1, 4 + 1. A⁻¹ gives ½ and ¼ first, then 3/2 and 5/4. Rule: A⁻¹ has 1/λ.'],
['#\\frac{1}{2}# and #\\frac{1}{4}#','You forgot the + I. For λ = 2: (A⁻¹ + I)v = ½v + v = 1.5v. Rule: (A⁻¹ + I)v = (1/λ + 1)v.']],
()=>{const A=M_('2,0;0,4'),I=[[1.5,0],[0,1.25]];return near(1/A[0][0]+1,I[0][0])&&near(1/A[1][1]+1,I[1][1])}),
qq('hweek','Shift','A has λ = 3, −3. Eigenvalues of #A^2#?',0,['9 and 9','A²v = λ²v: 3² = 9 and (−3)² = 9.'],[
['9 and −9','You kept the minus: (−3)² = (−3)(−3) = +9. Rule: A²v = λ²v, and a square is never negative.'],
['6 and −6','You doubled: that is 2A. A²v = A(λv) = λ²v: 3 · 3 = 9. Rule: A² squares λ.'],
['0 and 9','You let 3 and −3 cancel. Each λ is squared on its own: (−3)² = 9, not 0. Rule: λ² for each.']],
()=>{const B=pw(M_('3,0;0,-3'),2);return B[0][0]===9&&B[1][1]===9})]},
{v:[
qq('hweek','Long run','Which makes #A^n → 0#?',1,['all |λ| < 1','Aⁿ multiplies each eigen part by λⁿ, and |λ| < 1 makes λⁿ → 0: 0.5¹⁰ < 0.001.'],[
['det A < 1','You looked at det. diag(2, 0.1) has det 0.2, but 2¹⁰ = 1024 grows. Rule: every |λ| < 1.'],
['trace < 1','You looked at the sum. diag(−5, 1) has trace −4, but (−5)² = 25 grows. Rule: check sizes, not the sum.'],
['all λ < 1','You forgot the size. λ = −3 is below 1, but (−3)² = 9 grows. Rule: |λ| < 1.']],
()=>{const B=pw([[.5,0],[0,-.9]],200);return Math.abs(B[0][0])<1e-8&&Math.abs(B[1][1])<1e-8&&pw([[2,0],[0,.1]],30)[0][0]>1e6}),
qq('hweek','Long run','A has λ = 5, 1. #A^n v ÷ 5^n# tends to (v = u + w, u for 5)…',2,['u','Aⁿv = 5ⁿu + 1ⁿw, so Aⁿv ÷ 5ⁿ = u + w ÷ 5ⁿ, and w ÷ 5ⁿ → 0.'],[
['w','You kept the small part. 5ⁿu ÷ 5ⁿ = u, but w ÷ 5ⁿ shrinks: w/125 at n = 3. Rule: the largest-λ part survives.'],
['u + w','You divided only the u part. w is divided by 5ⁿ too: (⅕)ⁿ w → 0, e.g. 1/25 at n = 2. Rule: smaller λ parts die out.'],
['0','You divided everything away. 5ⁿu ÷ 5ⁿ = u exactly, e.g. 125u ÷ 125 = u. Rule: the largest-λ part survives this scaling.']],
()=>{const A=mm(mm(M_('1,1;1,-1'),M_('5,0;0,1')),[[.5,.5],[.5,-.5]]),w=mv(pw(A,20),[2,0]).map(x=>x/5**20);return Math.abs(w[0]-1)<1e-9&&Math.abs(w[1]-1)<1e-9})]},
{v:[
qq('hweek','Symmetric','A symmetric #[4, 2; 2, 1]# has eigenvalues…',0,['0 and 5','det = 4 · 1 − 2 · 2 = 0 and trace 5, so λ(λ − 5) = 0.'],[
['4 and 1','You read the diagonal, but 2 sits off it. Check λ = 4: det(A − 4I) = 0 · (−3) − 2 · 2 = −4, not 0. Rule: sum 5, product det = 0.'],
['2 and 3','You split the trace 5 and forgot the product: 2 · 3 = 6, but det = 4 − 4 = 0. Rule: product = det.'],
['1 and 4','You read the diagonal in the other order. Check λ = 1: det(A − I) = 3 · 0 − 2 · 2 = −4, not 0. Rule: solve det(A − λI) = 0.']],
()=>roots(M_('4,2;2,1'),0,5)),
qq('hweek','Symmetric','Eigenvectors (2, 1) and (1, k) of a symmetric matrix, different λ. k?',3,['−2','Symmetric means perpendicular eigenvectors: 2 · 1 + 1 · k = 0 gives k = −2.'],[
['2','You copied the 2. (2, 1)·(1, 2) = 2 + 2 = 4, not 0. Rule: perpendicular means dot product 0.'],
['#\\frac{1}{2}#','You made it parallel: (1, ½) = ½ (2, 1). Dot product 2 + ½ = 2.5, not 0. Rule: perpendicular, not parallel.'],
['#−\\frac{1}{2}#','You put the minus on the parallel answer. (2, 1)·(1, −½) = 2 − 0.5 = 1.5, not 0. Solve 2 + k = 0. Rule: dot = 0.']],
()=>2*1+1*-2===0)]},
{v:[
qq('hweek','Similar','If B = #P^{−1} A P# and det A = 7, det B is…',1,['7','(1 ÷ det P) · 7 · det P = 7.'],[
['#\\frac{1}{7}#','You inverted det A. det P⁻¹ cancels det P, not det A: det P = 2 gives ½ · 7 · 2 = 7. Rule: similar matrices keep det.'],
['49','You squared 7. det(P⁻¹AP) = (1/det P) · 7 · det P, e.g. ½ · 7 · 2 = 7. Rule: det(P⁻¹AP) = det A.'],
['not fixed','It is fixed: det B = (1 ÷ det P) · 7 · det P = 7, e.g. det P = 2 gives ½ · 7 · 2 = 7. Rule: similar matrices share det.']],
()=>near(det(mm(mm(M_('1,-1;0,1'),M_('7,0;0,1')),M_('1,1;0,1'))),7)),
qq('hweek','Similar','Similar matrices must share…',2,['eigenvalues','Same equation, e.g. λ² − 4λ + 3 = 0 for both [2, 1; 1, 2] and [3, 0; 0, 1].'],[
['eigenvectors','You thought vectors stay too. [3, 0; 0, 1] has (1, 0), but [2, 1; 1, 2](1, 0) = (2, 1), off its line. Rule: values stay, vectors move: w = P⁻¹v.'],
['all entries','You took similar as equal. [3, 0; 0, 1] and [2, 1; 1, 2] are similar, but top left 3 ≠ 2. Rule: similar is not equal.'],
['columns','You thought columns are kept. [3, 0; 0, 1] has first column (3, 0), but the similar [2, 1; 1, 2] has (2, 1). Rule: only trace, det and λ are kept.']],
()=>roots(M_('2,1;1,2'),1,3)&&roots(M_('3,0;0,1'),1,3))]}]}
});
}
