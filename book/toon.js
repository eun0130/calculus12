/* The cast, shared by every textbook (book/*.html) and the science home page.
   toon(who, mood) returns SVG for an 80x80 viewBox.
   who: j = Jun (student), d = Professor Delta (a cat shaped like a Delta).
   mood: happy, think, confused, wow, point, sad, proud, laugh, facepalm, cheer (anything else: plain face).
   toonAt(who, mood, x, y, k=1) places one inside a bigger picture (top-left at x,y, scaled by k).
   On a book page this file also fills, by itself:
   - every .say row (class j or d, data-mood) with the speaker's face, put first in the row
   - every <svg data-who data-mood> with that character
   - the feedback of every .mc choice with a face: toonFeedback.right / .wrong = [who, mood]
     (default Jun proud / Delta point; a chapter may change them before anyone taps) */
function toon_face(mood,cx,cy,ink){
 const arc=`<path d="M${cx-10} ${cy-2}q4-5 8 0M${cx+2} ${cy-2}q4-5 8 0" stroke="${ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
 const eyes={happy:arc,proud:arc,cheer:arc,
  wow:`<circle cx="${cx-6}" cy="${cy-2}" r="4.5" fill="#fff" stroke="${ink}" stroke-width="2"/><circle cx="${cx+6}" cy="${cy-2}" r="4.5" fill="#fff" stroke="${ink}" stroke-width="2"/><circle cx="${cx-6}" cy="${cy-2}" r="2" fill="${ink}"/><circle cx="${cx+6}" cy="${cy-2}" r="2" fill="${ink}"/>`,
  sad:`<path d="M${cx-10} ${cy-4}l7 2M${cx+10} ${cy-4}l-7 2" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${cx-6}" cy="${cy}" r="2" fill="${ink}"/><circle cx="${cx+6}" cy="${cy}" r="2" fill="${ink}"/>`,
  laugh:`<path d="M${cx-10} ${cy-5}l6 3-6 3M${cx+10} ${cy-5}l-6 3 6 3" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  facepalm:''}[mood]??`<circle cx="${cx-6}" cy="${cy-2}" r="2.6" fill="${ink}"/><circle cx="${cx+6}" cy="${cy-2}" r="2.6" fill="${ink}"/>`;
 const open=`<path d="M${cx-8} ${cy+6}h16q0 10-8 10q-8 0-8-10z" fill="${ink}"/><path d="M${cx-4} ${cy+13}q4-4 8 0" fill="#ef5f6b"/>`;
 const mouth={happy:`<path d="M${cx-7} ${cy+7}q7 8 14 0" stroke="${ink}" stroke-width="2.5" fill="#fff" stroke-linecap="round"/>`,wow:`<ellipse cx="${cx}" cy="${cy+9}" rx="4" ry="5" fill="${ink}"/>`,
  confused:`<path d="M${cx-6} ${cy+9}q3-3 6 0t6 0" stroke="${ink}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`,sad:`<path d="M${cx-6} ${cy+11}q6-6 12 0" stroke="${ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  think:`<path d="M${cx-4} ${cy+9}h8" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>`,point:`<path d="M${cx-6} ${cy+7}q6 6 12 0" stroke="${ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  proud:`<path d="M${cx-9} ${cy+6}q9 9 18-2" stroke="${ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,laugh:open,cheer:open,
  facepalm:`<path d="M${cx-5} ${cy+11}q2.5-3 5 0t5 0" stroke="${ink}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`}[mood]||'';
 return eyes+mouth}
function toon(who,mood){
 const ink='#1d2433',J=who==='j';
 const extra={confused:`<text x="64" y="20" font-size="18" font-weight="900" fill="#ef5f6b">?</text>`,wow:`<path d="M66 8l2 9M74 14l-6 5M60 6l3 9" stroke="#ef5f6b" stroke-width="2.5" stroke-linecap="round"/>`,
  think:`<circle cx="68" cy="14" r="3" fill="#cfd6e2"/><circle cx="74" cy="6" r="4.5" fill="#cfd6e2"/>`,sad:`<path d="M66 30q3 6 0 9q-3-3 0-9z" fill="#7cc4ff"/>`,
  proud:`<path d="M70 4l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#ffc93c" stroke="${ink}" stroke-width="1"/>`,
  laugh:`<text x="56" y="16" font-family="Bangers,Impact,sans-serif" font-size="14" fill="#ef5f6b">HA!</text>`,
  facepalm:`<path d="M8 26q3 6 0 9q-3-3 0-9z" fill="#7cc4ff"/>`,
  cheer:`<path d="M4 10l3 3M76 10l-3 3M40 0v4" stroke="#ffc93c" stroke-width="2.5" stroke-linecap="round"/>`}[mood]||'';
 if(J){
  const arm=mood==='point'||mood==='happy'?`<path d="M62 78l8-16" stroke="#ffd9b8" stroke-width="6" stroke-linecap="round"/>`:
   mood==='proud'?`<path d="M62 74l12-22" stroke="#ffd9b8" stroke-width="6" stroke-linecap="round"/><path d="M72 46l4 0 0 7" stroke="#ffd9b8" stroke-width="5" stroke-linecap="round" fill="none"/>`:
   mood==='cheer'?`<path d="M18 72L6 40M62 72l12-32" stroke="#ffd9b8" stroke-width="6" stroke-linecap="round"/>`:'';
  const palm=mood==='facepalm'?`<path d="M64 80L50 44" stroke="#ffd9b8" stroke-width="7" stroke-linecap="round"/><ellipse cx="41" cy="35" rx="15" ry="8" fill="#ffd9b8" stroke="${ink}" stroke-width="1.6"/><path d="M30 31v7M35 30v9M40 30v9M45 30v9" stroke="#e8b996" stroke-width="1.4"/>`:'';
  return `<path d="M14 80q0-22 26-22t26 22z" fill="#2f7de1" stroke="${ink}" stroke-width="2"/><circle cx="40" cy="36" r="21" fill="#ffd9b8" stroke="${ink}" stroke-width="2"/><path d="M19 32q2-20 21-20q19 0 21 20l-6-7-4 6-5-8-5 8-5-8-4 7z" fill="#2b2b38" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="26" cy="44" r="3" fill="#ffb3a1" opacity=".7"/><circle cx="54" cy="44" r="3" fill="#ffb3a1" opacity=".7"/>${toon_face(mood,40,38,ink)}${arm}${palm}${extra}`}
 const paw=mood==='point'?`<path d="M70 60l8-14" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="45" r="2.5" fill="#fff" stroke="${ink}"/>`:
  mood==='cheer'?`<path d="M14 64L4 42M66 64l10-22" stroke="#16a39a" stroke-width="6" stroke-linecap="round"/><path d="M14 64L4 42M66 64l10-22" stroke="${ink}" stroke-width="1.2" fill="none"/>`:
  mood==='facepalm'?`<path d="M66 72L50 48" stroke="#16a39a" stroke-width="7" stroke-linecap="round"/><ellipse cx="40" cy="45" rx="16" ry="8" fill="#16a39a" stroke="${ink}" stroke-width="1.8"/><path d="M31 41v7M37 40v9M43 40v9M49 41v7" stroke="#0e7c75" stroke-width="1.4"/>`:'';
 return `<path d="M40 8L74 74H6Z" fill="#16a39a" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 30l-6-14 13 8M56 30l6-14-13 8" fill="#16a39a" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/><path d="M27 62q13 8 26 0" stroke="#0e7c75" stroke-width="2" fill="none"/>
 <circle cx="33" cy="45" r="7" fill="#fff" stroke="${ink}" stroke-width="2"/><circle cx="47" cy="45" r="7" fill="#fff" stroke="${ink}" stroke-width="2"/>${toon_face(mood,40,47,ink).replace(/r="2.6"/g,'r="2.2"')}<path d="M22 52l-12-2M22 56l-12 2M58 52l12-2M58 56l12 2" stroke="${ink}" stroke-width="1.4"/>${paw}${extra}`}
const toonAt=(who,mood,x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${toon(who,mood)}</g>`;
const toonFeedback={right:['j','proud'],wrong:['d','point']};
document.querySelectorAll('.say').forEach(s=>s.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 80 80" aria-hidden="true">${toon(s.classList.contains('j')?'j':'d',s.dataset.mood||'happy')}</svg>`));
document.querySelectorAll('svg[data-who]').forEach(s=>s.innerHTML=toon(s.dataset.who,s.dataset.mood));
document.querySelectorAll('.mc').forEach(g=>g.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const fb=g.querySelector('.fb');if(fb)fb.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 80 80">${toon(...toonFeedback['r' in b.dataset?'right':'wrong'])}</svg>`)})));
