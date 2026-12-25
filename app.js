/* Lesson engine. Screens are data (see docs/design.md); this file turns them into pages, checks answers and moves around. */
const $=s=>document.querySelector(s);
const store={get(k,d){try{return JSON.parse(localStorage.getItem('calc12-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('calc12-'+k,JSON.stringify(v))}catch{}}};

/* ---------- text: #maths#, [[concept]] or [[concept|label]], **bold** ---------- */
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
const m=s=>`<span class="m">${s}</span>`;
/* a maths string: older lessons hold ready HTML, newer ones the short form */
const mx=s=>m(/<\/?(i|sup|sub|span|b)\b[^<]*>|&\w+;/.test(s)?s:M(s));
/* also turns a bare e^x in plain text into a power, where # marks cannot be used (inside a sentence in quotes) */
const fmt=(s,k=0)=>String(s).replace(/#([^#]+)#|([\w)])\^(?:\{([^{}]+)\}|\(([^()]+)\)|([−-]?(?:[\w.]*\w|□)))|\b([A-Za-z]+)_(?:\{([^{}]+)\}|([A-Za-z0-9]+))/g,(_,q,b,u,v,w,sb,y,z)=>q?mx(q):sb?`${sb}<sub>${y||z}</sub>`:`${b}<sup>${u||v||w}</sup>`).replace(/\[\[(\w+)(?:\|([^\]]+))?\]\]( rule\b)?/g,(_,id,l,r='')=>{if(!CON[id])throw Error('no concept '+id);return (l?K(id,l):KN(id,k))+(/rule$/.test(l||CON[id].n[0])?'':r)}).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
const T=e=>`<span class="en" lang="en">${fmt(e)}</span>`; /* English only (2026-12-21); Korean data is ignored */
const tt=q=>Array.isArray(q)?T(...q):fmt(q);
const x='<i>x</i>',h='<i>h</i>',f='<i>f</i>',a='<i>a</i>';
const neg=n=>n<0?'−'+(-n):''+n;
const r2=(n,d=2)=>neg(+(+n).toFixed(d));
const word=e=>e;
const tx=(X,Y,t,o='')=>`<text x="${X}" y="${Y}" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)" ${o}>${t}</text>`;

/* ---------- pictures ---------- */
const COL={red:'var(--red)',blue:'var(--hill)',sky:'#62bfe0',yellow:'#ffd23e',ink:'var(--ink)',dim:'var(--dim)',green:'var(--ok)'};
let clip=0;
/* plot({x:[a,b],y:[c,d],h,xt,yt,items:[...]}); items: f, dot, seg, v, h, t, area, box (see docs/design.md) */
function plot({x:[a,b],y:[c,d],h=190,items=[],xt,yt,alt='Graph 그래프'}){
 const W=360,P=14,X=t=>P+(t-a)/(b-a)*(W-2*P),Y=v=>P+(d-v)/(d-c)*(h-2*P),col=q=>COL[q]||q||COL.red,id='cl'+clip++,n=v=>(+v).toFixed(1);
 const auto=(p,q)=>{const s=[1,2,5,10,20,50,100,200,500,1000].find(s=>(q-p)/s<=10)||(q-p)/5,o=[];for(let t=Math.ceil(p/s)*s;t<=q+1e-9;t+=s)if(Math.abs(t)>1e-9)o.push(+t.toFixed(6));return o};
 const ax=Math.min(Math.max(0,c),d),ay=Math.min(Math.max(0,a),b),lab=t=>Array.isArray(t)?t:[t,neg(t)];
 const path=(g,p,q)=>{let o='',up=1,last=null;const N=240,D=d-c;for(let i=0;i<=N;i++){const t=p+(q-p)*i/N,v=g(t),bad=!Number.isFinite(v)||v>d+D||v<c-D;if(bad){up=1;last=null;continue}if(last!==null&&Math.abs(v-last)>D*.8)up=1;o+=(up?'M':'L')+n(X(t))+' '+n(Y(v));up=0;last=v}return o};
 const draw={
  f:(g,k='red',p=a,q=b,dash)=>`<path d="${path(g,p,q)}" fill="none" stroke="${col(k)}" stroke-width="${dash?3:4.5}" stroke-linejoin="round" ${dash?'stroke-dasharray="6 5"':''}/>`,
  area:(g,p,q,k='sky')=>{let o=`M${n(X(p))} ${n(Y(0))}`;for(let i=0;i<=80;i++){const t=p+(q-p)*i/80;o+=`L${n(X(t))} ${n(Y(g(t)))}`}return `<path d="${o}L${n(X(q))} ${n(Y(0))}Z" fill="${col(k)}" opacity=".5"/>`},
  box:(p,q,r,s,k='yellow')=>`<rect x="${n(X(Math.min(p,r)))}" y="${n(Y(Math.max(q,s)))}" width="${n(Math.abs(X(r)-X(p)))}" height="${n(Math.abs(Y(s)-Y(q)))}" fill="${col(k)}" opacity=".5"/>`,
  seg:(p,q,r,s,k='ink',dash)=>`<path d="M${n(X(p))} ${n(Y(q))}L${n(X(r))} ${n(Y(s))}" stroke="${col(k)}" stroke-width="3" ${dash?'stroke-dasharray="6 5"':''}/>`,
  v:(t,k='ink')=>`<path d="M${n(X(t))} ${P}V${h-P}" stroke="${col(k)}" stroke-width="2.5" stroke-dasharray="6 5"/>`,
  h:(t,k='ink')=>`<path d="M${P} ${n(Y(t))}H${W-P}" stroke="${col(k)}" stroke-width="2.5" stroke-dasharray="6 5"/>`};
 const halo='paint-order="stroke" stroke="var(--soft)" stroke-width="5" stroke-linejoin="round"';
 const text=(px,py,s,k)=>{const w=[...String(s)].reduce((z,c)=>z+(c>'ᄀ'?14:8.4),0);return `<text x="${n(Math.min(W-4-w/2,Math.max(4+w/2,px)))}" y="${n(Math.min(h-5,Math.max(15,py)))}" text-anchor="middle" font-size="15" font-weight="700" fill="${col(k||'ink')}" ${halo}>${s}</text>`};
 const top={dot:(p,q,s,open)=>`<circle cx="${n(X(p))}" cy="${n(Y(q))}" r="7" fill="${open?'var(--soft)':'#ffd23e'}" stroke="${open?'var(--red)':'#14233f'}" stroke-width="3"/>`+(s?text(X(p),Y(q)<34?Y(q)+26:Y(q)-13,s):''),t:(p,q,s,k)=>text(X(p),Y(q)+5,s,k)};
 const tick=(xt||auto(a,b)).map(lab).map(([t,s])=>`<path d="M${n(X(t))} ${P}V${h-P}" stroke="var(--line)"/><text x="${n(X(t))}" y="${n(Math.min(h-3,Y(ax)+15))}" text-anchor="middle" font-size="12" fill="var(--dim)">${s}</text>`).join('')+(yt||auto(c,d)).map(lab).map(([t,s])=>`<path d="M${P} ${n(Y(t))}H${W-P}" stroke="var(--line)"/><text x="${n(X(ay)<24?X(ay)+5:X(ay)-5)}" y="${n(Y(t)+4)}" text-anchor="${X(ay)<24?'start':'end'}" font-size="12" fill="var(--dim)">${s}</text>`).join('');
 return `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${alt}"><defs><clipPath id="${id}"><rect width="${W}" height="${h}" rx="16"/></clipPath></defs><g clip-path="url(#${id})"><rect width="${W}" height="${h}" fill="var(--soft)"/>${tick}<path d="M${P} ${n(Y(ax))}H${W-P}M${n(X(ay))} ${P}V${h-P}" stroke="var(--ink)" stroke-width="1.8"/>${items.filter(q=>draw[q[0]]).map(q=>draw[q[0]](...q.slice(1))).join('')}${items.filter(q=>top[q[0]]).map(q=>top[q[0]](...q.slice(1))).join('')}</g></svg>`;
}
/* flow(['3','× 2','6','+ 1','7']): values in circles, functions in boxes */
const flow=(q,alt='Functions in a row 이어진 기계')=>{const n=q.length,w=360/n;return `<svg class="slim" viewBox="0 0 360 84" role="img" aria-label="${alt}"><path d="M${w/2} 42H${360-w/2}" stroke="var(--dim)" stroke-width="3"/>${q.map((s,i)=>{const X=w*(i+.5),r=Math.min(27,w/2-2),z=Math.min(18,(i%2?w-12:2*r-8)/(String(s).length*.56));return (i%2?`<rect x="${X-w/2+3}" y="16" width="${w-6}" height="52" rx="10" fill="var(--btn)"/>`:`<circle cx="${X}" cy="42" r="${r}" fill="#ffd23e" stroke="#14233f" stroke-width="3"/>`)+`<text x="${X}" y="${42+z*.35}" text-anchor="middle" font-size="${z}" font-weight="700" fill="${i%2?'#fff':'#14233f'}">${s}</text>`}).join('')}</svg>`};

/* ---------- lesson state ---------- */
let L=null,LV='easy',ID=['d',1],S={},SCR=[],Q={},HELP={},main,zOpen=null,RET=store.get('ret',null);
const SEC={idea:['Idea','개념'],steps:['Steps','예제'],drill:['Practice','연습'],mix:['Mixed','종합'],test:['Test','시험'],level:['Level','수준']};
const LVN={easy:['Easy','쉬움'],hard:['Detailed','']};
const key=(lv=LV)=>ID.join('')+'-'+lv;
const save=()=>{store.set('s-'+key(),S);if(L.hard)store.set('level',LV);store.set('ret',RET)};
const passed=(id,lv)=>store.get('pass-'+id+'-'+lv,0);
const at=()=>SCR.findIndex(s=>s.id===S.at);
const IDK=["I don't know",'모르겠어요'];

/* a question may hold several versions: a retry shows the next one, so it checks understanding, not memory */
const ask=k=>Q[k][(S.ver[k]||0)%Q[k].length];
const easyBtn=k=>`<button data-z="${k}:0">${T('Too hard? Easier one first','어려워요? 쉬운 예시 먼저')}</button>`;
const question=k=>{const q=ask(k),c=S.ans[k],v=S.open[k]??c,done=c!=null;
 return `${q.fig?q.fig():''}<div style="font-size:17px;font-weight:600">${T(q.en,q.ko)}</div><div class="opts qa">${q.o.map((o,i)=>`<button data-a="${i}" class="${done?(i===q.ok?'ok':i===c?'no':'')+(i===v?' see':''):''}"><span>${tt(o[0])}</span>${done&&i===q.ok?`<em>${T('Correct','정답')}</em>`:done&&i===c?`<em>${T('Your answer','내 답')}</em>`:''}</button>`).join('')}</div>${done?`<div class="say" aria-live="polite"><b>${v===q.ok?T('Why it is right','왜 맞을까'):v===3&&k[0]==='d'?T('Your tutor','선생님'):T('Why it is wrong','왜 틀릴까')}</b>${T(q.o[v][1],q.o[v][2])}${q.sol&&!q.steps?`<div style="margin-top:4px">${mx(q.sol)}</div>`:''}</div>${q.steps?`<button data-z="${k}:s">${T('See every step','풀이 과정 모두 보기')}</button>`:`<div class="dim">${T('Tap another option to see its reason.','다른 보기를 누르면 그 이유도 나와요.')}</div>`}`:HELP[k]?easyBtn(k):''}`};
const missed=p=>Object.keys(Q).filter(k=>k[0]===p&&S.ans[k]!==ask(k).ok);

/* walk: lines open one at a time; the viewed line shows what we do and why. [maths, en, ko] */
const walk=(k,list,first=1,extra='')=>{const n=S.open[k]??first,v=Math.min(S.open[k+'v']??n-1,n-1);
 return list.slice(0,n).map(([e,p,q],i)=>`<div class="ln ${i===v?'now':''} ${i===list.length-1?'end':''}"><button data-v="${k}:${i}">${mx(e)}</button>${i===v?`<b class="w">${T('Why?','왜 이렇게 할까요?')}</b><span class="t">${T(p,q)}</span>`:''}</div>`).join('')+(n<list.length?`${extra&&n?`<div class="two nl">${extra}`:''}<button data-more="${k}" data-from="${first}">${n?T('Show the next line','다음 줄 보기'):T('I tried. Show the first line','풀어 봤어요. 첫 줄 보기')}</button>${extra&&n?'</div>':''}`:'')};

/* side window. Easier example: 1 what it means, 2 step by step, 3 your turn. Closing returns to the same problem. */
function dlg(id){let d=document.getElementById(id);if(!d){d=document.createElement('dialog');d.id=id;d.className='dlg';d.setAttribute('aria-labelledby',id+'t');$('#app').append(d);d.addEventListener('click',e=>{if(e.target===d)d.close()})}return d}
/* 'the second', 'the last' in an explanation mean the order in the day file; say the place on the screen instead */
const nth=([e,k],ord)=>{const at=w=>ord.indexOf(/^(sec|mid|둘|두|가)/.test(w)?1:2);return [e.replace(/\b([Tt]he) (second|middle|third|last)(?= one\b| (?!term|part|piece|hour|rate|step|bracket|line|rule|factor|derivative)[a-z])/g,(_,t,w)=>t+' '+['first','second','third'][at(w)]),k.replace(/(둘째|두 번째|셋째|세 번째|가운데|마지막)[은는](?=[ ,])/g,(_,w)=>(/째$/.test(w)&&!/번/.test(w)?['첫째','둘째','셋째']:['첫 번째','두 번째','세 번째'])[at(w)]+'는')]};
function side_(z){
 const d=dlg('zd'),[k,l]=z.split(':');zOpen=z;let body,foot,title;
 const back=`<button class="go" data-z="x">${T('Back to my problem','내 문제로')}</button>`;
 if(l==='s'){const q=ask(k);title=T('Every step','풀이 과정');body=`${q.sol?`<div style="font-size:18px">${mx(q.sol)}</div>`:''}${walk('z'+k+'s'+(S.ver[k]||0),q.steps)}`;foot='<span></span>'+back}
 else{const E=HELP[k][+l],id='z'+k+l,t=S.open[id+'t']??0,c=S.open[id+'c'],O=E.ck.o,ord=O.map((_,i)=>(i+E.ck.q.length)%O.length);
  title=+l?T('Even easier','더 쉬운 예시'):T('An easier one','쉬운 예시');
  const tabs=`<div class="chips tb">${[['Meaning','무슨 뜻?'],['Steps','차근차근'],['Your turn','해 보기']].map((q,i)=>`<button data-t3="${id}:${i}" class="${i===t?'on':''}">${T(...q)}</button>`).join('')}</div>`;
  body=tabs+(t===0?`<div class="bigm">${mx(E.q)}</div>${E.fig?E.fig():''}<div class="say">${T(...E.say)}</div>`:t===1?`<div style="font-size:18px">${mx(E.q)}</div>${walk(id,E.steps)}`:`<div style="font-weight:600">${T(...E.ck.ask)}</div><div class="bigm">${mx(E.ck.q)}</div><div class="chips">${ord.map(i=>`<button data-ck="${id}:${i}" class="${c==null?'':i===0?'ok':i===c?'no':''}">${Array.isArray(O[i])?T(...O[i]):mx(O[i])}</button>`).join('')}</div>${c==null?'':`<div class="say"><b>${c===0?T('Right','맞아요'):T('Not yet. Look again','아직이에요. 다시 볼까요')}</b>${T(...nth(E.ck.why,ord))}</div>`}`);
  foot=t<2?`<button data-z="x">${T('Back to my problem','내 문제로')}</button><button class="go" data-t3="${id}:${t+1}">${t?T('Now you try','직접 해 보기'):T('Show me the steps','풀이 보기')}</button>`:(HELP[k][+l+1]?`<button data-z="${k}:${+l+1}">${T('Still hard? Easier','아직 어려워요')}</button>`:`<button data-t3="${id}:1">${T('See steps again','풀이 다시 보기')}</button>`)+back}
 d.innerHTML=`<div class="sheet"><h2 id="zdt">${title}</h2>${body}<div class="two">${foot}</div></div>`;
 if(!d.open)d.showModal();
 fit(d,()=>Math.max(d.scrollHeight-d.clientHeight,d.getBoundingClientRect().height-innerHeight+8));
}
/* every screen of one section; jump anywhere, then one tap to return */
const secs=()=>Object.keys(SEC).filter(s=>SCR.some(q=>q.sec===s));
function list_(p){
 const d=dlg('ld');if(!SEC[p])p=secs()[0];
 d.innerHTML=`<div class="sheet"><h2 id="ldt">${T('Go to','이동하기')}</h2><div class="chips tb">${secs().map(q=>`<button data-l="${q}" class="${q===p?'on':''}">${T(...SEC[q])}</button>`).join('')}</div><div class="go2">${SCR.filter(s=>s.sec===p).map(s=>`<button data-j="${s.id}" class="${s.id===S.at?'on':''}">${T(...s.t)}</button>`).join('')}</div><div class="three"><a class="btn" href="index.html">${T('Contents','전체 목차')}</a><button data-go="reset">${T('Start over','처음부터')}</button><button class="go" data-l="x">${T('Close','닫기')}</button></div></div>`;
 if(!d.open)d.showModal();
}

/* ---------- screens ---------- */
const live=(s,b)=>{const c=b.slide||b.pick,v=S['s_'+s.id]??c.v,r=b.live(v);
 return [`${r.fig||''}`,`${r.math?`<div class="bigm">${mx(r.math)}</div>`:''}${r.read?`<div class="read">${r.read.map(([e,k,n])=>`<span>${T(e,k)}<b>${n}</b></span>`).join('')}</div>`:''}${r.say?`<div class="say">${T(...r.say)}</div>`:''}`]};
const block=(b,s)=>{
 if(b.live){const [p,q]=live(s,b),v=S['s_'+s.id]??(b.slide||b.pick).v;return (b.pick?`<div class="chips">${b.pick.o.map(([n,l])=>`<button data-s="s_${s.id}:${n}" class="${n===v?'on':''}">${Array.isArray(l)?T(...l):mx(String(l))}</button>`).join('')}</div>`:'')+`<div class="lv">${p}</div>${b.slide?`<input type="range" id="s_${s.id}" min="${b.slide.min}" max="${b.slide.max}" step="${b.slide.step}" value="${v}" aria-label="${b.slide.t.join(' ')}">`:''}<div class="lv">${q}</div>`}
 if(b.html)return b.html();
 if(b.say)return `<div class="say">${b.head?`<b>${T(...b.head)}</b>`:''}${T(...b.say)}</div>`;
 if(b.p)return `<div>${T(...b.p)}</div>`;
 if(b.math)return `<div class="bigm">${mx(b.math)}</div>`;
 if(b.fig)return typeof b.fig==='function'?b.fig():b.fig;
 if(b.walk)return (b.q?`<div style="font-size:18px">${mx(b.q)}</div>`:'')+walk(s.id,b.walk);
 if(b.parts)return `<div class="parts">${b.parts.map(([q,e,k])=>`<div>${mx(q)}<span>${T(e,k)}</span></div>`).join('')}</div>`;
 if(b.uses)return `<b>${T('Where it is used','어디에 쓰일까')}</b><div class="parts use">${b.uses.map(([p,q,e,k])=>`<div><b>${T(p,q)}</b><span>${T(e,k)}</span></div>`).join('')}</div>`;
 if(b.vs)return `<div class="vs">${b.vs.map((v,i)=>`<div class="${i?'good':'bad'}"><b>${T(...v.t)}</b>${v.l.map(mx).join('')}</div>`).join('')}</div>`;
 if(b.table)return `<table>${b.table.map((r,i)=>`<tr>${r.map(c=>i?`<td>${tt(c)}</td>`:`<th>${tt(c)}</th>`).join('')}</tr>`).join('')}</table>`;
 if(b.map)return `<div class="map">${b.map.map(([id,e,k],i)=>`<div class="${i?'':'now'}">${K(id,T(...CON[id].n))}<span>${T(e,k)}</span></div>`).join('')}</div>`;
 throw Error('unknown block in '+s.id)};
const memo=({t,cards})=>{const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return `${d.getMonth()+1}/${d.getDate()}`};return `<h2>${T(...t)}</h2><div class="dim">${T('Say the meaning out loud, then flip.','뜻을 말해 본 뒤 카드를 뒤집으세요.')}</div><div class="two">${cards.map(([q,r],i)=>`<button class="card ${S.open['c'+i]?'f':''}" data-t="c${i}">${S.open['c'+i]?`<span>${tt(r)}</span>`:`<b style="font-size:18px">${tt(q)}</b>`}</button>`).join('')}</div><b>${T('Review days','다시 꺼내 볼 날')}</b><div class="dates">${[1,3,7,14].map(n=>`<span><b>${D(n)}</b>${T(n===1?'1 day later':n+' days later',n+'일 뒤')}</span>`).join('')}</div>`};
const teach=list=>`<h2>${T('Explain it to a friend','친구에게 설명하기')}</h2><div class="dim">${T('Answer out loud first. Then tap to compare.','먼저 소리 내어 답해요. 그다음 눌러서 비교해요.')}</div>${list.map(([e,k,p,q],i)=>`<div class="ln ${S.tq===i?'now':''}"><button data-s="tq:${S.tq===i?-1:i}"><b>${T(e,k)}</b></button>${S.tq===i?`<span class="t">${T(p,q)}</span>`:''}</div>`).join('')}`;
const lvCards=()=>`<div class="two lvs">${['easy','hard'].filter(l=>L[l]).map(l=>`<button data-lv="${l}" class="${l===LV?'on':''}" aria-pressed="${l===LV}"><b>${T(...LVN[l].map(q=>q+(passed(ID.join(''),l)?' ✓':'')))}</b>${l==='easy'?T('Beginner: from zero, with pictures'):T('Every reason, so you can explain it to others')}</button>`).join('')}</div>`;
const homeV=()=>{const i=dayInfo(...ID);return `<div class="ht"><div class="dim">${T(`${C[i.course].n[0]}, day ${i.n}, about ${L.min||40} minutes`,`${C[i.course].n[1]} ${i.n}일차, 약 ${L.min||40}분`)}</div><h1>${T(i.title[0],i.title[1])}</h1><b>${T('After this you can','끝나면 할 수 있어요')}</b><ol>${L[LV].goals.map(g=>`<li>${T(...g)}</li>`).join('')}</ol>${bookOf()?`<a class="bookc" href="${bookOf()}"><b>Textbook</b><span>Read today's pages in Chapter ${dayInfo(...ID).week}, then practise here.</span></a>`:''}${L.hard?lvCards():''}</div>`};
/* mastery gate: mixed problems and test together, one mistake allowed (docs/requirements.md) */
const gate=()=>{const bad=[...missed('m'),...missed('q')],all=Object.keys(Q).filter(k=>'mq'.includes(k[0])).length,miss=1;return {bad,all,ok:bad.length<=miss,need:all-miss}};
const endV=()=>{const {bad,all,ok,need}=gate(),id=ID.join(''),n=after(...ID),i=n&&dayInfo(...n),o=LV==='easy'?'hard':'easy',w=missed('d');if(ok)store.set('pass-'+key(),1);
 return `<h2>${ok?T(`Cleared: ${all-bad.length} / ${all}`,`통과: ${all-bad.length} / ${all}`):T(`Almost: ${all-bad.length} / ${all}`,`조금만 더: ${all-bad.length} / ${all}`)}</h2>${ok?'':`<div>${T(`${need} right answers clear the day. Review the idea, then try a new problem.`,`${need}개를 맞히면 통과예요. 개념을 다시 보고 새 문제로 확인해요.`)}</div>`}${bad.length?`<div class="fix">${bad.slice(0,3).map(k=>`<div><span>${T(...ask(k).skill)}</span><button data-j="${ask(k).see}">${T('Review','개념 보기')}</button><button data-r="${k}">${T('New try','새 문제')}</button></div>`).join('')}</div>`:''}${w.length?`<div class="dim">${T('Weak spots: '+w.map(k=>ask(k).skill[0]).join(', '),'약한 곳: '+w.map(k=>ask(k).skill[1]).join(', '))}</div>`:''}<b>${T('What next?','다음은?')}</b><div class="nx">${L[o]?`<button data-lv="${o}"><b>${T(...(o==='hard'?['Detailed version of today','']:['Easy version of today','오늘 내용 쉬운 버전']).map(q=>q+(passed(id,o)?' ✓':'')))}</b></button>`:''}${i?`<a class="btn ${ok?'go':''}" href="#${n.join('')}"><b>${n[0]!==ID[0]?T(`Next course: ${C[i.course].n[0]}`,`다음 과정: ${C[i.course].n[1]}`):T(`Next: day ${i.n}`,`다음: ${i.n}일차`)}</b>${T(i.title[0],i.title[1])}</a>`:''}</div>`};
/* a day whose lesson is not written yet */
const soon=lost=>{const i=dayInfo(...ID),p=before(...ID),n=after(...ID);
 $('#top').innerHTML=`<a class="btn" id="toc" href="index.html">Contents</a><span style="flex:1"></span>`;main.className='';
 main.innerHTML=`<h2>${T(`Day ${i.n}: ${i.title[0]}`,`${i.n}일차: ${i.title[1]}`)}</h2><div>${T(i.w[3],i.w[4])}</div><div class="say">${lost?T('The lesson did not load. Check the internet connection, then try again.','수업을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 해 보세요.'):T('This lesson is not written yet.','이 수업은 아직 만들지 않았어요.')}</div>${lost?`<button data-go="again">${T('Try again','다시 불러오기')}</button>`:''}`;
 $('#foot').innerHTML=(RET?`<button class="ret" data-go="ret">${T('Return','보던 곳')}</button>`:'')+(p?`<a class="btn" href="#${p.join('')}">${T('Day before','전날')}</a>`:'')+(n?`<a class="btn go" href="#${n.join('')}">${T('Day after','다음 날')}</a>`:'');};

/* ---------- building a lesson ---------- */
const pr=(o,i,of)=>()=>{const k='p'+(i+1),n=S.open[k]??0;return `<h2>${T(`Practice ${i+1} / ${of}`,`연습 ${i+1} / ${of}`)}</h2>${o.ask?`<div>${T(...o.ask)}</div>`:''}${o.fig?o.fig():''}<div style="font-size:19px">${mx(o.q)}</div>${n?'':`<div class="say"><b>${T('Think first','먼저 생각해 보기')}</b>${T(...o.hint)}</div>`}${walk(k,o.steps,0,o.help?`<button data-z="${k}:0">${T('Easier example','쉬운 예시')}</button>`:'')}${!n&&o.help?easyBtn(k):''}`};
function build(){
 const D=L[LV];Q={};HELP={};SCR=[{id:'home',t:['Start','처음'],v:homeV}];
 for(const sec of['idea','steps'])for(const s of D[sec]||[])SCR.push({...s,sec,v:()=>`${s.raw?'':`<h2>${T(...s.t)}</h2>`}${s.b.map(b=>block(b,s)).join('')}${s.easy&&L.easy?`<button data-easy="${s.easy}">${T('Easier explanation','쉬운 설명 보기')}</button>`:''}`});
 (D.drill||[]).forEach((o,i)=>{SCR.push({id:'p'+(i+1),sec:'drill',t:['Practice '+(i+1),'연습 '+(i+1)],v:pr(o,i,D.drill.length)});if(o.help)HELP['p'+(i+1)]=o.help});
 if(D.teach)SCR.push({id:'teach',sec:'drill',t:['Explain it to a friend','친구에게 설명하기'],v:()=>teach(D.teach)});
 if(D.memo)SCR.push({id:'memo',sec:'drill',t:['Memory cards','암기 카드'],v:()=>memo(D.memo)});
 for(const [sec,c,e,k] of[['mix','m','Mixed problem','종합 문제'],['test','q','Mini test','미니 시험'],['level','d','Level check','수준 체크']])(D[sec]||[]).forEach((o,i,all)=>{const id=c+(i+1);Q[id]=o.v;if(o.help)HELP[id]=o.help;SCR.push({id,sec,t:[`${e} ${i+1}`,`${k} ${i+1}`],v:()=>`<h2>${T(`${e} ${i+1} / ${all.length}`,`${k} ${i+1} / ${all.length}`)}</h2>${question(id)}`})});
 SCR.push({id:'end',t:['Result','결과'],v:endV});
}
/* if a screen is a little too tall for the phone, tighten spacing and type one notch at a time */
const fit=(el,over)=>{el.classList.remove('t1','t2');for(const c of['t1','t2']){if(over()<=1)return;el.classList.remove('t1');el.classList.add(c)}};
const fitMain=()=>fit(main,()=>main.scrollHeight-main.clientHeight);
/* a redraw removes the button that was pressed: give the keyboard its place back */
const keep=b=>{const n=[...b.attributes].find(q=>/^data-/.test(q.name)),g=b.closest('dialog')||$('#app');if(!n||document.activeElement!==b)return;queueMicrotask(()=>{if(b.isConnected)return;const o=document.querySelector('dialog[open]')||g,s=[...o.querySelectorAll(`[${n.name}]`)],e=o.isConnected&&(s.find(q=>q.getAttribute(n.name)===n.value&&!q.disabled)||(o===$('#app')?main:o.querySelector('button')));e?.focus({preventScroll:true})})};
/* the textbook chapter for this day, if it is written: book/w6.html#d26 */
const bookOf=()=>{const i=dayInfo(...ID),c=(ID[0]==='d'?'w':'u')+i.week;return typeof BOOKS!=='undefined'&&BOOKS.includes(c)?`book/${c}.html#${ID.join('')}`:''};
function draw(top){
 if(!L)return soon();
 let i=at();if(i<0){S.at='home';i=0}
 const s=SCR[i],k=s.id,wait=!!Q[k]&&S.ans[k]==null,home=k==='home',ss=secs(),mine=SCR.filter(q=>q.sec===s.sec);
 const bk=bookOf();
 $('#top').innerHTML=home||k==='end'?`<a class="btn" id="toc" href="index.html">Contents</a><span style="flex:1"></span>${bk?`<a class="btn" id="bk" href="${bk}" aria-label="Textbook page" title="Textbook"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5v14c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 5.5v14" stroke="currentColor" stroke-width="2"/></svg></a>`:''}<button id="sec" class="plain" data-l="${ss[0]}">${T('Go to ▾','이동 ▾')}</button>`
  :`<button id="sec" data-l="${s.sec}"><i>${ss.map(q=>{const g=SCR.filter(z=>z.sec===q),a=g.filter(z=>SCR.indexOf(z)<=i).length;return `<b><u style="width:${a/g.length*100}%"></u></b>`}).join('')}</i><span class="lbl">${T(`${SEC[s.sec][0]} ${mine.indexOf(s)+1}/${mine.length}`,`${SEC[s.sec][1]} ${mine.indexOf(s)+1}/${mine.length}`)} ▾</span></button>${L.hard?`<button id="lvl" class="${LV}" data-lv="${LV==='easy'?'hard':'easy'}">${T(...LVN[LV])}</button>`:''}${bk?`<a class="btn" id="bk" href="${bk}" aria-label="Textbook page" title="Textbook"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5v14c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 5.5v14" stroke="currentColor" stroke-width="2"/></svg></a>`:''}`;
 main.className=home?'home':'';main.innerHTML=s.v();
 const ret=RET&&(RET.id!==ID.join('')||RET.lv!==LV||RET.at!==k);
 $('#foot').innerHTML=(ret?`<button class="ret" data-go="ret">${T('Return','보던 곳')}</button>`:'')+(i?`<button data-go="back">${T('Back','이전')}</button>`:'')+(k==='end'?`<a class="btn go" href="index.html">${T('Contents','전체 목차')}</a>`:`<button class="go" data-go="next" ${wait?'disabled':''}>${home?T('Start','시작하기'):wait?T('Pick an answer','답을 골라 주세요'):T('Next','다음')}</button>`);
 fitMain();if(top)main.scrollTop=0;save();
}
const fresh=()=>({at:'home',ans:{},open:{},ver:{},tq:-1,...L.init});
/* S holds one level; each level keeps its own place */
function level(lv,go){
 LV=L[lv]?lv:'easy';build();S={...fresh(),...store.get('s-'+key(),{})};
 if(go)S.at=SCR.some(s=>s.id===go)?go:(SCR.find(s=>s.sec===go)||SCR[0]).id;
 draw(true);
}
const mark=()=>{RET??={id:ID.join(''),lv:LV,at:S.at}};
/* the place to return to is dropped only when the student has reached it again */
const reached=()=>{if(RET&&RET.id===ID.join('')&&RET.lv===LV&&at()>=SCR.findIndex(s=>s.id===RET.at))RET=null};
function jump(id){const n=SCR.findIndex(s=>s.id===id);if(n<0)return;if(n<at())mark();S.at=id;reached();draw(true)}

let want=null;
function LESSON(o){if(o.id!==ID.join(''))return;L=o;level(want.lv||store.get('level','easy'),want.go);
 /* drop the section from the address, so a reload keeps the place reached later */
 if(want.lv||want.go)try{history.replaceState(null,'','#'+o.id)}catch{}}
function route(){
 const q=/^#?([du])(\d+)(?:-(easy|hard))?(?:-(\w+))?$/.exec(location.hash||store.get('goto','')||'#'+store.get('last','d1'))||[0,'d','1'];store.set('goto','');
 ID=[q[1],Math.min(65,Math.max(1,+q[2]))];want={lv:q[3],go:q[4]};L=null;store.set('last',ID.join(''));
 try{sessionStorage.setItem('calc12-toc',JSON.stringify({c:q[1]==='d'?0:1,w:Math.floor((ID[1]-1)/5)}))}catch{}
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 if(!dayInfo(...ID).ready)return soon();
 const day=ID.join(''),s=document.createElement('script');s.src='days/'+day+'.js';s.onerror=()=>{if(!L&&day===ID.join(''))soon(true)};document.body.append(s);
}
/* links to another page also leave the target in storage, in case the viewer drops the # part */
document.addEventListener('click',e=>{const l=e.target.closest('a[href*="#"]');if(!l)return;const g=l.getAttribute('href'),t='#'+g.split('#')[1];if(l.dataset.ret!=null&&L){mark();save()}else if(g[0]==='#'||!L){RET=null;store.set('ret',null)}if(g[0]!=='#')store.set('goto',t);else if(location.hash===t){e.preventDefault();route()}});
function boot(){
 $('#app').className='both';$('#app').innerHTML='<div id="top"></div><main id="main"></main><footer id="foot"></footer>';main=$('#main');main.tabIndex=-1;
 addEventListener('hashchange',route);route();
 /* the window or the letters changed size: fit the open screen again */
 const refit=()=>{if(L)fitMain()};addEventListener('resize',refit);document.fonts?.addEventListener('loadingdone',refit);
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go==='ret'&&RET&&RET.id!==ID.join('')){const r=RET;RET=null;store.set('ret',null);location.hash=`${r.id}-${r.lv}-${r.at}`;return}
  if(d.go==='again')return route();
  if(!L)return;const k=S.at;keep(b);
  if(d.go){
   if(d.go==='next'||d.go==='back'){S.at=SCR[at()+(d.go==='next'?1:-1)].id;reached()}
   else if(d.go==='ret'){const r=RET;RET=null;save();return level(r.lv,r.at)}
   else if(d.go==='reset'){dlg('ld').close();RET=null;S=fresh()}
   return draw(true)}
  if(d.l){d.l==='x'?dlg('ld').close():list_(d.l);return}
  if(d.lv){save();if(RET&&RET.id===ID.join(''))RET=null;return level(d.lv,k==='home'||k==='end'?'home':undefined)}
  if(d.easy){mark();save();return level('easy',d.easy)}
  if(d.j){dlg('ld').close();return jump(d.j)}
  if(d.r){delete S.ans[d.r];delete S.open[d.r];S.ver[d.r]=(S.ver[d.r]||0)+1;return jump(d.r)}
  if(d.z){d.z==='x'?dlg('zd').close():side_(d.z);return}
  if(d.t3){const [q,i]=d.t3.split(':');S.open[q+'t']=+i;save();return side_(zOpen)}
  if(d.ck){const [q,i]=d.ck.split(':');S.open[q+'c']=+i;save();return side_(zOpen)}
  if(d.a!=null){if(S.ans[k]==null)S.ans[k]=+d.a;else S.open[k]=+d.a}
  else if(d.more){S.open[d.more]=(S.open[d.more]??+d.from)+1;delete S.open[d.more+'v']}
  else if(d.v){const [q,i]=d.v.split(':');S.open[q+'v']=+i}
  else if(d.s){const i=d.s.lastIndexOf(':');S[d.s.slice(0,i)]=+d.s.slice(i+1)}
  else if(d.n)S.n=Math.max(-9,Math.min(9,S.n+ +d.n));
  else if(d.t)S.open[d.t]=!S.open[d.t];
  else return;
  if(b.closest('#zd')){save();return side_(zOpen)}
  draw()});
 document.addEventListener('input',e=>{const r=e.target;if(r.type!=='range')return;S[r.id]=+r.value;const t=document.createElement('div');t.innerHTML=SCR[at()].v();
  const A=main.querySelectorAll('.lv'),B=t.querySelectorAll('.lv');if(A.length)A.forEach((o,i)=>o.replaceWith(B[i]));else for(const q of['svg','.read','.say']){const o=main.querySelector(q),n=t.querySelector(q);if(o&&n)o.replaceWith(n)}fitMain();save()});
}
