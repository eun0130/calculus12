/* Textbook engine for book/<id>.html: maths, page turning, answers, fill-in, stars, picture helpers.
   Load order in a chapter: book.css in <head>; at the end of <body>: book.js, toon.js, then the chapter's own <script>
   (only its own pictures and simulations). Fonts: Inter, STIX Two Text, Bangers (see any chapter's <head>).

 PAGE
   <div id="book"> <section class="pg" ...> ... </section> ... </div>
   then the bar:  <nav id="bar"><button id="prev">‹</button><button id="cbtn">Contents</button><span id="pno"></span>
                  <button class="nx" id="next">Next ›</button></nav><div id="toc"><div><h3>Contents</h3><div id="tocl"></div></div></div>
   section attrs: data-t="title in Contents" (required) · data-day="d26 d27" lesson days, so lesson.html#d26 opens here
                  · data-ep="1" episode number, for the star counter
   section class: pg | pg explore | pg tool | pg review | pg review boss (colours the .strip header)
   links: #p5 = page 5; <a href="#p5"> turns to page 5 inside the book

 MATHS  <m>\frac{a}{b}</m>, <m>x^2</m>, <m>\sqrt{x}</m>, <m>\t{plain text}</m> ...; inside data-a / data-r / data-w write #maths#
        <span class="m eq">..</span> centred line · <div class="al"><span>left</span><span>= right</span></div> aligned steps

 COMIC  <div class="cm">panel</div> (.cm.thought dashed, .cm.cover chapter cover, .cm.clear chapter-clear panel)
        <span class="nar">caption</span> · <span class="sfx">BOOM!</span> (.sfx.s small)
        <div class="say j|d [big] [shout]" data-mood="wow"><div><b class="who">JUN</b>words</div></div>  face is added by toon.js
        <svg viewBox="0 0 80 80" data-who="j" data-mood="proud"></svg> a character anywhere
        cover: <div class="cm cover"><span class="six">6</span><span class="ep">CHAPTER 6</span><h1>Title</h1>..</div>
        <div class="cast"><div><svg data-who..></svg><span>..</span></div>..</div> · <div class="mapc"><div><b>01</b>title<em>p. 3</em></div></div>
        <div class="board"><h4>Rule</h4>..</div> chalkboard · <div class="thm"><h4>Theorem</h4><div>..</div></div>
        <div class="proof"><h4>Proof</h4><ol>..</ol><div class="qed">∎</div></div>
        <span class="no">wrong idea</span> red ✗ · <span class="yes">right idea</span> green ✓

 TEXTBOOK  <div class="strip"><div class="n">01</div><div><small>Episode 1 <span class="stars" data-ep="1"></span></small><h1>..</h1></div></div>
        .goal (<b>Learning<br>goal</b><div>..</div>) · p.lead · .think (with .tag) · .side (.side.tip) · .box (h4 + div) · .see
        .ready (.from, h4, .part) warm-up · .warn (h4) · .further (.tag) · .sum (h4) · .hl highlight · .tbl table (.tbl.tblx maths table)
        a.les lesson link: <a class="les" href="../lesson.html#d26"><b>Lesson</b>..</a>
        example: <div class="ex"><h4><span>Example 1</span>task <em class="on">on-ramp</em></h4><div class="sol"><b>Solution</b>..
                 <span class="why">reason</span>..<div class="ans">answer</div></div></div>   (em, em.on, em.tr = level badges)
        problem: <div class="prob"><div class="goalmini">..</div><h4><span class="lvl" style="background:..">Standard</span>task</h4>
                 <div class="parts"><div class="part">(a) .. <button class="reveal" data-a="answer #maths#">Show answer</button></div></div></div>
        choice:  <div class="mc"><button data-r="why right">..</button><button data-w="why wrong. Rule: ..">..</button></div>
                 (exactly one data-r; every data-w ends with a "Rule:" sentence; the feedback shows a face)
        fill-in: <div class="together"><div class="tag">Together</div> .. <span class="blank" data-k="18x + 6"></span> ..
                 <div class="picks"><button>18x + 6</button>..</div><p class="done">shown when every blank here is full</p></div>
                 optional data-h="hint #maths#" on a .blank: shown when a wrong tile is put there. book.js adds a "How to play" line and a hint line.
        boss:    on the "pg review boss" page: <div class="hp" [data-hits="5"]>BOSS HP <i></i></div>
                 each answer opened or choice got right on that page takes 1/data-hits off (default: 1/number of questions there)
        stars:   <span class="stars" data-ep="1"></span> shows "★ got / all" for that episode; <span class="startotal">0</span> all stars
        sim:     <section class="pg tool">: <svg class="fig" id=..>, <label>name <span id=..></span></label><input type="range" ..>,
                 <div class="read"><div>name<b id=..>value</b></div>..</div>; the chapter script redraws on input
        picture: <svg class="fig" viewBox="0 0 360 H" id="name"></svg> + <div class="cap">caption</div>; fill it with S('name', svg)

 HELPERS (all return SVG text unless noted)
   S(id, svg)                          put svg into <svg id>
   label(x, y, text, o)                text; o = {s:12 size, w:800 weight, c:INK fill ('' = none), a:'middle' anchor ('' = start),
                                       halo:false white outline, x:'' extra attributes}; a string o = extra attributes only
   stroke(d, c=INK, w=2, x='')         path outline, round ends
   arrow(x1, y1, x2, y2, c=INK, w=2.5) line with an open arrow head at (x2, y2)
   bg(h, c='#f4f6f9', r=12)            rounded background, 360 wide
   AR                                  <defs> with marker id "ar": use marker-end="url(#ar)"
   plot(id, fn, x0, x1, y0, y1)        graph of fn in <svg id>: returns {X, Y, svg}; X(x), Y(y) map to pixels
   plotTicks(p, H, xs, ys)             tick marks on a plot p; xs, ys = [[value, 'label'], ..]
   plotDot(p, x, y, c)  plotSeg(p, x1, y1, x2, y2, c, w, dash)   point and segment in plot units
   gear(cx, cy, n, p, col, rot=0)      gear with n teeth of pitch p; gearRadius(n, p); gearMesh(n1, rot1, n2) = rotation of the next gear
   go(n)  cur()  P                     turn to page n (0-based); current page; all pages
   toon(who, mood)  toonAt(who, mood, x, y, k)  toonFeedback   see toon.js
*/
/* maths: same short form as the lesson engine (#…# there, <m> here) */
const UP=new Set('sin cos tan sec csc cot ln log lim arcsin arccos arctan max min'.split(' '));
/* a prime never starts a new line */
const PR='\u2060′';
function M(s){
 let i=0;
 const seq=end=>{let o='';while(i<s.length&&s[i]!==end)o+=tok();i++;return o};
 const arg=()=>{if(s[i]==='{'){i++;return seq('}')}return tok()};
 const sup=()=>{let o='';while(s[i]==='^'||s[i]==='_'){const t=s[i++]==='^'?'sup':'sub';o+=`<${t}>${arg()}</${t}>`}return o};
 /* sum and integral signs: limits stacked (sum: over and under; integral: one above the other, right of the sign) */
 const big=c=>{let lo,hi;while(s[i]==='^'||s[i]==='_'){if(s[i++]==='^')hi=arg();else lo=arg()}
  const u=hi===undefined?'':`<sup>${hi}</sup>`,d=lo===undefined?'':`<sub>${lo}</sub>`;
  if(c==='∫')return u&&d?`<m-op class="int"><m-s>∫</m-s><m-l>${u}${d}</m-l></m-op>`:c+d+u;
  return u||d?`<m-op>${u||'<sup></sup>'}<m-s>${c}</m-s>${d||'<sub></sub>'}</m-op>`:c};
 function tok(){
  const r=s.slice(i);let q;
  if(q=/^\\([a-z]+)/.exec(r)){i+=q[0].length;
   if(q[1]==='frac'){const a=arg(),b=arg();return `<span class="fr"><span>${a}</span><span>${b}</span></span>`}
   if(q[1]==='sqrt')return `<span class="rt">√<span>${arg()}</span></span>`;
   if(q[1]==='root'){const n=arg();return `<span class="rt"><sup>${n}</sup>√<span>${arg()}</span></span>`}
   if(q[1]==='lim'){if(s[i]==='_'){i++;return `<span class="fr lim"><span>lim</span><span>${arg()}</span></span> `}return 'lim'}
   if(q[1]==='t'){i++;const e=s.indexOf('}',i),o=s.slice(i,e);i=e+1;return `<span class="up">${o}</span>`}
   throw Error('unknown \\'+q[1]+' in '+s)}
  if(s[i]==='^'||s[i]==='_')return sup();
  if(q=/^[a-zA-Z]+/.exec(r)){i+=q[0].length;return UP.has(q[0])?q[0]:[...q[0]].map(c=>`<i>${c}</i>`).join('')}
  if(q=/^(<=|>=|!=|->)/.exec(r)){i+=2;return {'<=':'≤','>=':'≥','!=':'≠','->':'→'}[q[0]]}
  if(q=/^\d+(\.\d+)?/.exec(r)){i+=q[0].length;return q[0]}
  if('∑Σ∫'.includes(s[i]))return big(s[i++]);
  const c=s[i++];return c==='{'?seq('}'):({'-':'−',"'":PR,'′':PR,'<':'&lt;','>':'&gt;','θ':'<i>θ</i>'})[c]??c;
 }
 return seq(null);
}
const fmt=t=>t.replace(/#([^#]+)#/g,(_,q)=>`<span class="m">${M(q)}</span>`);
document.querySelectorAll('m').forEach(e=>e.outerHTML=`<span class="m">${M(e.textContent)}</span>`);
document.querySelectorAll('.m.eq,.eq .m').forEach(e=>{if(!e.querySelector('i,sup,.fr'))e.innerHTML=M(e.textContent)});

/* pages */
const book=document.getElementById('book'),P=[...document.querySelectorAll('.pg')],cur=()=>Math.round(book.scrollLeft/book.clientWidth);
const go=n=>{n=Math.max(0,Math.min(P.length-1,n));book.scrollTo({left:n*book.clientWidth,behavior:'smooth'})};
const mark=()=>{const n=cur();pno.textContent=`p. ${n+1} / ${P.length}`;prev.disabled=n===0;next.textContent=n===P.length-1?'Done':'Next ›';history.replaceState(null,'','#p'+(n+1))};
book.addEventListener('scroll',()=>{clearTimeout(book.t);book.t=setTimeout(mark,80)});
prev.onclick=()=>go(cur()-1);next.onclick=()=>go(cur()+1);
tocl.innerHTML=P.map((p,i)=>`<button data-p="${i}"><span>${i+1}</span>${p.dataset.t}<em>p. ${i+1}</em></button>`).join('');
/* the top bar already has the site's "Contents"; this one lists the pages of this chapter only */
cbtn.textContent='Pages';cbtn.setAttribute('aria-label','Pages in this chapter');{const h=toc.querySelector('h3');if(h)h.textContent='Pages in this chapter'}
cbtn.onclick=()=>toc.classList.add('on');toc.onclick=e=>{const b=e.target.closest('[data-p]');if(b){toc.classList.remove('on');book.scrollTo({left:b.dataset.p*book.clientWidth})}else if(e.target===toc)toc.classList.remove('on')};
/* #p3 = page 3; #d26 or #u12 = first page of that lesson day (data-day on the page) */
const start=()=>{const h=location.hash.slice(1);let n=/^p\d+$/.test(h)?+h.slice(1)-1:P.findIndex(p=>(p.dataset.day||'').split(' ').includes(h));if(n<0)n=0;book.scrollTo({left:n*book.clientWidth});mark()};
/* a problem part: keep its question text (with inline maths) as one block before the answer button */
document.querySelectorAll('.part').forEach(e=>{const n=[...e.childNodes].filter(x=>x.nodeName!=='BUTTON'&&!(x.nodeType===3&&!x.textContent.trim()));if(n.length>1||n.some(x=>x.nodeType===3)){const s=document.createElement('span');s.className='pq';s.append(...n);e.prepend(s)}});
addEventListener('load',start);addEventListener('hashchange',()=>{if(!/^p\d+$/.test(location.hash.slice(1)))start()});
addEventListener('resize',()=>book.scrollTo({left:cur()*book.clientWidth}));

/* tap to show an answer */
document.querySelectorAll('.reveal').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;b.classList.add('on');b.innerHTML=fmt(b.dataset.a)});
/* multiple choice: each option explains itself */
document.querySelectorAll('.mc').forEach(g=>{const fb=document.createElement('div');fb.className='fb';g.append(fb);
 g.querySelectorAll('button').forEach(b=>b.onclick=()=>{g.querySelectorAll('button').forEach(x=>x.classList.remove('r','w'));const r='r' in b.dataset;b.classList.add(r?'r':'w');fb.className='fb on '+(r?'r':'w');fb.innerHTML=(r?'<b>Right.</b> ':'<b>Not quite.</b> ')+fmt(r?b.dataset.r:b.dataset.w)})});
/* together: tap a tile, then a box. Each box has its own tiles. A filled box can be tapped again to take the tile back.
   A wrong box says why (data-h on the .blank, else a general hint). A "How to" line is added at the top of every box. */
document.querySelectorAll('.together').forEach(t=>{let pick=null;const tiles=[...t.querySelectorAll('.picks button')],blanks=[...t.querySelectorAll('.blank')],d=t.querySelector('.done');
 const how=document.createElement('p');how.className='how';how.innerHTML='<b>How to play:</b> each empty box is one step. Tap a tile at the bottom, then tap the box it fits. Wrong box? You get a hint. Tap a filled box to take its tile back.';
 const tag=t.querySelector('.tag'),first=tag&&tag.nextElementSibling;first&&first.tagName==='P'?first.after(how):tag?tag.after(how):t.prepend(how);
 const msg=document.createElement('p');msg.className='hint';(t.querySelector('.picks')||t).after(msg);
 const say=(h,ok)=>{msg.className='hint on'+(ok?' ok':'');msg.innerHTML=h};
 const check=()=>{if(d)d.style.display=blanks.every(x=>x.classList.contains('ok'))?'block':'none'};
 tiles.forEach(x=>x.onclick=()=>{if(x.classList.contains('used'))return;tiles.forEach(y=>y.classList.remove('sel'));pick=x;x.classList.add('sel');say('Now tap the box where <b>'+x.textContent+'</b> belongs.',1)});
 blanks.forEach(b=>b.onclick=()=>{
  if(b.classList.contains('ok')){const back=tiles.find(y=>y.classList.contains('used')&&y.textContent===b.textContent);if(back)back.classList.remove('used');b.textContent='';b.classList.remove('ok');check();say('Tile taken back. Pick again.',1);return}
  if(!pick){say('First tap a tile at the bottom.');return}
  if(pick.textContent===b.dataset.k){b.textContent=pick.textContent;b.classList.add('ok');pick.classList.add('used');pick.classList.remove('sel');pick=null;check();say(blanks.every(x=>x.classList.contains('ok'))?'All boxes done!':'Right! Next box.',1)}
  else{b.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:220});say('<b>'+pick.textContent+'</b> does not fit here. '+(b.dataset.h?fmt(b.dataset.h):'Read this step again, work it out on paper, then try another tile.'))}})});
/* links #pN inside the book turn to page N */
document.querySelectorAll('a[href^="#p"]').forEach(a=>a.onclick=e=>{e.preventDefault();go(+a.getAttribute('href').slice(2)-1)});
/* stars: one for each answer opened or choice got right, per episode (data-ep); boss HP; nothing is stored */
{const ep=e=>(e.closest('.pg')||{dataset:{}}).dataset.ep,tot={},got={},boss=document.querySelector('.boss'),hp=document.querySelector('.hp');let all=0,hit=0;
 const max=+(hp&&hp.dataset.hits)||(boss?boss.querySelectorAll('.reveal,.mc').length:0)||1;
 const show=()=>{document.querySelectorAll('.stars').forEach(s=>s.textContent=`★ ${got[s.dataset.ep]||0} / ${tot[s.dataset.ep]||0}`);document.querySelectorAll('.startotal').forEach(s=>s.textContent=all);if(hp)hp.querySelector('i').style.setProperty('--hp',(100-100/max*hit)+'%')};
 const win=el=>{if(el.dataset.won)return;el.dataset.won=1;const e=ep(el);if(e)got[e]=(got[e]||0)+1;all++;if(boss&&boss.contains(el))hit=Math.min(max,hit+1);show()};
 document.querySelectorAll('.reveal').forEach(b=>{const e=ep(b);if(e)tot[e]=(tot[e]||0)+1;b.addEventListener('click',()=>win(b))});
 document.querySelectorAll('.mc').forEach(g=>{const e=ep(g);if(e)tot[e]=(tot[e]||0)+1;g.querySelectorAll('[data-r]').forEach(b=>b.addEventListener('click',()=>win(g)))});
 show()}

/* picture helpers (see the list at the top) */
const INK='#1d2433';
const S=(id,h)=>{document.getElementById(id).innerHTML=h};
function label(x,y,t,o={}){if(typeof o==='string')o={x:o,c:'',a:''};const c=o.c??INK,a=o.a??'middle';
 return `<text x="${x}" y="${y}" font-size="${o.s??12}" font-weight="${o.w??800}"${c?` fill="${c}"`:''}${a?` text-anchor="${a}"`:''}${o.halo?' stroke="#fff" stroke-width="3" paint-order="stroke"':''}${o.x?' '+o.x:''}>${t}</text>`}
const stroke=(d,c=INK,w=2,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const arrow=(x1,y1,x2,y2,c=INK,w=2.5)=>{const a=Math.atan2(y2-y1,x2-x1),p=d=>`${(x2-9*Math.cos(a+d)).toFixed(1)} ${(y2-9*Math.sin(a+d)).toFixed(1)}`;return stroke(`M${x1} ${y1}L${x2} ${y2}M${p(.5)}L${x2} ${y2}L${p(-.5)}`,c,w)};
const bg=(h,c='#f4f6f9',r=12)=>`<rect width="360" height="${h}" rx="${r}" fill="${c}"/>`;
const AR=`<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1d2433"/></marker></defs>`;
function plot(id,fn,x0,x1,y0,y1,extra=''){const W=360,H=+document.getElementById(id).viewBox.baseVal.height,X=x=>20+(x-x0)/(x1-x0)*(W-40),Y=y=>H-16-(y-y0)/(y1-y0)*(H-32);let d='';for(let k=0;k<=240;k++){const x=x0+(x1-x0)*k/240;d+=(k?'L':'M')+X(x).toFixed(1)+' '+Y(fn(x)).toFixed(1)}
 return {X,Y,svg:`<rect width="360" height="${H}" rx="14" fill="#f4f6f9"/><path d="M20 ${Y(0)}H340M${X(0)} 10V${H-10}" stroke="#9aa3b2" stroke-width="1.2"/><path d="${d}" fill="none" stroke="#2f7de1" stroke-width="3"/>`}}
/* tick marks and labels on a plot(): xs, ys are [value, label] */
function plotTicks(p,H,xs,ys){const y0=Math.min(Math.max(p.Y(0),10),H-12),x0=Math.min(Math.max(p.X(0),20),340);let s='<g font-size="11" font-weight="700" fill="#5b6576">';
 xs.forEach(([v,l])=>{s+=`<path d="M${p.X(v)} ${y0-4}v8" stroke="#5b6576" stroke-width="1.5"/><text x="${p.X(v)}" y="${y0+15}" text-anchor="middle">${l}</text>`});
 ys.forEach(([v,l])=>{s+=`<path d="M${x0-4} ${p.Y(v)}h8" stroke="#5b6576" stroke-width="1.5"/><text x="${x0-7}" y="${p.Y(v)+4}" text-anchor="end">${l}</text>`});return s+'</g>'}
const plotDot=(p,x,y,c='#ef5f6b')=>`<circle cx="${p.X(x)}" cy="${p.Y(y)}" r="5" fill="${c}" stroke="#1d2433" stroke-width="1.2"/>`;
const plotSeg=(p,x1,y1,x2,y2,c='#ef5f6b',w=2.5,d='')=>`<path d="M${p.X(x1)} ${p.Y(y1)}L${p.X(x2)} ${p.Y(y2)}" stroke="${c}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''}/>`;
/* a gear with n teeth of pitch p (arc length per tooth); teeth of every gear have the same size, so they mesh */
function gear(cx,cy,n,p,col,rot=0){const r=n*p/(2*Math.PI),h=p*.5,T=2*Math.PI/n,P=[];
 for(let k=0;k<n;k++){const c=rot+k*T,pt=(R,a)=>`${(cx+R*Math.cos(a)).toFixed(1)},${(cy+R*Math.sin(a)).toFixed(1)}`;P.push(pt(r-h/2,c-.27*T),pt(r+h/2,c-.15*T),pt(r+h/2,c+.15*T),pt(r-h/2,c+.27*T))}
 return `<polygon points="${P.join(' ')}" fill="${col}" stroke="#1d2433" stroke-width="1.5" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${Math.max(2.5,r*.28).toFixed(1)}" fill="#fff" stroke="#1d2433" stroke-width="1.5"/>`}
const gearRadius=(n,p)=>n*p/(2*Math.PI);
/* rotation for gear 2 (n2 teeth) to the right of gear 1 (n1 teeth, rotation r1): a gap faces each tooth */
const gearMesh=(n1,r1,n2)=>{const T1=2*Math.PI/n1,T2=2*Math.PI/n2;let f=((-r1)/T1)%1;if(f<0)f+=1;return Math.PI-(f+.5)*T2};
/* the site-wide Contents bar */
{const s=document.createElement('script');s.src=new URL('../menu.js',document.currentScript.src);document.body.append(s)}
