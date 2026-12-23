/* University prep day 38. Eigenvalues and eigenvectors. A matrix [a, b; c, d] is written row by row, vectors as (x, y). */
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
const M_=s=>s.split(';').map(r=>r.split(',').map(Number));
const mv=(A,v)=>A.map(r=>r.reduce((s,x,i)=>s+x*v[i],0));
const near=(a,b)=>Math.abs(a-b)<1e-9;
/* is A v = l v with v not zero? */
const eig=(A,l,v)=>v.some(x=>x!==0)&&mv(A,v).every((x,i)=>near(x,l*v[i]));
/* is some eigenvector along v at all? */
const isv=(A,v)=>{const w=mv(A,v);return v.some(x=>x!==0)&&near(w[0]*v[1],w[1]*v[0])};
/* det(A − l I) for 2 by 2 and 3 by 3 */
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
const ch=(A,l)=>det(A.map((r,i)=>r.map((x,j)=>i===j?x-l:x)));
const roots=(A,...L)=>L.every(l=>near(ch(A,l),0));

/* v (red) and A v (blue) for the matrix [2, 1; 1, 2] */
const vFig=(x,y,{h=190}={})=>{const [a,b]=mv([[2,1],[1,2]],[x,y]);return plot({x:[-4,8],y:[-2,4.5],h,items:[['seg',0,0,a,b,'blue'],['seg',0,0,x,y,'red'],['dot',x,y,'v'],['dot',a,b,'Av']]})};
const angFig=deg=>{const t=deg*Math.PI/180,x=+Math.cos(t).toFixed(3),y=+Math.sin(t).toFixed(3),[a,b]=mv([[2,1],[1,2]],[x,y]);return plot({x:[-4.2,4.2],y:[-2.1,3.2],h:170,items:[['seg',0,0,a,b,'blue'],['seg',0,0,x,y,'red'],['dot',x,y],['dot',a,b]]})};

LESSON({id:'u38',min:40,init:{},
easy:{
goals:[['Test if a vector is an eigenvector',''],['Find eigenvalues from a short equation',''],['Find an eigenvector for each eigenvalue','']],
idea:[
sc('why','Directions that stay',[say('A matrix usually turns arrows. For a few special arrows it only **stretches** them. Those show what the machine really does.'),{uses:[['Bridges','','Which shaking patterns a structure has.',''],['Web search','','Ranking pages uses one big eigenvector.',''],['Growth','','Long-run behaviour of populations.','']]},p('In #[a, b; c, d]# the rows are (a, b) and (c, d).')]),
sc('book1','The idea, in full',[p('**Statement.** If #v# is not zero and #A v = λ v#, then v is an **eigenvector** and the number #λ# (lambda) is its [[ueigen|eigenvalue]].'),p('**Reason.** #λ v# points along the same line as v. So on that line the matrix is just multiplying by λ.'),p('**Tiny check.** #A = [2, 1; 1, 2]#, v = (1, 1): #Av = (2 + 1, 1 + 2) = (3, 3) = 3 v#. So λ = 3.')]),
sc('book2','One full example',[p('**Question.** Find λ for #A = [2, 1; 1, 2]#.'),p('**Idea.** #Av = λv# means #(A − λI)v = 0#. A non-zero v exists only if #A − λI# squashes: #\\t{det} = 0#.'),p('**Solve.** #(2 − λ)^2 − 1 = 0#, so #2 − λ = ±1#: λ = 1 or 3.'),p('**Check.** (1, −1) gives #(2 − 1, 1 − 2) = (1, −1)#, so λ = 1.')]),
sc('pic','The picture',[{fig:()=>vFig(1,1)},say('#[2, 1; 1, 2]# sends v = (1, 1) to Av = (3, 3). Same line, three times as long: λ = 3.')]),
sc('turn','Most arrows turn',[{fig:()=>vFig(1,0)},say('The same matrix sends v = (1, 0) to (2, 1). The new arrow points another way, so (1, 0) is **not** an eigenvector.')]),
sc('live','Turn the arrow',[{slide:{min:0,max:180,step:15,v:0,t:['Angle of v',''],},live:a=>({fig:angFig(a),say:[a===45?'45°: Av lies on the line of v, stretched 3 times.':a===135?'135°: Av equals v, λ = 1.':'Av is not on the line of v. Keep turning.','']})}]),
sc('find','Finding λ fast',[say('For #[a, b; c, d]# the equation is #λ^2 − (a + d) λ + (ad − bc) = 0#.','[[uchar]]'),{parts:[['a + d','the trace: add the diagonal',''],['ad − bc','the determinant',''],['λ','the unknown stretch','']]},p('#[2, 1; 1, 2]#: #λ^2 − 4λ + 3 = 0#, so λ = 1, 3.')]),
sc('findv','Then find v',[p('Put each λ back: solve #(A − λI) v = 0#.'),p('λ = 3 for #[2, 1; 1, 2]#: #[−1, 1; 1, −1]# gives #−x + y = 0#, so v = (1, 1).'),p('λ = 1: #[1, 1; 1, 1]# gives #x + y = 0#, so v = (1, −1). Any non-zero multiple works too.')]),
sc('map','How it connects',[{map:[['ueigen','Today: the kept directions',''],['uchar','The equation for λ',''],['udet','Determinant 0 finds λ',''],['udiag','Next: use them together','']]}])],
steps:[
sc('s1','Check two vectors',[walk('A = [3, 1; 0, 2]',[['A (1, 0) = (3, 0)','First column: (3, 0) is 3 times (1, 0), so λ = 3.'],['A (1, −1) = (2, −2)','Row 1 gives 3 − 1 = 2 and row 2 gives 0 − 2 = −2.'],['(2, −2) = 2 (1, −1)','The result is 2 times the input, so λ = 2.'],['A (0, 1) = (1, 2)','Not a multiple of (0, 1): no eigenvector.']])]),
sc('s2','Find both λ',[walk('A = [4, 1; 2, 3]',[['\\t{trace } 4 + 3 = 7','The trace 4 + 3 is the sum of the two eigenvalues.'],['\\t{det} = 4 · 3 − 1 · 2 = 10','The determinant ad − bc is the product of the eigenvalues.'],['λ^2 − 7λ + 10 = 0','λ² minus trace times λ plus det equals 0.'],['(λ − 2)(λ − 5) = 0: λ = 2, 5','Numbers that add to 7 and multiply to 10.']])]),
sc('s3','Find the vectors',[walk('A = [4, 1; 2, 3]',[['λ = 5: [−1, 1; 2, −2]','Subtract 5 from the diagonal.'],['−x + y = 0: v = (1, 1)','Row 2 is −2 times row 1, so one equation remains.'],['λ = 2: [2, 1; 2, 1]','A − 2I takes 2 off both diagonal entries.'],['2x + y = 0: v = (1, −2)','Check: A (1, −2) = (2, −4) = 2 (1, −2).']])])],
drill:[
D('[5, 2; 3, 4] (1, 1) = λ (1, 1): λ = ?','Multiply first.',[['(5 + 2, 3 + 4) = (7, 7)','Each row of the matrix is multiplied by (1, 1) and added.'],['= 7 (1, 1)','The result is 7 times (1, 1).']],
 H('Multiply the matrix by the vector row by row, then see which number times v gives that.','[3, 0; 0, 3] (1, 2)',[['(3, 6) = 3 (1, 2)','Both parts are 3 times the input.']],'[2, 2; 1, 3] (1, 1) = ?','\\t{rows times} v',['(4, 4)','(2, 3)','(3, 5)'],'Row 1: 2 · 1 + 2 · 1 = 4. Row 2: 1 · 1 + 3 · 1 = 4. So (4, 4) = 4 (1, 1). (2, 3) reads the diagonal; (3, 5) adds down the columns, 2 + 1 and 2 + 3. Rule: each part of Av is a row times v.'),()=>eig(M_('5,2;3,4'),7,[1,1])),
D('A = [1, 2; 3, 2]: λ = ?','Trace and determinant.',[['\\t{trace} = 3, \\t{det} = 2 − 6 = −4','The equation for λ needs exactly the trace and the det.'],['λ^2 − 3λ − 4 = 0','Put trace 3 and det −4 into λ² − trace λ + det = 0.'],['λ = 4, −1','Two numbers with sum 3 and product −4 are 4 and −1.']],
 H('For [a, b; c, d] solve λ² − (a + d)λ + (ad − bc) = 0.','[0, 1; 1, 0]',[['λ^2 − 1 = 0, λ = ±1','Trace is 0 + 0, det is 0 − 1.']],'[2, 0; 0, 5]: the eigenvalues are?','\\t{diagonal matrix}',['2 and 5','7 and 10','0 and 7'],'Diagonal, so (2 − λ)(5 − λ) = 0: 2 and 5. 7 and 10 are the trace and det, the numbers in λ² − 7λ + 10; 0 and 7 multiply to 0, not 10. Rule: a diagonal matrix has its diagonal as λ.'),()=>roots(M_('1,2;3,2'),4,-1)),
D('A = [1, 2; 3, 2], λ = 4: v = ?','Subtract λ on the diagonal.',[['A − 4I = [−3, 2; 3, −2]','Only the diagonal loses 4: 1 − 4 and 2 − 4.'],['−3x + 2y = 0','The second row is its negative, so it says nothing new.'],['v = (2, 3)','The result (8, 12) is 4 times (2, 3).']],
 H('Solve (A − λI)v = 0. Both rows give the same line, so pick an easy pair.','[2, 1; 1, 2], λ = 1',[['[1, 1; 1, 1]: x + y = 0','x + y = 0 holds for x = 1, y = −1.']],'For −x + 2y = 0, which v works?','−x + 2y = 0',['(2, 1)','(1, 2)','(−2, 1)'],'x = 2y, so y = 1 gives (2, 1): −2 + 2 = 0. (1, 2) swaps the parts: −1 + 4 = 3; (−2, 1) loses the sign: 2 + 2 = 4. Rule: put v back in the row and get 0.'),()=>eig(M_('1,2;3,2'),4,[2,3])),
D('\\t{eigenvalues of } [6, 5; 0, 1]','Look at the zero.',[['\\t{det} = (6 − λ)(1 − λ) − 5 · 0','The entry below the diagonal is 0, so that product vanishes.'],['λ = 6, 1','A product is 0 when one factor is 0.']],
 H('If all entries below the diagonal are 0, the eigenvalues are just the diagonal entries.','[3, 7; 0, 4]',[['(3 − λ)(4 − λ) = 0','Each bracket is 0 at one diagonal entry.']],'[2, 9; 0, −1]: eigenvalues?','\\t{triangular}',['2 and −1','2 and 9','1 and −1'],'(2 − λ)(−1 − λ) − 9 · 0 = 0 gives 2 and −1. The 9 is off the diagonal and meets the 0; the 1 is 2 − 1. Check λ = 9: (−7)(−10) = 70, not 0. Rule: triangular means λ = the diagonal.'),()=>roots(M_('6,5;0,1'),6,1))],
memo:{t:['Eigen facts',''],cards:[['Definition',['#A v = λ v#, v not 0','']],['Find λ',['#\\t{det}(A − λI) = 0#','']],['Find v',['#(A − λI) v = 0#','']],['Triangular',['λ are the diagonal','']]]},
mix:[
{v:[
qq('s1','Eigenvector test','Which is an eigenvector of #[3, 2; 0, 1]#?',1,['(1, 0)','A(1, 0) = (3, 0) = 3 (1, 0).'],[
['(0, 1)','You thought the second column is safe. A(0, 1) = (2, 1), not a multiple of (0, 1), since the first part is 2, not 0. Rule: Av must equal λv in both parts.'],
['(1, 1)','A(1, 1) = (5, 1). You would need 5 · 1 = 1 · 1 for both parts to match one λ. They do not: not a multiple. Rule: compare both parts.'],
['(0, 0)','Zero satisfies A0 = λ0 for every λ, so it is excluded by definition. Check: A(0, 0) = (0, 0). Rule: an eigenvector must be non-zero.']],
()=>eig(M_('3,2;0,1'),3,[1,0])&&!isv(M_('3,2;0,1'),[0,1])&&!isv(M_('3,2;0,1'),[1,1]),'A(1, 0) = 3 (1, 0)',[['A(1, 0) = (3, 0)','The input (1, 0) picks out the first column.'],['λ = 3','The result is 3 times the input, on the same line.']]),
qq('s3','Eigenvector test','Which is an eigenvector of #[1, 2; 2, 1]#?',3,['(1, 1)','A(1, 1) = (3, 3) = 3 (1, 1).'],[
['(1, 0)','A(1, 0) = (1, 2): second part 2 would need λ · 0 = 2. So not a multiple. Rule: Av = λv must hold in both parts.'],
['(2, 1)','A(2, 1) = (4, 5): 4 ÷ 2 = 2 but 5 ÷ 1 = 5, two different λ. Rule: the same λ must work for both parts.'],
['(0, 0)','A(0, 0) = (0, 0) for any λ, so it tells nothing: excluded. Rule: eigenvectors are never zero.']],
()=>eig(M_('1,2;2,1'),3,[1,1])&&!isv(M_('1,2;2,1'),[1,0])&&!isv(M_('1,2;2,1'),[2,1]),'(1 + 2, 2 + 1) = 3 (1, 1)',[['A(1, 1) = (3, 3)','Each row adds the two entries: 1 + 2 and 2 + 1.'],['λ = 3','(3, 3) is 3 times (1, 1), so the direction is kept.']])],
help:[H('Multiply A by the candidate, then check both parts are the same number times v. Zero is never allowed.','[2, 0; 0, 5] (1, 0)',[['(2, 0) = 2 (1, 0)','The result is 2 times the input.']],'[1, 1; 0, 2] (1, 0) = ?','\\t{first column}',['(1, 0)','(1, 2)','(2, 0)'],'A(1, 0) = (1 · 1 + 1 · 0, 0 · 1 + 2 · 0) = (1, 0), the first column. (1, 2) is the second column, which (0, 1) picks; (2, 0) puts the 2 of row 2 into row 1. Rule: A times (1, 0) gives the first column.')]},
{v:[
qq('find','Finding λ','Eigenvalues of #[4, 2; 1, 3]#?',2,['2 and 5','Trace 7, det 10: λ² − 7λ + 10 = (λ − 2)(λ − 5).'],[
['4 and 3','You read the diagonal. That only works for triangular matrices, and here 1 and 2 are both not 0. Check: det(A − 4I) = 0 · (−1) − 2 · 1 = −2, not 0. Rule: solve det(A − λI) = 0.'],
['7 and 10','These are the trace and determinant, the numbers in the equation λ² − 7λ + 10, not its roots. Roots add to 7 and multiply to 10: 2 and 5. Rule: solve the equation.'],
['−2 and −5','You factored as (λ + 2)(λ + 5). Those give λ² + 7λ + 10. With −7λ the factors are (λ − 2)(λ − 5). Rule: check the sign of the middle term.']],
()=>roots(M_('4,2;1,3'),2,5),'λ^2 − 7λ + 10 = 0',[['\\t{trace} 7, \\t{det} 10','Trace 4 + 3 = 7 and det 12 − 2 = 10.'],['(λ − 2)(λ − 5)','We need numbers with sum 7 and product 10.'],['2, 5','Each factor is zero at one eigenvalue.']]),
qq('find','Finding λ','Eigenvalues of #[0, 4; 1, 0]#?',0,['2 and −2','Trace 0, det −4: λ² − 4 = 0, so λ = ±2.'],[
['0 and 0','You read the diagonal zeros. The other entries are not 0, so it is not triangular. Check: det(A − 0I) = −4, not 0. Rule: solve det(A − λI) = 0.'],
['4 and 1','You read the off-diagonal entries. det(A − 4I) = 16 − 4 = 12, not 0. Rule: the roots of λ² − (trace)λ + det = 0 are needed.'],
['2 only','You kept only the positive square root. (−2)² = 4 also: (−2, 1) gives A v = (4, −2) = −2 v. Rule: λ² = 4 has two roots.']],
()=>roots(M_('0,4;1,0'),2,-2),'λ^2 − 4 = 0',[['\\t{trace} 0, \\t{det} −4','The diagonal sums to 0 and ad − bc = 0 − 4.'],['λ^2 = 4','With trace 0 and det −4 the equation is λ² − 4 = 0.'],['±2','Both 2 and −2 square to 4.']])],
help:[H('Add the diagonal (trace), find ad − bc (det), then solve λ² − trace λ + det = 0.','[3, 0; 0, 3]',[['λ^2 − 6λ + 9, λ = 3','It is (λ − 3)², so 3 is a double root.']],'[0, 1; 9, 0]: the λ are?','λ^2 − 9 = 0',['3 and −3','9 and 1','3 only'],'Trace 0, det 0 − 9 = −9: λ² − 9 = 0, so ±3. 9 and 1 read entries: 9 + 1 = 10, not the trace 0. "3 only" drops a root: (−3)² = 9 too. Rule: solve λ² − trace λ + det = 0, keep both roots.')]}],
test:[
{v:[
qq('book1','Reading λ','#A (2, −1) = (10, −5)#. What is λ?',0,['5','Av = λv: (10, −5) = 5 (2, −1), the same 5 in both parts.'],[
['8','You subtracted the first parts, 10 − 2 = 8. λ multiplies: 8 · (2, −1) = (16, −8), not (10, −5). Rule: λ = new part ÷ old part.'],
['−5','You read the second part of Av. Divide by the old part: −5 ÷ (−1) = 5. Check: −5 (2, −1) = (−10, 5). Rule: λ must satisfy Av = λv.'],
['#\\frac{1}{5}#','You divided old by new. Av = λv means new = λ × old: 10 = λ · 2 gives 5. Check: ⅕ (2, −1) is (0.4, −0.2). Rule: λ = new ÷ old.']],
()=>near(10/2,5)&&near(-5/-1,5)),
qq('book1','Reading λ','#A = [2, 3; 4, 1]#, #v = (3, −4)# is an eigenvector. What is λ?',1,['−2','Av = (6 − 12, 12 − 4) = (−6, 8) = −2 (3, −4).'],[
['2','You ignored the sign: A(3, −4) = (6 − 12, 12 − 4) = (−6, 8), which points opposite to v. So λ = −2, not 2. Rule: compare signs too.'],
['5','(1, 1) is an eigenvector with λ = 5, but that is another vector. Here A(3, −4) = (−6, 8). Rule: use the v you are given.'],
['−6','You read the first part of Av. λ = −6 ÷ 3 = −2. Check: −6 (3, −4) = (−18, 24). Rule: λ = Av part ÷ v part.']],
()=>eig(M_('2,3;4,1'),-2,[3,-4]))]},
{v:[
qq('find','Trace and det','Sum of the eigenvalues of #[5, 1; 2, 4]#?',1,['9','The sum of the eigenvalues is the trace: 5 + 4 = 9.'],[
['18','That is the determinant, 20 − 2, the product of the eigenvalues. Here they are 3 and 6: 3 + 6 = 9. Rule: sum = trace, product = det.'],
['12','You added all four entries, 5 + 1 + 2 + 4. Only the diagonal counts: 5 + 4 = 9. Check with the identity: sum 2, not all entries. Rule: sum of λ = trace.'],
['3','You added the off-diagonal entries 1 + 2. The trace is the diagonal: 5 + 4 = 9. Check: λ = 3 and 6 add to 9. Rule: trace = a + d.']],
()=>roots(M_('5,1;2,4'),3,6)&&3+6===9),
qq('find','Trace and det','A 2 by 2 matrix has eigenvalues 2 and 7. Its determinant?',2,['14','det = product of the eigenvalues, 2 · 7 = 14.'],[
['9','That is the trace, the sum. The determinant is the product: 2 · 7 = 14. Check [2, 0; 0, 7]: det 14, trace 9. Rule: det = product of λ.'],
['5','You subtracted 7 − 2. Check with [2, 0; 0, 7]: det = 2 · 7 − 0 = 14. Rule: det = λ₁ λ₂.'],
['−14','Nothing makes it negative here: both λ are positive. [2, 0; 0, 7] has det +14. Rule: det = λ₁ λ₂ with their signs.']],
()=>near(det(M_('2,0;0,7')),14))]},
{v:[
qq('find','Eigenvalues','Eigenvalues of #[2, 0; 0, 5]#?',3,['2 and 5','A(1, 0) = 2 (1, 0) and A(0, 1) = 5 (0, 1).'],[
['7 and 10','You wrote trace and determinant. Those appear in λ² − 7λ + 10 = 0; its roots are 2 and 5. Rule: a diagonal matrix has its diagonal entries as λ.'],
['0 and 0','You read the zeros off the diagonal. A(1, 0) = (2, 0), so λ = 2 exists. Rule: diagonal entries are the eigenvalues of a diagonal matrix.'],
['−2 and −5','You flipped signs, as if the equation were λ² + 7λ + 10 = 0. A(1, 0) = (2, 0): positive 2. Rule: det(A − λI) = (2 − λ)(5 − λ).']],
()=>roots(M_('2,0;0,5'),2,5)),
qq('find','Eigenvalues','Eigenvalues of #[1, 3; 2, 2]#?',0,['4 and −1','Trace 3, det 2 − 6 = −4: λ² − 3λ − 4 = (λ − 4)(λ + 1).'],[
['1 and 2','You read the diagonal. Below the diagonal is 2, not 0, so no shortcut: det(A − I) = 0 · 1 − 6 = −6. Rule: solve det(A − λI) = 0.'],
['−4 and 1','You factored (λ + 4)(λ − 1) = λ² + 3λ − 4. We need −3λ: (λ − 4)(λ + 1). Rule: check the middle sign by expanding.'],
['3 and −4','These are trace 3 and det −4, the equation’s numbers. The roots add to 3 and multiply to −4: 4 and −1. Rule: solve the equation.']],
()=>roots(M_('1,3;2,2'),4,-1))]},
{v:[
qq('findv','Eigenvector for λ','#A = [3, 2; 1, 2]#, λ = 4. Which vector is an eigenvector?',2,['(2, 1)','A(2, 1) = (8, 4) = 4 (2, 1).'],[
['(1, 2)','You swapped the parts. (A − 4I) = [−1, 2; 1, −2] needs x = 2y: (2, 1). Check A(1, 2) = (7, 5), not 4 (1, 2) = (4, 8). Rule: put v back and test.'],
['(−1, 1)','This belongs to λ = 1: A(−1, 1) = (−1, 1). For 4 the rows give x = 2y. Rule: each λ has its own direction.'],
['(1, −2)','You solved x + 2y = 0 by changing a sign: −x + 2y = 0 gives x = 2y. A(1, −2) = (−1, −3). Rule: copy signs from A − λI.']],
()=>eig(M_('3,2;1,2'),4,[2,1])),
qq('findv','Eigenvector for λ','#A = [2, 2; 1, 3]#, λ = 1. Which vector is an eigenvector?',3,['(2, −1)','A(2, −1) = (4 − 2, 2 − 3) = (2, −1) = 1 · v.'],[
['(1, 1)','This has λ = 4: A(1, 1) = (4, 4). For λ = 1, A − I = [1, 2; 1, 2] gives x = −2y. Rule: match the vector to the asked λ.'],
['(1, −2)','You swapped the parts. x + 2y = 0 gives x = −2y: (2, −1). Check A(1, −2) = (−2, −5). Rule: test by multiplying back.'],
['(2, 1)','You lost the minus sign. x + 2y = 0 is not met by (2, 1): 2 + 2 = 4. Check A(2, 1) = (6, 5). Rule: solve the row, then verify.']],
()=>eig(M_('2,2;1,3'),1,[2,-1]))]}]},

hard:{
goals:[['Derive the characteristic equation',''],['Use trace, determinant and special cases',''],['Handle repeated and complex eigenvalues','']],
idea:[
sc('hdef','Why det(A − λI) = 0',[say('#Av = λv ⇔ (A − λI) v = 0#. A square matrix has a non-zero solution of this exactly when it is not invertible, that is #\\t{det}(A − λI) = 0#.','Theorem'),p('This polynomial in λ is the **characteristic polynomial**, of degree n for an n by n matrix, so at most n eigenvalues.'),p('The solutions v, with 0, form the **eigenspace**, a subspace.')],{easy:'book2'}),
sc('htrace','Sum and product',[p('For a 2 by 2: #λ^2 − (a + d)λ + \\t{det} A = (λ − λ_1)(λ − λ_2)#.'),p('Comparing: #λ_1 + λ_2 = a + d# (trace) and #λ_1 λ_2 = \\t{det} A#.'),say('So #\\t{det} A = 0 ⇔ 0# is an eigenvalue. These are fast checks for any answer.')],{easy:'find'}),
sc('hcomplex','Complex and symmetric',[p('A turn by 90° is #[0, −1; 1, 0]#: #λ^2 + 1 = 0#, so #λ = ±i#. No real direction stays.'),p('Complex eigenvalues of real matrices come in pairs #a ± bi#.'),say('A **symmetric** matrix (#A^T = A#) has only real eigenvalues, and eigenvectors of different λ are perpendicular.')],{easy:'turn'}),
sc('hmult','Repeated eigenvalues',[p('**Algebraic** multiplicity: how often λ is a root. **Geometric**: the dimension of its eigenspace, never bigger.'),p('#[3, 1; 0, 3]#: λ = 3 twice, but only v = (1, 0). Dimension 1.'),p('#[3, 0; 0, 3]#: λ = 3 twice and every vector works. Dimension 2.')],{easy:'findv'})],
steps:[
sc('hs1','A 3 by 3 in blocks',[walk('\\t{rows } (2 1 0), (1 2 0), (0 0 5)',[['\\t{det}(A − λI) = (5 − λ)((2 − λ)^2 − 1)','The last row has only one nonzero entry, so expand along it.'],['(2 − λ)^2 = 1','Set the second factor to zero.'],['λ = 1, 3, 5','λ = 5 comes from the first factor, 1 and 3 from the square.'],['\\t{sum} 9, \\t{det} 15','Trace 2 + 2 + 5 = 9 and product 1 · 3 · 5 = 15.']])]),
sc('hs2','Powers and inverses',[walk('A v = λ v',[['A^2 v = A(λv) = λ^2 v','A acts on λv by the same number λ again.'],['A^{−1} v = \\frac{1}{λ} v','Apply A^{−1} to Av = λv; needs a non-zero λ.'],['(A + cI) v = (λ + c) v','cI adds c times v to Av.']])])],
drill:[
D('A = [1, 4; 1, 1]: λ = ?','Trace and det.',[['\\t{trace} 2, \\t{det} 1 − 4 = −3','Trace 1 + 1 and det 1 − 4 are needed for the equation.'],['λ^2 − 2λ − 3 = 0','Trace 2 and det −3 go into λ² − trace λ + det.'],['λ = 3, −1','Numbers with sum 2 and product −3 are 3 and −1.']],
 H('Solve λ² − (trace)λ + det = 0.','[2, 1; 1, 2]',[['λ^2 − 4λ + 3, λ = 1, 3','Numbers with sum 4 and product 3 are 1 and 3.']],'trace 5, det 6: the λ are?','λ^2 − 5λ + 6 = 0',['2 and 3','5 and 6','−2 and −3'],'2 + 3 = 5 and 2 · 3 = 6, so λ² − 5λ + 6 = (λ − 2)(λ − 3). 5 and 6 are the coefficients; −2 and −3 multiply to 6 but add to −5. Rule: roots add to the trace and multiply to the det.'),()=>roots(M_('1,4;1,1'),3,-1)),
D('A \\t{ has } λ = 2, −3: \\t{eigenvalues of } A^2 + I ?','Apply to each eigenvalue.',[['λ → λ^2 + 1','If Av = λv then (A² + I)v = (λ² + 1)v.'],['2 → 5, −3 → 10','2² + 1 = 5 and (−3)² + 1 = 10.']],
 H('If Av = λv, then a polynomial in A has eigenvalue the same polynomial of λ.','A + 3I, λ = 1',[['1 + 3 = 4','Adding 3I adds 3 to every eigenvalue.']],'λ = 3 for A. Eigenvalue of 2A?','2A',['6','3','9'],'2Av = 2 · 3v = 6v. The 3 forgets the 2; the 9 squares, which is A². Check A = [3, 0; 0, 3]: 2A = [6, 0; 0, 6]. Rule: kA has eigenvalue kλ.'),()=>{const B=[[5,0],[0,10]],A=M_('2,0;0,-3');return mv(A,mv(A,[1,0]))[0]+1===B[0][0]&&mv(A,mv(A,[0,1]))[1]+1===B[1][1]}),
D('[5, k; −1, 1] \\t{ has a repeated eigenvalue}: k = ?','Discriminant zero.',[['λ^2 − 6λ + 5 + k = 0','det of this matrix is 5 · 1 − k · (−1).'],['36 − 4(5 + k) = 0','A double root needs trace² − 4 det = 0.'],['k = 4','The equation becomes (λ − 3)² = 0.']],
 H('A repeated root of λ² − Tλ + D happens when T² − 4D = 0.','[1, k; 1, 1]',[['4 − 4(1 − k) = 0, k = 0','det of the matrix is 1 − k, and a double root needs trace² = 4 det.']],'Double root for λ² − 4λ + D?','16 − 4D = 0',['4','16','−4'],'16 − 4D = 0 gives D = 4: λ² − 4λ + 4 = (λ − 2)². The 16 is T²; −4 loses a sign: λ² − 4λ − 4 has discriminant 32, two roots. Rule: a double root needs T² = 4D.'),()=>roots(M_('5,4;-1,1'),3))],
teach:[
['What are eigenvalues and eigenvectors?','','A non-zero v with Av = λv keeps its line: the matrix only scales it by λ. Example: [2, 1; 1, 2] sends (1, 1) to (3, 3). Trap: the zero vector is not allowed, though λ can be 0.',''],
['Why solve det(A − λI) = 0?','','Av = λv is (A − λI)v = 0. A square system has a non-zero solution only if the matrix squashes, meaning determinant 0. That gives a polynomial of degree n whose roots are the λ.',''],
['What do trace and determinant say?','','The sum of the eigenvalues is the trace, the product is the determinant, counted with multiplicity. They check an answer at once and show: λ = 0 occurs exactly when det = 0.',''],
['Can eigenvalues be complex?','','Yes. A 90° rotation moves every real arrow off its line, and λ² + 1 = 0 gives ±i. Real symmetric matrices always have real eigenvalues and perpendicular eigenvectors.','']],
mix:[
{v:[
qq('hs2','Inverse eigenvalues','A has eigenvalues 2 and 5. Eigenvalues of #A^{−1}#?',2,['#\\frac{1}{2}# and #\\frac{1}{5}#','A⁻¹v = v/λ, so 2 and 5 become ½ and ⅕.'],[
['−2 and −5','You read ⁻¹ as a minus. A⁻¹ undoes A: from Av = 2v we get A⁻¹v = ½ v. Check: ½ · 2 = 1. Rule: invert each λ.'],
['4 and 25','These are the eigenvalues of A², since A²v = λ²v. The inverse divides instead: ½ and ⅕. Check: 2 · ½ = 1. Rule: A⁻¹ has 1/λ.'],
['2 and 5','The inverse is not the same machine. Av = 2v means A⁻¹ halves v: A⁻¹(2v) = v. Rule: the eigenvectors stay, the values are reciprocals.']],
()=>{const A=M_('2,0;0,5'),I=[[.5,0],[0,.2]];return mv(A,mv(I,[1,1])).every(v=>near(v,1))},'A^{−1} v = \\frac{v}{λ}',[['Av = λv','This is the definition of the eigenvector.'],['v = λ A^{−1} v','Apply A inverse to both sides, which undoes A on the left.'],['A^{−1} v = \\frac{v}{λ}','Divide by λ, which is allowed because λ is not 0 when A is invertible.']]),
qq('hs2','Shifted eigenvalues','A has eigenvalues 1 and 4. Eigenvalues of #A + 3I#?',1,['4 and 7','(A + 3I)v = λv + 3v, so each λ moves up by 3.'],[
['3 and 12','You multiplied by 3, which is for 3A. For A + 3I: (A + 3I)v = λv + 3v = (λ + 3)v, so 4 and 7. Check: trace 5 → 11. Rule: a shift adds.'],
['1 and 4','The shift does change them: for v with Av = v, (A + 3I)v = 4v. Rule: eigenvalues move by the shift, eigenvectors do not.'],
['4 and 4','Only the first λ was shifted. The second also gets +3: 4 + 3 = 7. Check: trace of A + 3I is 1 + 4 + 3 + 3 = 11. Rule: shift every λ.']],
()=>{const A=M_('1,0;0,4'),B=A.map((r,i)=>r.map((x,j)=>x+(i===j?3:0)));return roots(B,4,7)},'(A + 3I) v = (λ + 3) v',[['(A + 3I)v = λv + 3v','The matrix 3I turns v into 3v.'],['λ + 3: 4, 7','So each eigenvalue 1 and 4 moves up by 3.']])],
help:[H('Apply the new matrix to an eigenvector v and use Av = λv to read off the new number.','2A, λ = 4',[['2Av = 8v','2A doubles Av = 4v.']],'Eigenvalue of A² when λ = 3?','A(3v)',['9','6','3'],'A²v = A(3v) = 3 · 3v = 9v. The 6 adds 3 + 3; the 3 forgets the second A. Check A = [3, 0; 0, 1]: A² = [9, 0; 0, 1]. Rule: Aⁿ has eigenvalue λⁿ.')]},
{v:[
qq('hmult','Eigenspaces','Dimension of the eigenspace of #[2, 0; 0, 2]# for λ = 2?',3,['2','Every vector satisfies Av = 2v.'],[
['1','You assumed one vector per value. A = 2I doubles everything, so (1, 0) and (0, 1) both work. Check: A − 2I = 0, rank 0, so 2 − 0 = 2. Rule: dim = n − rank(A − λI).'],
['0','An eigenvalue always has at least one eigenvector, so dimension 0 is impossible. A(1, 0) = (2, 0). Rule: eigenspace dimension is at least 1.'],
['4','You counted the 4 entries. The eigenspace lies in the plane, so at most 2: A − 2I = 0 has rank 0, and 2 − 0 = 2. Rule: dim = n − rank(A − λI) ≤ n.']],
()=>eig(M_('2,0;0,2'),2,[1,0])&&eig(M_('2,0;0,2'),2,[0,1]),'A − 2I = 0',[['A − 2I = 0','A is exactly 2I, so every vector solves the system.'],['\\t{two free}','Both unknowns are free, which means two directions.']]),
qq('hmult','Eigenspaces','Dimension of the eigenspace of #[2, 1; 0, 2]# for λ = 2?',0,['1','A − 2I = [0, 1; 0, 0] forces y = 0.'],[
['2','λ = 2 is a double root, but that only bounds the dimension. (A − 2I)v = (y, 0), so y = 0: only (1, 0). Rule: geometric ≤ algebraic multiplicity.'],
['0','(1, 0) works: A(1, 0) = (2, 0). So at least 1. Rule: every eigenvalue has a non-zero eigenvector.'],
['3','You counted the non-zero entries 2, 1, 2. Dimension is at most n = 2, and A − 2I = [0, 1; 0, 0] has rank 1: 2 − 1 = 1. Rule: dim = n − rank(A − λI).']],
()=>eig(M_('2,1;0,2'),2,[1,0])&&!eig(M_('2,1;0,2'),2,[0,1]),'y = 0, \\t{only } (1, 0)',[['(A − 2I)v = (y, 0)','Subtract 2 on the diagonal, leaving only the entry 1.'],['y = 0','The first part must be 0, so y is forced and x is free.']])],
help:[H('Subtract λ on the diagonal. The number of free unknowns is the dimension of the eigenspace.','[3, 0; 0, 4], λ = 3',[['[0, 0; 0, 1]: y = 0','The single equation fixes y, leaving one free unknown.']],'[5, 0; 0, 5], λ = 5: dimension?','A − 5I = 0',['2','1','0'],'A − 5I = 0, so both unknowns are free: dimension 2, e.g. (1, 0), (0, 1). The 1 assumes one vector per λ; 0 is impossible, as A(1, 0) = (5, 0). Rule: dim = n − rank(A − λI) = 2 − 0.')]},
{v:[
qq('hcomplex','Complex eigenvalues','Eigenvalues of #[1, −2; 2, 1]#?',0,['#1 ± 2i#','det(A − λI) = (1 − λ)² + 4 = 0, so 1 − λ = ±2i.'],[
['1 and 2','You read entries. Off-diagonal is not 0, so solve: (1 − λ)² + 4 = 0 gives 1 − λ = ±2i. Rule: use det(A − λI) = 0.'],
['#1 ± 2#','You took √4 = 2 from (1 − λ)² = −4. The square root of a negative needs i. Check real λ: (1 − λ)² + 4 > 0 always. Rule: (1 − λ)² = −4.'],
['#2 ± i#','You swapped the parts. The trace is 2 so the real part is 1: sum of (1 ± 2i) = 2. Rule: a + d equals twice the real part.']],
()=>{const re=1,im=2;return near((1-re)**2-im**2+4,0)&&near(2*(1-re)*im,0)},'(1 − λ)^2 + 4 = 0',[['(1 − λ)^2 = −4','Move the 4 across to isolate the square.'],['1 − λ = ±2i','The square root of −4 is 2i, with both signs.'],['λ = 1 ± 2i','Solve for λ by adding and subtracting 2i from 1.']]),
qq('hcomplex','Complex eigenvalues','Eigenvalues of #[0, −3; 3, 0]#?',2,['#±3i#','Trace 0, det 0 − (−3) · 3 = 9: λ² + 9 = 0, so ±3i.'],[
['#±3#','You dropped the minus in det = 0 · 0 − (−3)(3) = +9. So λ² + 9 = 0, no real root. Check λ = 3: 9 + 9 = 18, not 0. Rule: keep the signs of bc.'],
['#±9i#','You did not take the square root: λ² = −9 gives λ = ±3i. Check (9i)² = −81. Rule: solve λ² = −9.'],
['0 and 0','Zeros on the diagonal do not make it triangular. det(A − 0I) = 9, not 0. Rule: solve det(A − λI) = 0.']],
()=>near(0*0-(-3)*3,9),'λ^2 + 9 = 0',[['\\t{det}(A − λI) = λ^2 + 9','ad − bc with the diagonal −λ gives λ² + 9.'],['λ = ±3i','λ² = −9 has the roots 3i and −3i.']])],
help:[H('Write λ² − (trace)λ + det = 0. If the roots need a square root of a negative number, use i where i² = −1.','[0, −1; 1, 0]',[['λ^2 + 1 = 0','The trace is 0 and the det is 1, so λ² = −1.']],'λ² + 4 = 0 has roots?','λ^2 = −4',['#±2i#','#±2#','#±4i#'],'(2i)² = 4 · i² = −4, so ±2i. ±2 gives 2² + 4 = 8, not 0; ±4i gives (4i)² = −16. Rule: λ² = −4 means λ = ±2i.')]}],
test:[
{v:[
qq('htrace','Trace and det','2 by 2 matrix: trace 8, det 15. Eigenvalues?',1,['3 and 5','They solve λ² − 8λ + 15 = 0: sum 8, product 15.'],[
['8 and 15','These are the trace and determinant themselves. Eigenvalues solve λ² − 8λ + 15 = 0: 3 and 5. Rule: sum = trace, product = det.'],
['1 and 15','The product is 15 but the sum is 16, not 8. Check both: 3 + 5 = 8, 3 · 5 = 15. Rule: both conditions.'],
['−3 and −5','Product 15 is right but sum −8. The trace is +8. Rule: roots of λ² − Tλ + D have sum T.']],
()=>3+5===8&&3*5===15),
qq('htrace','Trace and det','3 by 3: eigenvalues 2, 3, μ with trace 10. Determinant?',3,['30','μ = 5, product 2 · 3 · 5.'],[
['5','That is μ = 10 − 5. The determinant is the product of all three: 2 · 3 · 5 = 30. Rule: det = product of eigenvalues.'],
['10','That is the trace, the sum. The product is 2 · 3 · 5 = 30. Check: diag(2, 3, 5) has det 30. Rule: det multiplies the λ.'],
['6','You multiplied only the two known values. The third μ = 5 must be included: 6 · 5 = 30. Rule: use all n eigenvalues.']],
()=>near(det(M_('2,0,0;0,3,0;0,0,5')),30)&&2+3+5===10)]},
{v:[
qq('htrace','Zero eigenvalue','#[1, 2; 3, 6]# has which eigenvalue for sure?',0,['0','det = 6 − 6 = 0, and det is the product of the λ, so one is 0.'],[
['1','det(A − I) = 0 · 5 − 6 = −6, not 0. Copying the top left entry fails. Rule: det A = 0 exactly means 0 is an eigenvalue.'],
['6','det(A − 6I) = (−5) · 0 − 6 = −6, not 0. The diagonal is not the answer. Trace 7 is split 0 and 7. Rule: λ₁λ₂ = det = 0.'],
['3','det(A − 3I) = (−2) · 3 − 6 = −12, not 0. 3 is just an entry. Rule: with det 0 one eigenvalue is 0, the other the trace 7.']],
()=>roots(M_('1,2;3,6'),0,7)),
qq('htrace','Zero eigenvalue','Which statement is always true?',1,['λ = 0 means A is singular','det(A − 0I) = det A = 0.'],[
['λ = 0 means v = 0','v is never 0 by definition. λ = 0 means Av = 0 for some non-zero v, e.g. [0, 0; 0, 1](1, 0) = 0. Rule: λ can be 0, v cannot.'],
['λ = 0 means A = 0','[0, 0; 0, 1] has λ = 0 and is not the zero matrix. Only some direction is crushed. Rule: 0 eigenvalue means a non-trivial null space.'],
['every A has λ = 0','The identity has only λ = 1: det I = 1. Rule: 0 is an eigenvalue only if det A = 0.']],
()=>roots(M_('0,0;0,1'),0,1)&&!roots(M_('1,0;0,1'),0))]},
{v:[
qq('hcomplex','Symmetric matrices','#[3, 1; 1, 3]# has eigenvectors (1, 1) and which other?',2,['(1, −1)','Perpendicular to (1, 1); λ = 2.'],[
['(1, 0)','A(1, 0) = (3, 1), not a multiple. You picked a simple axis. Rule: a symmetric matrix has perpendicular eigenvectors: (1, 1)·(1, −1) = 0.'],
['(2, 2)','A(2, 2) = (8, 8) = 4 (2, 2): the same λ = 4 and the same line as (1, 1), not a second direction. Rule: a multiple of an eigenvector is no new eigenvector.'],
['(3, 1)','A(3, 1) = (10, 6), not a multiple. (3, 1) is the first column. Rule: find (A − 2I)v = 0: x + y = 0.']],
()=>eig(M_('3,1;1,3'),2,[1,-1])&&eig(M_('3,1;1,3'),4,[1,1])),
qq('hcomplex','Symmetric matrices','Which matrix has only real eigenvalues for sure?',3,['#[2, 5; 5, −1]#','Symmetric (5 = 5): λ² − λ − 27 has discriminant 109 > 0.'],[
['#[1, −5; 5, 1]#','Antisymmetric off-diagonal: (1 − λ)² + 25 = 0 gives 1 ± 5i, not real. Rule: the two off-diagonal entries must be equal, and −5 is not 5.'],
['#[0, −1; 1, 0]#','A 90° turn: λ² + 1 = 0 gives ±i. Every real arrow turns. Rule: only symmetric matrices are guaranteed real.'],
['#[1, −2; 2, 3]#','trace 4, det 7: λ² − 4λ + 7 has discriminant 16 − 28 < 0. Rule: check symmetry or the discriminant.']],
()=>{const d=(a,b,c,e)=>(a+e)**2-4*(a*e-b*c);return d(2,5,5,-1)>=0&&d(1,-5,5,1)<0&&d(0,-1,1,0)<0&&d(1,-2,2,3)<0})]}]}
});
}
