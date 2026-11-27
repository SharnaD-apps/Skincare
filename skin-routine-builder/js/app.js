/* ---------- Questions ---------- */
const CONCERNS = {
  acne:{l:'Breakouts',d:'Spots, blackheads, clogged pores'},
  darkspots:{l:'Dark spots and marks',d:'Post-blemish marks, sun spots, melasma'},
  aging:{l:'Fine lines and firmness',d:'Early lines, loss of bounce'},
  redness:{l:'Redness and sensitivity',d:'Flushing, stinging, reactive skin'},
  dullness:{l:'Dullness',d:'Skin looks tired or lacks glow'},
  texture:{l:'Large pores and rough texture',d:'Bumpy or uneven surface'},
  dehydration:{l:'Tightness and dehydration',d:'Feels tight, makeup looks patchy'},
  darkcircles:{l:'Tired under-eyes',d:'Puffiness or dark circles'}
};
const QS = [
 {id:'type',kind:'single',title:'A few hours after washing, with nothing on your face, your skin feels…',
  help:'This tells us your skin type.',
  opts:[{v:'dry',l:'Tight, rough or flaky',d:'Dry skin'},{v:'oily',l:'Shiny all over',d:'Oily skin'},
        {v:'combination',l:'Shiny on the forehead, nose and chin, normal or dry elsewhere',d:'Combination skin'},
        {v:'normal',l:'Comfortable, not tight or shiny',d:'Normal skin'}]},
 {id:'sens',kind:'single',title:'How does your skin react to new products?',
  opts:[{v:'no',l:'Rarely reacts',d:'Most things feel fine'},{v:'some',l:'Sometimes stings or turns pink',d:'Somewhat sensitive'},
        {v:'very',l:'Often stings, itches or breaks out',d:'Very sensitive'}]},
 {id:'concerns',kind:'multi',max:3,title:'What would you most like to change?',
  help:'Pick up to 3, most important first. You can skip this for a simple, healthy routine.',
  opts:Object.entries(CONCERNS).map(([v,o])=>({v,l:o.l,d:o.d}))},
 {id:'budget',kind:'single',title:'How much do you want to spend per product?',
  opts:[{v:1,l:'Under £15',d:'Boots and Superdrug favourites'},{v:2,l:'£15 to £35',d:'Mid-range'},{v:3,l:'Over £35 is fine',d:'Splurge-worthy picks'},{v:0,l:'Show me a mix',d:'One option at each price'}]},
 {id:'size',kind:'single',title:'How much time do you want to spend each day?',
  opts:[{v:'essential',l:'Quick',d:'Cleanse, moisturise, protect, plus one treatment'},
        {v:'balanced',l:'Balanced',d:'Basics plus two targeted treatments'},
        {v:'full',l:'Thorough',d:'Several treatments on a weekly schedule'}]},
 {id:'preg',kind:'single',title:'Are you pregnant, trying to conceive or breastfeeding?',
  help:'Some strong ingredients aren’t recommended during pregnancy.',
  opts:[{v:true,l:'Yes',d:'We’ll leave out retinoids and other ingredients to avoid'},{v:false,l:'No',d:''}]},
 {id:'excl',kind:'exclude',title:'Anything you want to leave out?',
  help:'Optional. Type brands, products or ingredients you don’t want to see, such as a product that broke you out, a brand you avoid, or “retinol”.'}
];

/* ---------- Routine logic ---------- */
const STR = {
  retinoid:{acne:2,aging:3,texture:2,darkspots:1.5},
  vitc:{darkspots:2.5,dullness:2.5,aging:2},
  bha:{acne:2.6,texture:2.6},
  aha:{dullness:3,texture:2.4,darkspots:1},
  azelaic:{redness:3,acne:2.2,darkspots:2},
  niacin:{texture:1.6,acne:1.5,redness:1.2,darkspots:1,dullness:1},
  spots:{darkspots:2.8}
};
const INFO = {
  cleanser:{l:'Gentle cleanser',how:'Massage onto damp skin for 30 to 60 seconds, then rinse with lukewarm water.'},
  acnecleanser:{l:'Blemish cleanser',how:'Leave the lather on for about a minute before rinsing so it can work. Benzoyl peroxide washes can bleach towels.'},
  moist:{l:'Moisturiser',how:'About a 5p-sized amount over face and neck while skin is still slightly damp.'},
  spf:{l:'Sunscreen, SPF 30 or higher',how:'About two finger-lengths for face and neck, every morning, even when it’s grey out. Look for a 4- or 5-star UVA rating or the UVA circle logo. Reapply every 2 hours outdoors.'},
  vitc:{l:'Vitamin C serum',how:'3 to 4 drops after cleansing, before moisturiser. It also boosts your sunscreen’s protection.'},
  retinoid:{l:'Retinoid',how:'A pea-sized amount on dry skin, avoiding eyes and mouth corners. Wait a few minutes, then moisturise.'},
  bha:{l:'Salicylic acid (BHA) exfoliant',how:'After cleansing, swipe or pat over oily and congested areas. Don’t rinse.'},
  aha:{l:'Exfoliating acid (AHA or PHA)',how:'After cleansing. A mild tingle is normal; stop if it burns.'},
  azelaic:{l:'Azelaic acid',how:'A thin layer after cleansing, before moisturiser.'},
  niacin:{l:'Niacinamide serum',how:'A few drops after cleansing. Works well with almost everything.'},
  spots:{l:'Dark-spot serum',how:'A thin layer over the whole face, not just the spots, so new marks don’t form.'},
  hydra:{l:'Hydrating serum',how:'Pat onto damp skin, then seal it in with moisturiser.'},
  barrier:{l:'Soothing balm',how:'As needed on dry, red or irritated patches, as the last step.'},
  eye:{l:'Eye cream or serum',how:'Tap a rice-grain amount around the eye socket bone with your ring finger.'},
  spot:{l:'Spot treatment',how:'As needed, directly on a spot.'}
};
const WEEK_L = {retinoid:'Retinoid',bha:'Salicylic acid',aha:'Exfoliating acid'};
const ACT_COLOR = {retinoid:'ret',bha:'bha',aha:'aha'};
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

/* ---------- Exclusions ---------- */
function variants(t){
  t=t.toLowerCase().replace(/[’']/g,"'").trim();
  const v=[t];
  if(t.endsWith(' acid')) v.push(t.slice(0,-5));
  if(t.length>4 && t.endsWith('s')) v.push(t.slice(0,-1));
  return v;
}
function matches(p,t){ return variants(t).some(v=>v && p.kw.includes(v)); }
function isExcl(p){ return state.excl.some(t=>matches(p,t)); }
function avail(cat){ return P.some(p=>p.cat===cat && !isExcl(p)); }
function addTerms(str){
  str.split(/[,\n;]/).map(s=>s.trim()).filter(s=>s.length>=2).forEach(s=>{
    if(!state.excl.some(x=>x.toLowerCase()===s.toLowerCase())) state.excl.push(s);
  });
}

function build(a){
  const c = a.concerns||[];
  const w = {}; c.forEach((k,i)=>w[k]=1-i*0.25);
  const sc = {};
  for(const act in STR){ let s=0; for(const k in STR[act]) if(w[k]) s+=STR[act][k]*w[k]; sc[act]=s; }
  if(a.preg){ sc.retinoid=0; if(w.acne||w.darkspots) sc.azelaic+=1; }
  if(a.type==='dry') sc.bha*=0.5;
  if(a.type==='oily') sc.aha*=0.8;
  if(a.sens==='very'){ sc.retinoid*=0.6; sc.aha*=0.5; sc.bha*=0.5; }
  if(a.sens!=='no') sc.azelaic*=1.1;
  let max = {essential:1,balanced:2,full:3}[a.size];
  if(a.sens==='very') max = Math.min(max, a.size==='full'?2:1);
  const exMax = a.sens==='no'?2:1;
  const order = Object.keys(sc).filter(k=>sc[k]>=1 && avail(k)).sort((x,y)=>sc[y]-sc[x]);
  const acts=[]; let ex=0;
  for(const k of order){
    if(acts.length>=max) break;
    if(ACT_COLOR[k]){ if(ex>=exMax) continue; ex++; }
    acts.push(k);
  }
  const has = k=>acts.includes(k);
  const freq = {};
  const am=['cleanser'], pm=[];

  if(w.acne && a.sens==='no' && a.size!=='essential' && avail('acnecleanser')){ am[0]='acnecleanser'; freq.acnecleanser='Every morning'; }

  if(has('vitc')){ am.push('vitc'); freq.vitc='Every morning'; }
  if(has('niacin')){ am.push('niacin'); freq.niacin='Every morning'; }
  const pmDaily=[];
  if(has('azelaic')){ if(has('vitc')){pmDaily.push('azelaic');freq.azelaic='Every night';} else {am.push('azelaic');freq.azelaic='Every morning';} }
  if(has('spots')){ if(has('vitc')||am.includes('azelaic')){pmDaily.push('spots');freq.spots='Every night';} else {am.push('spots');freq.spots='Every morning';} }

  const nights = Array(7).fill(null);
  const set=(k,idx)=>idx.forEach(i=>nights[i]=k);
  const sched = acts.filter(k=>ACT_COLOR[k]);
  if(has('retinoid')){
    set('retinoid',[0,2,4]);
    const other = sched.find(k=>k!=='retinoid');
    if(other) set(other,[5]);
  } else if(has('aha') && has('bha')){ set('bha',[0,3]); set('aha',[5]); }
  else if(has('bha')){ set('bha', a.type==='oily'&&a.sens==='no' ? [0,2,4] : [1,4]); }
  else if(has('aha')){ set('aha', a.sens==='no' ? [1,4] : [3]); }
  sched.forEach(k=>{ const d=nights.map((n,i)=>n===k?DAYS[i]:null).filter(Boolean); freq[k]=d.join(', ')+' nights'; });

  const wantHydra = avail('hydra') && (w.dehydration && (a.size!=='essential' || c[0]==='dehydration') || (a.type==='dry' && a.size==='full'));
  const wantEye = avail('eye') && w.darkcircles && (a.size!=='essential' || c[0]==='darkcircles');
  if(wantHydra){ am.push('hydra'); freq.hydra='Morning and night'; }
  if(wantEye){ am.push('eye'); freq.eye='Morning and night'; }
  am.push('moist','spf'); freq.moist='Morning and night'; freq.spf='Every morning, last step';

  pm.push('cleanser');
  sched.forEach(k=>pm.push(k));
  pmDaily.forEach(k=>pm.push(k));
  if(wantHydra) pm.push('hydra');
  pm.push('moist');
  if(wantEye) pm.push('eye');
  if((w.redness || a.sens==='very') && a.size!=='essential' && avail('barrier')){ pm.push('barrier'); freq.barrier='As needed'; }
  if(w.acne && a.size==='full' && avail('spot')){ pm.push('spot'); freq.spot='As needed'; }

  return {acts, am, pm, nights, freq, w};
}

function optionsFor(cat, a){
  const list = P.filter(p=>p.cat===cat && !isExcl(p));
  const concerns = a.concerns||[];
  const score = p=>{
    let s=0;
    if(p.sk==='all'||p.sk.includes(a.type)) s+=3; else s-=2;
    if(a.sens!=='no' && p.sens) s+=2;
    if(a.sens==='very' && !p.sens) s-=5;
    p.fits.forEach(f=>{ if(concerns.includes(f)) s+=1.5; });
    if(a.budget && p.tier===a.budget) s+=2.5;
    if(a.budget && Math.abs(p.tier-a.budget)===2) s-=1.5;
    return s;
  };
  const sorted = list.map(p=>({p,s:score(p)})).sort((x,y)=>y.s-x.s).map(x=>x.p);
  let out=[];
  if(!a.budget){ [1,2,3].forEach(t=>{ const f=sorted.find(p=>p.tier===t); if(f) out.push(f); }); }
  else { out = sorted.filter(p=>p.tier===a.budget).slice(0,2); }
  for(const p of sorted){ if(out.length>=3) break; if(!out.includes(p)) out.push(p); }
  return out.slice(0,3);
}

/* ---------- Goals content ---------- */
const GOALS = {
  acne:{aim:'Fewer new breakouts and fewer clogged pores, with less redness left behind.',look:'benzoyl peroxide, salicylic acid, azelaic acid, niacinamide, retinoids',time:'8 to 12 weeks. Retinoids can cause a short flare in the first month.',note:'In the UK, adapalene and tretinoin need a prescription. If breakouts are moderate, painful or leave marks, ask your GP or a pharmacist.'},
  darkspots:{aim:'Fade existing marks and stop new ones from forming. Daily sunscreen does more here than any serum.',look:'vitamin C, tranexamic acid, azelaic acid, niacinamide, thiamidol, tinted sunscreen',time:'8 to 12 weeks for marks; melasma takes longer and needs strict sun protection.'},
  aging:{aim:'Smoother texture, softer fine lines and better bounce, while protecting what you have.',look:'retinoids, vitamin C, peptides, daily SPF 30+ with high UVA protection',time:'3 to 6 months for lines; texture improves sooner.'},
  redness:{aim:'Calmer skin that copes better with products and weather, by rebuilding the skin barrier.',look:'azelaic acid, niacinamide, ceramides, panthenol, fragrance-free formulas',time:'4 to 8 weeks.'},
  dullness:{aim:'A brighter, more even glow from smoother skin that reflects light.',look:'AHAs (glycolic, lactic), PHAs, vitamin C, good hydration',time:'2 to 4 weeks.'},
  texture:{aim:'Clearer, less noticeable pores and a smoother surface. Pores can’t shrink for good, but they look smaller when they’re not clogged.',look:'salicylic acid, retinoids, niacinamide',time:'4 to 8 weeks.'},
  dehydration:{aim:'Skin that feels comfortable all day, not tight, and holds water better.',look:'hyaluronic acid, glycerin, ceramides, squalane',time:'A few days to 2 weeks.'},
  darkcircles:{aim:'Less morning puffiness and a brighter under-eye. Genetics and shadows set limits, so expect modest change.',look:'caffeine, gentle hydration, sunscreen around the eyes, sleep',time:'Puffiness: right away. Colour: 4 to 8 weeks, modest.'}
};

/* ---------- State ---------- */
const KEY='skin-routine-uk-v1';
let state = {view:'hero', step:0, a:{concerns:[]}, picks:{}, excl:[]};
try{ const s=JSON.parse(localStorage.getItem(KEY)||'null'); if(s&&s.a){ state={...state,...s}; if(!state.a.concerns) state.a.concerns=[]; if(!Array.isArray(state.excl)) state.excl=[]; } }catch(e){}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }

const app = document.getElementById('app');
const esc = s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function render(){
  for(const s in state.picks){ const p=P.find(x=>x.id===state.picks[s]); if(!p||isExcl(p)) delete state.picks[s]; }
  if(state.view==='quiz') renderQuiz();
  else if(state.view==='results') renderResults();
  else renderHero();
  save();
}

/* ---------- Exclusion panel (quiz and results) ---------- */
const SUGGEST = [...new Set(P.map(p=>p.brand))].concat(P.map(p=>p.brand+' '+p.name),
  ['retinol','salicylic acid','glycolic acid','lactic acid','niacinamide','vitamin C','benzoyl peroxide','azelaic acid','hyaluronic acid','tranexamic acid','ceramides']);
function exclHTML(){
  const chips = state.excl.map((t,i)=>{
    const n = P.filter(p=>matches(p,t)).length;
    return `<span class="xchip">${esc(t)} <span class="cnt ${n?'':'none'}">${n?`${n} hidden`:'no matches'}</span><button data-action="unexcl" data-i="${i}" aria-label="Stop excluding ${esc(t)}">×</button></span>`;
  }).join('');
  return `<div class="excl">
    <div class="excl-row">
      <input id="excl-input" type="text" list="excl-suggest" autocomplete="off" placeholder="e.g. The Ordinary, retinol, CeraVe Foaming Cleanser" aria-label="Brand, product or ingredient to leave out">
      <button class="btn small" data-action="addexcl">Leave out</button>
    </div>
    <datalist id="excl-suggest">${SUGGEST.map(s=>`<option value="${esc(s)}">`).join('')}</datalist>
    <p class="excl-hint">Matches brand names, product names and key active ingredients. Separate several with commas.</p>
    ${chips?`<div class="xchips">${chips}</div>`:''}
  </div>`;
}

/* ---------- Hero ---------- */
function renderHero(){
  const done = state.a.size!==undefined && state.a.preg!==undefined;
  app.className='wrap';
  app.innerHTML = `
  <section class="hero">
    <div>
      <h1>Find the routine your skin actually needs</h1>
      <p class="lede">Answer a few quick questions about your skin, goals and budget. You’ll get a morning and night routine, a weekly plan for strong treatments, and product options you can buy in the UK, at your price.</p>
      <div class="cta">
        <button class="btn primary" data-action="start">${done?'Start again':'Build my routine'}</button>
        ${done?'<button class="btn" data-action="show">See my last routine</button>':'<small>Takes about 2 minutes</small>'}
      </div>
    </div>
    <div class="shelf" aria-hidden="true">
      <figure>
        <svg width="78" height="180" viewBox="0 0 78 180"><rect x="33" y="4" width="26" height="8" rx="3" fill="var(--ink)"/><rect x="34" y="10" width="10" height="26" fill="var(--ink)"/><rect x="26" y="34" width="26" height="16" rx="4" fill="var(--ink)"/><rect x="8" y="50" width="62" height="126" rx="16" fill="var(--aloe-soft)" stroke="var(--ink)" stroke-width="2.5"/><rect x="20" y="96" width="38" height="34" rx="4" fill="var(--surface)"/></svg>
        <figcaption>Cleanse</figcaption>
      </figure>
      <figure>
        <svg width="62" height="150" viewBox="0 0 62 150"><ellipse cx="31" cy="14" rx="11" ry="12" fill="var(--c-ret)"/><rect x="24" y="22" width="14" height="22" fill="var(--ink)"/><rect x="12" y="44" width="38" height="102" rx="10" fill="var(--sun)" stroke="var(--ink)" stroke-width="2.5"/><rect x="20" y="78" width="22" height="30" rx="3" fill="var(--surface)"/></svg>
        <figcaption>Treat</figcaption>
      </figure>
      <figure>
        <svg width="64" height="166" viewBox="0 0 64 166"><rect x="18" y="146" width="28" height="18" rx="3" fill="var(--ink)"/><path d="M8 10 H56 L50 148 H14 Z" fill="var(--night-soft)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><rect x="8" y="4" width="48" height="10" rx="2" fill="var(--ink)"/><rect x="18" y="60" width="28" height="40" rx="3" fill="var(--surface)"/></svg>
        <figcaption>Protect</figcaption>
      </figure>
    </div>
  </section>`;
}

/* ---------- Quiz ---------- */
function renderQuiz(){
  const q = QS[state.step];
  const val = state.a[q.id];
  const total = QS.length;
  app.className='wrap narrow';
  let opts='';
  if(q.kind==='multi'){
    const sel = state.a.concerns;
    opts = `<div class="opts multi">`+q.opts.map(o=>{
      const i = sel.indexOf(o.v);
      return `<button class="opt" aria-pressed="${i>-1}" data-action="toggle" data-v="${o.v}">
        <span class="mark">${i>-1?i+1:''}</span><span><b>${esc(o.l)}</b><span class="d">${esc(o.d)}</span></span></button>`;
    }).join('')+`</div>`;
  } else if(q.kind==='exclude'){
    opts = exclHTML();
  } else {
    opts = `<div class="opts">`+q.opts.map((o,i)=>`<button class="opt" aria-pressed="${val===o.v}" data-action="choose" data-i="${i}">
      <span class="mark">${val===o.v?'✓':''}</span><span><b>${esc(o.l)}</b>${o.d?`<span class="d">${esc(o.d)}</span>`:''}</span></button>`).join('')+`</div>`;
  }
  const canNext = q.kind!=='single' || val!==undefined;
  const nextLabel = state.step===total-1 ? 'See my routine' : (q.kind==='multi' && !state.a.concerns.length ? 'Skip, keep it simple' : 'Next');
  app.innerHTML = `
  <section class="quiz" aria-live="polite">
    <div class="progress"><span>Question ${state.step+1} of ${total}</span><div class="bar"><i style="width:${(state.step+1)/total*100}%"></i></div></div>
    <h2>${esc(q.title)}</h2>
    ${q.help?`<p class="help">${esc(q.help)}</p>`:''}
    ${opts}
    <div class="qnav">
      <button class="btn" data-action="back">${state.step===0?'Home':'Back'}</button>
      <button class="btn primary" data-action="next" ${canNext?'':'disabled'}>${nextLabel}</button>
    </div>
  </section>`;
}

/* ---------- Results ---------- */
function productHTML(p, slot, a){
  const picked = state.picks[slot]===p.id;
  const tags = [`<span class="tag">${TIER[p.tier]}</span>`];
  if(a.budget && p.tier===a.budget) tags.push('<span class="tag fit">In your budget</span>');
  if(p.sens) tags.push('<span class="tag">Gentle</span>');
  p.fits.filter(f=>(a.concerns||[]).includes(f)).slice(0,2).forEach(f=>tags.push(`<span class="tag fit">${esc(CONCERNS[f].l)}</span>`));
  return `<div class="prod ${picked?'picked':''}">
    <div><span class="brand">${esc(p.brand)}</span><span class="pname">${esc(p.name)}</span>
      <p class="note">${esc(p.note)}</p><div class="tags">${tags.join('')}</div></div>
    <div class="prod-side"><span class="price">~£${p.price}</span>
      <button class="pick" aria-pressed="${picked}" data-action="pick" data-slot="${slot}" data-id="${p.id}">${picked?'✓ On my list':'Add to list'}</button>
      <button class="hide" data-action="hideprod" data-id="${p.id}">Leave this out</button></div>
  </div>`;
}

function stepHTML(key, n, plan, seen, a, period){
  const info = INFO[key];
  const targets = STR[key] ? Object.keys(STR[key]).filter(k=>plan.w[k]).map(k=>CONCERNS[k].l) : [];
  let body;
  if(seen.has(key)){
    const pid = state.picks[key]; const p = P.find(x=>x.id===pid);
    body = `<p class="same">Same product as your morning step${p?`: ${esc(p.brand)} ${esc(p.name)}`:''}.</p>`;
  } else {
    seen.add(key);
    const opts = optionsFor(key,a);
    body = `<p class="how">${esc(info.how)}</p>
      ${targets.length?`<p class="why">Helps with: ${esc(targets.join(', ').toLowerCase())}</p>`:''}
      ${opts.length?`<div class="prods">${opts.map(p=>productHTML(p,key,a)).join('')}</div>`
        :`<p class="empty">Every product for this step is on your leave-out list. Remove an item from the list above to see options here.</p>`}`;
  }
  let label = info.l;
  if(key==='cleanser' && period==='am' && a.type==='dry') label += ' (or just rinse with water)';
  const freq = key==='cleanser' ? (period==='am'?'Every morning':'Every night') : plan.freq[key]||'';
  return `<div class="step"><div class="step-top"><span class="num">${n}</span><div><h4>${esc(label)}</h4><span class="freq">${esc(freq)}</span></div></div>${body}</div>`;
}

function renderResults(){
  const a = state.a;
  const plan = build(a);
  app.className='wrap';
  const typeL = QS[0].opts.find(o=>o.v===a.type).d;
  const sensL = {no:'Not sensitive',some:'Somewhat sensitive',very:'Very sensitive'}[a.sens];
  const budL = {1:'Budget: under £15',2:'Budget: £15 to £35',3:'Budget: over £35',0:'Budget: a mix'}[a.budget];
  const sizeL = {essential:'Quick routine',balanced:'Balanced routine',full:'Thorough routine'}[a.size];
  const chips = [typeL,sensL,budL,sizeL].concat(a.preg?['Pregnancy-safe picks']:[]);

  const goals = a.concerns.length ? a.concerns.map((k,i)=>`
    <article class="goal"><h3>${esc(CONCERNS[k].l)}${i===0?'<span class="rank">Top priority</span>':''}</h3>
      <p>${esc(GOALS[k].aim)}</p>
      <p class="look"><strong>Look for:</strong> ${esc(GOALS[k].look)}</p>
      <p class="look"><strong>Timeline:</strong> ${esc(GOALS[k].time)}</p>
      ${GOALS[k].note?`<p class="look"><strong>Worth knowing:</strong> ${esc(GOALS[k].note)}</p>`:''}</article>`).join('')
    : `<article class="goal"><h3>A steady, healthy baseline</h3><p>Keep skin clean, comfortable and protected from sun damage. These three habits prevent most problems before they start.</p><p class="look"><strong>Look for:</strong> gentle cleansers, ceramides, SPF 30+ with a high UVA rating</p></article>`;

  const hasWeek = plan.nights.some(Boolean);
  const amActives = plan.am.filter(k=>STR[k]).map(k=>INFO[k].l.toLowerCase());
  const pmDaily = plan.pm.filter(k=>STR[k] && !ACT_COLOR[k]).map(k=>INFO[k].l.toLowerCase());
  const week = hasWeek ? `
  <section class="block">
    <h2>Your week of treatments</h2>
    <p class="sub">Strong treatments go on different nights so they don’t irritate your skin. On rest nights, just cleanse and moisturise${pmDaily.length?` (plus your ${esc(pmDaily.join(' and '))})`:''}.</p>
    <div class="week">${plan.nights.map((k,i)=>`<div class="day ${k?ACT_COLOR[k]:'rest'}"><span class="dn">${DAYS[i]}</span><span class="what">${k?esc(WEEK_L[k]):'Rest night'}</span></div>`).join('')}</div>
    ${amActives.length?`<p class="am-line">Every morning: ${esc(amActives.join(', '))}, then sunscreen.</p>`:''}
    ${plan.acts.includes('retinoid')?'<p class="week-note">Retinoids take getting used to. Start with these three nights. If your skin isn’t flaky or stinging after 4 to 6 weeks, you can add more nights, up to every night.</p>':''}
  </section>` : '';

  const seen = new Set();
  const amSteps = plan.am.map((k,i)=>stepHTML(k,i+1,plan,seen,a,'am')).join('');
  const pmSteps = plan.pm.map((k,i)=>stepHTML(k,i+1,plan,seen,a,'pm')).join('');
  const hiddenCount = P.filter(isExcl).length;

  const avoid = [];
  if(a.sens!=='no') avoid.push('Fragrance and essential oils, alcohol-heavy toners, and gritty scrubs.');
  if(a.preg) avoid.push('Retinoids of any kind (retinol, retinal, adapalene, tretinoin), hydroquinone and strong chemical peels. Check every product with your GP or midwife.');
  if(a.concerns.includes('acne')) avoid.push('Heavy oils like coconut oil on the face, and picking or squeezing, which causes the dark marks that take months to fade.');
  if(a.type==='dry') avoid.push('Foaming cleansers that leave skin squeaky, and hot water.');
  if(a.type==='oily') avoid.push('Harsh, stripping cleansers. Over-drying can make skin produce more oil.');
  avoid.push('Using two strong acids, or an acid and a retinoid, on the same night.');

  app.innerHTML = `
  <header class="res-head">
    <div><h1>Your routine</h1><div class="chips">${chips.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div></div>
    <div class="res-actions"><button class="btn small" data-action="edit">Change answers</button><button class="btn small" data-action="restart">Start over</button></div>
  </header>

  <section class="block">
    <h2>What you’re aiming for</h2>
    <p class="sub">Your goals, in the order you chose, with the ingredients that do the work and how long to give them.</p>
    <div class="goals">${goals}</div>
  </section>

  ${week}

  <section class="block" id="leave-out">
    <h2>Products to leave out</h2>
    <p class="sub">${hiddenCount?`${hiddenCount} product${hiddenCount>1?'s are':' is'} hidden from your options. `:''}Add anything you don’t want recommended, or tap “Leave this out” on any product below.</p>
    ${exclHTML()}
  </section>

  <section class="block">
    <h2>Steps and product options</h2>
    <p class="sub">Apply in this order, thinnest to thickest. Each step has a few options; add the one you like to your shopping list. You only need one product per step.</p>
    <div class="routine">
      <div class="period am"><div class="period-head">
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="7" fill="var(--sun)" stroke="var(--ink)" stroke-width="2"/><g stroke="var(--ink)" stroke-width="2" stroke-linecap="round"><path d="M17 2v4M17 28v4M2 17h4M28 17h4M6.4 6.4l2.8 2.8M24.8 24.8l2.8 2.8M6.4 27.6l2.8-2.8M24.8 9.2l2.8-2.8"/></g></svg>
        <h3>Morning</h3></div>${amSteps}</div>
      <div class="period pm"><div class="period-head">
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path d="M22 5a12 12 0 1 0 8 19A10 10 0 0 1 22 5z" fill="var(--night)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></svg>
        <h3>Night</h3></div>${pmSteps}</div>
    </div>
  </section>

  <section class="block" id="list">
    <h2>Your shopping list</h2>
    <div class="cart">${cartHTML(plan)}</div>
  </section>

  <section class="block">
    <h2>Good to know</h2>
    <div class="tips">
      <div><h3>Starting out</h3><ul>
        <li>Add one new product at a time, about two weeks apart, so you know what’s working and what isn’t.</li>
        <li>Start with cleanser, moisturiser and sunscreen. Add treatments after.</li>
        <li>Patch test each treatment on your jawline for 2 or 3 nights first.</li>
        <li>If your skin stings, burns or peels, pause treatments and use only cleanser and moisturiser until it settles.</li>
        <li>UK sun is strong enough to cause damage from spring to autumn, and UVA comes through clouds and windows all year.</li>
      </ul></div>
      <div><h3>Go easy on</h3><ul>${avoid.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><h3>Speak to your GP or a dermatologist if</h3><ul>
        <li>Breakouts are deep, painful or leaving scars. Prescription treatments are much stronger than anything on the shelf.</li>
        <li>Redness comes with bumps or burning that doesn’t settle; it could be rosacea.</li>
        <li>A spot or mole changes in size, shape or colour.</li>
        <li>Nothing has improved after 3 months.</li>
      </ul></div>
    </div>
  </section>`;
}

function cartHTML(plan){
  const slots = [...new Set([...plan.am, ...plan.pm])];
  const chosen = slots.filter(s=>state.picks[s]).map(s=>({s,p:P.find(x=>x.id===state.picks[s])})).filter(x=>x.p);
  const missing = slots.filter(s=>!state.picks[s]).map(s=>INFO[s].l.toLowerCase());
  const total = chosen.reduce((t,x)=>t+x.p.price,0);
  if(!chosen.length) return `<p>Nothing here yet. Tap “Add to list” on a product in each step and it’ll show up here with a running total.</p>`;
  return `<ul>${chosen.map(x=>`<li><span><span class="slot">${esc(INFO[x.s].l)}</span>${esc(x.p.brand)} ${esc(x.p.name)}</span><span class="price">~£${x.p.price}</span></li>`).join('')}</ul>
    <div class="total"><span>Estimated total</span><span>~£${total}</span></div>
    ${missing.length?`<p class="missing">Still to choose: ${esc(missing.join(', '))}.</p>`:''}
    <div class="row"><button class="btn small" data-action="copy">Copy list</button><span class="status" id="copy-status" role="status"></span></div>`;
}

/* ---------- Events ---------- */
function rerenderKeep(sel){
  const y = window.scrollY; render(); window.scrollTo(0,y);
  if(sel){ const el=app.querySelector(sel); if(el) el.focus({preventScroll:true}); }
}
app.addEventListener('keydown', e=>{
  if(e.target.id==='excl-input' && e.key==='Enter'){ e.preventDefault(); addTerms(e.target.value); rerenderKeep('#excl-input'); }
});
app.addEventListener('click', e=>{
  const b = e.target.closest('[data-action]'); if(!b) return;
  const act = b.dataset.action;
  const q = QS[state.step];
  if(act==='start'){ state.a={concerns:[]}; state.picks={}; state.step=0; state.view='quiz'; render(); focusTop(); }
  else if(act==='show'){ state.view='results'; render(); focusTop(); }
  else if(act==='choose'){
    state.a[q.id] = q.opts[+b.dataset.i].v; render();
    setTimeout(()=>{ if(state.step<QS.length-1){ state.step++; render(); focusTop(); } }, 220);
  }
  else if(act==='toggle'){
    const v=b.dataset.v, s=state.a.concerns, i=s.indexOf(v);
    if(i>-1) s.splice(i,1); else if(s.length<q.max) s.push(v);
    render();
    const again = app.querySelector(`[data-v="${v}"]`); if(again) again.focus();
  }
  else if(act==='addexcl'){ const inp=document.getElementById('excl-input'); if(inp){ addTerms(inp.value); } rerenderKeep('#excl-input'); }
  else if(act==='unexcl'){ state.excl.splice(+b.dataset.i,1); rerenderKeep('#excl-input'); }
  else if(act==='hideprod'){
    const p=P.find(x=>x.id===b.dataset.id); if(p) addTerms(p.brand+' '+p.name);
    rerenderKeep();
  }
  else if(act==='next'){
    if(q.kind==='exclude'){ const inp=document.getElementById('excl-input'); if(inp && inp.value.trim()) addTerms(inp.value); }
    if(state.step<QS.length-1){ state.step++; render(); }
    else { state.view='results'; render(); }
    focusTop();
  }
  else if(act==='back'){ if(state.step===0) state.view='hero'; else state.step--; render(); focusTop(); }
  else if(act==='edit'){ state.step=0; state.view='quiz'; render(); focusTop(); }
  else if(act==='restart'){ state={view:'hero',step:0,a:{concerns:[]},picks:{},excl:state.excl}; render(); focusTop(); }
  else if(act==='pick'){
    const slot=b.dataset.slot, id=b.dataset.id;
    if(state.picks[slot]===id) delete state.picks[slot]; else state.picks[slot]=id;
    rerenderKeep(`[data-action="pick"][data-slot="${slot}"][data-id="${id}"]`);
  }
  else if(act==='copy'){
    const plan = build(state.a);
    const slots=[...new Set([...plan.am,...plan.pm])].filter(s=>state.picks[s]);
    const lines = slots.map(s=>{const p=P.find(x=>x.id===state.picks[s]); return `${INFO[s].l}: ${p.brand} ${p.name} (~£${p.price})`;});
    const status=document.getElementById('copy-status');
    const txt = 'My skincare shopping list\n'+lines.join('\n');
    const fail = ()=>{ status.textContent='Copying isn’t available here. Select the list and copy it manually.'; };
    try{ navigator.clipboard.writeText(txt).then(()=>{status.textContent='Copied';},fail); }catch(err){ fail(); }
  }
});
function focusTop(){ window.scrollTo({top:0}); const h=app.querySelector('h1,h2'); if(h){ h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); } }

render();
