/* University prep day 39. Diagonalization and matrix powers. A matrix [a, b; c, d] is written row by row, vectors as (x, y). */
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
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const mv=(A,v)=>A.map(r=>r.reduce((s,x,i)=>s+x*v[i],0));
const pw=(A,n)=>n===1?A:mm(A,pw(A,n-1));
const pv=(A,n,v)=>mv(pw(A,n),v);
const eq=(a,b)=>JSON.stringify(a.flat?a.flat().map(x=>+x.toFixed(9)):a)===JSON.stringify(b.flat?b.flat().map(x=>+x.toFixed(9)):b);
/* A P = P D: each column of P is an eigenvector with the matching entry of D */
const fits=(A,P,D)=>eq(mm(A,P),mm(P,D))&&P[0][0]*P[1][1]!==P[0][1]*P[1][0];

/* v = (3, 1) split into two eigen parts 2 (1, 1) and (1, −1) */
const splitFig=(h=180)=>plot({x:[-2,6],y:[-1.5,3],h,items:[['f',x=>x,'sky'],['f',x=>-x,'sky'],['seg',0,0,2,2,'red'],['seg',2,2,3,1,'blue'],['seg',0,0,3,1,'ink'],['dot',2,2,'2 (1, 1)'],['dot',3,1,'v']]});

LESSON({id:'u39',min:40,init:{},
easy:{
goals:[['Write A as P D P inverse',''],['Use it to get big powers quickly',''],['Know when it is impossible','']],
idea:[
sc('why','Powers without pain',[say('A machine run 10 times means #A^{10}#: nine matrix multiplications. With the right directions, it is only powers of two numbers.'),{uses:[['Populations','','Where does a mix end up after many years?',''],['Money','','Repeated yearly changes.',''],['Physics','','Separate shaking into simple modes.','']]},p('Rows of #[a, b; c, d]# are (a, b) and (c, d).')]),
sc('book1','The idea, in full',[p('**Statement.** If the eigenvectors of A fill the plane, then #A = P D P^{−1}#. [[udiag]]: the columns of P are eigenvectors, D has their λ on the diagonal, **same order**.'),p('**Reason.** #AP = PD# is just #Av = λv# for each column.'),p('**Tiny check.** #[2, 1; 1, 2]#, v = (1, 1) has λ = 3 and (1, −1) has λ = 1. So #P = [1, 1; 1, −1]#, #D = [3, 0; 0, 1]#.')]),
sc('book2','One full example',[p('**Question.** Find #A^5 v# for #A = [2, 1; 1, 2]#, v = (3, 1).'),p('**Split.** #(3, 1) = 2 (1, 1) + 1 (1, −1)#.'),p('**Power each part.** #A^5 v = 2 · 3^5 (1, 1) + 1^5 (1, −1) = 486 (1, 1) + (1, −1) = (487, 485)#.'),p('**Check** with one step: #A (3, 1) = (7, 5) = 6 (1, 1) + (1, −1)#.')]),
sc('pic','Split into easy parts',[{fig:splitFig},say('v = (3, 1) is 2 (1, 1) plus (1, −1). Each red or blue part stays on its own line when A acts: one is × 3, the other × 1.')]),
sc('order','Order matters',[{table:[['P column','D entry'],['1st: (1, 1)','λ = 3'],['2nd: (1, −1)','λ = 1']]},say('Put the λ in D in the same order as the vectors in P. Swapping columns of P means swapping the numbers in D.')]),
sc('pow','Powers of D',[{math:'D^n = [λ_1^n, 0; 0, λ_2^n]'},p('#[3, 0; 0, 1]^4 = [81, 0; 0, 1]#. And #A^n = P D^n P^{−1}#, because the inner #P^{−1} P# pairs cancel.'),p('See [[umpow]].')]),
sc('fail','When it fails',[p('You need **two independent** eigenvectors.'),p('#[3, 1; 0, 3]# has λ = 3 twice and only the direction (1, 0). No P exists: **not diagonalizable**.'),say('Two **different** λ always give two independent eigenvectors.')]),
sc('map','How it connects',[{map:[['udiag','Today: A = PDP⁻¹',''],['umpow','Powers by splitting',''],['ueigen','The directions used',''],['uchar','Finds the λ','']]}])],
steps:[
sc('s1','Build P and D',[walk('A = [2, 1; 1, 2]',[['λ = 3: v = (1, 1)','Solving (A − 3I)v = 0 gives x = y.'],['λ = 1: v = (1, −1)','Solving (A − I)v = 0 gives x = −y.'],['P = [1, 1; 1, −1], D = [3, 0; 0, 1]','Vectors in columns, λ in the same order.'],['AP = [3, 1; 3, −1] = PD','Check: the columns are stretched by 3 and 1.']])]),
sc('s2','A big power',[walk('A = [2, 1; 1, 2], A^5 (3, 1)',[['(3, 1) = a (1, 1) + b (1, −1)','A acts simply on eigenvectors, so write v with them.'],['a + b = 3, a − b = 1: a = 2, b = 1','Adding the equations gives 2a = 4.'],['2 · 243 (1, 1) + 1 (1, −1)','Each part times λ to the 5th.'],['(487, 485)','486 (1, 1) plus (1, −1) adds part by part.']])]),
sc('s3','Powers of a diagonal matrix',[walk('D = [2, 0; 0, −1], D^3',[['D^2 = [4, 0; 0, 1]','Each diagonal entry by itself.'],['D^3 = [8, 0; 0, −1]','0 times anything stays 0, so D³ is still diagonal.'],['A^3 = P D^3 P^{−1}','Only the diagonal needed a power.']])])],
drill:[
D('D = [2, 0; 0, 3]: D^4 = ?','Power each diagonal entry.',[['2^4 = 16, 3^4 = 81','Each diagonal entry is multiplied by itself 4 times.'],['D^4 = [16, 0; 0, 81]','Off the diagonal every product contains a 0.']],
 H('For a diagonal matrix the nth power just raises each diagonal entry to n.','[5, 0; 0, 1]^2',[['[25, 0; 0, 1]','5² = 25 and 1² = 1.']],'[3, 0; 0, 2]² = ?','\\t{square each}',['[9, 0; 0, 4]','[6, 0; 0, 4]','[9, 9; 4, 4]'],'3² = 9 and 2² = 4. The 6 doubles 3 instead of squaring; off-diagonal zeros never fill: row 1 · column 2 = 3 · 0 + 0 · 2 = 0. Rule: square each diagonal entry.'),()=>eq(pw(M_('2,0;0,3'),4),M_('16,0;0,81'))),
D('(5, 1) = a (1, 1) + b (1, −1)','Two equations.',[['a + b = 5, a − b = 1','x parts give a + b and y parts give a − b.'],['a = 3, b = 2','Adding gives 2a = 6, then b = 5 − 3.']],
 H('Splitting v means finding the numbers in front of each eigenvector.','(2, 0) = a (1, 1) + b (1, −1)',[['a = 1, b = 1','(1, 1) plus (1, −1) is exactly (2, 0).']],'(6, 2) = a (1, 1) + b (1, −1). Find a.','a + b = 6, a − b = 2',['4','2','6'],'Adding the equations: 2a = 8, so a = 4 and b = 2. The 2 is b; the 6 is a + b. Check: 4 (1, 1) + 2 (1, −1) = (6, 2). Rule: solve both equations, then put back.'),()=>eq([3*1+2*1,3*1-2*1],[5,1])),
D('v = (1, 1) + 2 (1, −1), λ = 3, 1: A^3 v = ?','Each part gets its own λ cubed.',[['3^3 (1, 1) + 1^3 · 2 (1, −1)','Each part is multiplied by its own λ three times.'],['(27, 27) + (2, −2) = (29, 25)','27 + 2 = 29 and 27 − 2 = 25.']],
 H('A acts on each eigen part by its own λ, n times over.','v = (1, 1), λ = 3, A^2 v',[['9 (1, 1) = (9, 9)','3 · 3 = 9 because A is applied twice.']],'λ = 2 for u. What is A³u?','2^3 u',['8u','6u','5u'],'Three steps multiply by 2 three times: 2 · 2 · 2 = 8. 6u is 3 · 2, times instead of a power; 5u is 2 + 3. Rule: after n steps the part has λⁿ in front.'),()=>eq(pv(M_('2,1;1,2'),3,[3,-1]),[29,25])),
D('A = [3, 2; 0, 1], P = [1, 1; −1, 0]: D = ?','Apply A to each column of P.',[['A (1, −1) = (1, −1)','The result equals the input, so the stretch is 1.'],['A (1, 0) = (3, 0)','The result is 3 times the input, so the stretch is 3.'],['D = [1, 0; 0, 3]','First column of P had λ = 1, the second λ = 3.']],
 H('Apply A to each column of P, read off how much it was stretched, and put that number in D in the same order.','[5, 0; 0, 2], P = [0, 1; 1, 0]',[['(0, 1) → 2, (1, 0) → 5','(0, 1) comes first in P, so its λ = 2 comes first in D.']],'Columns (0, 1) then (1, 0) of P, A = [4, 0; 0, 7]. D?','\\t{order of columns}',['[7, 0; 0, 4]','[4, 0; 0, 7]','[0, 7; 4, 0]'],'A(0, 1) = (0, 7) = 7 (0, 1), and (0, 1) is column 1, so 7 comes first. [4, 0; 0, 7] ignores the order; [0, 7; 4, 0] is not diagonal. Rule: entry k of D is the λ of column k of P.'),()=>fits(M_('3,2;0,1'),M_('1,1;-1,0'),M_('1,0;0,3')))],
memo:{t:['Diagonalization',''],cards:[['#A = PDP^{−1}#',['eigenvectors in P, λ in D','']],['#A^n#',['#PD^n P^{−1}#','']],['Order',['D matches the columns of P','']],['Fails',['fewer than n eigenvectors','']]]},
mix:[
{v:[
qq('order','Order of P and D','A has #(1, 2)# with λ = 4 and #(1, −1)# with λ = 1. P = #[1, 1; 2, −1]#. D is?',0,['#[4, 0; 0, 1]#','Column 1 of P is (1, 2), whose λ is 4, so D starts with 4.'],[
['#[1, 0; 0, 4]#','You put λ in the reverse order. Column 1 of P is (1, 2), whose λ is 4, so D starts with 4. Check: AP column 1 must be 4 (1, 2) = (4, 8). Rule: same order.'],
['#[1, 0; 0, 2]#','You used the parts of the eigenvector (1, 2) as λ. λ is the stretch: A(1, 2) = (4, 8) = 4 (1, 2), so 4, not 1 or 2. Rule: D holds eigenvalues.'],
['#[4, 1; 0, 1]#','You filled an off-diagonal entry. D is diagonal: zeros everywhere else, else AP = PD fails: column 2 of PD would be (2, 1), but A (1, −1) = (1, −1). Rule: D has only λ on the diagonal.']],
()=>{const P=M_('1,1;2,-1'),D=M_('4,0;0,1'),Pi=[[1/3,1/3],[2/3,-1/3]],A=mm(mm(P,D),Pi);return fits(A,P,D)&&eq(mv(A,[1,2]),[4,8])},'AP = PD',[['A(1, 2) = 4(1, 2)','The first column of P is stretched by 4.'],['A(1, −1) = (1, −1)','The second column of P is stretched by 1.'],['D = [4, 0; 0, 1]','D lists 4 then 1, like the columns of P.']]),
qq('order','Order of P and D','A has λ = 7 for (1, 1) and λ = −2 for (3, 1). D = #[7, 0; 0, −2]#. P is?',2,['#[1, 3; 1, 1]#','Columns (1, 1) then (3, 1).'],[
['#[3, 1; 1, 1]#','You put (3, 1) in the first column, but D starts with 7, which belongs to (1, 1). Then A(3, 1) would be 7 (3, 1), yet it is −2 (3, 1). Rule: column order of P matches D.'],
['#[1, 1; 3, 1]#','You wrote the vectors as rows. P needs them as columns: top row (1, 3), bottom (1, 1). Check first column (1, 1). Rule: eigenvectors go in columns.'],
['#[7, −2; 1, 1]#','You put λ = 7 and −2 into P. The column (7, 1) is not the eigenvector (1, 1) of λ = 7. Rule: P holds eigenvectors, D holds eigenvalues.']],
()=>fits(mm(mm(M_('1,3;1,1'),M_('7,0;0,-2')),[[-.5,1.5],[.5,-.5]]),M_('1,3;1,1'),M_('7,0;0,-2')),'P = [1, 3; 1, 1]',[['\\t{col 1} = (1, 1)','The eigenvalue 7 stands first in D, so its vector is column 1.'],['\\t{col 2} = (3, 1)','The eigenvalue −2 stands second, so its vector is column 2.']])],
help:[H('Column number k of P is an eigenvector, and entry k of D is its λ. Keep the pairs together.','(1, 0): λ = 5, (0, 1): λ = 2',[['P = [1, 0; 0, 1], D = [5, 0; 0, 2]','Columns (1, 0), (0, 1) carry 5 and 2 in that order.']],'(0, 1) has λ = 2, (1, 0) has λ = 5. P = [0, 1; 1, 0]. D?','\\t{col} 1 = (0, 1)',['[2, 0; 0, 5]','[5, 0; 0, 2]','[0, 2; 5, 0]'],'Column 1 is (0, 1) with λ = 2, so 2 first. [5, 0; 0, 2] ignores the order: it would claim A(0, 1) = 5 (0, 1), but it is 2 (0, 1). [0, 2; 5, 0] is not diagonal. Rule: keep each λ with its column.')]},
{v:[
qq('s2','Power of A','A has λ = 2 for u = (1, 2), λ = −1 for w = (1, 0). v = u + 3w. #A^3 v#?',1,['(5, 16)','8 u + 3 (−1)^3 w = (8 − 3, 16).'],[
['(11, 16)','You used (−1)³ = +1: 8u + 3w. Three factors of −1 give −1: 8 (1, 2) − 3 (1, 0) = (5, 16). Rule: keep the sign of λ to the power.'],
['(32, 16)','You multiplied all of v by 2³. v = (4, 2) is not an eigenvector. Only u is scaled by 8. Rule: scale each part by its own λ.'],
['(23, −2)','You swapped the eigenvalues: −u + 24w. u belongs to λ = 2. Rule: match each part with its own λ before powering.']],
()=>{const A=mm(mm(M_('1,1;2,0'),M_('2,0;0,-1')),[[0,.5],[1,-.5]]);return eq(pv(A,3,[4,2]),[5,16])},'8(1, 2) − 3(1, 0)',[['A^3 u = 8u','u keeps its direction and grows by 2 three times.'],['A^3 w = −w','(−1) three times is −1, so w flips.'],['8u − 3w = (5, 16)','Add 8 (1, 2) and −3 (1, 0).']]),
qq('s2','Long run','A has λ = 1 for (2, 1) and λ = 0.5 for (1, −1). v = 3(2, 1) + 4(1, −1). As n grows, #A^n v# →?',3,['(6, 3)','The 0.5 part dies; 3 (2, 1) stays.'],[
['(10, −1)','That is v itself. After many steps the part with λ = 0.5 is multiplied by 0.5ⁿ → 0. Check n = 10: 4 · 0.5¹⁰ ≈ 0.004. Rule: |λ| < 1 dies out.'],
['(0, 0)','You shrank both parts. The λ = 1 part never changes: 1ⁿ = 1. Rule: only parts with |λ| < 1 vanish.'],
['(2, 1)','You forgot the coefficient 3. The part is 3 (2, 1) = (6, 3). Check: v has 3 copies of (2, 1). Rule: keep the number in front.']],
()=>{const A=mm(mm(M_('2,1;1,-1'),M_('1,0;0,0.5')),[[1/3,1/3],[1/3,-2/3]]),w=pv(A,40,[10,-1]);return Math.abs(w[0]-6)<1e-6&&Math.abs(w[1]-3)<1e-6},'3(2, 1) + 4(0.5)^n(1, −1) → (6, 3)',[['0.5^n → 0','A number below 1 multiplied again and again goes to 0.'],['3(2, 1) = (6, 3)','Only the λ = 1 part is left, unchanged.']])],
help:[H('Write v as a mix of eigenvectors, multiply each part by λⁿ, and add.','v = u, λ = 2, A^2 v',[['4u','2² = 4, one factor of 2 for each step.']],'u has λ = 3, v = 2u. A²v?','2 · 9 u',['18u','12u','36u'],'A²(2u) = 2 · 3² u = 18u. 12u is 2 · 3 · 2, times 2 instead of squared; 36u squares the 2 too, (2 · 3)². Rule: the number in front stays, only λ is powered.')]}],
test:[
{v:[
qq('pow','Power of D','#D = [3, 0; 0, −2]#. #D^3#?',0,['#[27, 0; 0, −8]#','Each diagonal entry is cubed: 3³ = 27, (−2)³ = −8.'],[
['#[27, 0; 0, 8]#','You lost the sign: (−2)³ = (−2)(−2)(−2) = −8. Check: (−2)² = +4, times −2 = −8. Rule: odd powers keep the minus.'],
['#[9, 0; 0, −6]#','You multiplied entries by 3 (or 3 · 3, −2 · 3). A power repeats the number: 3 · 3 · 3 = 27. Rule: Dⁿ raises each entry to n.'],
['#[9, 0; 0, 4]#','That is D². For D³ multiply once more: 9 · 3 = 27, 4 · (−2) = −8. Rule: n factors for Dⁿ.']],
()=>eq(pw(M_('3,0;0,-2'),3),M_('27,0;0,-8'))),
qq('pow','Power of D','#D = [5, 0; 0, \\frac{1}{2}]#. #D^2#?',2,['#[25, 0; 0, \\frac{1}{4}]#','Each diagonal entry is squared: 5² = 25, (½)² = ¼.'],[
['#[10, 0; 0, 1]#','You doubled the entries. A square multiplies by itself: 5 · 5 = 25, ½ · ½ = ¼. Rule: D² squares each diagonal entry.'],
['#[25, 0; 0, 1]#','You squared only the 5 and treated ½ · ½ as 1. ½ of ½ is ¼. Rule: square every diagonal entry.'],
['#[25, 25; \\frac{1}{4}, \\frac{1}{4}]#','You squared entries into every position. D stays diagonal: row times column gives 0 off the diagonal. Rule: Dⁿ is diagonal.']],
()=>eq(pw([[5,0],[0,.5]],2),[[25,0],[0,.25]]))]},
{v:[
qq('fail','Can it be done?','Which matrix is diagonalizable?',1,['#[3, 1; 0, 2]#','Two different λ: 3 and 2.'],[
['#[3, 1; 0, 3]#','λ = 3 twice, and A − 3I = [0, 1; 0, 0] leaves only (1, 0). One direction is not enough. Rule: need 2 independent eigenvectors.'],
['#[0, 1; 0, 0]#','λ = 0 twice and only (1, 0) is kept: A(1, 0) = 0. No second one. Rule: repeated λ needs a full eigenspace.'],
['#[5, 2; 0, 5]#','λ = 5 twice; (A − 5I) gives 2y = 0, so only (1, 0). Rule: different λ guarantee it, repeated ones may not.']],
()=>fits(M_('3,1;0,2'),M_('1,1;0,-1'),M_('3,0;0,2'))&&!eq(mv(M_('0,1;0,0'),[0,1]),[0,0])),
qq('fail','Can it be done?','Which matrix is NOT diagonalizable?',3,['#[4, 1; 0, 4]#','λ = 4 twice, and A − 4I = [0, 1; 0, 0] leaves only (1, 0).'],[
['#[4, 0; 0, 4]#','It is already diagonal: D = A, with λ = 4 twice and both (1, 0) and (0, 1) as eigenvectors. Rule: count independent eigenvectors, not distinct λ.'],
['#[4, 1; 0, 5]#','You saw the 1 above the diagonal. λ = 4 and 5 differ: A(1, 0) = (4, 0) and A(1, 1) = (5, 5), two independent eigenvectors. Rule: distinct λ always work.'],
['#[2, 1; 1, 2]#','Symmetric: λ = 3 and 1 with (1, 1), (1, −1). Rule: symmetric matrices are always diagonalizable.']],
()=>!eq(mv(M_('0,1;0,0'),[0,1]),[0,0])&&fits(M_('4,1;0,5'),M_('1,1;0,1'),M_('4,0;0,5'))&&fits(M_('2,1;1,2'),M_('1,1;1,-1'),M_('3,0;0,1')))]},
{v:[
qq('book1','Reading A','#A = P [6, 0; 0, 2] P^{−1}#. #\\t{det} A#?',2,['12','Similar matrices share det: det A = det D = 6 · 2 = 12.'],[
['8','That is the trace 6 + 2. The determinant is the product: det P · 12 · det P⁻¹ = 12. Rule: similar matrices share det.'],
['6','You took only one eigenvalue. Both count: 6 · 2 = 12. Rule: det = product of all λ.'],
['36','You squared 6. The other λ is 2: 6 · 2 = 12. Rule: det A = det D.']],
()=>{const B=mm(mm(M_('1,1;0,1'),M_('6,0;0,2')),M_('1,-1;0,1'));return B[0][0]*B[1][1]-B[0][1]*B[1][0]===12}),
qq('book1','Reading A','#A = P [7, 0; 0, 1] P^{−1}#. The trace of A?',0,['8','trace A = trace D = 7 + 1.'],[
['7','That is the determinant, 7 · 1 (or only one λ). The trace adds: 7 + 1 = 8. Rule: trace = sum of λ.'],
['49','You squared 7. Trace is the sum: 7 + 1 = 8. Rule: similar matrices have equal trace.'],
['6','You subtracted 7 − 1. Trace adds all eigenvalues: 8. Rule: trace = sum of λ.']],
()=>{const B=mm(mm(M_('1,1;0,1'),M_('7,0;0,1')),M_('1,-1;0,1'));return B[0][0]+B[1][1]===8})]},
{v:[
qq('s2','Growth of a part','λ = 3 for u, and v has the part #2u#. After 4 steps its coefficient is?',1,['162','Each step multiplies by λ = 3: 2 · 3⁴ = 2 · 81 = 162.'],[
['24','You did 2 · 3 · 4. Four steps multiply by 3 each time: 2 · 3 · 3 · 3 · 3 = 162. Rule: λⁿ, not λ · n.'],
['1296','You raised 2 · 3 = 6 to the 4th power. Only λ is powered; the coefficient 2 stays: 2 · 3⁴. Rule: part = c λⁿ.'],
['81','You powered λ but lost the coefficient 2: 2 · 81 = 162. Rule: keep the number in front.']],
()=>2*3**4===162),
qq('s2','Shrinking part','λ = ½ and the part is #80 u#. After 4 steps its coefficient is?',3,['5','Four halvings: 80 · (½)⁴ = 80 ÷ 16 = 5.'],[
['20','You used only two steps, 80 ÷ 4. Four halvings: 40, 20, 10, 5. Rule: apply λ n times.'],
['10','You did 80 ÷ 8, three halvings. Count four: 5. Rule: λ⁴ = 1/16.'],
['40','One halving only. Each step multiplies by ½: after 4 it is 80 ÷ 16 = 5. Rule: λⁿ.']],
()=>80*0.5**4===5)]}]},

hard:{
goals:[['State and prove the diagonalization theorem',''],['Compute A^n in general',''],['Recognise when it fails','']],
idea:[
sc('hthm','The theorem and why',[say('An n by n matrix is diagonalizable **exactly when** it has n independent eigenvectors. Then #A = PDP^{−1}#.','Theorem'),p('**Proof.** Put eigenvectors #v_1, v_2# into P. Column k of AP is #A v_k = λ_k v_k#, column k of PD is the same. So #AP = PD#, and P is invertible because its columns are independent.')],{easy:'book1'}),
sc('hdist','Distinct eigenvalues',[p('If λ₁ ≠ λ₂ the eigenvectors are independent. Suppose #c_1 v + c_2 w = 0#.'),p('Apply A: #c_1 λ_1 v + c_2 λ_2 w = 0#. Subtract #λ_2# times the first: #c_1 (λ_1 − λ_2) v = 0#.'),p('So #c_1 = 0#, then #c_2 = 0#. Sufficient, not needed: #3I# has one λ.')],{easy:'fail'}),
sc('hpow','Powers and symmetric',[{math:'A^n = P D^n P^{−1}'},p('Also #A^{−1} = P D^{−1} P^{−1}# when no λ is 0, and a square root uses #\\sqrt{λ}#.'),say('**Spectral theorem.** A real symmetric matrix always diagonalizes, with perpendicular eigenvectors.')],{easy:'pow'}),
sc('hfail','Failures',[p('Too few eigenvectors: repeated λ with geometric multiplicity below algebraic, e.g. #[1, 1; 0, 1]#.'),p('Complex λ: #[0, −1; 1, 0]# has none over the reals, but diagonalizes with complex numbers.'),say('Similar matrices #P^{−1}AP# share det, trace and eigenvalues.')],{easy:'fail'})],
steps:[
sc('hs1','A formula for A^n',[walk('A = [4, 1; 2, 3]',[['λ = 5: (1, 1), λ = 2: (1, −2)','λ² − 7λ + 10 = 0 gives 5 and 2; then solve (A − λI)v = 0 for each.'],['P^{−1} = \\frac{1}{3}[2, 1; 1, −1]','The inverse of [a, b; c, d] is [d, −b; −c, a] divided by det = −3.'],['A^n = P D^n P^{−1}','The inner pairs of P inverse and P cancel, then multiply the three.'],['\\t{top left}: \\frac{2 · 5^n + 2^n}{3}','n = 1 gives 4, which matches A.']])]),
sc('hs2','Long-run behaviour',[walk('A^n v \\t{ with } |λ_1| > |λ_2|',[['v = a u + b w','Any v can be split because u and w are independent.'],['A^n v = a λ_1^n u + b λ_2^n w','Each eigen part is multiplied by its own λ n times.'],['= λ_1^n (a u + b (\\frac{λ_2}{λ_1})^n w)','Pulling out the larger power shows the other part fades.'],['\\t{direction → } u','The ratio goes to 0. The power method.']])])],
drill:[
D('A = [1, 2; 0, 3]: \\t{top right of } A^n','Find P and D first.',[['λ = 1: (1, 0), λ = 3: (1, 1)','A(1, 0) = (1, 0) and A(1, 1) = (3, 3).'],['A^n = P [1, 0; 0, 3^n] P^{−1}','Only the diagonal of D needs the power n.'],['\\t{top right } = 3^n − 1','At n = 2 this gives 8, matching A² computed by hand.']],
 H('Diagonalize, raise D to n, and multiply P Dⁿ P⁻¹. Check with n = 1.','[1, 1; 0, 2]^2',[['[1, 3; 0, 4]','3 = 2² − 1 matches the formula for n = 2.']],'For n = 1, what must 3^n − 1 give for [1, 2; 0, 3]?','n = 1',['2','3','0'],'3¹ − 1 = 2, matching the top right entry 2. The 3 forgets the −1; the 0 is n = 0. Check n = 2: 3² − 1 = 8, and A² = [1, 8; 0, 9]. Rule: test a power formula at n = 1.'),()=>[1,2,3,5].every(n=>pw(M_('1,2;0,3'),n)[0][1]===3**n-1)),
D('A = [5, 2; 2, 2]: λ \\t{ and perpendicular eigenvectors}','Symmetric.',[['λ^2 − 7λ + 6: λ = 6, 1','Trace 5 + 2 = 7 and det 10 − 4 = 6.'],['λ = 6: (2, 1); λ = 1: (1, −2)','Solve (A − λI)v = 0 once for each λ.'],['(2, 1)·(1, −2) = 0','2 · 1 + 1 · (−2) = 0, as symmetry promises.']],
 H('A symmetric matrix has perpendicular eigenvectors: the dot product of the two is 0.','[2, 1; 1, 2]',[['(1, 1)·(1, −1) = 0','1 · 1 + 1 · (−1) = 0, so they are at right angles.']],'Which vector is perpendicular to (2, 1)?','(2, 1)·w = 0',['(1, −2)','(1, 2)','(−1, −2)'],'2 · 1 + 1 · (−2) = 0, a right angle. (1, 2) gives 2 + 2 = 4; (−1, −2) gives −2 − 2 = −4. Rule: perpendicular means dot product 0.'),()=>fits(M_('5,2;2,2'),M_('2,1;1,-2'),M_('6,0;0,1'))),
D('\\t{a matrix B with } B^2 = [5, 4; 4, 5]','Take square roots of the eigenvalues.',[['λ = 9: (1, 1), λ = 1: (1, −1)','Each λ has its own direction, found from A − λI.'],['\\sqrt{D} = [3, 0; 0, 1]','The square root of D takes the root of each diagonal entry.'],['B = [2, 1; 1, 2]','Squaring B gives back A, which proves the result.']],
 H('If A = P D P⁻¹ then B = P √D P⁻¹ has B² = A.','[4, 0; 0, 9]',[['[2, 0; 0, 3]','2² = 4 and 3² = 9.']],'√ of λ = 9 and 1?','\\sqrt{D}',['3 and 1','81 and 1','4.5 and 0.5'],'3² = 9 and 1² = 1, so 3 and 1. 81 squares 9 instead; 4.5 halves it: 4.5² = 20.25, not 9. Rule: √D takes the square root of each λ.'),()=>eq(pw(M_('2,1;1,2'),2),M_('5,4;4,5')))],
teach:[
['State the diagonalization theorem.','','An n by n matrix is diagonalizable exactly when it has n independent eigenvectors. P has them as columns, D the λ, and A = PDP⁻¹. Trap: n distinct λ are enough but not required.',''],
['Why are powers easy after diagonalizing?','','A² = PDP⁻¹PDP⁻¹ and the inner P⁻¹P is I, leaving PD²P⁻¹. Repeating gives Aⁿ = PDⁿP⁻¹, and Dⁿ only powers numbers.',''],
['Why do different λ give independent vectors?','','Suppose c₁v + c₂w = 0. Apply A, subtract λ₂ times the original, leaving c₁(λ₁ − λ₂)v = 0. So c₁ = 0, then c₂ = 0.',''],
['Give a matrix that cannot be diagonalized.','','[1, 1; 0, 1] has λ = 1 twice, but A − I = [0, 1; 0, 0] leaves only (1, 0). One eigenvector for a 2 by 2 is too few.','']],
mix:[
{v:[
qq('hfail','Failure parameter','For which k is #[2, 1; 0, k]# NOT diagonalizable?',0,['2','Then λ = 2 twice with one vector.'],[
['0','You thought det 0 blocks it. At k = 0 the λ are 2 and 0, different: A(1, 0) = 2 (1, 0), A(1, −2) = (0, 0). Rule: λ = 0 is no problem.'],
['1','You picked the diagonal 1. At k = 1 the λ are 2 and 1: A(1, 0) = 2 (1, 0), A(1, −1) = (1, −1). Only k = 2 repeats λ. Rule: distinct λ work.'],
['−2','You thought opposite λ clash. 2 and −2 differ: A(1, −4) = (−2, 8) = −2 (1, −4), a second direction. Rule: only equal λ can fail.']],
()=>[0,1,-2].every(k=>fits([[2,1],[0,k]],[[1,1],[0,k-2]],[[2,0],[0,k]]))&&!eq(mv([[0,1],[0,0]],[0,1]),[0,0]),'λ = 2, k; \\t{fails if} k = 2',[['λ = 2, k','The eigenvalues of a triangular matrix are its diagonal.'],['k = 2: A − 2I = [0, 1; 0, 0]','A − 2I forces y = 0, leaving one direction.']]),
qq('hfail','Failure parameter','For which k is #[1, k; 0, 1]# diagonalizable?',2,['only k = 0','At k = 0 it is the identity [1, 0; 0, 1]; any other k leaves only (1, 0).'],[
['all k','λ = 1 twice. For k ≠ 0, (A − I)v = (ky, 0) forces y = 0: one vector only. Rule: repeated λ needs a full eigenspace.'],
['only k = 1','You chose the textbook example. At k = 1, (A − I)v = (y, 0) forces y = 0: only (1, 0), so it fails. Rule: k must make A − I = 0, so k = 0.'],
['no k','You thought a repeated λ always fails. At k = 0, A = I and (1, 0), (0, 1) both work. Rule: every diagonal matrix is diagonalizable.']],
()=>fits(M_('1,0;0,1'),M_('1,0;0,1'),M_('1,0;0,1'))&&[1,2].every(k=>!eq(mv([[0,k],[0,0]],[0,1]),[0,0])),'A − I = [0, k; 0, 0]',[['λ = 1 \\t{ twice}','Both diagonal entries are 1.'],['k = 0','A − I is then the zero matrix, so every vector solves it.']])],
help:[H('Only a repeated eigenvalue can cause failure. Then count eigenvectors with A − λI.','[3, 1; 0, 3]',[['\\t{only} (1, 0)','One eigenvector is not enough for a 2 by 2.']],'Is [3, 0; 0, 3] diagonalizable?','A − 3I = 0',['yes','no','only for x > 0'],'A − 3I = 0, so every vector works, e.g. (1, 0) and (0, 1): yes. "No" confuses a repeated λ with a failure; "only for x > 0" makes no sense, A is already diagonal. Rule: count eigenvectors, not distinct λ.')]},
{v:[
qq('hpow','Trace of a power','A has λ = 3 and −1. What is the trace of #A^4#?',1,['82','A⁴ has λ = 3⁴ and (−1)⁴; the trace adds them: 81 + 1.'],[
['80','You used (−1)⁴ = −1. An even power of −1 is +1: 81 + 1 = 82. Rule: trace Aⁿ = Σ λⁿ.'],
['16','You raised the trace 3 + (−1) = 2 to the 4th. The λ are powered one by one: 81 + 1. Rule: not (λ₁ + λ₂)ⁿ.'],
['81','You kept only the big one; the small part still adds 1. Rule: sum all λⁿ.']],
()=>{const A=mm(mm(M_('1,1;1,-1'),M_('3,0;0,-1')),[[.5,.5],[.5,-.5]]),B=pw(A,4);return Math.abs(B[0][0]+B[1][1]-82)<1e-9},'3^4 + (−1)^4 = 82',[['λ(A^4) = 81, 1','The eigenvalues of A⁴ are 3⁴ and (−1)⁴.'],['81 + 1 = 82','The trace is the sum of those eigenvalues.']]),
qq('hpow','Determinant of a power','A has λ = 2 and 5. det of #A^3#?',3,['1000','det A³ = (det A)³ = (2 · 5)³ = 1000.'],[
['133','That is the trace 8 + 125. det multiplies: 8 · 125 = 1000. Rule: det Aⁿ = (det A)ⁿ.'],
['30','You did 3 · 10. The power repeats the factor: 10 · 10 · 10. Rule: det(Aⁿ) = (det A)ⁿ.'],
['10','That is det A. Cubing: 10³ = 1000. Rule: det Aⁿ = (det A)ⁿ.']],
()=>{const B=pw(M_('2,0;0,5'),3);return B[0][0]*B[1][1]===1000},'10^3 = 1000',[['\\t{det} A = 10','det is the product 2 · 5.'],['10^3','det of A³ is (det A)³.']])],
help:[H('The eigenvalues of Aⁿ are λⁿ; trace is their sum, det their product.','λ = 1, 2; A^2',[['1 + 4 = 5','The eigenvalues of A² are 1 and 4, and trace adds them.']],'λ = 2, 3. det of A²?','(2 · 3)^2',['36','13','12'],'A² has λ = 4 and 9, so det = 4 · 9 = 36 = (2 · 3)². 13 is the trace 4 + 9; 12 doubles 6. Rule: det(Aⁿ) = (det A)ⁿ.')]},
{v:[
qq('hpow','Long-run share','#[0.9, 0.5; 0.1, 0.5]#. In the long run the first share of (x, y) with x + y = 1 is?',2,['#\\frac{5}{6}#','Av = v gives 0.1x = 0.5y, so v = (5, 1): shares 5/6 and 1/6.'],[
['#\\frac{1}{6}#','That is the second share. 0.1x = 0.5y gives x = 5y, so x = 5/6. Rule: solve (A − I)v = 0.'],
['0.9','You copied the first entry. It is the first-step chance, not the long run. Check: 5/6 is unchanged: 0.9·5/6 + 0.5/6 = 5/6. Rule: find λ = 1.'],
['#\\frac{1}{2}#','You guessed equal shares. A(½, ½) = (0.7, 0.3), still moving. Rule: the steady vector satisfies Av = v.']],
()=>{const w=pv([[.9,.5],[.1,.5]],60,[.5,.5]);return Math.abs(w[0]-5/6)<1e-6},'−0.1x + 0.5y = 0',[['x = 5y','A steady state stays put, so the first row gives 0.1x = 0.5y.'],['5y + y = 1','The two shares must add to 1, and x = 5y.'],['x = \\frac{5}{6}','y = 1/6, so x = 5y.']]),
qq('hpow','Long-run share','#[0.7, 0.2; 0.3, 0.8]#. In the long run the first share (x + y = 1) is?',1,['0.4','0.3x = 0.2y, so (0.4, 0.6).'],[
['0.6','That is the second share. 0.3x = 0.2y gives x = ⅔ y, so x = 0.4. Rule: x is the smaller here.'],
['0.7','You copied the stay chance. Check (0.7, 0.3): A gives (0.55, 0.45), still moving. Rule: solve Av = v.'],
['#\\frac{2}{3}#','That is x ÷ y, not the share. x + y = 1 gives x = 0.4. Rule: normalise.']],
()=>{const w=pv([[.7,.2],[.3,.8]],60,[.5,.5]);return Math.abs(w[0]-.4)<1e-6},'0.3x = 0.2y',[['0.3x = 0.2y','Row 1 of (A − I)v = 0 reads −0.3x + 0.2y = 0.'],['x + y = 1','The two shares make up the whole.'],['x = 0.4','0.3x = 0.2 (1 − x) gives 0.5x = 0.2.']])],
help:[H('A steady state does not change: Av = v. Solve one row and use x + y = 1.','[0.5, 0.5; 0.5, 0.5]',[['x = y = 0.5','Both rows are equal, so the shares are equal.']],'2x = y and x + y = 1: x?','x + 2x = 1',['#\\frac{1}{3}#','#\\frac{1}{2}#','#\\frac{2}{3}#'],'x + 2x = 3x = 1, so x = ⅓ and y = ⅔. ½ ignores 2x = y; ⅔ is y. Check: 2 · ⅓ = ⅔ and ⅓ + ⅔ = 1. Rule: use the row equation and x + y = 1 together.')]}],
test:[
{v:[
qq('hfail','Similarity','Which number can change under #P^{−1} A P#?',3,['the top left entry','[2, 1; 1, 2] has top left 2, its diagonal form [3, 0; 0, 1] has 3.'],[
['det','det(P⁻¹AP) = (1/det P) det A det P = det A. It never changes. Rule: similar matrices share det.'],
['trace','Trace is the sum of λ, which are unchanged. [2,1;1,2] and [3,0;0,1] both have trace 4. Rule: similar matrices share trace.'],
['eigenvalues','If Av = λv then w = P⁻¹v satisfies (P⁻¹AP)w = λw. Same λ. Rule: eigenvalues are kept.']],
()=>{const A=M_('2,1;1,2'),B=M_('3,0;0,1');return A[0][0]!==B[0][0]&&A[0][0]+A[1][1]===B[0][0]+B[1][1]}),
qq('hfail','Similarity','#[2, 1; 1, 2]# and #[3, 0; 0, 1]# share which?',0,['trace and det','Both have trace 4 and det 3: similar matrices share them.'],[
['all entries','Entries differ: top left 2 vs 3. Only basis-free numbers match. Rule: similar is not equal.'],
['eigenvectors','(1, 0) is an eigenvector of [3,0;0,1] but not of [2,1;1,2]: A(1, 0) = (2, 1). Rule: eigenvectors change with the basis.'],
['columns','The columns are different: (2, 1) against (3, 0). Rule: only trace, det, λ are invariant.']],
()=>{const A=M_('2,1;1,2'),B=M_('3,0;0,1');return A[0][0]+A[1][1]===B[0][0]+B[1][1]&&A[0][0]*A[1][1]-A[0][1]*A[1][0]===B[0][0]*B[1][1]})]},
{v:[
qq('hdist','Conditions','Which statement is true?',2,['n distinct λ suffice','n = 2 with λ = 3 and 1 gives 2 independent vectors.'],[
['distinct λ are necessary','3I has one λ repeated and is diagonal. Rule: distinct is sufficient, not necessary.'],
['repeated λ never diagonalizes','[2, 0; 0, 2] does. Check: every vector is an eigenvector. Rule: check the eigenspace dimension.'],
['det ≠ 0 suffices','[1, 1; 0, 1] has det 1 yet fails. Invertibility and diagonalizability are different. Rule: count eigenvectors.']],
()=>!fits(M_('1,1;0,1'),M_('1,0;0,1'),M_('1,0;0,1'))&&fits(M_('3,0;0,3'),M_('1,0;0,1'),M_('3,0;0,3'))),
qq('hdist','Conditions','A real symmetric 3 by 3 matrix is…',1,['always diagonalizable','Spectral theorem: even diag(2, 2, 5) has 3 perpendicular eigenvectors.'],[
['never diagonalizable','The 3 by 3 identity is symmetric and already diagonal, with 1, 1, 1 on the diagonal. Rule: symmetric real matrices always diagonalize.'],
['diagonalizable if det ≠ 0','The zero matrix has det 0 and is diagonal. Rule: det does not matter.'],
['only if λ distinct','Repeats are fine: diag(2, 2, 5). Rule: symmetry guarantees enough eigenvectors.']],
()=>fits(M_('2,0;0,2'),M_('1,0;0,1'),M_('2,0;0,2')))]},
{v:[
qq('hpow','Dominant eigenvalue','A has λ = 4 and 1. For large n, #|A^{n+1} v| ÷ |A^n v|# →?',0,['4','At n = 5, 4⁵ = 1024 swamps 1, so each step multiplies by 4.'],[
['1','The small part is swamped: 4ⁿ grows, 1ⁿ stays. Check n = 5: ratio of 4⁶ to 4⁵ is 4. Rule: the largest |λ| rules.'],
['5','You added 4 + 1 = 5. At n = 5 the part sizes are 4⁵ = 1024 and 1, so each step multiplies by 4. Rule: the ratio tends to the largest |λ|.'],
['#\\frac{5}{2}#','You averaged 4 and 1. The 4 part grows each step and dominates: at n = 5, 4⁵ = 1024 against 1. Rule: the ratio tends to the largest |λ|.']],
()=>{const u=[1,1],A=mm(mm(M_('1,1;1,-1'),M_('4,0;0,1')),[[.5,.5],[.5,-.5]]),a=pv(A,20,[2,0]),b=pv(A,21,[2,0]);return Math.abs(Math.hypot(...b)/Math.hypot(...a)-4)<1e-6}),
qq('hpow','Dominant eigenvalue','A has λ = 0.9 and −0.5. As n grows, #A^n#?',3,['→ 0','0.9 and 0.5 (the size of −0.5) are both below 1.'],[
['→ I','Only λⁿ → 1 for λ = 1. Here 0.9¹⁰⁰ ≈ 0.00003. Rule: |λ| < 1 goes to 0.'],
['grows without limit','You expected powers to grow. That needs |λ| > 1; here 0.9² = 0.81 and 0.5² = 0.25 shrink. Rule: compare |λ| with 1.'],
['swings for ever','(−0.5)ⁿ swings in sign but its size shrinks: 0.5, 0.25, 0.125. Rule: the size decides.']],
()=>{const B=pw([[.9,0],[0,-.5]],200);return Math.abs(B[0][0])<1e-8&&Math.abs(B[1][1])<1e-8})]}]}
});
}
