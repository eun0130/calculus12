/* University prep day 36. Determinants as area. A matrix [a, b; c, d] is written row by row, rows split by ; */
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
/* matrices for the checks: M('2,1;1,2') */
const M_=s=>s.split(';').map(r=>r.split(',').map(Number));
const det=A=>A.length===1?A[0][0]:A[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const mv=(A,v)=>A.map(r=>r.reduce((s,x,i)=>s+x*v[i],0));
/* area of the polygon with the given corners */
const area=P=>Math.abs(P.reduce((s,[x,y],i)=>{const [u,v]=P[(i+1)%P.length];return s+x*v-u*y},0))/2;
const near=(a,b)=>Math.abs(a-b)<1e-9;

/* the unit square after the machine: sides are the two columns (a, c) and (b, d) */
const para=(a,b,c,d,{h=190,x=[-2,8],y=[-.6,4.4],label}={})=>plot({x,y,h,items:[['seg',0,0,1,0,'dim',true],['seg',1,0,1,1,'dim',true],['seg',1,1,0,1,'dim',true],['seg',0,0,a,c,'red'],['seg',b,d,a+b,c+d,'red'],['seg',0,0,b,d,'blue'],['seg',a,c,a+b,c+d,'blue'],['dot',a,c,'('+neg(a)+', '+neg(c)+')'],['dot',b,d,'('+neg(b)+', '+neg(d)+')'],...(label?[['t',(a+b)/2,(c+d)/2,label]]:[])]});

LESSON({id:'u36',min:40,init:{},
easy:{
goals:[['Work out the determinant of a 2 by 2 matrix',''],['Read it as how many times areas grow',''],['Know what 0 and a minus sign mean','']],
idea:[
sc('why','How much does it stretch?',[say('A matrix is a machine that moves points. Some machines make shapes bigger, some smaller, some flat. One number tells which: the **determinant**.'),{uses:[['Graphics','','How much a picture is scaled or mirrored.',''],['Equations','','Is there exactly one answer?',''],['Calculus','','Changing variables in area integrals.','']]},p('Here #[a, b; c, d]# means top row a, b and bottom row c, d.')]),
sc('book1','The idea, in full',[p('**Statement.** For #A = [a, b; c, d]# the [[udet]] is #\\t{det} A = ad − bc#. A square of area 1 is sent to a parallelogram of area #|\\t{det} A|#.'),p('**Reason.** A sends (1, 0) to the first column (a, c) and (0, 1) to the second column (b, d). Those are the two sides of the new shape.'),p('**Tiny check.** #[3, 0; 0, 2]# makes width 3 and height 2: area 6. The formula gives #3 · 2 − 0 · 0 = 6#.')]),
sc('book2','One full example',[p('**Question.** How big is the unit square after #A = [4, 2; 1, 3]#?'),p('**Formula.** #\\t{det} A = 4 · 3 − 2 · 1 = 12 − 2 = 10#.'),p('**Check by cutting.** The corners are (0, 0), (4, 1), (6, 4), (2, 3). A 6 by 4 box has area 24. Cut off four triangles (areas 2, 2, 3, 3) and two 2 by 1 rectangles (areas 2, 2): #24 − 10 − 4 = 10#.'),p('**Meaning.** Every shape becomes 10 times larger in area.')]),
sc('pic','The picture',[{fig:()=>para(3,1,0,2)},say('#[3, 1; 0, 2]#: the dashed unit square becomes the slanted shape with sides (3, 0) and (1, 2). Base 3, height 2, so area 6 = #3 · 2 − 1 · 0#.')]),
sc('live','Move one number',[{slide:{min:0,max:4,step:1,v:2,t:['Number d',''],},live:v=>({fig:para(3,1,0,v,{h:170}),math:'\\t{det} = 3 · '+v+' − 1 · 0 = '+3*v,say:[v?'Height is d. Area = 3 × height.':'d = 0: the shape is flat. Area 0.','']})}]),
sc('sign','A minus sign',[{fig:()=>para(1,2,1,0,{x:[-1,5],y:[-.5,2.5],h:170})},say('#[1, 2; 1, 0]# has #\\t{det} = 1 · 0 − 2 · 1 = −2#. The area is 2. The minus says the red and blue sides swapped order: the plane was **flipped**, like a mirror.')]),
sc('zero','Determinant 0',[{fig:()=>plot({x:[-1,7],y:[-.6,3.4],h:150,items:[['f',x=>x/2,'sky'],['seg',0,0,2,1,'red'],['dot',2,1,'(2, 1)'],['dot',4,2,'(4, 2)'],['dot',6,3]]})},say('#[2, 4; 1, 2]#: #2 · 2 − 4 · 1 = 0#. Both sides lie on one line, so the square is squashed flat. Many points land on the same spot, so the machine **cannot be undone**.')]),
sc('map','How it connects',[{map:[['udet','Today: the area factor',''],['udetrules','Rules for products and rows',''],['uspan','Next: what the columns reach',''],['uchar','Used to find eigenvalues','']]}])],
steps:[
sc('s1','Area after a machine',[walk('A = [3, 1; 2, 4], \\t{square of area } 5',[['\\t{det} A = 3 · 4 − 1 · 2','Main diagonal minus the other diagonal.'],['= 10','So the unit square becomes area 10.'],['5 · 10 = 50','Every small square grows 10 times, so the whole square does too.']])]),
sc('s2','Negative determinant',[walk('B = [1, 2; 3, 1]',[['\\t{det} B = 1 · 1 − 2 · 3','Keep the order: ad first, then take away bc.'],['= −5','Negative: the plane is flipped over.'],['\\t{area factor } = 5','Areas are never negative, so use the size |−5|.']])]),
sc('s3','Make it flat',[walk('C = [2, 4; 3, k], \\t{det} C = 0',[['2k − 4 · 3 = 0','A flat shape has no area, so ad − bc must be 0.'],['2k = 12, k = 6','Add 12 to both sides, then halve: 12 ÷ 2 = 6.'],['(4, 6) = 2 · (2, 3)','Check: the second column is twice the first, so they lie on one line.']])])],
drill:[
D('A = [5, 2; 1, 3], \\t{det} A = ?','Main diagonal minus the other one.',[['5 · 3 = 15','a times d, the two entries from top left to bottom right.'],['2 · 1 = 2','b times c, the other two corners, which gets taken away.'],['15 − 2 = 13','det = ad − bc, so the second product is subtracted.']],
 H('For [a, b; c, d] (rows split by ;) the determinant is a times d, minus b times c.','\\t{det} [2, 1; 1, 3]',[['2 · 3 = 6, 1 · 1 = 1','ad uses 2 and 3, bc uses the two 1s.'],['6 − 1 = 5','Subtract. Do the same in your problem.']],'Find ad − bc for [3, 1; 1, 2].','\\t{det} [3, 1; 1, 2]',['5','7','1'],'3 · 2 − 1 · 1 = 6 − 1 = 5. The 7 adds the products, 6 + 1; the 1 does 3 − 2 · 1, wrong pairs. Check [1, 1; 1, 1], a flat shape: 1 − 1 = 0, but 1 + 1 = 2. Rule: det = ad − bc.'),()=>det(M_('5,2;1,3'))===13),
D('\\t{parallelogram with sides } (4, 1), (1, 2): \\t{area} = ?','Put the sides in as columns.',[['A = [4, 1; 1, 2]','Each side of the shape is one column of the matrix.'],['4 · 2 − 1 · 1 = 7','The unit square goes to these two sides, so det measures the shape.'],['\\t{area} = 7','Area is the size of det, and 7 is already positive.']],
 H('A parallelogram with sides (a, c) and (b, d) has area |ad − bc|.','\\t{sides } (2, 0), (1, 3)',[['2 · 3 − 1 · 0 = 6','Sides (2, 0) and (1, 3) give base 2 and height 3.']],'Area with sides (3, 0) and (0, 4)?','[3, 0; 0, 4]',['12','7','6'],'A 3 by 4 rectangle holds 12 unit squares: 3 · 4 − 0 · 0 = 12. The 7 adds the sides, 3 + 4; the 6 is half, a triangle. Check sides (1, 0), (0, 1): area 1. Rule: area = |ad − bc|.'),()=>area([[0,0],[4,1],[5,3],[1,2]])===7),
D('D = [2, 6; 3, 4]: \\t{det} D, \\t{area factor} = ?','The area factor is never negative.',[['2 · 4 − 6 · 3 = 8 − 18','ad = 8 and bc = 18, so ad is the smaller one.'],['\\t{det} D = −10','8 − 18 is below zero, which means the plane is flipped.'],['\\t{area factor } 10','An area factor drops the sign: |−10| = 10.']],
 H('A negative determinant means a flip. The area factor is the size without the sign.','\\t{det} [1, 3; 2, 1]',[['1 − 6 = −5','ad − bc with a = 1, d = 1, b = 3, c = 2.'],['\\t{factor } 5','An area cannot be negative, so keep only the size 5.']],'det = −4. A square of area 1 has area…?','\\t{area}',['4','−4','#\\frac{1}{4}#'],'The area is the size, |−4| = 4; the minus only says flipped. −4 keeps the sign, but no shape has negative area; ¼ belongs to the undo machine. Check [−4, 0; 0, 1]: a 4 by 1 rectangle, area 4. Rule: area factor = |det|.'),()=>det(M_('2,6;3,4'))===-10&&area([[0,0],[2,3],[8,7],[6,4]])===10),
D('[k, 3; 4, 6] \\t{ squashes the plane}: k = ?','Squash means det = 0.',[['6k − 12 = 0','ad is 6k and bc is 3 · 4 = 12, and a squashing matrix has det 0.'],['k = 2','6k = 12, so divide both sides by 6.']],
 H('A machine squashes exactly when ad − bc = 0. Write that equation and solve for the unknown.','\\t{det} [k, 1; 2, 1] = 0',[['k · 1 − 1 · 2 = 0, k = 2','ad is k and bc is 2, and k − 2 = 0 gives 2.']],'For which k is det [k, 2; 3, 1] = 0?','k − 6 = 0',['6','#\\frac{2}{3}#','−6'],'k · 1 − 2 · 3 = k − 6 = 0, so k = 6. The ⅔ solves 3k − 2 = 0, pairing k with 3; −6 solves k + 6 = 0, a lost sign. Check k = 6: 6 − 6 = 0. Rule: set ad − bc = 0 and solve.'),()=>det(M_('2,3;4,6'))===0)],
memo:{t:['Determinant',''],cards:[['#\\t{det} [a, b; c, d]#','#ad − bc#'],['Area factor',['#|\\t{det} A|#','']],['Negative',['the plane is flipped','']],['#\\t{det} = 0#',['flat, cannot be undone','']]]},
mix:[
{v:[
qq('s1','Area of a moved shape','A triangle of area 4 is moved by #[3, 1; 1, 2]#. What is its new area?',1,['20','det = 6 − 1 = 5, and 4 · 5 = 20.'],[
['24','You multiplied only the main diagonal, 3 · 2 = 6, giving 4 · 6. The other diagonal takes 1 away: 6 − 1 = 5. Check [1, 1; 1, 1]: main diagonal 1, but the shape is flat, area 0. Rule: det = ad − bc.'],
['5','You gave the factor only, det = 6 − 1 = 5. The triangle already had area 4, so it becomes 4 · 5 = 20. A square of area 2 under a factor 5 has area 10. Rule: new area = old area × |det|.'],
['9','You added the factor to the area, 4 + 5 = 9. Areas are multiplied: two unit squares each become area 5, total 2 · 5 = 10, not 2 + 5 = 7. Rule: new area = old area × |det|.']],
()=>area([[0,0],[4,0],[0,2]].map(v=>mv(M_('3,1;1,2'),v)))===20,'\\t{det} = 5, \\t{area} = 4 · 5 = 20',[['\\t{det} = 3 · 2 − 1 · 1 = 5','det tells how many times every area grows.'],['4 · 5 = 20','Every small piece of the triangle grows 5 times, so the whole does.']]),
qq('s1','Area backwards','After #[4, 1; 2, 3]# a shape has area 30. What was its area before?',3,['3','det = 12 − 2 = 10, and 30 ÷ 10 = 3.'],[
['300','You multiplied 30 by 10. The 30 is already the new area, so divide. Check: an old area of 300 would become 3000, not 30. Rule: old area = new area ÷ |det|.'],
['20','You subtracted the factor: 30 − 10 = 20. Area factors multiply: old 20 would become 200. Rule: the machine multiplies areas by 10, so undo it by dividing by 10.'],
['#\\frac{15}{7}#','You added the diagonals, 12 + 2 = 14, then 30 ÷ 14. The determinant subtracts: 12 − 2 = 10. Check [1, 1; 1, 1]: 1 + 1 = 2 but the shape is flat. Rule: det = ad − bc.']],
()=>det(M_('4,1;2,3'))*3===30,'30 ÷ 10 = 3',[['\\t{det} = 10','12 − 2 = 10: areas become 10 times bigger.'],['30 ÷ 10 = 3','The machine multiplied by 10, so dividing by 10 goes back.']])],
help:[H('A machine multiplies every area by the size of its determinant. New area = old area × factor. To go back, divide.','\\t{det} = 3, \\t{old area } 2',[['2 · 3 = 6','Each of the 2 unit squares becomes area 3.']],'Factor 4, new area 12. Old area?','12 ÷ 4',['3','48','8'],'12 ÷ 4 = 3. The 48 = 12 · 4 multiplies again instead of undoing; the 8 = 12 − 4 subtracts. Check: old area 3 times 4 gives 12 back. Rule: old area = new area ÷ |det|.')]},
{v:[
qq('zero','Which squashes?','Which matrix squashes the plane onto a line?',0,['#[2, 4; 1, 2]#','det = 2 · 2 − 4 · 1 = 0, so the columns (2, 1) and (4, 2) lie on one line.'],[
['#[2, 4; 2, 1]#','You saw a repeated number, but det = 2 · 1 − 4 · 2 = −6, not 0. Columns (2, 2) and (4, 1) point different ways. Rule: flat only when ad − bc = 0.'],
['#[1, 0; 0, 1]#','You saw zeros inside and read them as determinant 0. But det = 1 · 1 − 0 · 0 = 1: this machine moves nothing. Rule: zeros in the matrix do not mean det 0; compute ad − bc.'],
['#[0, 1; 1, 0]#','You saw the zero diagonal. det = 0 · 0 − 1 · 1 = −1: it flips the plane but keeps area, (1, 0) goes to (0, 1). Rule: negative means flipped, only 0 means flat.']],
()=>det(M_('2,4;1,2'))===0,'2 · 2 − 4 · 1 = 0',[['\\t{det} = 4 − 4 = 0','Only this matrix has ad equal to bc, so only it is flat.'],['(4, 2) = 2 · (2, 1)','One column is twice the other, so both lie on one line.']]),
qq('zero','No inverse','For which positive k can #[k, 2; 8, k]# not be undone?',2,['4','Cannot be undone means det = 0: k² − 16 = 0, and the positive root is 4.'],[
['16','You solved for k² and stopped: k² = 16. With k = 16 the determinant is 256 − 16 = 240, not 0. Rule: take the square root, k = 4.'],
['8','You copied the 8 in the matrix. At k = 8, det = 64 − 16 = 48, so it can still be undone. Rule: set ad − bc = 0, here k · k − 2 · 8 = 0.'],
['2','You copied the 2. At k = 2, det = 4 − 16 = −12, not 0. Columns (2, 8) and (2, 2) point different ways. Rule: cannot be undone only when the determinant is 0.']],
()=>det([[4,2],[8,4]])===0,'k^2 − 16 = 0',[['\\t{det} = k^2 − 16','ad is k times k, and bc is 2 times 8.'],['k^2 = 16','Cannot be undone means det = 0, so k² must be 16.'],['k = 4','The question asks for a positive k, so take 4 and not −4.']])],
help:[H('A machine cannot be undone exactly when its determinant ad − bc is 0, because it flattens the plane.','\\t{det} [k, 1; 4, k] = 0',[['k^2 − 4 = 0','k² = 4 has the two roots 2 and −2.']],'Positive k with det [k, 3; 3, k] = 0?','k^2 − 9 = 0',['3','9','6'],'k² − 9 = 0 gives k² = 9, so k = 3. The 9 is k², not k; the 6 adds 3 + 3. Check k = 3: 9 − 9 = 0, while k = 9 gives 81 − 9 = 72. Rule: solve ad − bc = 0, then take the square root.')]}],
test:[
{v:[
qq('book1','Computing det','What is #\\t{det} [6, 2; 4, 5]#?',1,['22','ad − bc = 6 · 5 − 2 · 4 = 30 − 8 = 22.'],[
['38','You added the two products, 30 + 8. The second is taken away: 30 − 8 = 22. Check [1, 1; 1, 1], a flat shape: 1 − 1 = 0, while 1 + 1 = 2 is wrong. Rule: det = ad − bc.'],
['−22','You subtracted in reverse, bc − ad = 8 − 30. Check the identity [1, 0; 0, 1]: it must give +1, but bc − ad gives −1. Rule: main diagonal first: ad − bc.'],
['14','You paired along the rows, 6 · 4 − 2 · 5 = 14. The pairs are the diagonals: top left with bottom right, 6 · 5, and 2 · 4. Check [3, 0; 0, 2] must give 6. Rule: det = ad − bc.']],
()=>det(M_('6,2;4,5'))===22),
qq('book1','Computing det','What is #\\t{det} [3, −2; 4, 1]#?',2,['11','3 · 1 − (−2) · 4 = 3 + 8.'],[
['−5','You lost the minus of −2 and did 3 − 8. Here bc = (−2) · 4 = −8, and 3 − (−8) = 3 + 8 = 11. Rule: keep each entry’s sign inside ad − bc.'],
['−11','You subtracted in reverse: −8 − 3. The order is ad − bc = 3 − (−8) = 11. Check [1, 0; 0, 1] gives +1. Rule: main diagonal first.'],
['3','You used only the main diagonal, 3 · 1. The other diagonal still counts: −(−2) · 4 = +8, so 3 + 8 = 11. Check [1, 1; 1, 1] is flat: det 0, not 1. Rule: det = ad − bc.']],
()=>det(M_('3,-2;4,1'))===11)]},
{v:[
qq('sign','Reading det','#\\t{det} A = −3#. What happens to the unit square?',0,['area 3, flipped','Size 3 is the area, minus means flipped.'],[
['area −3','You kept the sign in the area. No shape has negative area: the minus records a flip. #[−3, 0; 0, 1]# makes a 3 by 1 rectangle, area 3. Rule: area factor = |det|.'],
['area 3, not flipped','You dropped the minus sign completely. #[0, 3; 1, 0]# has det −3 and sends (1, 0) to (0, 1): the order of the sides swaps. Rule: negative det means the plane is flipped.'],
['area #\\frac{1}{3}#','You read a minus as shrinking. #[−3, 0; 0, 1]# makes width 3, bigger, not smaller. Shrinking is #|\\t{det}| < 1#. Rule: the size of det grows or shrinks, the sign flips.']],
()=>det(M_('0,3;1,0'))===-3&&area([[0,0],[0,1],[3,1],[3,0]])===3),
qq('pic','Reading columns','A matrix has columns (5, 0) and (2, 3). What area does the unit square get?',3,['15','Base 5, height 3, or 5 · 3 − 2 · 0.'],[
['10','You multiplied the two top numbers, 5 · 2. Those are not base and height. The side (5, 0) is the base and the other side rises 3: area 5 · 3 = 15. Rule: area = |ad − bc|.'],
['8','You added base and height, 5 + 3. Area multiplies them: a 5 by 3 rectangle holds 15 unit squares, not 8. The slant does not change it. Rule: area = |ad − bc|.'],
['6','You multiplied the second side’s own numbers, 2 · 3. The area needs both sides: base 5 from (5, 0), height 3 from (2, 3). Rule: det [5, 2; 0, 3] = 15 − 0 = 15.']],
()=>area([[0,0],[5,0],[7,3],[2,3]])===15)]},
{v:[
qq('book2','Area from sides','Area of the parallelogram with sides (3, 1) and (2, 4)?',2,['10','Sides as columns: |3 · 4 − 2 · 1| = 10.'],[
['14','You added the two products, 12 + 2. The second is subtracted: 12 − 2 = 10. Sides (1, 1) and (1, 1) give a flat shape: 1 − 1 = 0, not 2. Rule: area = |ad − bc|.'],
['12','You multiplied only 3 · 4, as for a rectangle. The sides lean, so part is cut off: 3 · 4 − 2 · 1 = 10. Rule: area = |ad − bc|, not ad.'],
['5','You halved the determinant. Half is the triangle on the two sides; the whole parallelogram is 10. Unit square check: sides (1, 0), (0, 1) give 1, not ½. Rule: parallelogram = |det|.']],
()=>area([[0,0],[3,1],[5,5],[2,4]])===10),
qq('book2','Triangle area','Area of the triangle with corners (0, 0), (4, 2), (1, 3)?',1,['5','Half of |4 · 3 − 1 · 2| = 10.'],[
['10','You stopped at the determinant, 12 − 2 = 10. That is the parallelogram; the triangle is half of it. With (1, 0), (0, 1) the triangle is ½, not 1. Rule: triangle = |det| ÷ 2.'],
['7','You added the products and halved: (12 + 2) ÷ 2. Subtract: (12 − 2) ÷ 2 = 5. Points (0, 0), (1, 1), (2, 2) are on one line: 2 − 2 = 0, area 0. Rule: half of |ad − bc|.'],
['6','You did half of 4 · 3, base times height of a right triangle. No side here lies along an axis, so subtract 1 · 2: (12 − 2) ÷ 2 = 5. Rule: triangle = |ad − bc| ÷ 2.']],
()=>area([[0,0],[4,2],[1,3]])===5)]},
{v:[
qq('s1','Two machines','#\\t{det} A = 3# and #\\t{det} B = 4#. A square of area 1 goes through B, then A. Its area?',0,['12','B makes it 4, then A makes that 3 times as big.'],[
['7','You added the factors. After B the area is 4; A multiplies each of those 4 squares by 3: 4 · 3 = 12. Rule: #\\t{det}(AB) = \\t{det} A · \\t{det} B#.'],
['1','You subtracted 4 − 3, as if A undid B. A still enlarges: 4 unit squares times 3 is 12. Only a factor like ⅓ shrinks. Rule: area factors multiply.'],
['4','You counted only B, the first machine. The square of area 4 then goes through A, which triples it to 12. Rule: every machine in the line multiplies the area.']],
()=>det(mm(M_('3,0;0,1'),M_('2,0;0,2')))===12),
qq('s1','Two machines','#\\t{det} A = 5#. A shape of area 2 goes through A twice. Its new area?',3,['50','Each run multiplies the area by 5: 2 · 5 · 5 = 50.'],[
['20','You added the two factors, 5 + 5 = 10. After once the area is 10; the second run multiplies 10 by 5: 50. Rule: factors multiply, so twice means 5 · 5.'],
['10','You ran the machine once: 2 · 5. The second run acts on the new shape: 10 · 5 = 50. Rule: each run multiplies by |det A|.'],
['32','You raised the area to the power of the factor, 2⁵. The factor multiplies the area, and the number of runs is the power: 2 · 5² = 50. Rule: area × |det|ⁿ.']],
()=>2*det(mm(M_('5,0;0,1'),M_('5,0;0,1')))===50)]}]},

hard:{
goals:[['State the determinant rules and use them',''],['Compute 3 by 3 determinants two ways',''],['Link det = 0 to inverses and columns','']],
idea:[
sc('hdef','Definition, 2 by 2 and 3 by 3',[say('#\\t{det} [a, b; c, d] = ad − bc# (rows split by ;). For rows (a b c; d e f; g h i): expand along the top row, #\\t{det} = a(ei − fh) − b(di − fg) + c(dh − eg)#.','Definition'),p('**Signs** run +, −, +. Each 2 by 2 is what is left after crossing out the row and column of that entry.'),p('**Meaning.** #|\\t{det}|# is the factor for areas (2 by 2) or volumes (3 by 3). The sign tells whether orientation is kept.')],{easy:'book1'}),
sc('hprops','The rules',[{table:[['change to A','effect on det'],['swap two rows','changes sign'],['row + k × other row','no change'],['one row × k','× k'],['whole matrix × k, n by n','#× k^n#']]},p('Also #\\t{det}(AB) = \\t{det} A · \\t{det} B# and #\\t{det} A^T = \\t{det} A# (#A^T# swaps rows and columns). See [[udetrules]].'),p('Triangular matrix: det = product of the diagonal.')],{easy:'s1'}),
sc('hwhy','Why these rules are true',[p('**Area argument.** det is linear in each column: doubling one side doubles the area.'),p('**Shear.** Adding a multiple of one side to the other slides the top edge parallel to the base: base and height stay, so area stays.'),p('**Product.** B multiplies every area by #\\t{det} B#, then A by #\\t{det} A#. So AB multiplies by their product. These rules fix det completely.')],{easy:'pic'}),
sc('hinv','When is there an inverse?',[say('A is invertible #⇔ \\t{det} A != 0 ⇔# the columns are independent. For 2 by 2: #A^{−1} = \\frac{1}{ad − bc} [d, −b; −c, a]#.','Theorem'),p('From #A A^{−1} = I#: #\\t{det} A · \\t{det} A^{−1} = 1#, so #\\t{det} A^{−1} = \\frac{1}{\\t{det} A}# and det A cannot be 0.'),p('**Trap.** #\\t{det}(A + B)# is not #\\t{det} A + \\t{det} B#.')],{easy:'zero'})],
steps:[
sc('hs1','Expand a 3 by 3',[walk('\\t{rows } (2 1 0), (1 3 1), (0 1 2)',[['2(3 · 2 − 1 · 1) = 10','Entry 2, cross out row 1 and column 1.'],['−1(1 · 2 − 1 · 0) = −2','Middle entry takes a minus sign.'],['+0 = 0','A zero entry adds nothing, so pick rows with zeros.'],['\\t{det} = 8','The cofactor expansion is the sum 10 − 2 + 0.']])]),
sc('hs2','Row reduce instead',[walk('\\t{rows } (1 2 3), (2 5 7), (1 3 6)',[['R2 − 2R1 = (0 1 1)','Adding a multiple of a row keeps det.'],['R3 − R1 = (0 1 3)','Subtracting a multiple of another row leaves det unchanged.'],['R3 − R2 = (0 0 2)','All entries below the diagonal are now 0, so only the diagonal matters.'],['\\t{det} = 1 · 1 · 2 = 2','For a triangular matrix det is the diagonal product.']])])],
drill:[
D('\\t{det} A = 4, A \\t{ is 2 by 2}: \\t{det}(3A) = ?','3A multiplies every row.',[['3A: \\t{both rows} × 3','kA multiplies both rows by 3, and each row scales det by 3.'],['3^2 · 4 = 36','The matrix is 2 by 2, so the factor 3 is used twice: 9 · 4.']],
 H('Multiplying one row by k multiplies det by k. kA multiplies all n rows, so det(kA) = kⁿ det A.','\\t{det}(2 [1, 0; 0, 1])',[['[2, 0; 0, 2]: \\t{det} = 4','Both rows doubled, so the factor is 2 · 2 = 4.']],'det A = 5, 2 by 2. det(2A)?','\\t{det}(2A)',['20','10','40'],'2A doubles both rows, so det gets 2 twice: 2² · 5 = 20. The 10 doubles one row only; the 40 uses 2³, for 3 by 3. Check A = [5, 0; 0, 1]: 2A = [10, 0; 0, 2], det 20. Rule: det(kA) = kⁿ det A.'),()=>det(M_('6,0;0,6'))===36&&det(M_('2,0;0,2'))===4),
D('\\t{rows } (2 5 7), (0 3 4), (0 0 4): \\t{det} = ?','Look at the shape of the zeros.',[['\\t{upper triangular}','Every entry below the diagonal is 0, so the shortcut applies.'],['2 · 3 · 4 = 24','Multiply 2, 3, 4: all other terms contain a zero.']],
 H('For a triangular matrix every other term in the expansion contains a 0, so only the diagonal product is left.','\\t{det} [3, 8; 0, 2]',[['3 · 2 − 8 · 0 = 6','The entry 8 is multiplied by 0, so it drops out.']],'det [5, 100; 0, 3]?','\\t{det} [5, 100; 0, 3]',['15','1500','−85'],'5 · 3 − 100 · 0 = 15: the 100 meets the 0. The 1500 multiplies 5 · 100 · 3; the −85 does 15 − 100, forgetting the 0. Check [1, 9; 0, 1]: 1 − 0 = 1. Rule: triangular det = product of the diagonal.'),()=>det(M_('2,5,7;0,3,4;0,0,4'))===24),
D('\\t{det} A = 2, \\t{det} B = 6: \\t{det}(A^{−1} B^2) = ?','Use one rule per factor.',[['\\t{det} A^{−1} = \\frac{1}{2}','Undoing A shrinks areas by the same factor A grew them.'],['\\t{det} B^2 = 36','Doing B twice multiplies areas by 6 and by 6 again.'],['\\frac{36}{2} = 18','det of a product is the product of the dets: ½ times 36.']],
 H('det of a product is the product of dets; det of an inverse is one over det.','\\t{det}(AB^{−1}), \\t{det} A = 8, \\t{det} B = 4',[['8 · \\frac{1}{4} = 2','B inverse has det ¼, then multiply with det A = 8.']],'det C = 5. det(C^2)?','\\t{det}(C · C)',['25','10','5'],'C twice multiplies areas by 5 and by 5 again: 25. The 10 adds 5 + 5; the 5 ignores the square. Check C = [5, 0; 0, 1]: C² = [25, 0; 0, 1], det 25. Rule: det(C²) = (det C)².'),()=>near(det(mm(M_('0.5,0;0,1'),mm(M_('6,0;0,1'),M_('6,0;0,1')))),18))],
teach:[
['What does the determinant measure?','','It is the signed factor by which a matrix scales area in 2D or volume in 3D. The columns are the images of the unit vectors, so they span the image of the unit square. Example: [3, 1; 0, 2] gives base 3, height 2, det 6. Trap: the sign is orientation, not area.',''],
['Why is det(AB) = det A · det B?','','AB means: first B, then A. B multiplies every area by det B, and A multiplies every area by det A, so together the factor is the product, signs included since two flips cancel. Trap: there is no such rule for A + B.',''],
['Why does det = 0 mean no inverse?','','det 0 means the image of the unit square has no area, so the columns lie on one line. Two different inputs then give the same output, and no machine can tell them apart again. Conversely det not 0 gives the formula for the inverse.',''],
['Why does a shear keep the area?','','Adding a multiple of one column to the other slides one side along a parallel line. The base stays the same and so does the height, so base times height is unchanged. That is why row operations of this type keep the determinant.','']],
mix:[
{v:[
qq('hs1','3 by 3','det of rows (1 0 2), (0 3 0), (4 0 1)?',1,['−21','1·3 + 2·(0 − 12) = 3 − 24.'],[
['27','You added the third term with the wrong sign inside: 3 + 24. The last 2 by 2 is d·h − e·g = 0·0 − 3·4 = −12, times +2 gives −24. Rule: expand with signs +, −, + and ad − bc inside.'],
['3','You took the product of the diagonal, 1 · 3 · 1. That works only for triangular matrices, and 4 sits below the diagonal. Full expansion: 3 + 2(−12) = −21. Rule: triangular shortcut needs zeros on one side.'],
['21','You flipped the final sign. Quick check by the middle column: 3 · (1 · 1 − 2 · 4) = 3 · (−7) = −21. A negative det is normal: it means orientation flips. Rule: keep the sign.']],
()=>det(M_('1,0,2;0,3,0;4,0,1'))===-21,'1 · (3) + 2 · (−12) = −21',[['1(3 · 1 − 0) = 3','Cross out row 1 and column 1 of the first entry, then take ad − bc.'],['+2(0 · 0 − 3 · 4) = −24','The third entry takes a plus sign, and its 2 by 2 is 0 − 12.'],['−21','The middle term is 0, so add 3 and −24.']]),
qq('hs2','Row operations','det A = 7. B is A with two rows swapped, then one row times 2. det B?',2,['−14','A swap flips the sign: −7. Doubling one row doubles det: −14.'],[
['14','You scaled but forgot the swap sign. Swapping rows of the identity gives [0, 1; 1, 0], det −1, not 1. Rule: each swap changes the sign of det.'],
['−28','You scaled by 2² as if the whole matrix were doubled. Only one row is doubled: [2, 0; 0, 1] has det 2, while [2, 0; 0, 2] has 4. Rule: one row times k multiplies det by k.'],
['−7','You did the swap but not the scaling. A row times 2 doubles the area: [2, 0; 0, 1] has det 2. So −7 · 2 = −14. Rule: apply every operation’s effect in turn.']],
()=>det(M_('0,2;7,0'))===-14&&det(M_('7,0;0,1'))===7,'−7 · 2 = −14',[['\\t{swap}: −7','One swap of rows reverses the orientation, so det changes sign.'],['\\t{scale}: −14','Doubling one row doubles the area, so −7 doubles.']])],
help:[H('Track each row operation: swap gives a minus sign, one row times k multiplies by k, adding a multiple of a row does nothing.','\\t{det} A = 3, \\t{swap rows}',[['−3','A swap changes only the sign, not the size 3.']],'det A = 5, add 4 × row 1 to row 2. New det?','R2 + 4R1',['5','20','−5'],'Adding a multiple of a row is a shear, so det stays 5. The 20 treats it as scaling by 4; −5 as a swap. Check: I with R2 + 4R1 is [1, 0; 4, 1], det 1 · 1 − 0 · 4 = 1, like I. Rule: adding a multiple of a row keeps det.')]},
{v:[
qq('hprops','Product rules','A is 3 by 3 with det A = 2. What is det(2A)?',3,['16','2A doubles all 3 rows: 2³ · 2 = 16.'],[
['4','You multiplied det by 2 once. 2A doubles all 3 rows: [2,0,0; 0,2,0; 0,0,2] has det 8, not 2. So 8 · 2 = 16. Rule: det(kA) = kⁿ det A.'],
['8','You found 2³ = 8 and forgot det A = 2. For A = [2,0,0; 0,1,0; 0,0,1], 2A has diagonal 4, 2, 2: product 16. Rule: det(kA) = kⁿ det A.'],
['12','You multiplied 2 · 3 · 2, using n as a factor. The 3 rows each give a factor 2: 2 · 2 · 2 = 8, then times det A: 16. Rule: n is the exponent.']],
()=>det(M_('4,0,0;0,2,0;0,0,2'))===16&&det(M_('2,0,0;0,1,0;0,0,1'))===2,'2^3 · 2 = 16',[['\\t{det}(2A) = 2^3 \\t{det} A','All three rows get the factor 2, so det gets 2 three times.'],['= 16','2³ = 8, and 8 · 2 = 16.']]),
qq('hprops','Product rules','det A = 12 and det B = 3. What is det(A B^{−1})?',0,['4','det B⁻¹ = ⅓, and dets multiply: 12 · ⅓ = 4.'],[
['36','You multiplied by det B instead of its inverse. B⁻¹ undoes B, so its factor is ⅓: B = [3, 0; 0, 1] has inverse with det ⅓. So 12 ÷ 3 = 4. Rule: det B⁻¹ = 1 ÷ det B.'],
['9','You subtracted 12 − 3. Factors multiply and divide, they never add or subtract: after scaling 3 and unscaling it, 12 ÷ 3 = 4. Rule: det(AB⁻¹) = det A ÷ det B.'],
['−36','You read the −1 in B⁻¹ as a minus sign. B⁻¹ is the undo machine, not −B: its det is ⅓. Check B = [3, 0; 0, 1]: B⁻¹ = [⅓, 0; 0, 1]. Rule: det B⁻¹ = 1 ÷ det B.']],
()=>near(det(mm(M_('12,0;0,1'),[[1/3,0],[0,1]])),4),'12 · \\frac{1}{3} = 4',[['\\t{det} B^{−1} = \\frac{1}{3}','det of B inverse is one over det B = 3.'],['12 · \\frac{1}{3} = 4','The dets of a product multiply: 12 · ⅓.']])],
help:[H('Three rules: det(AB) = det A · det B, det(A⁻¹) = 1 ÷ det A, det(kA) = kⁿ det A for n by n.','\\t{det} A = 6, \\t{det}(A^{−1})',[['\\frac{1}{6}','det of A inverse is one over det A = 6.']],'2 by 2, det A = 1. det(5A)?','5^2 · 1',['25','5','10'],'5A multiplies both rows by 5: 5² · 1 = 25. The 5 scales one row only; the 10 doubles 5. Check A = I: 5I = [5, 0; 0, 5], det 25. Rule: det(kA) = kⁿ det A for n by n.')]},
{v:[
qq('hinv','Singular values','For which k is #[k − 1, 2; 2, k − 1]# not invertible?',1,['3 or −1','(k − 1)² = 4, so k − 1 = ±2.'],[
['3 only','You took only the positive root: k − 1 = 2. Also k − 1 = −2 gives k = −1, and [−2, 2; 2, −2] is flat. Rule: a square equation x² = 4 has x = 2 and x = −2.'],
['1 only','You set the diagonal entries to 0. At k = 1 the matrix is [0, 2; 2, 0] with det −4, invertible. Rule: set the whole determinant to 0, not single entries.'],
['5 or −3','You set k − 1 = ±4 and forgot the square root. At k = 5, det = 16 − 4 = 12, not 0. Rule: (k − 1)² = 4 gives k − 1 = ±2.']],
()=>[3,-1].every(k=>det([[k-1,2],[2,k-1]])===0),'(k − 1)^2 − 4 = 0',[['(k − 1)^2 = 4','Not invertible means det = 0, so move the 4 across.'],['k − 1 = ±2','A square equals 4 for both 2 and −2.'],['k = 3, −1','Add 1 to each root: 2 + 1 and −2 + 1.']]),
qq('hinv','Singular values','For which k is #[2, k; k, 8]# not invertible?',2,['4 or −4','det = 2 · 8 − k · k = 16 − k² = 0, so k = ±4.'],[
['4 only','You missed the negative root. (−4)² = 16 too: [2, −4; −4, 8] has det 16 − 16 = 0. Rule: k² = 16 has two solutions.'],
['16 or −16','You set k = ±16 and forgot that the equation is in k². At k = 16, det = 16 − 256 = −240. Rule: solve k² = 16 by taking the square root.'],
['8 or −8','You took k from the entry 8. At k = 8, det = 2 · 8 − 8 · 8 = −48, not 0. The diagonal product is 16 and the other is k · k, so k² = 16. Rule: set ad − bc = 0 and solve.']],
()=>[4,-4].every(k=>det([[2,k],[k,8]])===0),'16 − k^2 = 0',[['\\t{det} = 16 − k^2','ad is 2 · 8 = 16 and bc is k · k.'],['k = ±4','k² = 16 has two roots, and both make det 0.']])],
help:[H('Not invertible means det = 0. Write the determinant in terms of k, set it to 0, and keep every root.','\\t{det} [k, 1; 1, k] = 0',[['k^2 = 1, k = ±1','det is k² − 1, and both roots make it 0.']],'det [1, k; k, 1] = 0?','1 − k^2 = 0',['1 or −1','1 only','0'],'1 − k² = 0 gives k² = 1, so k = 1 or −1. "1 only" drops a root: [1, −1; −1, 1] has det 1 − 1 = 0 too. At k = 0 det is 1, not 0. Rule: keep every root.')]}],
test:[
{v:[
qq('hprops','Row rules','Which operation leaves det unchanged?',2,['add 3 × row 1 to row 2','[1, 0; 3, 1] has det 1 · 1 − 0 · 3 = 1, like the identity: base and height stay.'],[
['swap rows 1 and 2','You thought order does not matter. Swapping the identity gives [0, 1; 1, 0] with det −1 instead of 1. Rule: a swap changes the sign.'],
['multiply row 1 by 3','You treated all row moves as harmless. [3, 0; 0, 1] has det 3, not 1: the area triples. Rule: scaling a row scales det by the same number.'],
['add 3 to each entry of row 1','Adding a number is not a row operation. The identity becomes [4, 3; 0, 1] with det 4, not 1. Rule: only adding a multiple of another row keeps det.']],
()=>det(M_('1,0;3,1'))===1&&det(M_('4,3;0,1'))===4),
qq('hprops','Row rules','Which statement is always true for 2 by 2 matrices?',0,['det(AB) = det(BA)','Both equal det A · det B: for det A = −2 and det B = −2 each gives 4.'],[
['det(A + B) = det A + det B','Take A = B = I: det(2I) = 4, but 1 + 1 = 2. So det does not add. Rule: only products split, det(AB) = det A · det B.'],
['det(2A) = 2 det A','Take A = I: det [2, 0; 0, 2] = 4, not 2. Both rows are doubled. Rule: det(kA) = kⁿ det A.'],
['det(−A) = −det A','Take A = I: −I = [−1, 0; 0, −1] has det 1, not −1. Two rows each give a minus. Rule: det(−A) = (−1)ⁿ det A.']],
()=>{const A=M_('1,2;3,4'),B=M_('0,1;5,2');return det(mm(A,B))===det(mm(B,A))})]},
{v:[
qq('hwhy','Area of images','#[3, 0; 0, 2]# maps the unit disc (area π) to an ellipse. Its area?',1,['6π','det = 3 · 2 = 6 multiplies every area: 6 · π.'],[
['5π','You added the stretches 3 + 2. Width times 3 and height times 2 multiply each tiny square by 6: 6π. Rule: area factor = det = 3 · 2.'],
['36π','You squared det: 6² = 36. Areas are multiplied by det once: the unit square becomes a 3 by 2 rectangle, area 6, not 36. Rule: new area = |det| × old area.'],
['13π','You used 3² + 2² = 13, as for a length. Area of an ellipse is π · a · b = π · 3 · 2. Rule: area factor = |det|.']],
()=>det(M_('3,0;0,2'))===6),
qq('hwhy','Area of images','A region of area 5 is mapped by #[2, 3; 1, −1]#. New area?',3,['25','det = −2 − 3 = −5; areas grow by |−5|: 5 · 5 = 25.'],[
['−25','You kept the sign. The factor is det = −5, and 5 · (−5) is no area: the minus only says the region is mirrored, so 5 · 5 = 25. Rule: new area = |det| × old area.'],
['5','You computed 2 · (−1) − 3 · 1 = −5 and gave its size alone. The region had area 5 already: 5 · 5 = 25. Rule: multiply the factor by the old area.'],
['10','You used 2 + 3 · 1 = 5 then added the old 5. Area factors multiply, never add: 5 · 5 = 25. Rule: new area = |det| × old area.']],
()=>Math.abs(det(M_('2,3;1,-1')))*5===25)]},
{v:[
qq('hinv','Inverse determinant','#A = [4, 1; 2, 1]#. What is #\\t{det}(A^{−1})#?',0,['#\\frac{1}{2}#','det A = 2, inverse gives ½.'],[
['2','You gave det A = 4 − 2 = 2. The inverse shrinks what A grew: area 1 → 2 by A, so 2 → 1 by A⁻¹, factor ½. Rule: det A⁻¹ = 1 ÷ det A.'],
['−2','You read ⁻¹ as a minus sign. A⁻¹ undoes A, it is not −A. det A = 2, so the undo factor is ½. Rule: det A⁻¹ = 1 ÷ det A.'],
['#\\frac{1}{6}#','You added the diagonals, 4 + 2 = 6. det = 4 · 1 − 1 · 2 = 2, so the answer is ½. Check [1, 1; 1, 1] is flat: 0. Rule: det = ad − bc.']],
()=>{const A=M_('4,1;2,1'),I=[[.5,-.5],[-1,2]];return mm(A,I).every((r,i)=>r.every((v,j)=>near(v,i===j?1:0)))&&near(det(I),.5)}),
qq('hinv','Inverse determinant','#A = [1, 3; 2, 2]#. What is #\\t{det}(A^{−1})#?',3,['#−\\frac{1}{4}#','det A = 2 − 6 = −4, so det A⁻¹ = 1 ÷ (−4) = −¼.'],[
['#\\frac{1}{4}#','You dropped the sign. A flips the plane (det −4), and A⁻¹ must flip it back, so its det is negative too: (−4) · (−¼) = 1. Rule: det A · det A⁻¹ = 1.'],
['−4','You gave det A itself. The inverse factor is the reciprocal: −¼. Check (−4) · (−¼) = 1. Rule: det A⁻¹ = 1 ÷ det A.'],
['4','You gave the size of det A, 4: no reciprocal and no sign. A multiplies areas by 4, so A⁻¹ must divide them by 4 and flip back: 1 ÷ (−4) = −¼. Rule: det A⁻¹ = 1 ÷ det A.']],
()=>near(1/det(M_('1,3;2,2')),-.25))]}]}
});
}
