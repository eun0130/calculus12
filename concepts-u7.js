/* Concept cards first taught in university week 7 (vectors and matrices), plus the small helpers days u31-u35 share.
   Vectors are written (x, y). Matrices are written [a, b; c, d], row by row, as in week 8. */
const U7=(()=>{
 /* arrows on square paper (one unit is as wide as it is high, so angles look true).
    items: ['a',x0,y0,x1,y1,colour,label] arrow, ['l',x0,y0,x1,y1,colour] dashed line, ['p',points,colour] shape, ['d',x,y,colour] dot */
 const arr=({x:[a,b],y:[c,d],h=170,items})=>{
  const u=Math.min(340/(b-a),(h-20)/(d-c)),X=t=>180+(t-(a+b)/2)*u,Y=t=>h/2-(t-(c+d)/2)*u,n=v=>v.toFixed(1),
   col=k=>({red:'var(--red)',blue:'var(--hill)',green:'var(--ok)',ink:'var(--ink)',dim:'var(--dim)',yellow:'#ffd23e',sky:'#62bfe0'})[k||'red'];
  let g='';for(let i=Math.ceil(a);i<=b;i++)g+=`<path d="M${n(X(i))} ${n(Y(d))}V${n(Y(c))}" stroke="var(--${i?'line':'dim'})"/>`;
  for(let j=Math.ceil(c);j<=d;j++)g+=`<path d="M${n(X(a))} ${n(Y(j))}H${n(X(b))}" stroke="var(--${j?'line':'dim'})"/>`;
  const label=(px,py,t,k)=>`<text x="${n(Math.min(356-t.length*4,Math.max(4+t.length*4,px)))}" y="${n(Math.min(h-5,Math.max(14,py)))}" text-anchor="middle" font-size="15" font-weight="700" fill="${col(k)}" paint-order="stroke" stroke="var(--soft)" stroke-width="4" stroke-linejoin="round">${t}</text>`;
  let top='';
  for(const q of items){
   if(q[0]==='p')g+=`<path d="M${q[1].map(([x,y])=>n(X(x))+' '+n(Y(y))).join('L')}Z" fill="${col(q[2])}" opacity=".35" stroke="${col(q[2])}" stroke-width="3"/>`;
   if(q[0]==='l')g+=`<path d="M${n(X(q[1]))} ${n(Y(q[2]))}L${n(X(q[3]))} ${n(Y(q[4]))}" stroke="${col(q[5]||'dim')}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
   if(q[0]==='d')top+=`<circle cx="${n(X(q[1]))}" cy="${n(Y(q[2]))}" r="5.5" fill="${col(q[3])}"/>`;
   if(q[0]==='a'){const [,x0,y0,x1,y1,k,t]=q,p=X(x0),r=Y(y0),s=X(x1),v=Y(y1),A=Math.atan2(v-r,s-p),len=Math.hypot(s-p,v-r);
    if(len<1){top+=`<circle cx="${n(p)}" cy="${n(r)}" r="5.5" fill="${col(k)}"/>`;continue}
    const head=(da)=>n(s-12*Math.cos(A+da))+' '+n(v-12*Math.sin(A+da));
    g+=`<path d="M${n(p)} ${n(r)}L${n(s-8*Math.cos(A))} ${n(v-8*Math.sin(A))}" stroke="${col(k)}" stroke-width="4"/><path d="M${n(s)} ${n(v)}L${head(.45)}L${head(-.45)}Z" fill="${col(k)}"/>`;
    if(t)top+=label((p+s)/2+15*Math.sin(A)*(Math.cos(A)<0?-1:1),(r+v)/2-13*Math.abs(Math.cos(A))+4,t,k)}
  }
  return `<svg viewBox="0 0 360 ${h}" role="img" aria-label="Arrows on a grid"><rect width="360" height="${h}" rx="16" fill="var(--soft)"/>${g}${top}</svg>`};
 /* picture of what the matrix [a,b;c,d] does to the unit square */
 const square=(a,b,c,d,o={})=>arr({x:o.x||[-4,5],y:o.y||[-1.5,3.5],h:o.h||170,items:[['p',[[0,0],[1,0],[1,1],[0,1]],'dim'],['p',[[0,0],[a,c],[a+b,c+d],[b,d]],'sky'],['a',0,0,a,c,'red'],['a',0,0,b,d,'blue']]});
 /* lesson shorthand */
 const P=e=>[e,''], s=(m,w)=>[m,w,''];
 /* a string option is maths; words go in P() */
 const mo=v=>typeof v==='string'&&!v.includes('#')?'#'+v+'#':v;
 const Z=(see,skill,en,ok,right,wrongs,sol,chk,steps,fig)=>{const o=wrongs.map(a=>[mo(a[0]),a[1],'']);o.splice(ok,0,[mo(right[0]),right[1],'']);return {see,skill:P(skill),en,ko:'',ok,o,sol,chk,...(steps?{steps}:{}),...(fig?{fig}:{})}};
 const H=(say,q,steps,ask,cq,o,why)=>({say:P(say),q,steps,ck:{ask:P(ask),q:cq,o,why:P(why)}});
 /* checking helpers */
 const dot=(u,v)=>u.reduce((t,x,i)=>t+x*v[i],0), len=u=>Math.sqrt(dot(u,u)), mv=(A,v)=>A.map(r=>dot(r,v)),
  mm=(A,B)=>A.map(r=>B[0].map((_,j)=>dot(r,B.map(q=>q[j])))), same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)||a.flat().every((x,i)=>Math.abs(x-b.flat()[i])<1e-9)&&a.flat().length===b.flat().length;
 return {arr,square,P,s,Z,H,dot,len,mv,mm,same};
})();

Object.assign(CON,{
uvector:{n:['Vector',''],w:['An arrow with a length and a direction, written by its steps: #(a, b)# is #a# right, #b# up. Add and stretch part by part.',''],y:['Pushes and moves need a size and a direction. Two step numbers hold both.',''],e:['#(3, 2)# plus #(1, 4)# gives #(4, 6)#.',''],u:['Forces, velocity, game graphics, data in AI.',''],l:['udot','umatrix','sub'],d:'u31',fig:()=>U7.arr({x:[-1,5],y:[-.5,3],h:130,items:[['a',0,0,3,2,'red','(3, 2)'],['l',0,0,3,0],['l',3,0,3,2]]})},
udot:{n:['Dot product',''],w:['Multiply matching parts and add: #(a, b) · (c, d) = ac + bd#. The answer is one number.',''],y:['#v · v# is length squared, and #u · v = |u||v| cos θ#, so 0 means a right angle.',''],e:['#(2, 3) · (4, −1) = 8 − 3 = 5#.',''],u:['Angles, work done by a force, how alike two texts are.',''],l:['uvector','umatmul','circle'],d:'u31',fig:()=>U7.arr({x:[-1,5],y:[-1.5,3.5],h:140,items:[['a',0,0,2,3,'red','(2, 3)'],['a',0,0,4,-1,'blue','(4, −1)']]})},
urowred:{n:['Row reduction',''],w:['Write a system as a grid. Swap rows, scale a row by a nonzero number, or add a multiple of one row to another until it reads off.',''],y:['Every move can be undone, so no solution is gained or lost.',''],e:['#x + y = 5#, #x − y = 1#: subtract to get #−2y = −4#, so #y = 2#, #x = 3#.',''],u:['Circuits, balancing chemistry, computer solvers.',''],l:['umatrix','uinverse','uvector'],d:'u32',fig:()=>UD("Row moves turn the system into x = 3 and y = 2",fl('M20 30H14V98H20M94 30H100V98H94','var(--ink)',2.5)+ft(32,57,'1','var(--ink)',16)+ft(58,57,'1','var(--ink)',16)+ft(84,57,'5','var(--ink)',16)+ft(32,87,'1','var(--ink)',16)+ft(58,87,'−1','var(--ink)',16)+ft(84,87,'1','var(--ink)',16)+fl('M143 30H137V98H143M217 30H223V98H217','var(--ink)',2.5)+ft(155,57,'1','var(--ink)',16)+ft(181,57,'1','var(--ink)',16)+ft(207,57,'5','var(--ink)',16)+ft(155,87,'0','var(--ink)',16)+ft(181,87,'−2','var(--ink)',16)+ft(207,87,'−4','var(--ink)',16)+fl('M266 30H260V98H266M340 30H346V98H340','var(--ink)',2.5)+ft(278,57,'1','var(--ink)',16)+ft(304,57,'0','var(--ink)',16)+ft(330,57,'3','var(--ink)',16)+ft(278,87,'0','var(--ink)',16)+ft(304,87,'1','var(--ink)',16)+ft(330,87,'2','var(--ink)',16)+UA(105,64,132,64,'var(--ink)',3)+UA(228,64,255,64,'var(--ink)',3)+ft(119,20,'R2 − R1','var(--hill)',14)+ft(242,20,'finish','var(--hill)',14)+ft(303,122,'x = 3, y = 2','var(--red)',15)+ft(57,122,'the system','var(--dim)',14),130)},
umatrix:{n:['Matrix times vector',''],w:['A matrix is a machine: vector in, vector out. The answer is x times column 1 plus y times column 2.',''],y:['Its columns say where the arrows #(1, 0)# and #(0, 1)# land, and that fixes everything.',''],e:['#[2, 1; 0, 3] (1, 2)# gives #(4, 6)#.',''],u:['Turning pictures, AI layers, moving 3D models.',''],l:['uvector','umatmul','uinverse','compose'],d:'u33',fig:()=>U7.square(2,1,0,1,{x:[-1,5],y:[-.5,2],h:120})},
umatmul:{n:['Matrix product',''],w:['#AB# means: do B first, then A. Each entry is a row of A dotted with a column of B.',''],y:['It is defined so that #(AB)v = A(Bv)#, two machines glued into one.',''],e:['#[1, 2; 0, 1] [3, 0; 1, 2] = [5, 4; 1, 2]#: top left is #(1, 2) · (3, 1) = 5#. Order matters.',''],u:['Chains of moves in graphics and neural networks.',''],l:['umatrix','udot','compose'],d:'u33',fig:()=>UD("Row of A dotted with column of B gives one entry of AB",UB(19,36,72,28,'#ffd23e')+UB(132,36,28,62,'#ffd23e')+UB(250,36,28,28,'#ffd23e')+fl('M25 30H19V98H25M85 30H91V98H85','var(--ink)',2.5)+fl('M126 30H120V98H126M186 30H192V98H186','var(--ink)',2.5)+fl('M244 30H238V98H244M304 30H310V98H304','var(--ink)',2.5)+ft(41,56,'1','#14233f',17)+ft(71,56,'2','#14233f',17)+ft(41,88,'0','var(--ink)',17)+ft(71,88,'1','var(--ink)',17)+ft(142,56,'3','#14233f',17)+ft(172,56,'0','var(--ink)',17)+ft(142,88,'1','#14233f',17)+ft(172,88,'2','var(--ink)',17)+ft(260,56,'5','#14233f',17)+ft(290,56,'4','var(--ink)',17)+ft(260,88,'1','var(--ink)',17)+ft(290,88,'2','var(--ink)',17)+ft(55,20,'A','var(--dim)',15)+ft(156,20,'B','var(--dim)',15)+ft(274,20,'AB','var(--dim)',15)+ft(215,70,'=','var(--ink)',20)+ft(180,122,'1 · 3 + 2 · 1 = 5','var(--red)',16),130)},
uinverse:{n:['Inverse matrix',''],w:['#A^{−1}# undoes A: #A^{−1}A = I#. For 2 by 2: swap #a# and #d#, flip the signs of #b# and #c#, divide by #ad − bc#.',''],y:['If #ad − bc = 0#, A squashes the plane flat, and nothing can unsquash it.',''],e:['#[3, 1; 5, 2]#: #ad − bc = 1#, inverse #[2, −1; −5, 3]#. #I = [1, 0; 0, 1]# changes nothing.',''],u:['Solving systems, undoing a camera move.',''],l:['umatrix','umatmul','urowred','inverse'],d:'u34',fig:()=>flow(['(1, 1)','A','(4, 7)','A⁻¹','(1, 1)'],'A moves the vector and its inverse moves it back')}
});
