/* The top bar on every page: "Contents" (jump anywhere) and where you are. One <script src=".../menu.js"> is all a page needs.
   Titles come from toc.js, science/data.js and essay/data.js, read inside a hidden frame so their globals never meet the page's. */
(()=>{
const base=new URL('.',document.currentScript.src).href;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

const css=document.createElement('style');
css.textContent=`
:root{--gm-h:calc(44px + env(safe-area-inset-top,0px));--gm-bg:#fff;--gm-ink:#14233f;--gm-dim:#5b6576;--gm-line:#d8dee8;--gm-soft:#eef2f8;--gm-on:#ffd23e}
:root.gm-dark{--gm-bg:#0c1a33;--gm-ink:#eef5ff;--gm-dim:#a9bbd8;--gm-line:#2d4470;--gm-soft:#162a4f}
body>#app{height:100%!important}
#gm-bar,#gm-sheet,#gm-bar *,#gm-sheet *{box-sizing:border-box;margin:0;padding:0;font-family:Inter,system-ui,sans-serif;letter-spacing:0;text-transform:none}
#gm-bar{position:fixed;left:0;right:0;top:0;height:var(--gm-h);padding:env(safe-area-inset-top,0px) 8px 0;display:flex;align-items:center;gap:8px;background:var(--gm-bg);color:var(--gm-ink);box-shadow:0 1px 0 var(--gm-line);z-index:8;line-height:1.3}
#gm-bar button{flex:none;height:44px;min-height:44px;display:flex;align-items:center;gap:6px;padding:0 8px;border:0;border-radius:8px;background:none;color:inherit;font-size:14px;font-weight:800;cursor:pointer}
#gm-crumb{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px;font-weight:600;color:var(--gm-dim);text-align:right}
#gm-crumb i{font-style:normal}
/* lessons: their own top row shares the bar's line, so the screen keeps its height (no overflow on small phones) */
#gm-bar.gm-lesson #gm-open{width:40px;justify-content:center;padding:0}
#gm-bar.gm-lesson #gm-open span,#gm-bar.gm-lesson #gm-crumb i,#gm-bar.gm-lesson #gm-crumb span:first-child:not(:only-child){display:none}
#gm-bar.gm-lesson #gm-crumb{flex:0 0 52px;text-align:left;font-size:11px;line-height:1.25}
#gm-bar.gm-lesson #gm-crumb span{display:block;overflow:hidden;text-overflow:ellipsis}
#gm-bar.gm-lesson~#app>#top{position:fixed;top:env(safe-area-inset-top,0px);height:44px;left:max(112px,calc(50% - 264px));right:max(0px,calc(50% - 280px));padding:0 8px 0 0;gap:6px;z-index:9}
/* the step button never wraps letter by letter: one line, cut with … ; side buttons keep their size */
#gm-bar.gm-lesson~#app>#top>#sec{flex:0 1 auto;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#gm-bar.gm-lesson~#app>#top>#sec .lbl{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#gm-bar.gm-lesson~#app>#top>#lvl,#gm-bar.gm-lesson~#app>#top>#bk{flex:none}
#gm-bar.gm-lesson~#app>#top>#bk{width:44px}
/* narrow screens (small phone or zoomed text): drop the week/day words so the lesson row has room */
@media(max-width:359px){#gm-bar.gm-lesson #gm-crumb{display:none}#gm-bar.gm-lesson~#app>#top{left:52px}}
#gm-sheet{position:fixed;inset:0;width:min(560px,100%);max-width:100%;height:100%;max-height:100%;margin:0 auto;border:0;background:var(--gm-bg);color:var(--gm-ink);font-size:15px;line-height:1.35;text-align:left;overflow:hidden}
#gm-sheet[open]{display:flex;flex-direction:column}
#gm-sheet::backdrop{background:#0009}
#gm-head{flex:none;padding:env(safe-area-inset-top,0px) 12px 8px;border-bottom:1px solid var(--gm-line);display:grid;gap:6px}
#gm-head>div{display:flex;gap:6px;align-items:center}
#gm-sheet a,#gm-sheet button,#gm-sheet summary{color:inherit;text-decoration:none;cursor:pointer}
#gm-sheet .gm-q{display:flex;align-items:center;justify-content:center;min-height:44px;padding:0 12px;border:1.5px solid var(--gm-line);border-radius:10px;background:var(--gm-bg);font-size:14px;font-weight:700}
#gm-x{margin-left:auto!important;min-width:44px;font-size:24px!important}
#gm-find{width:100%;min-height:44px;padding:0 12px!important;border:1.5px solid var(--gm-line);border-radius:10px;background:var(--gm-soft);color:inherit;font-size:16px}
#gm-sheet #gm-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
#gm-tabs button{line-height:1.15;min-height:44px;padding:0 6px!important;border:1.5px solid var(--gm-line);border-radius:10px;background:var(--gm-bg);font-size:12px;font-weight:700}
#gm-tabs button[aria-selected=true]{background:var(--gm-ink);border-color:var(--gm-ink);color:var(--gm-bg)}
#gm-list{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:4px 12px calc(16px + env(safe-area-inset-bottom,0px))}
#gm-list summary{display:flex;align-items:center;gap:8px;min-height:44px;padding:4px 2px;font-weight:800;border-bottom:1px solid var(--gm-line);list-style:none}
#gm-list summary::-webkit-details-marker{display:none}
#gm-list summary::before{content:"▸";color:var(--gm-dim);width:12px}
#gm-list details[open]>summary::before{content:"▾"}
#gm-list summary.gm-cur{color:#d3261f}
:root.gm-dark #gm-list summary.gm-cur{color:#ffd23e}
.gm-row{display:flex;gap:6px;align-items:stretch;border-bottom:1px solid var(--gm-line);padding-left:14px}
.gm-row>.gm-t{flex:1;min-width:0;display:flex;gap:8px;align-items:center;min-height:44px;padding:4px 6px!important}
.gm-t i{flex:none;min-width:30px;font-style:normal;font-size:13px;font-weight:800;color:var(--gm-dim)}
.gm-t small,.gm-row small{margin-left:auto!important;flex:none;font-size:12px;color:var(--gm-dim)}
.gm-off{color:var(--gm-dim);opacity:.65}
.gm-row>.gm-b{flex:none;align-self:center;display:flex;align-items:center;min-height:44px;padding:0 8px!important;font-size:12px;font-weight:800;color:#0e7c75!important}
:root.gm-dark .gm-row>.gm-b{color:#63dcb3!important}
.gm-row.gm-cur{background:var(--gm-on);color:#14233f;border-radius:8px}
.gm-row.gm-cur *,:root.gm-dark .gm-row.gm-cur>.gm-b{color:#14233f!important}
#gm-bar :focus-visible,#gm-sheet :focus-visible{outline:3px solid #2f8fb8;outline-offset:-3px}
#gm-list p{padding:16px 2px;color:var(--gm-dim)}
/* textbook chapters: previous / next chapter links at the end of the last page */
.gm-chap{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 6px;font-family:Inter,system-ui,sans-serif}
.gm-chap a{flex:1 1 140px;min-width:0;min-height:44px;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:8px 12px;border:1.5px solid #c9d3e2;border-radius:10px;background:#fff;color:#14233f;text-decoration:none;font-size:14px;font-weight:800;line-height:1.25;overflow-wrap:anywhere}
.gm-chap a small{font-size:11.5px;font-weight:700;color:#5b6576;letter-spacing:.02em}
.gm-chap a.gm-nx{text-align:right;background:#fff7d6;border-color:#e8c440}`;
document.head.append(css);

const bar=document.createElement('nav');bar.id='gm-bar';bar.setAttribute('aria-label','Site');
bar.innerHTML='<button type="button" id="gm-open" aria-haspopup="dialog" aria-label="Contents: jump to any page">☰<span>Contents</span></button><span id="gm-crumb"></span>';
const D=document.createElement('dialog');D.id='gm-sheet';D.setAttribute('aria-label','Contents');
document.body.prepend(bar);document.body.append(D);
if(document.querySelector('#app>#foot'))bar.classList.add('gm-lesson');
/* push the page down by the bar's height, keeping the padding it already had */
document.body.style.paddingTop=`calc(${getComputedStyle(document.body).paddingTop} + var(--gm-h))`;
/* dark only where the page itself is dark (textbooks stay white) */
const theme=()=>{const c=getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g)||[];document.documentElement.classList.toggle('gm-dark',c.length>=3&&c[3]!=='0'&&+c[0]+ +c[1]+ +c[2]<300)};
theme();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',theme);

/* ---------- the whole site as courses > groups > rows ---------- */
const data=new Promise(done=>{
 const f=document.createElement('iframe');f.hidden=true;f.setAttribute('aria-hidden','true');f.tabIndex=-1;document.body.append(f);
 const files=['toc.js','science/data.js','essay/data.js'];let left=files.length;
 for(const src of files){const s=f.contentDocument.createElement('script');s.src=base+src;
  s.onload=s.onerror=()=>{if(--left)return;const get=n=>f.contentWindow.eval(`typeof ${n}==='undefined'?null:${n}`);done(build(get))};
  f.contentDocument.head.append(s)}
});
function build(get){
 const C=get('C')||[],BOOKS=get('BOOKS')||[],dayInfo=get('dayInfo'),SUBJ=get('SUBJ')||[],STAGE=get('STAGE'),OPEN=get('OPEN')||[],chapters=get('chapters'),SK=get('SK')||[],L=get('L')||{};
 const courses=C.map(c=>({key:c.id,name:c.n[0].replace(/ prep$/,''),groups:c.w.map((w,i)=>({key:String(i),name:`Week ${i+1}: ${w[0]}`,find:w[1],rows:[1,2,3,4,5].map(j=>{
  const n=i*5+j,d=dayInfo(c.id,n),ch=(c.id==='d'?'w':'u')+(i+1),id=c.id+n;
  return {id,no:n,title:d.title[0],find:`day ${n} ${d.title[1]}`,href:d.ready&&`lesson.html#${id}`,book:BOOKS.includes(ch)&&`book/${ch}.html#${id}`}})}))}));
 courses.push({key:'essay',name:'Essay',groups:[{key:'0',name:'Grade 12 essay lessons',rows:[...SK.filter(s=>s.g.includes(12)).map((s,i)=>({id:s.id,no:i+1,title:s.n,href:`essay/index.html#12-${s.id}`,note:L[s.id]?'':'key idea'})),{id:'check',no:'✓',title:'Check my essay',href:'essay/index.html#12-check'}]}]});
 for(const s of SUBJ)courses.push({key:s.id,name:s.n.replace(s.id==='sci'?/ refresher$/:/ 12$/,''),groups:chapters(s).map(t=>({key:t.k,name:t.nm||STAGE[t.k],find:t.sub,rows:t.list.map(q=>{
  const open=OPEN.includes(q.id);return {id:q.id,no:q.label,title:q.c[0],find:q.c[2].join(' '),href:open&&`book/${q.id}.html`,book:open&&`book/${q.id}.html`}})}))});
 return courses;
}

/* ---------- where am I ---------- */
const rel=()=>location.href.split(/[?#]/)[0].slice(base.length).replace(/(^|\/)$/,'$1index.html');
function here(courses){
 const path=rel(),hash=location.hash.slice(1),course=k=>courses.find(c=>c.key===k);
 const at=(tab,group,item,...crumb)=>({tab,group,item,crumb});
 const day=(k,n,...more)=>{const c=course(k),w=Math.floor((n-1)/5);return at(k,String(w),k+n,c.name,`Week ${w+1}`,...more)};
 let q;
 if(path==='lesson.html'){const id=typeof ID!=='undefined'&&ID?ID:(q=/^([du])(\d+)/.exec(hash))&&[q[1],+q[2]];if(id)return day(id[0],id[1],`Day ${id[1]}`)}
 else if(path.startsWith('essay/')){const id=hash.split('-')[1],r=course('essay').groups[0].rows.find(r=>r.id===id);return at('essay','0',r&&r.id,'Essay',r?r.title:'Grade 12')}
 else if(path.startsWith('science/')){const [s,k]=(hash||'phys').split('-'),c=course(s)||course('phys'),g=c.groups.find(g=>g.key===k)||c.groups.find(g=>g.key==='g');return at(c.key,g.key,null,c.name,g.name)}
 else if(path.startsWith('book/')){const id=path.slice(5,-5);
  if(q=/^([wu])(\d+)$/.exec(id)){const k=q[1]==='w'?'d':'u',g=+q[2]-1,d=/^[du](\d+)$/.exec(hash);return at(k,String(g),d&&hash,course(k).name,`Week ${g+1}`,d?`Day ${d[1]}`:'Textbook')}
  for(const c of courses)for(const g of c.groups){const r=g.rows.find(r=>r.id===id);if(r)return at(c.key,g.key,r.id,c.name,g.name,`${r.no} ${r.title}`)}}
 else if(path==='index.html'){let o={};try{o=JSON.parse(sessionStorage.getItem('calc12-toc'))||{}}catch{}
  const c=courses[o.c===1?1:0],w=o.w>=0&&o.w<13?o.w:null;return w===null?at(c.key,null,null,'Home',c.name):at(c.key,String(w),null,c.name,`Week ${w+1}`)}
 return at(courses[0].key,null,null,'Contents');
}
const crumb=()=>data.then(c=>{const t=here(c).crumb,el=bar.lastChild;el.innerHTML=t.map(p=>`<span>${esc(p)}</span>`).join('<i> › </i>');el.title=t.join(' › ')});
crumb();
/* a textbook chapter ends with links to the chapters before and after it, in the course's own order */
const chapLinks=courses=>{const id=(/^book\/([a-z0-9]+)\.html$/.exec(rel())||[])[1],last=[...document.querySelectorAll('#book>.pg')].pop();if(!id||!last||last.querySelector('.gm-chap'))return;
 for(const c of courses){const list=/^[du]$/.test(c.key)?c.groups.filter(g=>g.rows.some(r=>r.book)).map(g=>({id:(c.key==='d'?'w':'u')+(+g.key+1),title:g.name})):c.groups.flatMap(g=>g.rows.filter(r=>r.book).map(r=>({id:r.id,title:`${g.name} · ${r.title}`})));
  const i=list.findIndex(x=>x.id===id);if(i<0)continue;const p=list[i-1],n=list[i+1];if(!p&&!n)return;
  const a=(x,k,w)=>x?`<a class="${k}" href="${x.id}.html"><small>${w}</small>${esc(x.title)}</a>`:'';
  last.insertAdjacentHTML('beforeend',`<nav class="gm-chap" aria-label="Other chapters">${a(p,'gm-pv','‹ Previous chapter')}${a(n,'gm-nx','Next chapter ›')}</nav>`);return}};
data.then(chapLinks);
addEventListener('hashchange',()=>setTimeout(crumb));addEventListener('load',crumb);
/* some screens change place without changing the address (week list, next day) */
document.addEventListener('click',()=>setTimeout(crumb),true);

/* ---------- the sheet ---------- */
let courses,now,tab,leaving=false;
const link=h=>esc(base+h);
const row=r=>{const cur=r.id===now.item,label=`<i>${esc(r.no)}</i><span>${esc(r.title)}</span>`;
 return `<div class="gm-row${cur?' gm-cur':''}">${r.href?`<a class="gm-t" href="${link(r.href)}"${cur?' aria-current="page"':''}>${label}${r.note?`<small>${r.note}</small>`:''}</a>`:`<span class="gm-t gm-off">${label}<small>soon</small></span>`}${r.book?`<a class="gm-b" href="${link(r.book)}" aria-label="Textbook: ${esc(r.title)}">Textbook</a>`:''}</div>`};
const group=(c,g,rows,open,name=g.name)=>{const cur=c.key===now.tab&&g.key===now.group;return `<details${open?' open':''}><summary${cur?' class="gm-cur"':''}>${esc(name)}</summary>${rows.map(row).join('')}</details>`};
function list(){
 const words=D.querySelector('#gm-find').value.trim().toLowerCase().split(/\s+/).filter(Boolean),el=D.querySelector('#gm-list');
 D.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',!words.length&&b.dataset.tab===tab));
 if(words.length){const has=t=>words.every(w=>t.toLowerCase().includes(w));let out='';
  for(const c of courses)for(const g of c.groups){const rows=g.rows.filter(r=>has(`${c.name} ${g.name} ${g.find||''} ${r.no} ${r.title} ${r.find||''}`));if(rows.length)out+=group(c,g,rows,true,`${c.name} · ${g.name}`)}
  el.innerHTML=out||'<p>Nothing found.</p>';el.scrollTop=0;return}
 const c=courses.find(c=>c.key===tab),cur=c.key===now.tab&&c.groups.some(g=>g.key===now.group);
 el.innerHTML=c.groups.map((g,i)=>group(c,g,g.rows,cur?g.key===now.group:i===0)).join('');el.scrollTop=0;
}
/* bring the current place (or its group) into view */
const show=()=>{const el=D.querySelector('.gm-row.gm-cur')||D.querySelector('summary.gm-cur');if(el)el.scrollIntoView({block:'center'})};
async function open(){
 courses=await data;if(D.open)return;now=here(courses);tab=now.tab;theme();
 D.innerHTML=`<div id="gm-head"><div><a class="gm-q" href="${link('index.html')}">Home</a><a class="gm-q" href="${link('science/index.html')}">Science hub</a><button type="button" class="gm-q" id="gm-x" aria-label="Close contents">×</button></div><input id="gm-find" type="search" placeholder="Search titles" aria-label="Search titles" autocomplete="off"><div id="gm-tabs" role="tablist" aria-label="Course">${courses.map(c=>`<button type="button" role="tab" data-tab="${c.key}">${esc(c.name)}</button>`).join('')}</div></div><div id="gm-list"></div>`;
 D.querySelector('#gm-find').oninput=list;
 /* one history entry, so the phone's back gesture closes the sheet */
 history.pushState({gm:1},'');
 D.showModal();D.querySelector('#gm-x').focus({preventScroll:true});list();show();
}
bar.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('#gm-open'))open()});
D.addEventListener('close',()=>{if(leaving){leaving=false;return}if(history.state&&history.state.gm)history.back()});
addEventListener('popstate',()=>{if(D.open){leaving=true;D.close()}});
/* the pages' own click handlers never see clicks made in here */
D.addEventListener('input',e=>e.stopPropagation());
D.addEventListener('click',e=>{e.stopPropagation();
 if(e.target.closest('#gm-x'))return D.close();
 const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;D.querySelector('#gm-find').value='';list();return show()}
 const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
 e.preventDefault();const to=a.href,pushed=history.state&&history.state.gm;leaving=true;D.close();
 if(to===location.href){if(pushed)history.back();dispatchEvent(new HashChangeEvent('hashchange'))}
 else if(pushed)location.replace(to);else location.assign(to)});
})();
