/* Textbook engine: maths, page turning, answers, fill-in, picture helpers. Each chapter adds its own pictures after this file. */
/* maths: same short form as the lesson engine (#…# there, <m> here) */
const UP=new Set('sin cos tan sec csc cot ln log lim arcsin arccos arctan max min'.split(' '));
/* a prime never starts a new line */
const PR='\u2060′';
function M(s){
 let i=0;
 const seq=end=>{let o='';while(i<s.length&&s[i]!==end)o+=tok();i++;return o};
 const arg=()=>{if(s[i]==='{'){i++;return seq('}')}return tok()};
 const sup=()=>{let o='';while(s[i]==='^'||s[i]==='_'){const t=s[i++]==='^'?'sup':'sub';o+=`<${t}>${arg()}</${t}>`}return o};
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
cbtn.onclick=()=>toc.classList.add('on');toc.onclick=e=>{const b=e.target.closest('[data-p]');if(b){toc.classList.remove('on');book.scrollTo({left:b.dataset.p*book.clientWidth})}else if(e.target===toc)toc.classList.remove('on')};
/* #p3 = page 3; #d26 or #u12 = first page of that lesson day (data-day on the page) */
const start=()=>{const h=location.hash.slice(1);let n=/^p\d+$/.test(h)?+h.slice(1)-1:P.findIndex(p=>(p.dataset.day||'').split(' ').includes(h));if(n<0)n=0;book.scrollTo({left:n*book.clientWidth});mark()};
addEventListener('load',start);addEventListener('hashchange',()=>{if(!/^p\d+$/.test(location.hash.slice(1)))start()});
addEventListener('resize',()=>book.scrollTo({left:cur()*book.clientWidth}));

/* tap to show an answer */
document.querySelectorAll('.reveal').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;b.classList.add('on');b.innerHTML=fmt(b.dataset.a)});
/* multiple choice: each option explains itself */
document.querySelectorAll('.mc').forEach(g=>{const fb=document.createElement('div');fb.className='fb';g.append(fb);
 g.querySelectorAll('button').forEach(b=>b.onclick=()=>{g.querySelectorAll('button').forEach(x=>x.classList.remove('r','w'));const r='r' in b.dataset;b.classList.add(r?'r':'w');fb.className='fb on '+(r?'r':'w');fb.innerHTML=(r?'<b>Right.</b> ':'<b>Not quite.</b> ')+fmt(r?b.dataset.r:b.dataset.w)})});
/* together: tap a tile, then a box */
{let pick=null;const tiles=[...document.querySelectorAll('.picks button')],blanks=[...document.querySelectorAll('.blank')];
 tiles.forEach(t=>t.onclick=()=>{if(t.classList.contains('used'))return;tiles.forEach(x=>x.style.outline='');pick=t;t.style.outline='2px solid var(--teal)'});
 blanks.forEach(b=>b.onclick=()=>{if(!pick||b.classList.contains('ok'))return;if(pick.textContent===b.dataset.k){b.textContent=pick.textContent;b.classList.add('ok');pick.classList.add('used');pick.style.outline='';pick=null;if(blanks.every(x=>x.classList.contains('ok')))tgOk.style.display='block'}else{b.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:220})}})}
/* pictures: S(id, svg) fills an <svg id>; gear() draws a gear; plot() draws a graph (returns X, Y, svg) */
const S=(id,h)=>{document.getElementById(id).innerHTML=h};
function gear(cx,cy,r,teeth,col,rot=0){const n=teeth*2,p=[];for(let k=0;k<n;k++){const a0=(k/n)*2*Math.PI+rot,a1=((k+1)/n)*2*Math.PI+rot,R=k%2?r:r+r*0.16;p.push(`${(cx+R*Math.cos(a0)).toFixed(1)},${(cy+R*Math.sin(a0)).toFixed(1)}`,`${(cx+R*Math.cos(a1)).toFixed(1)},${(cy+R*Math.sin(a1)).toFixed(1)}`)}
 return `<polygon points="${p.join(' ')}" fill="${col}" stroke="#1d2433" stroke-width="1.5" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${r*.3}" fill="#fff" stroke="#1d2433" stroke-width="1.5"/>`}
function plot(id,fn,x0,x1,y0,y1,extra=''){const W=360,H=+document.getElementById(id).viewBox.baseVal.height,X=x=>20+(x-x0)/(x1-x0)*(W-40),Y=y=>H-16-(y-y0)/(y1-y0)*(H-32);let d='';for(let k=0;k<=240;k++){const x=x0+(x1-x0)*k/240;d+=(k?'L':'M')+X(x).toFixed(1)+' '+Y(fn(x)).toFixed(1)}
 return {X,Y,svg:`<rect width="360" height="${H}" rx="14" fill="#f4f6f9"/><path d="M20 ${Y(0)}H340M${X(0)} 10V${H-10}" stroke="#9aa3b2" stroke-width="1.2"/><path d="${d}" fill="none" stroke="#2f7de1" stroke-width="3"/>`}}
