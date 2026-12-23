/* University prep day 49. Triple integrals: adding over a solid. */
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
/* Simpson's rule, three deep: x from a to b, y from c(x) to d(x), z from e(x,y) to g(x,y) */
const S1=(f,a,b,n=40)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const val=(c,...t)=>typeof c==='function'?c(...t):c;
const I3=(f,a,b,c,d,e,g)=>S1(x=>S1(y=>S1(z=>f(x,y,z),val(e,x,y),val(g,x,y)),val(c,x),val(d,x)),a,b);
const near=(a,b,t=1e-4)=>Math.abs(a-b)<t*Math.max(1,Math.abs(b));
const PI=Math.PI, one=()=>1;

/* a box drawn at a slant: width 3, depth 2, height h */
const box=(h,H_=180)=>{const F=[[0,0],[3,0],[3,h],[0,h]],B=F.map(([x,y])=>[x+1.2,y+.8]),e=(P,Q,c)=>['seg',P[0],P[1],Q[0],Q[1],c];return plot({x:[-1.3,5.6],y:[-.4,5.2],h:H_,xt:[],yt:[],items:[...F.map((P,i)=>e(P,F[(i+1)%4],'red')),...B.map((P,i)=>e(P,B[(i+1)%4],'blue')),...F.map((P,i)=>e(P,B[i],'dim')),['t',1.5,-.15,'3'],['t',4,.2,'2'],['t',-.65,h/2,'h = '+h]]})};
/* the side view of the roof z = 1 − x */
const roof=(k=.4,H_=150)=>plot({x:[-.3,1.6],y:[-.2,1.3],h:H_,xt:[1],yt:[1],items:[['area',x=>1-x,0,1],['f',x=>1-x,'red',0,1],['seg',k,0,k,1-k,'blue'],['dot',k,1-k],['t',1.05,.8,'z = 1 − x']]});

LESSON({id:'u49',min:40,
easy:{
goals:[['Read a triple integral as adding over a solid',''],['Do three integrals in a row',''],['Find a volume and a mass','']],
idea:[
sc('why','Now the pieces are blocks',[say('A [[udouble]] adds over a flat floor. A solid has depth too. The **triple integral** adds over tiny blocks inside it.'),{uses:[['Weight','','Mass of a part whose material is not even.',''],['Heat','','Total heat stored in a room.',''],['Balance','','Where a solid would balance on a pin.','']]}]),
sc('book1','The idea, in full',[p('**Statement.** The [[utriple]] #∭_E f dV# is the limit of sums of f times a tiny block volume #ΔV# over the solid E. With #f = 1# it gives the volume of E.'),p('**Reason.** Each block counts its own volume, so adding them all gives the whole.'),p('**Tiny check.** A 2 by 3 by 4 box holds 24 unit cubes: #∫_0^2 ∫_0^3 ∫_0^4 1 dz dy dx = 24#.')]),
sc('book2','One full example',[p('**Question.** #∫_0^1 ∫_0^2 ∫_0^3 2x dz dy dx#.'),p('**Inner (z).** 2x is constant in z, length 3: #6x#.'),p('**Middle (y).** Length 2: #12x#.'),p('**Outer (x).** #∫_0^1 12x dx = 6#.'),p('**Meaning.** If 2x is a density, the box weighs 6 units.')]),
sc('box','Layers of a box',[{slide:{min:1,max:4,step:1,v:2,t:['Height h','']},live:h=>({fig:box(h,170),math:'V = 3 · 2 · '+h+' = '+6*h,say:['Each layer of height 1 holds 6 blocks. There are '+h+' layers.','']})}]),
sc('roofpic','A sloped top',[{fig:()=>roof()},say('Under the roof #z = 1 − x#, each upright pole at x runs from z = 0 up to 1 − x. Those two ends are the inner limits.')]),
sc('mist','The common mistake',[{vs:[{t:['Flat top assumed',''],l:['∫_0^1 ∫_0^1 ∫_0^1','= 1']},{t:['Use the roof',''],l:['∫_0^1 ∫_0^1 ∫_0^{1−x}','= \\frac{1}{2}']}]},say('A top that moves must appear as the upper limit of z, inside.')]),
sc('map','How it connects',[{map:[['utriple','Today: triple integrals',''],['udouble','The floor version',''],['upolar','Round solids, see Detailed',''],['integ','One-letter integrals','']]}])],
steps:[
sc('s1','Count a box',[walk('∫_0^2 ∫_0^1 ∫_0^3 1 dz dy dx',[['∫_0^3 1 dz = 3','The height of each pole.'],['∫_0^1 3 dy = 3','One row of poles, width 1.'],['∫_0^2 3 dx = 6','Rows along length 2.']])]),
sc('s2','Three letters',[walk('∫_0^1 ∫_0^2 ∫_0^3 xyz dz dy dx',[['\\t{inner} = xy · \\frac{9}{2}','Only z changes; 3² ÷ 2.'],['\\t{middle} = \\frac{9}{2} x · 2 = 9x','Only y changes; 2² ÷ 2 = 2.'],['∫_0^1 9x dx = \\frac{9}{2}','Finally add over x with the antiderivative #9x^2/2#.']])]),
sc('s3','Under a roof',[walk('∫_0^1 ∫_0^1 ∫_0^{x+y} 1 dz dy dx',[['\\t{inner} = x + y','Pole height is the roof value.'],['∫_0^1 (x + y) dy = x + \\frac{1}{2}','x is constant here.'],['∫_0^1 (x + \\frac{1}{2}) dx = 1','#x^2/2# gives one half and x/2 gives one half.']])])],
drill:[
D('∫_0^2 ∫_0^5 ∫_0^3 1 dz dy dx','Each integral is just a length.',[['\\t{inner} = 3','Each upright pole has length 3, the height of the box.'],['\\t{middle} = 3 · 5 = 15','Poles of height 3 across a width of 5 make one wall of 15.'],['\\t{outer} = 15 · 2 = 30','Walls of 15 are added along the length 2.']],
 H('With f = 1 the integral is the volume. Every step multiplies by one more side.','∫_0^1 ∫_0^2 ∫_0^4 1 dz dy dx',[['\\t{inner} = 4, \\t{ middle} = 4 · 2 = 8','Each pole is 4 tall; a row of poles across width 2 makes a wall of 8.'],['\\t{outer} = 8 · 1 = 8','Walls added along length 1: the three sides multiplied.']],'Volume of a box 2 by 2 by 3?','\\t{volume}',['12','7','6'],'2 · 2 · 3 = 12. The 7 adds 2 + 2 + 3, but each of the 2 · 2 = 4 floor squares holds a pole of 3 cubes: 12. The 6 leaves one side out, 2 · 3. Rule: multiply all three sides.'),()=>near(I3(one,0,2,0,5,0,3),30)),
D('∫_0^1 ∫_0^1 ∫_0^2 z dz dy dx','Integrate z first.',[['\\t{inner} = \\frac{2^2}{2} = 2','The antiderivative of z is #z^2# over 2, taken at 2.'],['\\t{middle} = 2','The value 2 is constant in y and the width is 1.'],['\\t{outer} = 2','The value 2 is constant in x and the length is 1.']],
 H('Only the letter after the first d changes in the inner integral. Then continue outward.','∫_0^4 z dz',[['\\frac{z^2}{2} \\t{ from } 0 \\t{ to } 4','The antiderivative of z is #z^2# over 2, since #(z^2/2)′ = z#.'],['\\frac{16}{2} − 0 = 8','Value at 4 minus value at 0.']],'Find #∫_0^3 z dz#.','∫_0^3 z dz',['#\\frac{9}{2}#','9','3'],'#z^2/2# at 3 is 9/2. The 9 does not halve: #(z^2)′ = 2z#, twice too big. The 3 is just the length, the integral of 1, not of z. Rule: ∫ z dz = z²/2.'),()=>near(I3((x,y,z)=>z,0,1,0,1,0,2),2)),
D('∫_0^1 ∫_0^x ∫_0^y 6 dz dy dx','Each limit uses the letter outside it.',[['\\t{inner} = 6y','6 times pole height y.'],['∫_0^x 6y dy = 3x^2','Top limit x replaces y.'],['∫_0^1 3x^2 dx = 1','The antiderivative of #3x^2# is #x^3#, which is 1 at x = 1.']],
 H('Work from the inside. The top limit replaces the letter, so one letter disappears each step.','∫_0^x 2y dy',[['∫ 2y dy = y^2','#(y^2)′ = 2y#, so #y^2# is the antiderivative.'],['x^2 − 0 = x^2','Put the top limit x in for y, minus the value at 0.']],'Find #∫_0^x 4y dy#.','∫_0^x 4y dy',['#2x^2#','#4x^2#','#4x#'],'#2y^2# at x is #2x^2#. The #4x^2# does not halve: #(4y^2)′ = 8y#, not 4y. The 4x only puts x in for y without integrating. Try x = 1: #∫_0^1 4y dy = 2#. Rule: integrate, then substitute.'),()=>near(I3(()=>6,0,1,0,x=>x,0,(x,y)=>y),1)),
D('\\t{mass: density 5, box } 1 × 2 × 2','Mass is density added over volume.',[['∭ 5 dV = 5 · \\t{volume}','A constant density comes out, leaving the volume of the box.'],['= 5 · 4 = 20','The box is 1 by 2 by 2, so its volume is 4.']],
 H('For constant density, mass = density × volume.','\\t{density } 3, \\t{volume } 2',[['∭ 3 dV = 3 · ∭ 1 dV','A constant density comes out of the integral.'],['3 · 2 = 6','The integral of 1 is the volume 2, so mass = density × volume.']],'Density 4, box 1 by 3 by 2. Mass?','4 · 6',['24','10','6'],'4 · (1 · 3 · 2) = 24. The 10 adds 4 and 6: each of the 6 unit cubes weighs 4, so 6 · 4 = 24. The 6 is the volume alone, as if the density were 1. Rule: mass = density × volume.'),()=>near(I3(()=>5,0,1,0,2,0,2),20))],
memo:{t:['Triple integrals',''],cards:[['#∭_E 1 dV#',['volume of E','']],['#∭ ρ dV#',['mass, ρ = density','']],['Order',['inside first, outward','']],['Sloped top',['it is the inner upper limit','']]]},
mix:[
{v:[
qq('s2','Three integrals','Find #∫_0^2 ∫_0^3 ∫_0^1 4x dz dy dx#.',0,['24','z length 1 gives 4x, y length 3 gives 12x, and #∫_0^2 12x dx = 24#.'],[
['8','You did only ∫ 4x dx = 8, skipping the z and y lengths 1 and 3. The y length multiplies by 3: 24. Rule: all three integrals count.'],
['48','You wrote ∫ 12x dx = 12x² = 48. It is 6x², since (6x²)′ = 12x. Rule: divide by the new power.'],
['12','You stopped at 12x and put in x = 1. The last integral over x still has to be done: 6 · 4 = 24. Rule: finish every integral.']],
()=>near(I3(x=>4*x,0,2,0,3,0,1),24),'∫_0^2 12x dx = 24',[['\\t{inner} = 4x','4x does not change with z, and the pole has length 1.'],['\\t{middle} = 12x','4x does not change with y, and the width is 3.'],['∫_0^2 12x dx = 24','The antiderivative of 12x is #6x^2#, which is 24 at x = 2.']]),
qq('s2','Three integrals','Find #∫_0^1 ∫_0^2 ∫_0^4 3y^2 dz dy dx#.',2,['32','#12y^2#, then 32, then 32.'],[
['8','You did ∫ 3y² dy = 8 and dropped the z length 4. The pole at y is 4 long: 12y². Rule: a term without z is multiplied by the z length.'],
['96','You integrated 12y² as 12 · y³ = 96, without dividing by 3. Check: #(4y^3)′ = 12y^2#, so #∫_0^2 12y^2 dy = 4 · 8 = 32#. Rule: ∫ y² = y³/3.'],
['48','You put y = 2 into 12y² and skipped the y integral. At y = 1 the slice is only 12, so the slices are not all 48. Add them: #∫_0^2 12y^2 dy = 32#. Rule: integrate over every variable.']],
()=>near(I3((x,y)=>3*y*y,0,1,0,2,0,4),32),'∫_0^2 12y^2 dy = 32',[['\\t{inner} = 12y^2','#3y^2# does not change with z, and the pole has length 4.'],['∫_0^2 12y^2 dy = 32','The antiderivative of #12y^2# is #4y^3#, which is 32 at y = 2.'],['\\t{outer} = 32','The result is constant in x, and the x length is 1.']])],
help:[H('Go from the inside out. A letter not being integrated is a constant.','∫_0^1 ∫_0^1 ∫_0^2 x dz dy dx',[['\\t{inner} = 2x','x does not change with z, and the pole has length 2.'],['\\t{middle} = 2x','The y length is 1, so 2x is multiplied by 1.'],['∫_0^1 2x dx = 1','The antiderivative of 2x is #x^2#, which is 1 at x = 1.']],'Inner integral: ∫ x dz from 0 to 5.','∫_0^5 x dz',['#5x#','#x#','#\\frac{25}{2}#'],'x is constant in z, times length 5: 5x. Try x = 2: #∫_0^5 2 dz = 10 = 5 · 2#. The x forgets the length. The 25/2 integrates z instead, as if it read ∫ z dz. Rule: constant × length.')]},
{v:[
qq('roofpic','Under a roof','Find #∫_0^1 ∫_0^2 ∫_0^x 1 dz dy dx#.',3,['1','Pole height x, width 2: #∫_0^1 2x dx = 1#.'],[
['2','You used z from 0 to 1, a box of volume 2. The roof is z = x, which is 0 at x = 0. Rule: the roof is the inner upper limit.'],
['#\\frac{1}{2}#','You integrated x over 0 to 1 and forgot the y length 2: ½ instead of 2 · ½ = 1. Each row of poles is 2 wide. Rule: every side counts.'],
['#\\frac{1}{3}#','You wrote the inner integral of 1 as x²/2. ∫ 1 dz is just z, so the pole height is x. Rule: ∫ 1 = length.']],
()=>near(I3(one,0,1,0,2,0,x=>x),1),'∫_0^1 2x dx = 1',[['\\t{inner} = x','Each pole runs from the floor up to the roof z = x.'],['\\t{middle} = 2x','The pole height does not depend on y, so multiply by width 2.'],['∫_0^1 2x dx = 1','The antiderivative of 2x is #x^2#, which is 1 at x = 1.']]),
qq('roofpic','Under a roof','Find #∫_0^2 ∫_0^3 ∫_0^{2−x} 1 dz dy dx#.',1,['6','Pole height 2 − x, width 3: #∫_0^2 3(2 − x) dx = 6#.'],[
['12','You took the box of height 2: 2 · 3 · 2. The roof falls to 0 at x = 2, so half of that. Rule: use the moving top as limit.'],
['2','You did ∫(2 − x) dx = 2 and forgot the width 3: each wall of area 2 − x is 3 deep, so 3 · 2 = 6. Rule: multiply by each side.'],
['18','You added x in the roof: ∫ 3(2 + x) = 18. The roof 2 − x goes down, so less than the box 12. Rule: keep the sign.']],
()=>near(I3(one,0,2,0,3,0,x=>2-x),6),'3 · 2 = 6',[['\\t{inner} = 2 − x','Each pole runs from the floor up to the roof z = 2 − x.'],['\\t{middle} = 3(2 − x)','The pole height does not depend on y, so multiply by width 3.'],['∫_0^2 3(2 − x) dx = 6','The antiderivative 3(2x − x²/2) at 2 is 3 · (4 − 2).']])],
help:[H('The inner upper limit is the roof. Its value at (x, y) is the height of the pole there.','∫_0^2 ∫_0^1 ∫_0^x 1 dz dy dx',[['\\t{inner} = x','Each pole runs from the floor up to the roof z = x.'],['∫_0^2 x dx = 2','The antiderivative #x^2/2# is 2 at x = 2, with y length 1.']],'Roof z = 2x over x from 0 to 1, y length 1. Volume?','∫_0^1 2x dx',['1','2','4'],'#∫_0^1 2x dx = 1#. The 2 uses the top height 2 everywhere, a box; but at x = 0 the pole is 0 tall. The 4 doubles that box again. Rule: add the pole heights.')]}],
test:[
{v:[
qq('book1','Volume as integral','#∭ 1 dV# over a 2 by 3 by 5 box is…',0,['30','With f = 1 the integral is the volume, #2 · 3 · 5 = 30#.'],[
['10','You added the sides, 2 + 3 + 5. Volume counts unit cubes: 6 per layer, 5 layers, 30. Rule: multiply the three sides.'],
['62','That is the surface area, 2(6 + 10 + 15). The integral of 1 counts inside cubes. Rule: ∭ 1 dV is volume.'],
['6','That is the floor area 2 · 3. The height 5 still counts. Rule: three integrals, three sides.']],
()=>near(I3(one,0,2,0,3,0,5),30)),
qq('book1','Volume as integral','Find #∫_0^4 ∫_0^1 ∫_0^2 1 dz dy dx#.',2,['8','With f = 1 it is the box volume, #4 · 1 · 2 = 8#.'],[
['7','You added 4 + 1 + 2. A box of sides 4, 1, 2 has 8 unit cubes. Rule: multiply.'],
['4','You left out the z length 2: that is the floor area. Rule: the inner integral is the height.'],
['2','You stopped after the inner integral: 2 is one pole. The floor has 4 · 1 = 4 squares, each with a pole of 2, so 8. Rule: do all three.']],
()=>near(I3(one,0,4,0,1,0,2),8))]},
{v:[
qq('s2','Inner integral','Find the inner integral #∫_0^2 6xyz dz#.',3,['#12xy#','z changes and 6xy waits: #6xy · \\frac{2^2}{2} = 12xy#.'],[
['#24xy#','You put z² = 4 without halving: ∫ z dz = z²/2. So 6xy · 2. Rule: divide by the new power.'],
['#6xy#','That is the derivative in z. Integration goes up a power: 3xyz², at z = 2 gives 12xy. Rule: integrate.'],
['#12yz#','You integrated in x. The dz says z changes, so z must disappear from the result. Rule: check the d letter.']],
()=>near(S1(z=>6*2*3*z,0,2),12*2*3)),
qq('s2','Inner integral','Find the inner integral #∫_0^x 2 dz#.',1,['#2x#','Constant 2 times length x.'],[
['2','The length x was dropped. A pole of height x with value 2 gives 2x. Rule: constant × length.'],
['#x^2#','You integrated 2x, changing the letter. The integrand is 2, not 2z. Rule: integrate what is written.'],
['#2z#','You left z in the result. Put the limits in: 2 · x − 2 · 0 = 2x. Try x = 3: a pole 3 tall with value 2 gives 6 = 2 · 3. Rule: the integrated letter must vanish.']],
()=>near(S1(()=>2,0,1.7),3.4))]},
{v:[
qq('s3','Mass','Density #2z# in the box #1 × 1 × 3# (height 3). Mass?',2,['9','Floor area 1, so the mass is #∫_0^3 2z dz = 9#.'],[
['18','You wrote 2z² = 18. The antiderivative of 2z is z², giving 9. Rule: ∫ 2z = z².'],
['6','You dropped the z and used density 2 everywhere: 2 · 3 = 6. The density 2z grows from 0 at the bottom to 6 at the top, average 3, so the mass is 3 · 3 = 9. Rule: integrate the density as written.'],
['3','That is the volume only. Mass needs the density inside the integral. Rule: mass = ∭ ρ dV.']],
()=>near(I3((x,y,z)=>2*z,0,1,0,1,0,3),9)),
qq('s3','Mass','Density #x#, box #0 <= x <= 4#, y length 1, z length 2. Mass?',0,['16','#∫_0^4 x dx = 8#, times y length 1 and z length 2.'],[
['8','You found ∫ x dx = 8 but forgot the z length 2. Rule: include every side.'],
['32','You wrote x² = 16, then times 2. ∫ x dx = x²/2 = 8. Rule: divide by the new power.'],
['2','2 is only the average density. Mass = average 2 times volume 8 = 16. Rule: mass = ∭ ρ dV.']],
()=>near(I3(x=>x,0,4,0,1,0,2),16))]},
{v:[
qq('roofpic','Set z limits','Solid above z = 0, under #z = 6 − x#, over #[0, 2] × [0, 1]#. z limits?',1,['#0 \\t{ to } 6 − x#','Each pole starts on the floor and ends on the roof.'],[
['#6 − x \\t{ to } 0#','Upside down: the bottom goes first. At x = 1 the pole runs 0 up to 5. Rule: lower limit is the floor.'],
['0 to 6','That is a flat roof. At x = 2 the roof is at 4, so the top depends on x. Rule: put the roof formula in.'],
['#0 \\t{ to } x#','You used the floor letter as the roof. The roof is z = 6 − x. At x = 0 it is 6, not 0. Rule: read the roof equation.']],
()=>near(I3(one,0,2,0,1,0,x=>6-x),10)),
qq('roofpic','Set z limits','Solid above #z = x + y# and below #z = 5#. z limits?',3,['#x + y \\t{ to } 5#','Lower surface to upper surface.'],[
['#5 \\t{ to } x + y#','Upside down: at (1, 1) this goes from 5 down to 2, a negative length. Rule: lower surface first.'],
['#0 \\t{ to } x + y#','That is the solid under the slope. Ours is above it, up to 5. Rule: the region tells which surface is floor.'],
['0 to 5','This ignores the lower surface. At (1, 1) the floor is z = 2, so the point (1, 1, 1) is not in the solid, yet 0 to 5 counts it. Rule: the floor can be a surface.']],
()=>near(I3(one,0,1,0,1,(x,y)=>x+y,5),4))]}]},

hard:{
goals:[['Set limits for solids like a tetrahedron',''],['Use cylindrical coordinates',''],['Use spherical coordinates','']],
idea:[
sc('hstmt','Fubini in three variables',[say('For continuous f on a solid #a <= x <= b#, #g_1(x) <= y <= g_2(x)#, #h_1(x, y) <= z <= h_2(x, y)#: #∭_E f dV = ∫_a^b ∫_{g_1}^{g_2} ∫_{h_1}^{h_2} f dz dy dx#.','Theorem'),p('Six orders are possible. Inner limits may use the two outer letters, the middle only the outer one, and the outer are numbers.')],{easy:'book1'}),
sc('hlimits','Project, then fill',[{fig:()=>roof(.5,140)},say('1) Find the floor shadow of the solid in the xy-plane. 2) Above each floor point, find where the pole enters and leaves. 3) Set up the floor as a double integral.')],{easy:'roofpic'}),
sc('hcyl','Cylindrical coordinates',[say('#x = r cos θ#, #y = r sin θ#, #z = z#, and #dV = r dz dr dθ#.'),p('This is [[upolar|polar]] on the floor plus a height. Use it when the solid is round about the z-axis: cylinders, cones, paraboloids.'),p('**Reason.** The block is a polar cell of area #r Δr Δθ# times the height Δz.')],{easy:'box'}),
sc('hsph','Spherical coordinates',[say('#x = ρ sin φ cos θ#, #y = ρ sin φ sin θ#, #z = ρ cos φ#, with #0 <= φ <= π#, and #dV = ρ^2 sin φ dρ dφ dθ#.'),p('ρ is the distance from the origin, φ the angle down from the z-axis.'),p('**Reason.** Sides of the block: #dρ#, #ρ dφ#, and #ρ sin φ dθ#.')],{easy:'why'})],
steps:[
sc('hs1','The tetrahedron',[walk('\\t{volume: } x, y, z >= 0, x + y + z <= 1',[['0 <= z <= 1 − x − y','Above (x, y) the pole stops on the slanted face.'],['0 <= y <= 1 − x, 0 <= x <= 1','The floor is a triangle.'],['∫_0^1 \\frac{(1 − x)^2}{2} dx','The z and y integrals together give the area of each slice.'],['= \\frac{1}{6}','One sixth of the unit cube.']])]),
sc('hs2','A cone',[walk('\\t{above } z = r, \\t{below } z = 1',[['r <= z <= 1, 0 <= r <= 1','The cone meets the lid at r = 1.'],['∫_0^{2π} ∫_0^1 (1 − r) r dr dθ','Pole height times the area factor r.'],['= 2π(\\frac{1}{2} − \\frac{1}{3}) = \\frac{π}{3}','Matches the cone formula πr²h/3.']])]),
sc('hs3','The ball',[walk('∫_0^{2π} ∫_0^π ∫_0^R ρ^2 sin φ dρ dφ dθ',[['∫_0^R ρ^2 dρ = \\frac{R^3}{3}','The antiderivative of #ρ^2# is #ρ^3# over 3, taken at R.'],['∫_0^π sin φ dφ = 2','The antiderivative of sin φ is −cos φ: −cos π + cos 0 = 1 + 1.'],['\\frac{R^3}{3} · 2 · 2π = \\frac{4πR^3}{3}','The radius, φ and θ factors multiply to the known sphere volume.']])])],
drill:[
D('\\t{volume: } x, y, z >= 0, x + y + z <= 2','Same as the unit one, scaled.',[['0 <= z <= 2 − x − y','The pole stops on the slanted face, solved for z.'],['∫_0^2 \\frac{(2 − x)^2}{2} dx','The floor is a triangle, and these are its slice areas added over x.'],['= \\frac{8}{6} = \\frac{4}{3}','Check: 2³ ÷ 6.']],
 H('A corner tetrahedron with intercepts a, b, c has volume abc/6.','x + y + z <= 6',[['a = b = c = 6','Set two letters to 0: the plane meets each axis at 6.'],['\\frac{6 · 6 · 6}{6} = 36','One sixth of the 6 by 6 by 6 box.']],'Intercepts 3, 2, 1. Volume?','\\frac{abc}{6}',['1','6','2'],'3 · 2 · 1 ÷ 6 = 1. The 6 is the whole box 3 · 2 · 1, but the unit corner piece is only 1/6 of its cube. The 2 divides by 3 like a pyramid on a rectangle, but the floor is a triangle. Rule: abc/6.'),()=>near(I3(one,0,2,0,x=>2-x,0,(x,y)=>2-x-y),4/3)),
D('∭ z dV, r <= 2, 0 <= z <= 3','The z part and the floor separate.',[['∫_0^3 z dz = \\frac{9}{2}','The antiderivative of z is #z^2# over 2, taken at 3.'],['\\t{floor area} = 4π','Disc of radius 2.'],['\\frac{9}{2} · 4π = 18π','The height integral is multiplied by the area of the floor disc.']],
 H('When f uses only z and the solid is a cylinder, multiply the z integral by the floor area.','∭ z dV, r <= 1, 0 <= z <= 2',[['∫_0^2 z dz = 2','The antiderivative #z^2/2# at 2.'],['2 · π = 2π','Times the floor area π · 1².']],'r ≤ 3, 0 ≤ z ≤ 2, f = z. Value?','2 · 9π',['#18π#','#36π#','#9π#'],'#∫_0^2 z dz = 2# and floor area π · 3² = 9π: 18π. The 36π uses #z^2 = 4# without halving; check #(z^2/2)′ = z#. The 9π drops the z integral, as if f = 1 over height 1. Rule: separate and multiply.'),()=>near(S1(r=>r,0,2)*2*PI*S1(z=>z,0,3),18*PI)),
D('∭ (x^2 + y^2 + z^2) dV, ρ <= 1','The integrand is ρ².',[['∫_0^1 ρ^2 · ρ^2 dρ = \\frac{1}{5}','The function #ρ^2# is multiplied by the #ρ^2# from dV.'],['\\t{angles give } 4π','2 from φ, 2π from θ.'],['= \\frac{4π}{5}','The radial fifth is multiplied by the angle total 4π.']],
 H('For a ball, a function of ρ alone gives 4π ∫ f(ρ) ρ² dρ.','∭ 1 dV, ρ <= 1',[['∫_0^1 ρ^2 dρ = \\frac{1}{3}','f = 1, so only the #ρ^2# of dV is left.'],['4π · \\frac{1}{3} = \\frac{4π}{3}','The angles give 2 · 2π = 4π: the ball volume.']],'∭ ρ² over ρ ≤ 2: the ρ integral is…','∫_0^2 ρ^4 dρ',['#\\frac{32}{5}#','#\\frac{8}{3}#','32'],'f · ρ² = ρ⁴, and 2⁵/5 = 32/5. The 8/3 forgets the ρ² of f and integrates only the ρ² of dV. The 32 does not divide by 5: #(ρ^5)′ = 5ρ^4#. Rule: f times ρ², then divide by the new power.'),()=>near(4*PI*S1(r=>r**4,0,1),4*PI/5))],
teach:[
['What does a triple integral mean?','','Cut the solid into tiny blocks, weigh each by f, add, and shrink. With f = 1 it is volume; with f = density it is mass. It is computed as three one-variable integrals, by Fubini.',''],
['How do you set the limits?','','Take the shadow on the floor first. For each floor point, the pole enters at one surface and leaves at another: those are inner limits, in two letters. Then treat the shadow as a double integral.',''],
['Why is dV = r dz dr dθ?','','A cylindrical block is a polar cell times a height. The cell has sides dr and r dθ, so its floor area is r dr dθ. Multiplying by dz gives the volume.',''],
['Why does the sphere need ρ² sin φ?','','The block has three sides: dρ, the arc ρ dφ, and the arc ρ sin φ dθ, since the horizontal circle has radius ρ sin φ. Their product is ρ² sin φ. Test: it gives the ball volume 4πR³/3.','']],
mix:[
{v:[
qq('hs1','Tetrahedron','Volume of #x, y, z >= 0#, #x + y + z <= 3#?',1,['#\\frac{9}{2}#','Intercepts 3, 3, 3: #\\frac{3 · 3 · 3}{6} = \\frac{9}{2}#.'],[
['27','That is the whole cube of side 3. The plane cuts off a sixth of it. Rule: corner tetrahedron volume is abc/6.'],
['#\\frac{27}{2}#','You took half of the cube, like a triangle in 2D. In 3D the corner piece is one sixth. Rule: abc/6.'],
['9','You used base area × height/3 with the square base 9. The base is a triangle, area 9/2, so 9/2 · 3/3 = 9/2. Rule: check the floor shape.']],
()=>near(I3(one,0,3,0,x=>3-x,0,(x,y)=>3-x-y),4.5),'\\frac{27}{6} = \\frac{9}{2}',[['z <= 3 − x − y','The pole stops on the slanted face, solved for z.'],['y <= 3 − x','On the floor z = 0, so x + y is at most 3.'],['∫_0^3 \\frac{(3 − x)^2}{2} dx = \\frac{9}{2}','Adding the triangle slices over x gives the volume.']]),
qq('hs1','Tetrahedron','Volume under #x + \\frac{y}{2} + \\frac{z}{3} <= 1#, x, y, z ≥ 0?',3,['1','Intercepts 1, 2, 3: 6/6.'],[
['6','That is the box 1 by 2 by 3. The slanted plane keeps a sixth of it. Rule: abc/6.'],
['3','You halved the box, as in 2D. Check the unit corner: #∫_0^1 \\frac{(1 − x)^2}{2} dx = \\frac{1}{6}#, not ½. A tetrahedron holds 1/6 of its box. Rule: divide by 6.'],
['2','You divided by 3 like a pyramid but used the rectangle floor 1 · 2. The floor is a triangle of area 1: 1 · 3/3 = 1. Rule: use the true floor.']],
()=>near(I3(one,0,1,0,x=>2-2*x,0,(x,y)=>3*(1-x-y/2)),1),'\\frac{1 · 2 · 3}{6} = 1',[['z <= 3(1 − x − \\frac{y}{2})','Solve the plane equation for z to get the roof.'],['y <= 2 − 2x','On the floor z = 0, so x + y/2 is at most 1.'],['= 1','The corner tetrahedron holds one sixth of the 1 by 2 by 3 box.']])],
help:[H('A corner tetrahedron has volume abc/6, where a, b, c are where the plane hits the three axes.','x + y + z <= 1',[['a = b = c = 1','The plane meets each axis at 1.'],['\\frac{1 · 1 · 1}{6} = \\frac{1}{6}','Check: #∫_0^1 \\frac{(1 − x)^2}{2} dx = \\frac{1}{6}#.']],'Plane x + y + z = 2 with the axes: volume?','\\frac{2 · 2 · 2}{6}',['#\\frac{4}{3}#','8','4'],'Intercepts 2, 2, 2: 8/6 = 4/3. The 8 is the whole 2 by 2 by 2 cube, six times too big. The 4 halves the cube, as a triangle halves a square, but in 3D the corner is a sixth. Rule: abc/6.')]},
{v:[
qq('hcyl','Cylindrical','Volume between #z = r^2# and #z = 4#?',2,['#8π#','#2π ∫_0^2 (4 − r^2) r dr#.'],[
['#16π#','That is the whole cylinder r ≤ 2, height 4. The part under the bowl must be taken off. Rule: pole height is top minus bottom.'],
['#\\frac{32π}{3}#','You left out r: ∫(4 − r²) dr = 16/3. With dV = r dz dr dθ it is ∫(4r − r³) = 4. Rule: keep the r.'],
['#4π#','That is the floor disc area. The pole heights vary from 4 to 0 and must be integrated. Rule: add the heights.']],
()=>near(2*PI*S1(r=>(4-r*r)*r,0,2),8*PI),'2π · 4 = 8π',[['r <= 2','The surfaces meet when r² = 4.'],['∫_0^2 (4r − r^3) dr = 4','The antiderivative #2r^2# − #r^4/4# at 2 is 8 − 4.'],['× 2π','The solid is round, so multiply by the full turn.']]),
qq('hcyl','Cylindrical','Find #∭ (x^2 + y^2) dV#, r ≤ 1, 0 ≤ z ≤ 2.',0,['π','#f = r^2# times the r of dV: #∫_0^1 r^3 dr = \\frac{1}{4}#, times 2 and 2π.'],[
['#\\frac{4π}{3}#','You wrote r² dr without the r of dV: ⅓ · 2 · 2π. With f = 1 that habit gives 2 · 2π = 4π for this cylinder, not its volume 2π. Rule: dV = r dz dr dθ.'],
['#2π#','That is the volume of the cylinder, f = 1. Inside, x² + y² is below 1. Rule: integrate f.'],
['#\\frac{π}{2}#','The z length 2 is missing. Rule: three integrals: z, r, θ.']],
()=>near(2*PI*2*S1(r=>r**3,0,1),PI),'2 · \\frac{1}{4} · 2π = π',[['r^2 · r = r^3','The function #r^2# is multiplied by the r from dV.'],['∫_0^1 r^3 dr = \\frac{1}{4}','The antiderivative of #r^3# is #r^4# over 4, taken at 1.'],['× 2 × 2π = π','Multiply by the z length 2 and by the full turn 2π.']])],
help:[H('Cylindrical: dV = r dz dr dθ, and x² + y² = r².','∭ 1 dV, r <= 1, 0 <= z <= 1',[['∫_0^1 r dr = \\frac{1}{2}','The r of dV, up to the radius 1.'],['\\frac{1}{2} · 1 · 2π = π','Times the height 1 and the full turn: base area π times height 1.']],'Cylinder r ≤ 2, height 5. Volume?','π · 4 · 5',['#20π#','#10π#','#40π#'],'π · 2² · 5 = 20π. The 10π uses r = 2 once, π · 2 · 5, but the floor is π · 2² = 4π. The 40π doubles the right answer, as if the floor were 2πr². Rule: πr²h.')]},
{v:[
qq('hsph','Spherical','Volume of the upper half ball of radius 3?',3,['#18π#','Half of the ball #\\frac{4}{3}π · 3^3 = 36π#.'],[
['#36π#','That is the whole ball: φ ran to π. The upper half is φ from 0 to π/2. Rule: φ is measured from the z-axis.'],
['#9π#','That is the floor disc area. Volume needs the ρ integral: ρ³/3 = 9. Rule: integrate all three.'],
['#9π^2#','You dropped sin φ: 9 · π/2 · 2π. The block has side ρ sin φ dθ. Rule: dV = ρ² sin φ.']],
()=>near(2*PI*S1(f=>Math.sin(f),0,PI/2)*S1(r=>r*r,0,3),18*PI),'9 · 1 · 2π = 18π',[['∫_0^3 ρ^2 dρ = 9','The antiderivative of #ρ^2# is #ρ^3# over 3, taken at 3.'],['∫_0^{π/2} sin φ dφ = 1','Minus cos φ from 0 to a quarter turn gives 1.'],['× 2π','Nothing depends on θ, so multiply by the full turn.']]),
qq('hsph','Spherical','Find #∭ ρ dV# over the unit ball.',1,['π','#f ρ^2 = ρ^3# and the angles give 4π: #4π · \\frac{1}{4} = π#.'],[
['#\\frac{4π}{3}#','That is the volume, f = 1. Here f = ρ, smaller than 1 inside. Rule: integrate f.'],
['#2π#','You left out ρ² from dV: ∫ρ dρ = ½, times 4π. Rule: dV = ρ² sin φ.'],
['#\\frac{π^2}{2}#','You left out sin φ: #∫_0^π 1 dφ = π# instead of #∫_0^π sin φ dφ = 2#, so ¼ · π · 2π = π²/2. Circles near the poles are small. Rule: keep the sine.']],
()=>near(2*PI*2*S1(r=>r**3,0,1),PI),'4π · \\frac{1}{4} = π',[['f ρ^2 = ρ^3','The function ρ is multiplied by the #ρ^2# from dV.'],['∫_0^1 ρ^3 dρ = \\frac{1}{4}','The antiderivative of #ρ^3# is #ρ^4# over 4, taken at 1.'],['× 4π = π','The sine integral gives 2 and the full turn 2π, together 4π.']])],
help:[H('For a ball, angles give 4π and a half ball 2π. Then integrate f times ρ² in ρ.','\\t{ball, radius } 1',[['∫_0^1 ρ^2 dρ = \\frac{1}{3}','The radius integral of the #ρ^2# in dV.'],['4π · \\frac{1}{3} = \\frac{4π}{3}','The angles give 2 from φ and 2π from θ.']],'Whole ball of radius 2. Volume?','4π · \\frac{8}{3}',['#\\frac{32π}{3}#','#16π#','#8π#'],'4π · 2³/3 = 32π/3. The 16π is the surface area 4π · 2², an area, not a volume. The 8π is 2³π, missing the 4/3: the unit ball is 4π/3, not π. Rule: 4πr³/3.')]}],
test:[
{v:[
qq('hlimits','Limits','Tetrahedron #x + y + z <= 1#. With #dz dy dx#, y runs…',0,['#0 \\t{ to } 1 − x#','The floor triangle under the line y = 1 − x.'],[
['0 to 1','This is a square floor. At x = 1 the pole region has shrunk to y = 0. Rule: middle limits may use x.'],
['#0 \\t{ to } 1 − x − y#','y cannot be in its own limits. That expression bounds z. Rule: a limit uses only outer letters.'],
['#0 \\t{ to } x#','The floor triangle has x + y ≤ 1, not y ≤ x. At x = 0, y goes to 1. Rule: set z = 0 to get the floor.']],
()=>near(I3(one,0,1,0,x=>1-x,0,(x,y)=>1-x-y),1/6)),
qq('hlimits','Limits','Solid #x + 2y + z <= 4#, x, y, z ≥ 0. y runs…',2,['#0 \\t{ to } \\frac{4 − x}{2}#','On the floor z = 0, so x + 2y ≤ 4 gives y ≤ (4 − x)/2.'],[
['#0 \\t{ to } 4 − x#','The 2 before y was lost. At x = 0 the floor edge is at y = 2, not 4. Rule: solve x + 2y = 4 for y.'],
['0 to 2','That is the largest y, at x = 0. At x = 4 the range is empty. Rule: keep the x.'],
['#0 \\t{ to } \\frac{4 − x − z}{2}#','z is inner in dz dy dx, so it cannot appear in y. Rule: use z = 0 for the floor.']],
()=>near(I3(one,0,4,0,x=>(4-x)/2,0,(x,y)=>4-x-2*y),16/3))]},
{v:[
qq('hcyl','Volume element','In cylindrical coordinates #dV# is…',1,['#r dz dr dθ#','Polar cell #r dr dθ# times the height dz.'],[
['#dz dr dθ#','The factor r of the polar cell is missing. A unit cylinder would get 2π instead of π. Rule: floor area r dr dθ.'],
['#r^2 dz dr dθ#','One r too many: it has units of length to the fourth. A unit cylinder of height 1 would get 2π/3, not π. Rule: floor area r dr dθ, times dz.'],
['#ρ^2 sin φ dρ dφ dθ#','That is the spherical element. Cylindrical keeps z as it is. Rule: match element to coordinates.']],
()=>near(2*PI*S1(r=>r,0,1),PI)),
qq('hsph','Volume element','In spherical coordinates #dV# is…',3,['#ρ^2 sin φ dρ dφ dθ#','Sides dρ, ρ dφ, ρ sin φ dθ.'],[
['#ρ dρ dφ dθ#','A volume needs two lengths from angles: ρ dφ and ρ sin φ dθ. With only ρ the unit ball would get ½ · π · 2π = π², not 4π/3. Rule: ρ² sin φ.'],
['#ρ^2 dρ dφ dθ#','The sine is missing: circles near the pole are small. The ball would get volume 2π²r³/3. Rule: keep sin φ.'],
['#ρ^2 cos φ dρ dφ dθ#','The horizontal circle has radius ρ sin φ, since φ is from the z-axis. With cos, the ball integrates to 0. Rule: sin φ.']],
()=>near(2*PI*S1(f=>Math.sin(f),0,PI)*S1(r=>r*r,0,1),4*PI/3))]},
{v:[
qq('hs1','Weighted tetrahedron','Find #∭ 24x dV# over #x + y + z <= 1#, x, y, z ≥ 0.',2,['1','#∭ x dV = ∫_0^1 x \\frac{(1 − x)^2}{2} dx = \\frac{1}{24}#, times 24.'],[
['4','You used x = 1 everywhere: 24 · volume ⅙. On the solid x runs 0 to 1, average ¼. Rule: integrate f.'],
['12','You integrated over the whole cube: 24 · ½. The plane cuts most of it off. Rule: inner limits follow the face.'],
['2','You wrote the z and y part as (1 − x)², not (1 − x)²/2. The floor slice is a triangle. Rule: ∫(1 − x − y) dy = (1 − x)²/2.']],
()=>near(I3(x=>24*x,0,1,0,x=>1-x,0,(x,y)=>1-x-y),1)),
qq('hs3','Height in a half ball','Find #∭ z dV# over the upper half ball of radius 2.',0,['#4π#','#∫_0^2 z · π(4 − z^2) dz#.'],[
['#\\frac{16π}{3}#','That is the volume of the half ball. The integrand z is missing. Rule: integrate f.'],
['#8π#','You used slice area 4π at every height. At height z the slice has radius² = 4 − z². Rule: cross-section shrinks.'],
['#\\frac{32π}{3}#','That is the volume of the whole ball, with no z. Over the whole ball z would cancel to 0. Rule: keep the region and f.']],
()=>near(S1(z=>z*PI*(4-z*z),0,2),4*PI))]}]}
});
}
