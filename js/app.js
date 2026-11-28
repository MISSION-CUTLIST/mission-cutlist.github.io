/* ---------- podatki ---------- */
/* ---------- jezik: SI / EN ---------- */
const LANG_KEY = 'kosovnica.lang';
function detectLang(){
  try { const v = localStorage.getItem(LANG_KEY); if (v==='sl'||v==='en') return v; } catch(_){}
  const ls = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language||''];
  if (ls.some(l=>/^sl\b/i.test(l))) return 'sl';
  try { if (Intl.DateTimeFormat().resolvedOptions().timeZone==='Europe/Ljubljana') return 'sl'; } catch(_){}
  return 'en';
}
let LANG = detectLang();
const EN = () => LANG==='en';
const sheetLab = i => (LANG==='en'?'S':'P') + (i+1);
const L = (sl, en) => EN() ? en : sl;
const DICT = {
 'Počisti kosovnico':'Clear cut list','Namesti kot aplikacijo':'Install as app','Razveljavi zadnjo spremembo kosov':'Undo last change to parts',
 'Ime kosovnice…':'Cut list name…','Ime kosovnice':'Cut list name','Izvozi':'Export','Kupi mi pepsi':'Buy me a pepsi',
 'Kosi':'Parts','Kosi (mm)':'Parts (mm)','Plošče (mm)':'Sheets (mm)','Uredi kose':'Edit parts','Naziv':'Name','Dolž.':'Len.','Šir.':'Wid.','Kol.':'Qty','Vrt.':'Rot.','Rob':'Edge',
 '+ Kos':'+ Part','Prilepi seznam':'Paste list','+ Nov material':'+ New material','Opombe':'Notes','+ Skupina':'+ Group','Zavrtim element?':'Rotate the unit?','Zavrti':'Rotate','Širina maske':'Filler width','Maska do stene':'Filler to the wall','Elementi':'Units','v redu':'OK','Zamenjaj':'Change','Zapri stran do tal':'Close side to floor','Urejanje elementa':'Edit unit','Končano':'Done','Rezerva stropa in dna':'Top and bottom allowance','+ Pult':'+ Worktop','ni dodan':'not added','Ime produkta':'Product name','Model se shrani samodejno.':'The model saves automatically.','Širina':'Width','Količina':'Quantity','Vidnost':'Visibility','Odstrani':'Remove','Ime modela…':'Model name…','Vpiši ime modela, da začneš.':'Enter a model name to start.','Letve (mm)':'Battens (mm)','+ Letev':'+ Batten','Ime modela':'Model name','+ Letev':'+ Bar','Deli':'Share','Naziv je enak kot pri prvi plošči':'Name matches the first sheet','Letve (mm)':'Bars (mm)','+ Letev':'+ Bar','za kosovnico':'for the cut list','Letve':'Bars','Na sredini':'Centred','Razveljavi zadnjo spremembo':'Undo last change','Razveljavi':'Undo','Kopiraj':'Copy','Deli povezavo':'Share link','Razrez':'Cutting','Izvoz':'Export','Naprej':'Next','Namesti kot aplikacijo':'Install as app','Robni trak':'Edge band','Zapri':'Close','Meni':'Menu','O aplikaciji · MISSION:CUTLIST':'About · MISSION:CUTLIST','MISSION:CUTLIST je brezplačno orodje za načrtovanje in optimizacijo razreza plošč, namenjeno uporabnikom: mizarjem, izdelovalcem pohištva in vsem, ki sami krojijo plošče. Iz seznama kosov izračuna razrez iverala, MDF, vezanih in drugih plošč z najmanj odpada, ob upoštevanju debeline reza, obreza robov in smeri vlaken, ter prikaže risbo vsake plošče.':'MISSION:CUTLIST is a free tool for planning and optimizing panel cutting, made for its users: woodworkers, furniture makers and anyone who cuts sheets themselves. From a list of parts it calculates the cutting layout for chipboard, MDF, plywood and other sheet materials with minimal waste, taking saw kerf, edge trim and grain direction into account, and shows a drawing of every sheet.','V eni kosovnici je mogoče imeti več materialov in plošč, skupine kosov in približno ceno. Rezultate je mogoče izvoziti v PDF, XLSX, CSV in DXF ali deliti s povezavo. Aplikacija je brez licenc, naročnin, registracije in omejitev uporabe. Deluje v brskalniku, podatki ostanejo na uporabnikovi napravi, osebnih podatkov ne zbira. Izračuni so informativni, zato je pred razrezom priporočljivo preveriti mere in količine; avtor ne odgovarja za morebitne napake ali stroške materiala.':'One cut list can hold several materials and sheets, groups of parts and an approximate cost. Results can be exported to PDF, XLSX, CSV and DXF or shared with a link. The app has no licences, subscriptions, sign-up or usage limits. It runs in the browser, data stays on the user\'s device and no personal data is collected. Calculations are indicative, so check dimensions and quantities before cutting; the author is not liable for any errors or material costs.','Da':'Yes','Ne':'No','Vse':'All','Povleci za premik':'Drag to move','izbrana':'selected','Obd.':'Mach.','Robni trak':'Edge band','Dodaj v':'Add to','Elementi':'Units','Zapri':'Close','Prilepi':'Paste','Deb.':'Thk.','Stolpci':'Columns','Predogled':'Preview','Debelina (mm)':'Thickness (mm)','Dodaj kose':'Add parts','Prekliči':'Cancel','Plošče':'Sheets','+ Plošča':'+ Sheet',
 'Nastavitve':'Settings','Debelina reza':'Saw kerf','Obrez robov':'Edge trim','Uporaben ostanek':'Usable offcut','Vzdolžno':'Rip','Prečno':'Cross','vzdolžno':'rip','prečno':'cross','Smer vlaken':'Grain',
 'Upoštevaj':'Respect','Prezri':'Ignore','Izkoristek – %':'Yield – %','Izkoristek':'Yield','Ostanki':'Offcuts','Odpad':'Waste','Plošča':'Sheet','Mera':'Size',
 'Seznam kosov':'Parts list','Kos':'Part','Zaporedje rezov':'Cut sequence','Rez':'Cut','Prislon':'Fence','Dobiš':'Gives','Knjižnica plošč':'Sheet library',
 'Dodaj ploščo':'Add sheet','Prilepi seznam iz Excela ali naloži CSV. Ena plošča na vrstico: naziv, dolžina, širina in po želji cena. Tvoje plošče so v izbirniku vedno na vrhu.':'Paste a list from Excel or upload a CSV. One sheet per line: name, length, width and an optional price. Your sheets always appear at the top of the picker.',
 'Naloži datoteko':'Upload file','Zamenjaj obstoječi seznam':'Replace existing list','Počisti knjižnico':'Clear library','Zapri':'Close','Uvozi':'Import',
 'Razrez':'Layout','Potrditev':'Confirm','Izbriši':'Delete','Odpri kosovnico':'Open cut list','Razveljavi':'Undo','Vrtenje – ali se kos sme zasukati':'Rotation – whether the part may be turned',
 'Kos se sme zasukati':'Part may rotate','Vrtenje dovoljeno':'Rotation allowed','Brez vrtenja':'No rotation','Odstrani':'Remove',
 'En kos na vrstico – iz Excela ali besedila:\nnaziv ⇥ dolžina ⇥ širina ⇥ količina ⇥ robovi\nStranica; 720; 560; 2; 1010':'One part per line – from Excel or text:\nname ⇥ length ⇥ width ⇥ qty ⇥ edges\nSide panel; 720; 560; 2; 1010',
 'Izberi ploščo':'Choose sheet','Več nastavitev':'More settings',
 'Tvoje ime (neobvezno)':'Your name (optional)','Skrij':'Hide','Robni trak':'Edge band','Odstrani material':'Remove material',
 '+ Moja plošča':'+ My sheet','Tipske':'Standard','Moje plošče':'My sheets','Knjižnica je prazna':'Library is empty','Ni razporejeno':'Not placed',
 'Dodaj ploščo in nekaj kosov – razrez se prikaže tukaj.':'Add a sheet and some parts – the layout appears here.','Ni uporabnih ostankov.':'No usable offcuts.',
 'Najprej dodaj ploščo in kose.':'Add a sheet and parts first.',
 'Za izvoz v Excel je potrebna internetna povezava. Uporabi CSV.':'Excel export needs an internet connection. Use CSV.',
 'Odstranim material?':'Remove material?',
 'Počistim knjižnico?':'Clear library?','Vse tvoje plošče bodo odstranjene iz izbirnika.':'All your sheets will be removed from the picker.','Počisti':'Clear',
 'Nalagam orodja …':'Loading tools …','Pakiram ZIP …':'Packing ZIP …','Deli':'Share','Ni prepoznanih plošč – preveri obliko vrstic.':'No sheets recognised – check the line format.',
 'Brez imena':'Untitled','Cena':'Price','Material':'Material','Excel':'Excel',
 'Povezava za plačilo še ni nastavljena.':'Payment link is not set up yet.','Prenesi vse':'Download all','Končano':'Done','Deli povezavo':'Share link','V redu':'OK','Odpri':'Open','Za izvoz PDF je potrebna internetna povezava.':'PDF export needs an internet connection.','Obd.':'Ops','Obdelave':'Machining','Končano':'Done','Št.':'No.','Dolžina (mm)':'Length (mm)','Širina (mm)':'Width (mm)','Količina':'Quantity','Vrtenje':'Rotation','Trak (m)':'Band (m)','Površina (m²)':'Area (m²)','Izkoristek (%)':'Yield (%)','Cena (€)':'Price (€)','Št. kosa':'Part no.','Zasukan':'Rotated','Kos (mm)':'Piece (mm)','Prislon (mm)':'Fence (mm)','Kosovnica':'Cut list','Datum':'Date','Rez (mm)':'Kerf (mm)','Obrez (mm)':'Trim (mm)','Robni trak (m)':'Edge band (m)','Cena plošč (€)':'Sheet cost (€)','Cena traku (€)':'Band cost (€)','Povzetek':'Summary','Rezi':'Cuts'
};
const PATTERNS = [
 [/^(\d+) razporeditev · (\d+) ms · rez (.+) mm$/, '$1 layouts · $2 ms · kerf $3 mm'],
 [/^Kosi (.+) m²$/, 'Parts $1 m²'], [/^Ostanki (.+) m²$/, 'Offcuts $1 m²'], [/^Odpad (.+) m²$/, 'Waste $1 m²'],
 [/^Plošče · razporejeno (.+)$/, 'Sheets · placed $1'],
 [/^Ostanki m² · (\d+) (kos|kosa|kosi|kosov)$/, 'Offcuts m² · $1 pcs'],
 [/^Približna cena · EUR · trak (.+) m$/, 'Approx. price · EUR · band $1 m'], [/^Približna cena · EUR$/, 'Approx. price · EUR'],
 [/^kosi (\d+) \/ ploščo · rezi (\d+)$/, 'parts $1 / sheet · cuts $2'], [/^kosi (\d+) · rezi (\d+)$/, 'parts $1 · cuts $2'],

 [/^(\d+) rezov · (.+) m$/, '$1 cuts · $2 m'],
 [/^(.+) · ponovi (\d+)× · rezi (\d+)$/, '$1 · repeat $2× · cuts $3'], [/^(.+) · rezi (\d+)$/, '$1 · cuts $2'],
 [/^trak (.+)$/, 'strip $1'],
 [/^Plošča (\d+) · (.+) %$/, 'Sheet $1 · $2 %'], [/^Plošča (\d+) – nadaljevanje$/, 'Sheet $1 – continued'], [/^Plošča (\d+)$/, 'Sheet $1'],
 [/^Kos (\d+)(.*)$/, 'Part $1$2'],
 [/^V knjižnici: (\d+)$/, 'In library: $1'],
 [/^Uvoženih (\d+)\. Najdeš jih v izbirniku pri nazivu plošče\.$/, 'Imported $1. You will find them in the sheet picker.'],
 [/^Razrez – stran (\d+) od (\d+)$/, 'Layout – page $1 of $2'],
 [/^Pripravljeno · (.+) MB$/, 'Ready · $1 MB'],
 [/^»(.*)« bo izbrisana\. Tega ni mogoče razveljaviti\.$/, '“$1” will be deleted. This cannot be undone.'],
 [/^Material (\d+) z vsemi ploščami in kosi \((\d+)\) bo odstranjen\.$/, 'Material $1 with all its sheets and parts ($2) will be removed.'],
 [/^(.*) – prevelik za plošče\.$/, '$1 – too large for the sheets.'],
 [/^Robni trak: (.+)$/, 'Edge band: $1']
];
function tr(str){
  if (!EN() || str==null) return str;
  const raw = String(str), t = raw.trim(); if (!t) return raw;
  let out = DICT[t];
  if (out===undefined){ for (const [re,rp] of PATTERNS){ if (re.test(t)){ out = t.replace(re, rp); break; } } }
  if (out===undefined) return raw;
  return raw.replace(t, out);
}
const ORIG_T = new WeakMap(), ORIG_A = new WeakMap(), TATTR = ['placeholder','title','aria-label','data-tip'];
function trNode(n){
  if (n.nodeType===3){
    const p=n.parentElement; if (!p || p.closest('script,style,textarea')) return;
    const v=n.nodeValue, t=tr(v); if (t!==v){ if(!ORIG_T.has(n)) ORIG_T.set(n,v); n.nodeValue=t; }
  } else if (n.nodeType===1){
    for (const a of TATTR){ if (n.hasAttribute(a)){ const v=n.getAttribute(a), t=tr(v); if (t!==v){ const o=ORIG_A.get(n)||{}; if(!(a in o)) o[a]=v; ORIG_A.set(n,o); n.setAttribute(a,t); } } }
    if (n.tagName==='SCRIPT'||n.tagName==='STYLE') return;
    for (const c of n.childNodes) trNode(c);
  }
}
const i18nObs = new MutationObserver(ms=>{ if (!EN()) return; for (const m of ms){ if (m.type==='childList') m.addedNodes.forEach(trNode); else if (m.type==='characterData') trNode(m.target); else if (m.type==='attributes') trNode(m.target); } });
function applyLang(){
  document.documentElement.lang = LANG;
  document.title = EN() ? 'MISSION:CUTLIST – free cut list and panel cutting optimizer' : 'MISSION:CUTLIST – brezplačen program za razrez plošč in kosovnico';
  if (EN()){ trNode(document.body); i18nObs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:TATTR}); }
  else {
    i18nObs.disconnect();
    const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; while(n=tw.nextNode()){ if (ORIG_T.has(n)) n.nodeValue=ORIG_T.get(n); }
    document.querySelectorAll('*').forEach(e=>{ const o=ORIG_A.get(e); if(o) for (const a in o) e.setAttribute(a,o[a]); });
  }
}
const _alert = window.alert.bind(window); window.alert = m => _alert(tr(m));

const KEY = 'cut.v1';

function seed(){   // nov uporabnik: prazna kosovnica, material 01 razširjen, prazna plošča in prazna prva vrstica kosa (kot po »Počisti kosovnico«)
  return {
    name:'', kerf:5, trim:0, minOff:100, openParts:[0],
    mats:[{band:null}],
    stock:[{name:'', l:'', w:'', t:'', price:'', m:0}],
    parts:[{name:'', l:'', w:'', qty:1, rot:true, m:0}]
  };
}
function blank(){ return {name:'', kerf:4, trim:0, minOff:100, mats:[], stock:[], parts:[]}; }

let db;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch(e) {}
if (!db || !db.projects || !Object.keys(db.projects).length){
  const id = uid(); db = {cur:id, projects:{[id]:seed()}};
}
try { const last = localStorage.getItem('kosovnica.last'); if (last && db.projects[last]) db.cur = last; } catch(_){}
if (!db.projects[db.cur]) db.cur = Object.keys(db.projects)[0];
Object.values(db.projects).forEach(p=>{ if(p.name==='Kitchen'||p.name==='Kuhinja'||p.name==='Brez imena') p.name=''; });
function migrate(p){
  if (!Array.isArray(p.mats)) p.mats=[];
  if (!p.mats.length && ((p.parts||[]).length || (p.stock||[]).length)) p.mats=[{band:null}];
  const old = Array.isArray(p.bands) ? p.bands : [];
  p.mats.forEach(m=>{ if (typeof m.band==='number') m.band = old[m.band] ? Object.assign({}, old[m.band]) : null; if (m.band===undefined) m.band=null; });
  if (+p.bandPrice) p.mats.forEach(m=>{ if(!m.band) m.band={name:'Robni trak', price:+p.bandPrice}; });
  delete p.bands;
  delete p.bandPrice;
  (p.stock||[]).forEach(s=>{ if(!(s.m>=0)) s.m=0; if(s.t===undefined && /egger|iveral|kronospan|mdf 18|osb 18|breza 18/i.test(s.name||'')) s.t=18; });
  (p.parts||[]).forEach(q=>{ if(!(q.m>=0)) q.m=0; });
  if (!Array.isArray(p.groups)) p.groups=[];
  return p;
}
Object.values(db.projects).forEach(migrate);
let P = db.projects[db.cur];

function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
let askedPersist = false;
let saveWarned = false;
function save(){ try { localStorage.setItem(KEY, JSON.stringify(db)); localStorage.setItem('kosovnica.last', db.cur); saveWarned = false; } catch(e) { if (!saveWarned){ saveWarned = true; try { ask(L('Shranjevanje ni uspelo','Saving failed'), L('Brskalnik ne dovoli shranjevanja (prostor je poln ali je shranjevanje blokirano). Zadnje spremembe lahko izgubiš. Izvozi kosovnico (PDF, Excel ali povezava), da je ne izgubiš.','The browser is not allowing saving (storage is full or blocked). Your latest changes may be lost. Export the cut list (PDF, Excel or link) so you do not lose it.'), L('V redu','OK'), true); } catch(_){} } } if (!askedPersist && navigator.storage && navigator.storage.persist){ askedPersist = true; navigator.storage.persist().catch(()=>{}); } }

/* ---------- optimizacija (giljotinski rezi) ---------- */
const SORTS = {
  area:(a,b)=>b.l*b.w-a.l*a.w || Math.max(b.l,b.w)-Math.max(a.l,a.w),
  long:(a,b)=>Math.max(b.l,b.w)-Math.max(a.l,a.w) || b.l*b.w-a.l*a.w,
  short:(a,b)=>Math.min(b.l,b.w)-Math.min(a.l,a.w) || b.l*b.w-a.l*a.w,
  perim:(a,b)=>(b.l+b.w)-(a.l+a.w),
  len:(a,b)=>b.l-a.l || b.w-a.w,
  wid:(a,b)=>b.w-a.w || b.l-a.l,
};
const FITS = {
  baf:(F,l,w)=>F.w*F.h-l*w,
  bssf:(F,l,w)=>Math.min(F.w-l,F.h-w),
  blsf:(F,l,w)=>Math.max(F.w-l,F.h-w),
};
// true = prvi rez je vzdolžni (čez celo prosto polje)
const SPLITS = {
  slas:(F,l,w)=>(F.w-l)<=(F.h-w),
  llas:(F,l,w)=>(F.w-l)>(F.h-w),
  minas:(F,l,w)=>l*(F.h-w)>(F.w-l)*w,
  maxas:(F,l,w)=>l*(F.h-w)<=(F.w-l)*w,
  rip:()=>true,
  cross:()=>false,
};

function optimizeOne(p){
  const k = Math.max(0, +p.kerf||0), t = Math.max(0, +p.trim||0);
  const stocks = p.stock.map((s,i)=>({si:i, name:s.name||('Plošča '+(i+1)), L:+s.l, W:+s.w, T:+s.t||0,
      qty: +s.qty>0 ? +s.qty : Infinity, price: Math.max(0, +s.price||0)}))
    .filter(s=>s.L>2*t && s.W>2*t);
  const items = [];
  p.parts.forEach((q,pi)=>{
    const l=+q.l, w=+q.w, n=Math.floor(+q.qty||0);
    if (l>0 && w>0) for (let j=0;j<n;j++) items.push({pi, k:j, l, w, rot: p.grain==='off' ? true : !!q.rot});
  });
  if (!stocks.length || !items.length) return null;

  const picks = stocks.length>1 ? (stocks.some(s=>s.price>0) ? ['small','big','cheap'] : ['small','big']) : ['small'];
  // vedno vse smeri prvega reza; stari podatki p.dir in p.goal ostanejo shranjeni, optimizator jih ne bere več
  const splits = Object.keys(SPLITS);
  let best = null, runs = 0;
  for (const s in SORTS){
    const sorted = items.slice().sort(SORTS[s]);
    for (const f in FITS) for (const sp of splits) for (const pk of picks){
      const r = run(sorted, stocks, k, t, FITS[f], SPLITS[sp], pk); runs++;
      if (better(r,best)) best = r;
    }
  }
  best.runs = runs; best.total = items.length; best.k = k;
  return best;
}

function optimize(p){
  const M = (p.mats||[{}]).length;
  let out = null;
  for (let m=0; m<M; m++){
    const sub = Object.assign({}, p, {
      stock: p.stock.filter(s=>(s.m||0)===m),
      parts: p.parts.map(q=>(q.m||0)===m ? q : Object.assign({}, q, {qty:0}))
    });
    let r = optimizeOne(sub);
    if (!r){
      const items=[]; sub.parts.forEach((q,pi)=>{ const n=Math.floor(+q.qty||0); if(+q.l>0&&+q.w>0) for(let j=0;j<n;j++) items.push({pi,l:+q.l,w:+q.w}); });
      if (!items.length) continue;
      r = {sheets:[], unplaced:items, placed:0, partA:0, sheetA:0, conc:0, cost:0, cuts:0, runs:0, total:items.length, k:Math.max(0,+p.kerf||0)};
    }
    r.sheets.forEach(sh=>{ sh.stock.m = m; });
    if (!out) out = Object.assign({}, r, {sheets:r.sheets.slice(), unplaced:r.unplaced.slice()});
    else { out.sheets.push(...r.sheets); out.unplaced.push(...r.unplaced); ['placed','partA','sheetA','cost','cuts','runs','total','conc'].forEach(k=>{ out[k]=(out[k]||0)+(r[k]||0); }); }
  }
  if (!out || !out.sheets.length) return null;
  return out;
}

function orients(it){ return it.rot && it.l!==it.w ? [[it.l,it.w],[it.w,it.l]] : [[it.l,it.w]]; }

function run(items, stocks, k, t, fit, split, pick){
  const sheets = [], used = stocks.map(()=>0), unplaced = [];
  for (const it of items){
    let c = null;
    for (const sh of sheets) for (const F of sh.free) for (const [l,w] of orients(it)){
      if (l<=F.w && w<=F.h){ const sc = fit(F,l,w); if (!c || sc<c.sc) c={sh,F,l,w,sc}; }
    }
    if (!c){
      const cands = stocks.filter((s,i)=>used[i]<s.qty &&
        orients(it).some(([l,w])=>l<=s.L-2*t && w<=s.W-2*t));
      if (!cands.length){ unplaced.push(it); continue; }
      cands.sort((a,b)=> pick==='small' ? a.L*a.W-b.L*b.W : pick==='big' ? b.L*b.W-a.L*a.W : (a.price/(a.L*a.W))-(b.price/(b.L*b.W)) || a.L*a.W-b.L*b.W);
      const st = cands[0]; used[stocks.indexOf(st)]++;
      const root = {x:t, y:t, w:st.L-2*t, h:st.W-2*t};
      const sh = {stock:st, root, free:[root], parts:[]};
      sheets.push(sh);
      for (const [l,w] of orients(it)) if (l<=root.w && w<=root.h){ const sc=fit(root,l,w); if(!c||sc<c.sc) c={sh,F:root,l,w,sc}; }
    }
    place(c, it, k, split);
  }
  let partA=0, sheetA=0, conc=0, cost=0, cuts=0;
  for (const sh of sheets){
    sheetA += sh.stock.L*sh.stock.W; cost += sh.stock.price; cuts += sh.cuts||0;
    for (const pp of sh.parts) partA += pp.w*pp.h;
    for (const F of sh.free) conc += (F.w*F.h)**2;
  }
  return {sheets, unplaced, placed:items.length-unplaced.length, partA, sheetA, conc, cost, cuts};
}

function place(c, it, k, split){
  const {sh, F, l, w} = c;
  sh.free.splice(sh.free.indexOf(F), 1);
  const rw = F.w - l, bh = F.h - w;
  const horiz = split(F,l,w);
  const add = n => { if (n.w>0 && n.h>0) sh.free.push(n); };
  const part = {x:F.x, y:F.y, w:l, h:w, part:it};
  sh.parts.push(part);

  if (horiz){
    let top = F;
    if (bh>0){
      const T={x:F.x,y:F.y,w:F.w,h:w}, B={x:F.x,y:F.y+w+k,w:F.w,h:bh-k};
      F.cut={d:'H', pos:F.y+w}; sh.cuts=(sh.cuts||0)+1; F.kids=[T,B]; add(B); top=T;
    }
    if (rw>0){
      const R={x:F.x+l+k,y:F.y,w:rw-k,h:w};
      top.cut={d:'V', pos:F.x+l}; sh.cuts=(sh.cuts||0)+1; top.kids=[part,R]; add(R);
    } else top.part=it;
  } else {
    let left = F;
    if (rw>0){
      const Lf={x:F.x,y:F.y,w:l,h:F.h}, R={x:F.x+l+k,y:F.y,w:rw-k,h:F.h};
      F.cut={d:'V', pos:F.x+l}; sh.cuts=(sh.cuts||0)+1; F.kids=[Lf,R]; add(R); left=Lf;
    }
    if (bh>0){
      const B={x:F.x,y:F.y+w+k,w:l,h:bh-k};
      left.cut={d:'H', pos:F.y+w}; sh.cuts=(sh.cuts||0)+1; left.kids=[part,B]; add(B);
    } else left.part=it;
  }
}

function better(a,b){
  if (!b) return true;
  if (a.placed!==b.placed) return a.placed>b.placed;
  if (a.cost!==b.cost) return a.cost<b.cost;
  if (a.sheetA!==b.sheetA) return a.sheetA<b.sheetA;
  return a.conc>b.conc;
}

function cutSeq(node, out=[]){
  if (node.cut){
    const len = node.cut.d==='H' ? node.w : node.h;
    const at = node.cut.d==='H' ? node.cut.pos-node.y : node.cut.pos-node.x;
    out.push({node, d:node.cut.d, pos:node.cut.pos, at, len, first:node.kids[0]});
    node.kids.forEach(n=>cutSeq(n,out));
  }
  return out;
}

/* ---------- vnos ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dec = n => EN() ? String(n) : String(n).replace('.',',');

function syncName(){ $('#projName').closest('.pname').classList.toggle('filled', !!$('#projName').value); }
$('#projName').addEventListener('focus',()=>$('.pname').classList.add('focus'));
$('#projName').addEventListener('blur',()=>$('.pname').classList.remove('focus'));
function renderProjects(){
  $('#projName').value = P.name; syncName();
  // izbirnika kosovnic ni več (odločitev lastnika 2026-11-12): starejše kosovnice ostanejo v db.projects nespremenjene, odprta je db.cur
}
const SETDEF = {grain:'on'};
function renderSettings(){
  $('#kerf').value=P.kerf; $('#trim').value=P.trim; $('#minOff').value=P.minOff;
  document.querySelectorAll('.seg[data-set]').forEach(g=>{ const v=P[g.dataset.set]||SETDEF[g.dataset.set]; g.querySelectorAll('button').forEach(b=>b.classList.toggle('on', b.dataset.v===v)); });
}
document.addEventListener('click', e=>{
  const b = e.target.closest('.seg[data-set] button'); if (!b) return;
  e.preventDefault(); P[b.closest('.seg').dataset.set] = b.dataset.v; renderSettings(); changed();
});
const SMALL = matchMedia('(max-width:1020px)');
function forceSetOpen(){ if (!SMALL.matches) return; $('.extra').classList.add('open'); $('.tiles').classList.add('more'); $('.setpanel .card').classList.add('open'); }
SMALL.addEventListener('change', ()=>{ if (SMALL.matches) forceSetOpen(); else { const o=!!db.setOpen; $('.extra').classList.toggle('open',o); $('.tiles').classList.toggle('more',o); $('.setpanel .card').classList.toggle('open',o); } });
setTimeout(forceSetOpen, 0);
$('.setpanel .card .head').addEventListener('click', e=>{ if (SMALL.matches) return; if (!e.target.closest('#setMore')) $('#setMore').click(); });
$('#setMore').onclick = ()=>{ const ex=$('.extra'), o=!ex.classList.contains('open'); ex.classList.toggle('open',o); $('.tiles').classList.toggle('more',o); $('.setpanel .card').classList.toggle('open',o); $('#setMore').setAttribute('aria-expanded',o); db.setOpen=o; save(); };
if (db.setOpen) $('#setMore').click();
/* tipske plošče: samo splošne vrste plošč, brez blagovnih znamk */
const PRESETS = [
  {name:'Iveral', l:2790, w:2060, t:18},
  {name:'MDF 18', l:2800, w:2070, t:18},
  {name:'HDF 3', l:2800, w:2070, t:3},
  {name:'Vezana breza 18', l:2500, w:1250, t:18},
  {name:'OSB 18', l:2500, w:1250, t:18},
];
if (!Array.isArray(db.lib)) db.lib = [];
const skey = p => (p.name+'|'+p.l+'|'+p.w).toLowerCase();
let menuItems = [];
function openPicker(i, btn){
  closePicker();
  menuItems = [];
  const sec = (list, title, tag)=>{
    if (!list.length) return '';
    return `<div class="lbl mh">${title}</div>` + list.map((p,j)=>{ const k=menuItems.push(p)-1;
      return `<button class="opt" data-k="${k}"><span>${esc(p.name)}</span>${tag==='lib'?`<span class="mono"><span class="rm" data-rm="${j}" title="Odstrani iz knjižnice">×</span></span>`:''}</button>`; }).join('');
  };
  const m = document.createElement('div');
  m.className='menu'; m.dataset.for=i;
  m.innerHTML = `<button class="more" data-lib>+ Moja plošča</button>` + sec(db.lib,'Moje plošče','lib') + sec(PRESETS,'Tipske');
  btn.closest('td').appendChild(m);
}
function closePicker(){ document.querySelectorAll('.menu').forEach(m=>m.remove()); }
document.addEventListener('click', e=>{
  const pk = e.target.closest('[data-pick]');
  if (pk){ e.stopPropagation(); const open = pk.closest('td').querySelector('.menu'); open ? closePicker() : openPicker(+pk.dataset.pick, pk); return; }
  const rm = e.target.closest('[data-rm]');
  if (rm){ e.stopPropagation(); db.lib.splice(+rm.dataset.rm,1); save(); const m=rm.closest('.menu'); const i=+m.dataset.for; openPicker(i, m.closest('td').querySelector('.pick')); return; }
  if (e.target.closest('[data-lib]')){ closePicker(); openLib(); return; }
  const op = e.target.closest('.opt');
  if (op){
    const i = +op.closest('.menu').dataset.for, p = menuItems[+op.dataset.k], s = P.stock[i];
    pushUndo('stock'); s.name=p.name; s.l=p.l; s.w=p.w; if (+p.t>0) s.t=+p.t; if (+p.price>0) s.price=+p.price;
    closePicker(); renderStock(); changed(); return;
  }
  if (!e.target.closest('.menu')) closePicker();
});
document.addEventListener('keydown', e=>{ if (e.key==='Escape') closePicker(); });
/* ---------- obdelave: utori in luknje ---------- */
const isBarMat = m => (P.mats[m]||{}).kind==='bar';
const opsOn = m => !isBarMat(m);
/* ===== FUNKCIJE =====
   MISSION:CUTLIST je v celoti brezplačen: brez licenc, brez plačljivih funkcij, brez registracije. Vse aktivne funkcije so 'free'.
   Tabela in can() ne zaklepata ničesar (nevtralen vmesnik).
   Licenčna koda je arhivirana izven projekta (zasebni arhiv, glej CLAUDE.md). */
const FEATURE_ACCESS = {
  edgeBand:'free', notes:'free', machining:'free', pdf:'free', xlsx:'free', csv:'free', dxf:'free',
  shareLink:'free', zipAll:'free'
};
/* DEV_OPEN ostane true (odločitev lastnika). Ker ni zaklenjenih funkcij, nima učinka. */
const DEV_OPEN = true;
const can = f => FEATURE_ACCESS[f]==='free' || DEV_OPEN;
const partOps = p => (opsOn(p.m||0) && Array.isArray(p.ops)) ? p.ops : [];
/* globine obdelav. Stari projekti nimajo o.dep: privzetek se samo IZRAČUNA (nič se ne zapiše v podatke).
   Utor ima globino od vedno v o.d. Izrez in okrogel izrez sta skoznja (globina = debelina materiala, se ne vnaša). */
const opAlong = (p,side) => side<2 ? +p.l : +p.w;
// obdelava na vseh enakih kosih (cnt prazno) ali na cnt kosih od k0 naprej
const opQty = p => Math.max(1, Math.floor(+p.qty||1));
const opInstN = (p,o) => (o.cnt==null || o.cnt==='' || +o.cnt >= opQty(p)) ? opQty(p) : Math.max(0, Math.floor(+o.cnt));
const opOn = (p,o,k) => { const q = opQty(p); if (opInstN(p,o) >= q) return true; return ((k - (+o.k0||0)) % q + q) % q < opInstN(p,o); };
const opsAt = (p,k) => (k==null) ? p : Object.assign({}, p, {ops:(p.ops||[]).filter(o=>opOn(p,o,k))});
function opPt(p, side, a, off){ if (side===0) return [a, off]; if (side===1) return [a, +p.w-off]; if (side===2) return [off, a]; return [+p.l-off, a]; }
function opHoles(p, o){
  const len = opAlong(p, o.side), out = [];
  if (o.t==='luknje'){ if (o.pitch>0) for (let a=o.from; a<=len-o.from+0.01; a+=o.pitch) out.push(a); }
  else if (o.t==='tecaji'){ const n=Math.max(1,Math.round(o.n||1)); if (n===1) out.push(len/2); else for (let i=0;i<n;i++) out.push(o.from + (len-2*o.from)*i/(n-1)); }
  else if (o.t==='mozniki'){ out.push(o.from); if (o.pitch>0) for (let a=o.from+o.pitch; a<len-o.from-o.pitch/2; a+=o.pitch) out.push(a); if (len-o.from>o.from) out.push(len-o.from); }
  return out.map(a=>opPt(p,o.side,a,o.off));
}
const cutSize = o => o.t==='krog' ? [2*(+o.r||0), 2*(+o.r||0)] : [+o.l||0, +o.w||0];
const isCut = o => o.t==='izrez' || o.t==='krog';
function syncCut(p, o){ const len = opAlong(p,o.side), across = o.side<2 ? +p.w : +p.l, [cl, cw] = cutSize(o);
  if (o.ca!==false) o.from = Math.round((len - cl)/2*2)/2;
  if (o.cx===true) o.off = Math.round((across - cw)/2*2)/2; }
function opCut(p, o){ // izrez za korito ali kuhalno ploščo: [x,y,w,h] v koordinatah kosa
  syncCut(p, o);
  const [l, w] = cutSize(o), off=+o.off||0, a=+o.from||0;
  if (o.side===0) return [a, off, l, w]; if (o.side===1) return [a, +p.w-off-w, l, w];
  if (o.side===2) return [off, a, w, l]; return [+p.l-off-w, a, w, l];
}
function opGroove(p, o){ // [x,y,w,h] v koordinatah kosa
  const len = opAlong(p,o.side), w=+o.w||0;
  if (o.side===0) return [0, o.off, len, w]; if (o.side===1) return [0, +p.w-o.off-w, len, w];
  if (o.side===2) return [o.off, 0, w, len]; return [+p.l-o.off-w, 0, w, len];
}
// map: (x,y) kosa -> (X,Y) risbe; trans = zasukan (dolžina navpično)
function opsDraw(p, ox, oy, trans, small, minR){
  let s=''; const M=(x,y)=> trans ? [ox+y, oy+x] : [ox+x, oy+y];
  for (const o of partOps(p)){
    if (o.t==='krog'){ const g=opCut(p,o), c=M(g[0]+g[2]/2, g[1]+g[3]/2); s += `<circle class="opc" cx="${c[0]}" cy="${c[1]}" r="${+o.r||0}"/>`; continue; }
    if (o.t==='izrez'){ const g=opCut(p,o), a=M(g[0],g[1]), b=M(g[0]+g[2],g[1]+g[3]);
      const offc = Math.min(+o.l||0, +o.w||0) >= (+P.minOff||0) && (+P.minOff||0) > 0;
      s += `<rect class="opc${offc?' off':''}" x="${Math.min(a[0],b[0])}" y="${Math.min(a[1],b[1])}" width="${Math.abs(b[0]-a[0])}" height="${Math.abs(b[1]-a[1])}" rx="${+o.r||0}"/>`; continue; }
    if (o.t==='utor'){ const g=opGroove(p,o), a=M(g[0],g[1]), b=M(g[0]+g[2],g[1]+g[3]);
      s += `<rect class="opg" x="${Math.min(a[0],b[0])}" y="${Math.min(a[1],b[1])}" width="${Math.abs(b[0]-a[0])}" height="${Math.abs(b[1]-a[1])}" stroke-dasharray="${small?'2 2':'5 4'}"/>`; }
    else for (const [x,y] of opHoles(p,o)){ const [X,Y]=M(x,y); s += `<circle class="${o.t==='tecaji'?'oph':'opd'}" cx="${X}" cy="${Y}" r="${Math.max((+o.dia||1)/2, minR||0)}"/>`; }
  }
  return s;
}
function opsCount(p, total){ const c={groove:0, holes:0, hinges:0, dowels:0, cutouts:0}; for (const o of partOps(p)){ const f = total ? opInstN(p,o) : 1; if (isCut(o)) c.cutouts+=f; else if (o.t==='utor') c.groove += opAlong(p,o.side)*f; else { const n=opHoles(p,o).length*f; if (o.t==='luknje') c.holes+=n; else if (o.t==='tecaji') c.hinges+=n; else c.dowels+=n; } } return c; }
function opsCode(p){
  const c=opsCount(p), out=[], g=partOps(p).filter(o=>o.t==='utor').length;
  if (g) out.push(L(`utor ${g}×`,`groove ${g}×`)); if (c.holes) out.push(`Ø5 ${c.holes}×`); if (c.hinges) out.push(`Ø35 ${c.hinges}×`); if (c.dowels) out.push(L(`moznik ${c.dowels}×`,`dowel ${c.dowels}×`)); if (c.cutouts) out.push(L(`izrez ${c.cutouts}×`,`cutout ${c.cutouts}×`));
  return out.join(' · ') || '–';
}
function opPr(m){ const x=P.mats[m]||{}; const pr = x.opPrice = x.opPrice||{}; if (pr.hole!==undefined){ ['holes','hinges','dowels'].forEach(k=>{ if (pr[k]===undefined) pr[k]=pr.hole; }); delete pr.hole; } return pr; }
function opsCost(){ let t=0; P.parts.forEach(p=>{ const pr=opPr(p.m||0), c=opsCount(p, true), q=(Math.floor(+p.qty)||0) ? 1 : 0; t += q*(c.holes*(+pr.holes||0) + c.hinges*(+pr.hinges||0) + c.dowels*(+pr.dowels||0) + c.cutouts*(+pr.cutouts||0) + c.groove/1000*(+pr.groove||0)); }); return t; }

/* robni trak: e = [D1, D2, Š1, Š2] (robovi ob dolžini in ob širini) */
const edges = p => Array.isArray(p.e) ? p.e.map(v=>v?1:0) : [0,0,0,0];
const bandMM = p => { if (!bandOf(p.m||0)) return 0; const e=edges(p); return ((e[0]+e[1])*(+p.l||0) + (e[2]+e[3])*(+p.w||0)) * (Math.floor(+p.qty)||0); };
const edgeCode = p => { const e=edges(p), d=e[0]+e[1], w=e[2]+e[3]; return [d?d+L('D','L'):'', w?w+L('Š','W'):''].filter(Boolean).join(' + ') || '–'; };
function edgeSVG(p, i, still){
  const e=edges(p), S=[[5,5,19,5],[5,19,19,19],[5,5,5,19],[19,5,19,19]];
  const base = `<rect class="eo" x="5" y="5" width="14" height="14"/>`;
  const on = S.map((g,k)=>e[k]?`<line class="es on" x1="${g[0]}" y1="${g[1]}" x2="${g[2]}" y2="${g[3]}"/>`:'').join('');
  const hits = still ? '' : S.map((g,k)=>`<line class="hit" data-edge="${i}-${k}" data-tip="${(k<2?p.l:p.w)||'–'} mm" x1="${g[0]}" y1="${g[1]}" x2="${g[2]}" y2="${g[3]}"/>`).join('');
  return `<svg class="edge${still?' still':''}" viewBox="0 0 24 24" aria-label="Robni trak: ${edgeCode(p)}">${base}${on}${hits}</svg>`;
}
const nn2 = i => String(i+1).padStart(2,'0');
const bandOf = m => { const x=P.mats[m]; if (!x) return null; if (!x.band || typeof x.band!=='object') x.band = {name:'', price:''}; return x.band; };
const matHasBand = m => P.parts.some(p=>(p.m||0)===m && edges(p).some(Boolean));
const matT = m => { const st=P.stock.find(x=>(x.m||0)===m && +x.t>0); return st ? +st.t : ''; };
const matName = m => { const st=P.stock.find(s=>(s.m||0)===m && s.name); return st ? st.name : 'Material '+nn2(m); };
let openParts = new Set(), openPid = null;
/* ===== razveljavi: dva neodvisna sistema =====
   'parts' = kosi in skupine (mere, količine, imena, robni trak, vrtenje, obdelave, opombe);
   'stock' = plošče in materiali (plošče, robni trak in cene materiala).
   Sklad hrani posnetke samo svojega dela trenutne kosovnice, zato razveljavitev v enem delu ne spremeni drugega.
   Spremembe, ki posežejo v oba dela hkrati (nov, odstranjen ali razdeljen material, kosi iz 3D, odstranitev obdelave ali
   traku z vseh kosov materiala), izpraznijo oba sklada (undoReset). 3D konstruiranje ima svojo zgodovino (HIST). */
const UNDO_KEYS = {parts:['parts','groups'], stock:['stock','mats']};
const UNDO = {parts:[], stock:[]}, undoTyping = {parts:null, stock:null};
const UNDO_INPUT = {parts:'[data-t="parts"],[data-gname]', stock:'[data-t="stock"],[data-bandm]'};
const undoSnap = d => JSON.stringify(UNDO_KEYS[d].map(k=>P[k]||[]), (k,v)=>k==='closed'?undefined:v);   // odprtost skupin ni del zgodovine
function pushUndo(d){
  const st = UNDO[d], sn = undoSnap(d); if (st.length && st[st.length-1].sn===sn) return;
  st.push({sn, t:Date.now()}); if (st.length>60) st.shift(); syncUndo();
}
function undoReset(){ UNDO.parts = []; UNDO.stock = []; undoTyping.parts = undoTyping.stock = null; syncUndo(); }
function syncUndo(){ document.querySelectorAll('[data-undo]').forEach(b=>{ b.disabled = !(UNDO[b.dataset.undo]||[]).length; }); }
function undo(d){
  const st = UNDO[d], cur = undoSnap(d);
  while (st.length && st[st.length-1].sn===cur) st.pop();
  if (!st.length){ syncUndo(); return; }
  const o = JSON.parse(st.pop().sn);
  if (d==='parts'){ const shut = new Set((P.groups||[]).filter(g=>g.closed).map(g=>g.id)); P.parts = o[0]; P.groups = o[1]; P.groups.forEach(g=>{ if (shut.has(g.id)) g.closed = true; }); }
  else { P.stock = o[0]; P.mats = o[1]; }
  undoTyping[d] = null; renderMats(); changed(); syncUndo();
}
// pred prvo spremembo v polju shrani stanje (zajem teče pred posodobitvijo podatkov); tipkanje v istem polju je en korak
document.addEventListener('input', e=>{ const t = e.target; if (!t.matches) return; for (const d in UNDO_INPUT) if (t.matches(UNDO_INPUT[d]) && undoTyping[d]!==t){ pushUndo(d); undoTyping[d] = t; } }, true);
document.addEventListener('focusout', e=>{ for (const d in undoTyping) if (undoTyping[d]===e.target) undoTyping[d] = null; });
// Ctrl/Cmd+Z: razveljavi del z zadnjo spremembo
document.addEventListener('keydown', e=>{
  if (!((e.metaKey||e.ctrlKey) && !e.shiftKey && e.key.toLowerCase()==='z')) return;
  const t = e.target; if (t.matches && t.matches('input,textarea')) return;
  e.preventDefault();
  const a = UNDO.parts[UNDO.parts.length-1], b = UNDO.stock[UNDO.stock.length-1];
  if (a || b) undo(!b || (a && a.t >= b.t) ? 'parts' : 'stock');
});
document.addEventListener('click', e=>{ const b = e.target.closest('[data-undo]'); if (b && !b.disabled) undo(b.dataset.undo); });
const UNDO_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 13.5A7.5 7.5 0 1 0 13 6" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M13 1.5v9L7.5 6z" fill="currentColor"/></svg>';
const undoBtn = (d, tip) => `<button class="ghost2 opsundo cardundo" data-undo="${d}" data-tip="${tip}" aria-label="${tip}"${(UNDO[d]||[]).length?'':' disabled'}>${UNDO_SVG}</button>`;
document.querySelectorAll('.opsundo').forEach(u=>u.innerHTML = UNDO_SVG);
const COL_UP = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 9L7 4.5 11.5 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>', COL_DOWN = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 5L7 9.5 11.5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHEV = '<svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
document.addEventListener('input', e=>{ if (!(e.target.dataset && e.target.dataset.gate!==undefined)) return; const row = e.target.closest('tr,.barrow'); if (!row) return; const on = !!e.target.value.trim(); row.querySelectorAll('.ng').forEach(x=>x.disabled = !on); });
function stockRow(s,i,lock){ const nn = !String(s.name||'').trim(); return `<tr>
    <td class="namecell">${lock ? `<input type="text" value="${esc(s.name)}" disabled class="tlock" data-tip="${L('Naziv je enak kot pri prvi plošči','Name matches the first sheet')}">` : `<input type="text" data-t="stock" data-i="${i}" data-k="name" data-gate value="${esc(s.name)}" placeholder="${L('Naziv','Name')}"><button class="pick" data-pick="${i}" title="Izberi ploščo" aria-label="Izberi ploščo">${CHEV}</button>`}</td>
    <td style="width:50px"><input type="number" data-t="stock" data-i="${i}" data-k="l" value="${esc(s.l)}"${nn?' disabled':''} class="ng"></td>
    <td style="width:50px"><input type="number" data-t="stock" data-i="${i}" data-k="w" value="${esc(s.w)}"${nn?' disabled':''} class="ng"></td>
    <td style="width:34px"><input type="number" data-t="stock" data-i="${i}" data-k="t" value="${esc(s.t??'')}" placeholder="–" min="0" step="0.5"${lock?` disabled class="tlock" data-tip="${L('Debelina je enaka kot pri prvi plošči','Thickness matches the first sheet')}"`:(nn?' disabled class="ng"':' class="ng"')}></td>
    <td style="width:48px"><input type="number" data-t="stock" data-i="${i}" data-k="price" value="${esc(s.price??'')}" placeholder="–" min="0" step="0.01"${nn?' disabled':''} class="ng"></td>
    <td style="width:24px"><button class="x" data-del="stock" data-i="${i}" data-tip="Odstrani">×</button></td></tr>`; }
/* skupine kosov: P.groups = [{id, name, m}], kos.g = id */
const grpName = p => { const g=(P.groups||[]).find(x=>x.id===p.g); return g ? g.name : ''; };
const actIn = m => { const g=(P.groups||[]).find(x=>x.id===actGrp); return g && (g.m||0)===m ? g : null; };
const grpsOf = m => (P.groups||[]).filter(g=>(g.m||0)===m);
function sortParts(){
  if (!P.groups) P.groups = [];
  const ids = new Set(P.groups.map(g=>g.id));
  P.parts.forEach(p=>{ if (p.g!=null && !ids.has(p.g)) delete p.g; });
  const ord = id => id==null ? -1 : P.groups.findIndex(g=>g.id===id);
  P.parts = P.parts.map((p,i)=>[p,i]).sort((a,b)=>ord(a[0].g)-ord(b[0].g) || a[1]-b[1]).map(x=>x[0]);
}
let dragI = null, actGrp = null, dragG = null;
document.addEventListener('mousedown', e=>{ const tr = e.target.closest && e.target.closest('tr.grow'); if (tr) tr.draggable = !e.target.closest('input,button'); });
document.addEventListener('mouseup', ()=>{ document.querySelectorAll('.ptable tr.grow').forEach(t=>t.draggable=true); });
/* klik drugam: skupina ni več izbrana (ostane odprta) */
document.addEventListener('click', e=>{
  if (actGrp==null) return;
  if (e.target.closest('tr.grow,[data-addpart],[data-paste],[data-pastego],.pastebox,[data-undo],dialog')) return;
  actGrp = null; document.querySelectorAll('.ptable tr.grow.act').forEach(t=>t.classList.remove('act')); syncAddBtn();
});
function dropTarget(e){
  if (dragI==null) return null;
  const tr = e.target.closest && e.target.closest('.ptable tr'); if (!tr) return null;
  const pm = tr.closest('.matpanel'); if (!pm || +pm.dataset.m !== (P.parts[dragI].m||0)) return null;
  return tr;
}
function clearDrop(){ document.querySelectorAll('.ptable .dropb,.ptable .dropa,.ptable .dropin').forEach(x=>x.classList.remove('dropb','dropa','dropin')); }
document.addEventListener('dragstart', e=>{
  const gr = e.target.closest && e.target.closest('tr.grow[data-gdrag]');
  if (gr && !e.target.closest('[data-drag]')){ dragG = +gr.dataset.gdrag; e.dataTransfer.effectAllowed='move'; try{ e.dataTransfer.setData('text/plain','g'+dragG); }catch(_){} setTimeout(()=>gr.classList.add('dragging'),0); return; }
  const h = e.target.closest && e.target.closest('[data-drag]'); if (!h) return;
  dragI = +h.dataset.drag; e.dataTransfer.effectAllowed='move'; try{ e.dataTransfer.setData('text/plain', String(dragI)); }catch(_){}
  const tr = h.closest('tr'); try{ e.dataTransfer.setDragImage(tr, 16, 16); }catch(_){}
  setTimeout(()=>tr.classList.add('dragging'),0);
});
function grpTarget(e){
  if (dragG==null) return null;
  const tr = e.target.closest && e.target.closest('.ptable tbody tr'); if (!tr) return null;
  const g = P.groups.find(x=>x.id===dragG), pm = tr.closest('.matpanel'); if (!g || !pm || +pm.dataset.m!==(g.m||0)) return null;
  let gid = tr.dataset.gid!==undefined ? +tr.dataset.gid : (tr.dataset.pi!==undefined ? P.parts[+tr.dataset.pi].g : undefined);
  if (gid==null || gid===dragG) return null;
  return pm.querySelector(`tr.grow[data-gid="${gid}"]`);
}
document.addEventListener('dragover', e=>{
  if (dragG!=null){ const t = grpTarget(e); if (!t) return; e.preventDefault(); clearDrop();
    const r=t.getBoundingClientRect(); t.classList.add(e.clientY < r.top+r.height/2 ? 'dropb' : 'dropa'); return; }
  const tr = dropTarget(e); if (!tr) return;
  e.preventDefault(); e.dataTransfer.dropEffect='move'; clearDrop();
  if (tr.dataset.pi!==undefined){ const r=tr.getBoundingClientRect(); tr.classList.add(e.clientY < r.top+r.height/2 ? 'dropb' : 'dropa'); }
  else tr.classList.add('dropin');
});
document.addEventListener('drop', e=>{
  if (dragG!=null){ const t = grpTarget(e); if (!t) return; e.preventDefault(); const after = t.classList.contains('dropa'), tid = +t.dataset.gid;
    pushUndo('parts'); const me = P.groups.find(x=>x.id===dragG), tg = P.groups.find(x=>x.id===tid);
    P.groups.splice(P.groups.indexOf(me),1); P.groups.splice(P.groups.indexOf(tg)+(after?1:0),0,me);
    dragG=null; clearDrop(); renderMats(); changed(); return; }
  const tr = dropTarget(e); if (!tr) return; e.preventDefault(); if (tr.dataset.pi!==undefined && +tr.dataset.pi===dragI){ dragI=null; clearDrop(); return; }
  const p = P.parts[dragI]; let g, at;
  pushUndo('parts');
  P.parts.splice(dragI,1);
  if (tr.dataset.pi!==undefined){
    const tp = P.parts.find((x,k)=>k===(+tr.dataset.pi > dragI ? +tr.dataset.pi-1 : +tr.dataset.pi));
    g = tp.g; at = P.parts.indexOf(tp) + (tr.classList.contains('dropa') ? 1 : 0);
  } else if (tr.dataset.gid!==undefined){
    g = +tr.dataset.gid; let last=-1; P.parts.forEach((x,k)=>{ if (x.g===g) last=k; }); at = last>=0 ? last+1 : P.parts.length;
  } else {
    g = undefined; const f = P.parts.findIndex(x=>(x.m||0)===(p.m||0)); at = f<0 ? P.parts.length : f;
  }
  if (g==null) delete p.g; else p.g = g;
  P.parts.splice(at,0,p);
  dragI = null; clearDrop(); renderMats(); changed();
});
document.addEventListener('dragend', ()=>{ dragI=null; dragG=null; clearDrop(); document.querySelectorAll('.ptable tr.dragging').forEach(x=>x.classList.remove('dragging')); });
function syncAddBtn(){ document.querySelectorAll('.matpanel').forEach(pm=>{ const m=+pm.dataset.m, b=pm.querySelector(`.pbody > .add [data-addpart="${m}"]`), g=actIn(m); if (b){ b.classList.toggle('ing',!!g); b.textContent = g ? `+ ${L('Kos','Part')} · ${cut(g.name||L('Skupina','Group'),16)}` : '+ Kos'; } }); }
function grpHead(g, rows){ const n = rows.reduce((a,[p])=>a+(Math.floor(+p.qty)||0),0); return `<tr class="grow${actGrp===g.id?' act':''}" data-gid="${esc(g.id)}" data-gsel="${esc(g.id)}" data-gdrag="${esc(g.id)}" draggable="true"><td colspan="6"><div class="gh"><input type="text" class="gname" data-gname="${esc(g.id)}" value="${esc(g.name)}" placeholder="${L('Ime skupine','Group name')}"><span class="lbl">${n} ${L(kosov(n),'pcs')}</span></div></td><td class="gx"><div class="ghx"><button class="x" data-delgrp="${esc(g.id)}" data-tip="${L('Odstrani skupino','Remove group')}">×</button></div></td></tr>`; }
function partsBody(m, pt){
  let h = pt.filter(([p])=>p.g==null).map(([p,i])=>partRow(p,i)).join('');
  for (const g of grpsOf(m)){
    const rows = pt.filter(([p])=>p.g===g.id);
    h += grpHead(g, rows);
    if (!g.closed) h += rows.map(([p,i])=>partRow(p,i,g.id)).join('');
  }
  return h;
}
function partRow(p,i,gid){ return `<tr data-pi="${i}"${gid!=null?' class="ing"':''}>
    <td style="width:22px"><span class="sw" draggable="true" data-drag="${i}" data-tip="${L('Povleci za premik','Drag to move')}">${i+1}</span></td>
    <td class="nm"><input type="text" data-t="parts" data-i="${i}" data-k="name" data-gate value="${esc(p.name)}" placeholder="${L('Naziv','Name')}"></td>
    <td style="width:46px"><input type="number" data-t="parts" data-i="${i}" data-k="l" value="${esc(p.l)}" placeholder="–"${String(p.name||'').trim()?'':' disabled'} class="ng"></td>
    <td style="width:46px"><input type="number" data-t="parts" data-i="${i}" data-k="w" value="${esc(p.w)}" placeholder="–"${String(p.name||'').trim()?'':' disabled'} class="ng"></td>
    <td style="width:30px"><input type="number" data-t="parts" data-i="${i}" data-k="qty" value="${esc(p.qty)}"></td>
    <td style="width:26px"><button class="rot ${p.rot?'on':''}" data-rot="${i}" data-tip="${p.rot?'Vrtenje dovoljeno':'Brez vrtenja'}" aria-label="${p.rot?'Kos se sme zasukati':'Smer vlaken zaklenjena'}" aria-pressed="${!!p.rot}"></button></td>
    <td style="width:22px"><button class="x" data-del="parts" data-i="${i}" data-tip="Odstrani">×</button></td></tr>`; }
function renderMats(){
  if (openPid!==db.cur){ openPid=db.cur; openParts=new Set(P.openParts||[]); }
  sortParts();
  const M = P.mats.length;
  let h = '';
  for (let m=0; m<M; m++){
    const st = P.stock.map((s,i)=>[s,i]).filter(([s])=>(s.m||0)===m);
    const pt = P.parts.map((p,i)=>[p,i]).filter(([p])=>(p.m||0)===m);
    const open = openParts.has(m) || !pt.length;
    const band = bandOf(m), ops = opsOn(m), opp = (P.mats[m].opPrice||{});
    h += `<aside class="matpanel" data-m="${m}">
      <div class="mhead"><span class="mname">Material ${nn2(m)}${M>1?`<span>${esc(matName(m))}</span>`:''}</span><span class="sp"></span><button class="x" data-delmat="${m}" data-tip="Odstrani" aria-label="Odstrani material">×</button></div>
      <div class="card pcard ${open?'':'collapsed'} ${pt.length||grpsOf(m).length?'':'noparts'}" data-m="${m}">
        <div class="head"><h2>Kosi (mm)</h2><span class="sp"></span>${pt.length?`<button class="tgl colbtn" ${open?`data-phide="${m}"`:`data-pedit="${m}"`} aria-expanded="${open}" data-tip="${open?L('Strni kose','Collapse parts'):L('Razširi kose','Expand parts')}" aria-label="${open?L('Strni kose','Collapse parts'):L('Razširi kose','Expand parts')}">${open?COL_UP:COL_DOWN}</button>`:''}${undoBtn('parts', L('Razveljavi zadnjo spremembo kosov','Undo last change to parts'))}</div>
        <div class="psum" data-pedit="${m}">${pt.filter(([p])=>+p.qty>0).map(([p,i])=>`<b class="sw" data-pi="${i}" title="${esc(p.name||'Kos '+(i+1))} × ${p.qty}">${i+1}</b>`).join('')}</div>
        <div class="add pedit">${pt.length ? `<button data-pedit="${m}">Uredi kose</button>` : `<button data-addpart="${m}">+ Kos</button>`}</div>
        <div class="pbody">
          <table class="ptable"><thead><tr><th></th><th>Naziv</th><th class="r">Dolž.</th><th class="r">Šir.</th><th class="r">Kol.</th><th title="Vrtenje – ali se kos sme zasukati">Vrt.</th><th></th></tr></thead>
          <tbody>${partsBody(m, pt)}</tbody></table>
          <div class="add"><button data-addpart="${m}" class="${actIn(m)?'ing':''}">${actIn(m)?`+ Kos · ${esc(cut(actIn(m).name||L('Skupina','Group'),16))}`:'+ Kos'}</button><button data-paste="${m}">Prilepi</button></div>
          <div class="pastebox" data-pastebox="${m}">
            <textarea placeholder="En kos na vrstico – iz Excela ali besedila:&#10;naziv ⇥ dolžina ⇥ širina ⇥ količina ⇥ robovi&#10;Stranica; 720; 560; 2; 1010"></textarea>
            <div class="add"><button data-pastego="${m}">Dodaj kose</button><button data-pastecancel="${m}">Prekliči</button></div>
          </div>
          <div class="add"><button class="ghost" data-addgrp="${m}">+ Skupina</button></div>
        </div>
      </div>
      <div class="card scard">
        <div class="head"><h2>${P.mats[m].kind==='bar'?'Letve (mm)':'Plošče (mm)'}</h2><span class="sp"></span>${undoBtn('stock', L('Razveljavi zadnjo spremembo plošč in materiala','Undo last change to sheets and material'))}</div>
        ${st.length ? `<table><thead><tr><th>Naziv</th><th class="r">Dolž.</th><th class="r">Šir.</th><th class="r">Deb.</th><th class="r">€</th><th></th></tr></thead>
        <tbody>${(st.forEach(([x],k)=>{ if (k>0){ x.t = st[0][0].t; x.name = st[0][0].name; } }), st.map(([s,i],k)=>stockRow(s,i,k>0)).join(''))}</tbody></table>` : ''}
        <div class="add"><button data-addstock="${m}">${P.mats[m].kind==='bar'?'+ Letev':'+ Plošča'}</button></div>
      </div>
    </aside>`;
  }
  $('#matsHost').innerHTML = h;
  P.openParts = [...openParts]; save();
  renderSteps();
  syncUndo();
}
const renderStock = renderMats, renderParts = renderMats;
document.addEventListener('input', e=>{ const d = e.target.dataset||{}; if (d.t!=='stock' || d.k!=='t') return;
  setTimeout(()=>{ const s0 = P.stock[+d.i]; if (!s0) return; const m = s0.m||0, rows = P.stock.filter(x=>(x.m||0)===m); if (rows[0]!==s0) return;
    rows.slice(1).forEach(x=>{ x.t = s0.t; const k = P.stock.indexOf(x), el = document.querySelector(`input[data-t="stock"][data-i="${k}"][data-k="t"]`); if (el) el.value = s0.t??''; }); save(); }, 0); });
document.addEventListener('input', e=>{ const d = e.target.dataset||{}; if (d.t!=='stock' || d.k!=='name') return;
  const s0 = P.stock[+d.i]; if (!s0) return; const m = s0.m||0, rows = P.stock.filter(x=>(x.m||0)===m); if (rows[0]!==s0) return;
  rows.slice(1).forEach(x=>{ x.name = s0.name; const tr = document.querySelector(`input[data-t="stock"][data-i="${P.stock.indexOf(x)}"][data-k="l"]`); const nm = tr && tr.closest('tr').querySelector('.namecell input'); if (nm) nm.value = s0.name; tr && tr.closest('tr').querySelectorAll('.ng').forEach(x=>x.disabled = !String(s0.name||'').trim()); }); });
function focusLastIn(m, cls){ const ins=document.querySelectorAll(`.matpanel[data-m="${m}"] ${cls} tbody tr:last-child input[type=text]`); if(ins[0]) ins[0].focus(); }
document.addEventListener('click', e=>{
  const b = e.target.closest('[data-gsel],[data-addgrp],[data-delgrp],[data-addstock],[data-addpart],[data-pedit],[data-phide],[data-paste],[data-pastego],[data-pastecancel],[data-delmat]');
  if (!b) return;
  const d = b.dataset;
  if (d.addstock!==undefined){ const m=+d.addstock, l=[...P.stock].reverse().find(s=>(s.m||0)===m), bar=isBarMat(m); pushUndo('stock'); P.stock.push(bar && !l ? {name:'', l:'', w:'', t:'', price:'', m} : {name:l?'':'Iveral', l:l?l.l:2790, w:l?l.w:2060, t:l?(l.t??18):18, price:l?(l.price??''):'', m}); renderMats(); changed(); focusLastIn(m,'.scard'); }
  else if (d.addpart!==undefined){ pushUndo('parts'); const m=+d.addpart, np={name:'', l:'', w:'', qty:1, rot:true, m}; const ag=actIn(m); if (ag){ np.g=ag.id; ag.closed=false; } openParts.add(m); P.parts.push(np); renderMats(); changed();
    const ni=P.parts.indexOf(np), inp=document.querySelector(`.ptable input[data-i="${ni}"][data-k="name"]`); if (inp) inp.focus(); }
  else if (d.gsel!==undefined){ const id=+d.gsel, g=P.groups.find(x=>x.id===id); if (!g) return;
    if (e.target.closest('input')){ if (actGrp!==id){ actGrp=id; g.closed=false; save(); renderMats(); const gi=document.querySelector(`[data-gname="${id}"]`); if (gi) gi.focus(); } return; }
    if (actGrp===id){ actGrp=null; g.closed=true; } else { actGrp=id; g.closed=false; }
    save(); renderMats(); }
  else if (d.addgrp!==undefined){ pushUndo('parts'); const m=+d.addgrp; if (!P.groups) P.groups=[]; const id=(P.groups.reduce((a,g)=>Math.max(a,g.id),0))+1;
    P.groups.push({id, name:L('Skupina','Group')+' '+(grpsOf(m).length+1), m}); actGrp=id; openParts.add(m); renderMats(); changed();
    const gi=document.querySelector(`[data-gname="${id}"]`); if (gi){ gi.focus(); gi.select(); } }
  else if (d.delgrp!==undefined){ const id=+d.delgrp, n=P.parts.filter(p=>p.g===id).length;
    const go=del=>{ pushUndo('parts'); if (actGrp===id) actGrp=null; if (del) P.parts=P.parts.filter(p=>p.g!==id); P.groups=P.groups.filter(g=>g.id!==id); renderMats(); changed(); };
    if (n) ask(L('Odstranim skupino?','Remove group?'), L(`Skupina ima ${n} ${kosov(n)}. Kosi bodo odstranjeni skupaj s skupino.`,`The group has ${n} parts. They will be removed together with the group.`), L('Odstrani','Remove')).then(ok=>{ if(ok) go(true); });
    else go(false); }
  else if (d.pedit!==undefined){ openParts.add(+d.pedit); renderMats(); }
  else if (d.phide!==undefined){ openParts.delete(+d.phide); renderMats(); }
  else if (d.paste!==undefined){ const box=document.querySelector(`[data-pastebox="${d.paste}"]`); box.classList.add('open'); box.querySelector('textarea').focus(); }
  else if (d.pastecancel!==undefined){ const box=document.querySelector(`[data-pastebox="${d.pastecancel}"]`); box.classList.remove('open'); box.querySelector('textarea').value=''; }
  else if (d.pastego!==undefined){
    pushUndo('parts'); const m=+d.pastego, box=document.querySelector(`[data-pastebox="${m}"]`);
    for (const ln of box.querySelector('textarea').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)){
      const sep = ln.includes('\t') ? '\t' : ln.includes(';') ? ';' : ',';
      const f = ln.split(sep).map(x=>x.trim());
      let name=''; if (isNaN(parseFloat(f[0]))) name=f.shift();
      const [l,w,q] = f.map(x=>parseFloat(String(x).replace(',','.')));
      const ef=(f[3]||'').replace(/\s/g,''); const ed=/^[01]{4}$/.test(ef)?ef.split('').map(Number):undefined;
      if (l>0 && w>0) P.parts.push(Object.assign({name, l, w, qty:q>0?Math.floor(q):1, rot:true, e:ed, m}, actIn(m)?{g:actIn(m).id}:{}));
    }
    openParts.add(m); renderMats(); changed();
  }
  else if (d.delmat!==undefined){
    const m=+d.delmat, n=P.parts.filter(p=>(p.m||0)===m).length;
    if (n){ ask('Odstranim material?', `Material ${nn2(m)} z vsemi ploščami in kosi (${n}) bo odstranjen.`, 'Odstrani').then(ok=>{ if(ok) delMat(m); }); return; }
    delMat(m); return;
  }
});
function delMat(m){
    undoReset();
    P.stock=P.stock.filter(s=>(s.m||0)!==m); P.parts=P.parts.filter(p=>(p.m||0)!==m);
    P.stock.forEach(s=>{ if(s.m>m) s.m--; }); P.parts.forEach(p=>{ if(p.m>m) p.m--; }); P.groups=(P.groups||[]).filter(g=>(g.m||0)!==m); P.groups.forEach(g=>{ if(g.m>m) g.m--; });
    P.mats.splice(m,1); openParts=new Set([...openParts].filter(x=>x!==m).map(x=>x>m?x-1:x));
    renderMats(); changed();
}
$('#addMat').onclick = ()=>{
  undoReset(); const m=P.mats.length; mstep = 'm'+m; P.mats.push({band:null});
  P.stock.push(m > 0 ? {name:'Iveral', l:2790, w:2060, t:18, price:'', m} : {name:'', l:'', w:'', t:'', price:'', m}); openParts.add(m);   // prva (nova) kosovnica: prazna, nedefinirana plošča pripravljena za vnos
  P.parts.push({name:'', l:'', w:'', qty:1, rot:true, m});
  renderMats(); changed();
  const t=document.querySelector(`.matpanel[data-m="${m}"]`); if (t){ t.scrollIntoView({behavior:'smooth', block:'center'}); const i=t.querySelector('.ptable tbody tr:last-child input[type=text]'); if(i) setTimeout(()=>i.focus(),300); }
};
function kosov(n){ const m=n%100; return m===1?'kos':m===2?'kosa':(m===3||m===4)?'kosi':'kosov'; }
function renderAll(){ migrate(P); openParts=new Set(); renderProjects(); renderSettings(); renderMats(); compute(); }

document.addEventListener('input', e=>{
  const el = e.target, t = el.dataset.t;
  if (t){
    const v = el.type==='number' ? (el.value===''?'':+el.value) : el.value;
    P[t][+el.dataset.i][el.dataset.k] = v;
    changed();
  } else if (el.dataset.bandm!==undefined){
    const b=bandOf(+el.dataset.bandm); if (b){ b[el.dataset.k] = el.type==='number' ? (el.value===''?'':+el.value) : el.value; changed(); }
  } else if (['kerf','trim','minOff'].includes(el.id)){
    P[el.id] = el.value===''?0:+el.value; changed();
  } else if (el.id==='projName'){
    P.name = el.value.trim(); save(); syncName();
  }
});
document.addEventListener('click', e=>{
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.del){ const t=b.dataset.del, i=+b.dataset.i; pushUndo(t==='parts' ? 'parts' : 'stock'); P[t].splice(i,1); renderMats(); changed(); }
  else if (b.dataset.rot!==undefined){ pushUndo('parts'); const p=P.parts[+b.dataset.rot]; p.rot=!p.rot; b.classList.toggle('on',p.rot); b.setAttribute('aria-pressed',p.rot); b.dataset.tip=p.rot?'Vrtenje dovoljeno':'Brez vrtenja'; showTip(b); changed(); }
});


/* počisti kosovnico: izbriše kose, plošče, materiale in skupine trenutne kosovnice (tudi star 3D model, če obstaja); nastavitve razreza ostanejo */
$('#clearProj').onclick = async ()=>{
  if (!await ask(L('Počistim kosovnico?','Clear the cut list?'), L(`Iz »${P.name||'Ime kosovnice…'}« bodo izbrisani vsi kosi, plošče, materiali in skupine. Nastavitve razreza ostanejo. Tega ni mogoče razveljaviti.`,`All parts, sheets, materials and groups of “${P.name||'Untitled'}” will be deleted. Cutting settings stay. This cannot be undone.`), L('Počisti','Clear'))) return;
  const keep = {kerf:P.kerf, trim:P.trim, minOff:P.minOff, grain:P.grain};
  db.projects[db.cur] = P = Object.assign(blank(), keep);
  undoReset(); save(); renderAll();
  $('#addMat').onclick();   // nova (prazna) kosovnica: material 01 je takoj dodan in odprt, prva vrstica kosa ima fokus
};

let timer;
function changed(){ save(); clearTimeout(timer); timer=setTimeout(compute, 250); }

/* ---------- rezultati ---------- */
const m2 = a => dec((a/1e6).toFixed(2));
const pct = x => dec((x*100).toFixed(1));
const fmt = n => dec(Math.round(n*10)/10);
const eur = v => v.toLocaleString(EN()?'en-IE':'sl-SI',{style:'currency',currency:'EUR'});
const pname = pi => P.parts[pi].name || ('Kos '+(+pi+1));

let LAST = null;
function compute(){
  const t0 = performance.now();
  const r = optimize(P);
  LAST = r;
  renderResults(r, performance.now()-t0);
}

/* 5×7 pikčasta pisava */
const GLYPH = {
  '0':['01110','10001','10011','10101','11001','10001','01110'],
  '1':['00100','01100','00100','00100','00100','00100','01110'],
  '2':['01110','10001','00001','00010','00100','01000','11111'],
  '3':['11111','00010','00100','00010','00001','10001','01110'],
  '4':['00010','00110','01010','10010','11111','00010','00010'],
  '5':['11111','10000','11110','00001','00001','10001','01110'],
  '6':['00110','01000','10000','11110','10001','10001','01110'],
  '7':['11111','00001','00010','00100','01000','01000','01000'],
  '8':['01110','10001','10001','01110','10001','10001','01110'],
  '9':['01110','10001','10001','01111','00001','00010','01100'],
  ',':['0','0','0','0','0','1','1'],
};
// parts: [[text, color], ...]
function dotText(parts, cell=19){
  const cols=[]; // array of {bits:[7], color}
  parts.forEach(([txt,color],pi)=>{
    [...txt].forEach((ch,ci)=>{
      const g = GLYPH[ch]; if(!g) return;
      if (cols.length) cols.push(null);
      for (let x=0;x<g[0].length;x++) cols.push({color, bits:g.map(r=>r[x]==='1')});
    });
  });
  const W=cols.length*cell, H=7*cell, r=cell*0.33;
  let s=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img">`;
  cols.forEach((c,x)=>{ for(let y=0;y<7;y++){
    const cx=x*cell+cell/2, cy=y*cell+cell/2;
    if (c && c.bits[y]) s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.color}"/>`;
    else s+=`<circle cx="${cx}" cy="${cy}" r="1.1" fill="#4A4A46"/>`;
  }});
  return s+'</svg>';
}

function renderResults(r, ms){
  const el = $('#results');
  if (!r){ el.innerHTML = '<div class="card empty">Dodaj ploščo in nekaj kosov – razrez se prikaže tukaj.</div>'; return; }
  const minOff = +P.minOff||0;
  let cutsN=0, cutLen=0; const offcuts=[];
  r.sheets.forEach((sh,si)=>{
    sh.seq = cutSeq(sh.root);
    cutsN += sh.seq.length; cutLen += sh.seq.reduce((s,c)=>s+c.len,0);
    sh.offs = isBarMat(sh.stock.m||0) ? sh.free.filter(F=>F.h >= sh.stock.W - 0.5 && F.w >= minOff).sort((a,b)=>b.w-a.w) : sh.free.filter(F=>Math.min(F.w,F.h)>=minOff).sort((a,b)=>b.w*b.h-a.w*a.h);
    sh.offs.forEach(F=>offcuts.push({si, w:F.w, h:F.h}));
  });
  const yieldR = r.partA/r.sheetA;
  const bandM = P.parts.reduce((t,p)=>t+bandMM(p),0)/1000, bandCost = P.parts.reduce((t,p)=>t+bandMM(p)/1000*(+(bandOf(p.m||0)||{}).price||0),0), opCost = opsCost(), total = r.cost + bandCost + opCost;
  const offA = offcuts.reduce((s,o)=>s+o.w*o.h,0);
  const [yi, yd] = (yieldR*100).toFixed(1).split('.');
  const filled = Math.round(yieldR*100), offDots = Math.min(100-filled, Math.round(offA/r.sheetA*100));

  const tb = `<div class="toolbar"><span class="lbl">${r.runs} razporeditev · ${ms.toFixed(0)} ms · rez ${fmt(r.k)} mm</span></div>`;

  let h = `<div class="summary"><div class="card hero">${tb}
    <div><div class="lbl" style="line-height:12px">Izkoristek – %</div>${dotText([[yi,'#F2F2EF'],[','+yd,'#77776F']])}</div>
    <div>
      <div class="legend lbl"><span><i class="f"></i>Kosi ${m2(r.partA)} m²</span><span><i class="a"></i>Ostanki ${m2(offA)} m²</span><span><i class="w"></i>Odpad ${m2(r.sheetA-r.partA-offA)} m²</span></div>
      <div class="matrix">${Array.from({length:100},(_,i)=>`<i class="${i<filled?'f':i<filled+offDots?'a':''}"></i>`).join('')}</div>
    </div>
  </div>
  <div class="stats">
    <div class="card stat y" data-jump="0" role="link" tabindex="0"><div class="lbl">Plošče · razporejeno ${r.placed}/${r.total}</div><b>${r.sheets.length}</b></div>
    <div class="card stat" data-tooffs role="link" tabindex="0"><div class="lbl">Ostanki m² · ${offcuts.length} ${kosov(offcuts.length)}</div><b>${m2(offA)}</b></div>
    <div class="card stat dim"><div class="lbl">Približna cena · EUR</div><b>${total>0?eur(total).replace(/\s?€/,''):'<span class="of" style="margin:0">–</span>'}</b></div>
  </div></div>`;

  if (r.unplaced.length){
    const g = group(r.unplaced.map(it=>it.pi));
    h += `<div class="warn"><div class="lbl">Ni razporejeno</div>${Object.entries(g).map(([pi,n])=>`${esc(pname(pi))} × ${n}`).join(', ')} – prevelik za plošče.</div>`;
  }

  // združi plošče po materialu, enake razporeditve skupaj
  const mats = new Map();
  r.sheets.forEach((sh,si)=>{
    sh.si = si;
    sh.sig = JSON.stringify(sh.parts.map(p=>[p.x,p.y,p.w,p.h,p.part.pi]));
    const key = (sh.stock.m||0)+'|'+sh.stock.name+'|'+sh.stock.L+'|'+sh.stock.W;
    if (!mats.has(key)) mats.set(key, {st:sh.stock, groups:[]});
    const m = mats.get(key), last = m.groups[m.groups.length-1];
    if (last && last.sig===sh.sig) last.list.push(sh); else m.groups.push({sig:sh.sig, list:[sh]});
  });
  const nn = i => sheetLab(i);
  const seqs = [];
  for (const {st, groups} of mats.values()){
    const all = groups.flatMap(g=>g.list);
    const pA = all.reduce((s,sh)=>s+sh.parts.reduce((t,p)=>t+p.w*p.h,0),0);
    const cnt = all.reduce((s,sh)=>s+sh.parts.length,0);
    h += `<article class="card mat">
      <div class="mat-head">
        <div><div class="lbl">Material ${String((st.m||0)+1).padStart(2,"0")}</div><h2>${esc(st.name)}</h2></div>
        <div class="mat-meta">
          ${mats.size>1?`<div><div class="lbl">${isBarMat(st.m||0)?'Letve':'Plošče'}</div><b class="mono">${all.length}</b></div>
          <div><div class="lbl">Kosi</div><b class="mono">${cnt}</b></div>
          <div><div class="lbl">Izkoristek</div><b class="mono">${pct(pA/(all.length*st.L*st.W))} %</b></div>
          ${st.price>0?`<div><div class="lbl">Cena</div><b class="mono">${eur(all.length*st.price)}</b></div>`:''}`:''}
        </div>
      </div>
      ${(groups.forEach(g=>g.list.forEach(x=>x.gid=g.list[0].si)),'')}<div class="mat-strip"${isBarMat(st.m||0)?' hidden':''}>${all.map(sh=>{ const u=sh.parts.reduce((t,p)=>t+p.w*p.h,0)/(st.L*st.W); return `<a href="#sheet-${sh.gid}" data-jump="${sh.gid}" title="${nn(sh.si)} · ${pct(u)} %"><span class="b"><i style="height:${Math.round(u*100)}%"></i></span><span class="lbl">${nn(sh.si)} · ${pct(u)} %</span></a>`; }).join('')}</div>`;
    if (isBarMat(st.m||0)){ h += barStripsHTML(st, groups, nn, seqs) + `</article>`; continue; }
    for (const grp of groups){
      const sh = grp.list[0], si = sh.si, rep = grp.list.length;
      const used = sh.parts.reduce((t,p)=>t+p.w*p.h,0)/(st.L*st.W);
      const g = group(sh.parts.map(p=>p.part.pi));
      const label = rep>1 ? `${nn(si)}–${nn(grp.list[rep-1].si)}` : nn(si);
      if (sh.seq.length) seqs.push({sh, si, rep, label, mat:st.name});
      h += `<section class="sheet" id="sheet-${si}">
        <div class="sheet-row">
          <div class="sheet-side">
            <div class="n">${label}</div>
            <div class="tags">${rep>1?`<span class="pill acc">× ${rep}</span>`:''}<span class="pill">${pct(used)} %</span></div>
            <div class="dim mono">${st.L} × ${st.W}${st.T?` × ${st.T}`:''} <span>mm</span></div>
            <div class="lbl">kosi ${sh.parts.length}${rep>1?' / ploščo':''} · rezi ${sh.seq.length}</div>
            <div class="plist">${Object.entries(g).map(([pi,n])=>`<span data-pi="${pi}"><b class="sw">${+pi+1}</b><em>${esc(pname(pi))}</em><span class="mono">× ${n*rep}</span></span>`).join('')}</div>
          </div>
          <div class="sh-svg">${sheetSVG(sh,si)}</div>
        </div>
      </section>`;
    }
    h += `</article>`;
  }

  h += `<div class="cols">`;
  offcuts.forEach(o=>{ o.key = `${o.si}:${Math.round(o.w)}x${Math.round(o.h)}`; });
  h += `<div class="card offcard"><div class="head"><h2>Ostanki</h2><span class="lbl">≥ ${minOff} mm</span></div>${offcuts.length?`<table class="off"><thead><tr><th>Plošča</th><th class="r">Mera</th><th class="r">Deb.</th><th class="r">m²</th></tr></thead><tbody>
    ${offcuts.map(o=>`<tr><td class="m">${sheetLab(o.si)}</td><td class="r m">${fmt(o.w)} × ${fmt(o.h)}</td><td class="r m">${r.sheets[o.si].stock.T||'–'}</td><td class="r m">${m2(o.w*o.h)}</td></tr>`).join('')}
    </tbody></table>`:'<p class="hint">Ni uporabnih ostankov.</p>'}</div>`;
  h += `<div class="card"><div class="head"><h2>Seznam kosov</h2></div><table class="off"><thead><tr><th></th><th>Kos</th><th class="r">Mera</th><th class="r">Deb.</th><th class="r">Kol.</th></tr></thead><tbody>
    ${P.parts.map((p,i)=>(+p.l>0&&+p.w>0&&+p.qty>0)?`<tr data-pi="${i}"><td style="width:30px"><span class="sw">${i+1}</span></td><td>${esc(p.name)}</td><td class="r m">${p.l} × ${p.w}</td><td class="r m">${matT(p.m||0)||'–'}</td><td class="r m">${p.qty}</td></tr>`:'').join('')}
    </tbody></table></div>`;
  h += `</div>`;
  if (seqs.length){
    h += `<details class="card seqcard"><summary><span class="t">Zaporedje rezov</span><span class="lbl">${L('ocena','est.')} ${fmtTime(cutTimeMin(r))} · ${cutsN} ${L('rezov','cuts')} · ${fmt(cutLen/1000)} m</span><span class="tog"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg></span></summary><div class="seqbody">
      ${seqs.map(({sh,si,rep,label,mat})=>`<div class="seqblk"><div class="seqh"><span class="n">${label}</span><span class="lbl">${esc(mat)}${rep>1?` · ponovi ${rep}×`:''} · rezi ${sh.seq.length}</span></div>
        <table class="seq"><thead><tr><th>#</th><th>Kos</th><th>Rez</th><th class="r">Prislon</th><th>Dobiš</th></tr></thead><tbody>
        ${sh.seq.map((c,ci)=>{ const f=c.first; const gives=f.part?`<b class="sw" style="margin-right:8px">${f.part.pi+1}</b>${esc(pname(f.part.pi))}`:`<span style="color:var(--mute)">trak ${fmt(f.w)} × ${fmt(f.h)}</span>`;
          return `<tr data-cut="${si}-${ci}"><td class="c m">${ci+1}</td><td class="m">${fmt(c.node.w)} × ${fmt(c.node.h)}</td><td>${c.d==='H'?'Vzdolžno':'Prečno'}</td><td class="r m"><b>${fmt(c.at)}</b></td><td>${gives}</td></tr>`;}).join('')}
        </tbody></table></div>`).join('')}
    </div></details>`;
  }

  el.innerHTML = h;
}

function group(arr){ const g={}; arr.forEach(x=>g[x]=(g[x]||0)+1); return g; }
/* palice: razrez kot trakovi */
function barStripsHTML(st, groups, nn, seqs){
  const maxL = Math.max(...groups.map(g=>g.list[0].stock.L)), W = 1000, sc = W / maxL, H = 44;
  const mono = 'font-family="IBM Plex Mono, ui-monospace, monospace"';
  const all = groups.flatMap(g=>g.list), g0 = group(all.flatMap(sh=>sh.parts.map(p=>p.part.pi)));
  let rows = '';
  for (const grp of groups){
    const sh = grp.list[0], si = sh.si, rep = grp.list.length, bw = sh.stock.L*sc;
    const label = rep>1 ? `${nn(si)}–${nn(grp.list[rep-1].si)}` : nn(si);
    if (sh.seq.length) seqs.push({sh, si, rep, label, mat:st.name});
    const pc = v => (v/maxL*100).toFixed(3) + '%';
    let svg = `<div class="bstrip" style="width:${pc(sh.stock.L)};aspect-ratio:${sh.stock.L}/${sh.stock.W}">`;
    sh.offs.forEach(F=>{ svg += `<span class="bo" style="left:${(F.x/sh.stock.L*100).toFixed(3)}%;width:${(F.w/sh.stock.L*100).toFixed(3)}%"><i>${fmt(F.w)}</i></span>`; });
    sh.parts.forEach(p=>{ const vert = Math.abs(p.w - p.part.l) > 0.5 && Math.abs(p.h - p.part.l) < 0.5, x = vert ? p.y : p.x, w = vert ? p.h : p.w, pi = p.part.pi;
      svg += `<span class="p" data-pi="${pi}" data-pk="${p.part.k??''}" style="left:${(x/sh.stock.L*100).toFixed(3)}%;width:${(w/sh.stock.L*100).toFixed(3)}%" title="${esc(pname(pi))} · ${fmt(p.part.l)} mm"><i>${fmt(p.part.l)}</i></span>`; });
    svg += `</div>`;
    rows += `<div class="barline" id="sheet-${si}"><div class="bn"><span class="n">${label}</span>${rep>1?`<span class="pill acc">× ${rep}</span>`:''}<span class="bm mono">${fmt(sh.stock.L)}</span></div><div class="bsvg">${svg}</div></div>`;
  }
  return `<section class="sheet barsec"><div class="sheet-row">
      <div class="sheet-side">
        <div class="dim mono">${fmt(st.L)} × ${fmt(st.W)}${st.T?` × ${st.T}`:''} <span>mm</span></div>
        <div class="lbl">${L('letev','bars')} ${all.length} · ${L('kosi','parts')} ${all.reduce((a,sh)=>a+sh.parts.length,0)}</div>
        <div class="plist">${Object.entries(g0).map(([pi,n])=>`<span data-pi="${pi}"><b class="sw">${+pi+1}</b><em>${esc(pname(pi))}</em><span class="mono">× ${n}</span></span>`).join('')}</div>
      </div>
      <div class="barrows">${rows}</div>
    </div></section>`;
}

/* tehnična risba plošče */
function sheetSVG(sh, si){
  const L=sh.stock.L, W=sh.stock.W, fs=36, pad=8;
  let s = `<svg viewBox="${-pad} ${-pad} ${L+2*pad} ${W+2*pad}" xmlns="http://www.w3.org/2000/svg">`;
  // plošča (odpad)
  s += `<rect x="0" y="0" width="${L}" height="${W}" fill="#E4E4E1" stroke="#161616" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  // ostanki
  for (const F of sh.offs){
    s += `<rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" fill="#FFF2A8" stroke="#B38F00" stroke-dasharray="6 5" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    s += label(F.x,F.y,F.w,F.h,[[`${fmt(F.w)} × ${fmt(F.h)}`]],'#6E5700',true);
  }
  // kosi
  for (const p of sh.parts){
    const pi=p.part.pi, n=pi+1, nm=P.parts[pi].name||'', dims=`${fmt(p.part.l)} × ${fmt(p.part.w)}`;
    s += `<g class="p" data-pi="${pi}" data-pk="${p.part.k??''}"><rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}"/>`;
    { const e=edges(P.parts[pi]); if (e.some(Boolean)){ const rot = p.w!==p.part.l && p.part.l!==p.part.w, t=Math.min(12, p.w/8, p.h/8);
      const top=[p.x,p.y,p.w,t], bot=[p.x,p.y+p.h-t,p.w,t], lef=[p.x,p.y,t,p.h], rig=[p.x+p.w-t,p.y,t,p.h];
      const sides = rot ? [lef,rig,top,bot] : [top,bot,lef,rig];
      sides.forEach((c,k)=>{ if (e[k]) s += `<rect class="band" x="${c[0]}" y="${c[1]}" width="${c[2]}" height="${c[3]}"/>`; });
      } }
    s += opsDraw(opsAt(P.parts[pi], p.part.k), p.x, p.y, p.w!==p.part.l && p.part.l!==p.part.w, false);
    { // številka v krogu na sredini, pred mero
      const f = Math.min(46, p.h/2.4, (p.w*0.88)/(1.5+0.5+dims.length*0.56)), rot = f<16 && p.h>p.w;
      const W2 = rot ? p.h : p.w, H2 = rot ? p.w : p.h, f2 = rot ? Math.min(46, H2/2.4, (W2*0.88)/(1.5+0.5+dims.length*0.56)) : f;
      if (f2 >= 16){
        const r=f2*0.75, gap=f2*0.45, tw=dims.length*f2*0.56, tot=2*r+gap+tw, cx0=p.x+p.w/2, cy0=p.y+p.h/2;
        const tr = rot ? ` transform="rotate(-90 ${cx0} ${cy0})"` : '';
        const ccx = cx0 - tot/2 + r;
        s += `<g${tr}><circle cx="${ccx}" cy="${cy0}" r="${r}" stroke-width="1" vector-effect="non-scaling-stroke"/><text class="mono" x="${ccx}" y="${cy0}" font-size="${f2*0.8}" text-anchor="middle" dy=".36em">${n}</text>`;
        s += `<text x="${ccx+r+gap}" y="${cy0}" font-size="${f2}" font-weight="500" dominant-baseline="central">${esc(dims)}</text></g>`;
      } else {
        s += label(p.x,p.y,p.w,p.h,[[`${n} · ${dims}`],[String(n)]],null,false);
      }
    }
    s += `</g>`;
  }
  // rezi: ena črta na sredini reza namesto dveh robov kosov
  { const k = (LAST&&LAST.k)||0;
    sh.seq.forEach(c=>{ const n=c.node, m=c.pos+k/2;
      s += c.d==='H' ? `<line class="cl" x1="${n.x}" y1="${m}" x2="${n.x+n.w}" y2="${m}"/>` : `<line class="cl" x1="${m}" y1="${n.y}" x2="${m}" y2="${n.y+n.h}"/>`; });
    // pri obrezu robov še obris uporabne površine
    const R=sh.root; if (R.x>0) s += `<rect x="${R.x}" y="${R.y}" width="${R.w}" height="${R.h}" fill="none" class="cl"/>`;
  }
  // rezi (vidni ob prehodu čez zaporedje)
  sh.seq.forEach((c,ci)=>{
    const n=c.node;
    const [x1,y1,x2,y2] = c.d==='H' ? [n.x,c.pos,n.x+n.w,c.pos] : [c.pos,n.y,c.pos,n.y+n.h];
    s += `<line class="cut" data-cut="${si}-${ci}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    s += `<text class="cutn mono" data-cut="${si}-${ci}" x="${(x1+x2)/2}" y="${(y1+y2)/2}" font-size="${fs*1.4}" text-anchor="middle" dy=".36em" stroke="#fff" stroke-width="10" paint-order="stroke">${ci+1}</text>`;
  });
  return s + `</svg>`;
}

// besedilo v pravokotnik; cands = seznam variant vrstic (prva, ki se prilega)
function label(x,y,w,h,cands,fill,mono){
  const fit = (W,H,ls)=>Math.min(48, H/(ls.length*1.35+0.2), W*0.88/(Math.max(...ls.map(t=>t.length))*(mono?0.62:0.56)));
  const mins = [20,17,14];
  for (let i=0;i<cands.length;i++){
    const ls=cands[i];
    for (const rot of [false,true]){
      const W=rot?h:w, H=rot?w:h, f=fit(W,H,ls);
      if (f>=mins[Math.min(i,2)]){
        const cx=x+w/2, cy=y+h/2, tr=rot?` transform="rotate(-90 ${cx} ${cy})"`:'';
        const fl = fill?` fill="${fill}"`:'', cl = mono?' class="mono"':'';
        if (ls.length===1) return `<text${cl} x="${cx}" y="${cy}" font-size="${f}" text-anchor="middle" dy=".36em" font-weight="500"${fl}${tr}>${esc(ls[0])}</text>`;
        return `<text x="${cx}" y="${cy}" font-size="${f}" text-anchor="middle"${fl}${tr}><tspan x="${cx}" dy="-0.15em" font-weight="500">${esc(ls[0])}</tspan><tspan class="d mono" x="${cx}" dy="1.35em" font-size="${f*0.78}">${esc(ls[1])}</tspan></text>`;
      }
    }
  }
  return '';
}

// poudarki ob prehodu z miško
document.addEventListener('mouseover', e=>{
  document.querySelectorAll('svg .hl, .hi').forEach(n=>n.classList.remove('hl','hi'));
  const tr = e.target.closest('tr[data-cut]');
  if (tr) document.querySelectorAll(`svg [data-cut="${tr.dataset.cut}"]`).forEach(n=>n.classList.add('hl'));
  const pe = e.target.closest('[data-pi]');
  if (pe){ document.querySelectorAll(`[data-pi="${pe.dataset.pi}"]`).forEach(n=>n.classList.add('hi'));
    const p = P.parts[+pe.dataset.pi]; if (p && p.g!=null && !document.querySelector(`.ptable tr[data-pi="${pe.dataset.pi}"]`)) document.querySelectorAll(`.ptable tr.grow[data-gid="${p.g}"]`).forEach(n=>n.classList.add('hi')); }
});
let openedForPrint=[];
window.addEventListener('beforeprint',()=>{ openedForPrint=[...document.querySelectorAll('details:not([open])')]; openedForPrint.forEach(d=>d.open=true); });
window.addEventListener('afterprint',()=>{ openedForPrint.forEach(d=>d.open=false); });

/* plavajoči gumbi: rezerviraj prostor v glavi */
$('#burger').onclick = e=>{ e.stopPropagation(); expMenu().classList.remove('open'); const o=!document.body.classList.contains('navopen'); document.body.classList.toggle('navopen',o); $('#burger').setAttribute('aria-expanded',o); };
document.addEventListener('click', e=>{ if (document.body.classList.contains('navopen') && !e.target.closest('.proj,#burger')){ document.body.classList.remove('navopen'); $('#burger').setAttribute('aria-expanded',false); } });
['#clearProj','#installBtn'].forEach(id=>$(id).addEventListener('click',()=>document.body.classList.remove('navopen')));
function fitFloat(){ const f=$('#floatbar'); if(f) document.documentElement.style.setProperty('--fbw', (f.offsetWidth+8)+'px');
  const c=$('#clearProj'), a=(c && c.offsetWidth) ? c : $('#floatbar'), x=$('#expBtn'); if (a && x && a.offsetWidth){ const w=x.getBoundingClientRect().right - a.getBoundingClientRect().left; document.documentElement.style.setProperty('--expw', Math.max(216,Math.round(w))+'px'); } else document.documentElement.style.removeProperty('--expw'); }
fitFloat(); window.addEventListener('resize', fitFloat); if (document.fonts) document.fonts.ready.then(fitFloat);

/* sendvič */

/* levi stolpec: lepljiv, a brez lastnega drsenja */
function fitLeft(){ const l=document.querySelector('.leftcol'); if(!l) return; const t=Math.min(24, innerHeight - l.offsetHeight - 24); document.documentElement.style.setProperty('--lt', t+'px'); }
window.addEventListener('resize', fitLeft); new ResizeObserver(fitLeft).observe(document.querySelector('.leftcol'));

/* potrditev */
function ask(title, text, yes='Izbriši', info=false){
  return new Promise(res=>{
    const d=$('#askDlg'); $('#askTitle').textContent=title; $('#askText').textContent=text||''; $('#askYes').textContent=yes; $('#askNo').hidden=!!info;
    const done=v=>{ d.close(); res(v); };
    $('#askYes').onclick=()=>done(true); $('#askNo').onclick=()=>done(false); d.oncancel=e=>{ e.preventDefault(); done(false); };
    d.showModal(); $('#askNo').focus();
  });
}

/* hitri opisi */
const tipEl = document.createElement('div'); tipEl.className='qtip'; document.body.appendChild(tipEl);
function showTip(el){
  const host = el.closest('dialog[open]') || document.body; if (tipEl.parentNode!==host) host.appendChild(tipEl);
  tipEl.textContent = el.dataset.tip; tipEl.classList.add('on');
  const r = el.getBoundingClientRect(), w = tipEl.offsetWidth;
  if (el.dataset.tipPos === 'left'){ tipEl.style.left = Math.max(8, r.left - w - 10) + 'px'; tipEl.style.top = (r.top + r.height/2 - tipEl.offsetHeight/2) + 'px'; return; }
  tipEl.style.left = Math.max(8, Math.min(innerWidth-w-8, r.left + r.width/2 - w/2)) + 'px';
  tipEl.style.top = (r.bottom + 8) + 'px';
}
document.addEventListener('mouseover', e=>{ const el=e.target.closest && e.target.closest('[data-tip]'); if (el) showTip(el); else tipEl.classList.remove('on'); });
document.addEventListener('scroll', ()=>tipEl.classList.remove('on'), true);


/* knjižnice s spleta (samo ob pošiljanju) */
const libs = {};
function loadLib(url, check, sri){
  if (check()) return Promise.resolve();
  if (!libs[url]) libs[url] = new Promise((res,rej)=>{ const sc=document.createElement('script'); sc.src=url; if (sri){ sc.integrity=sri; sc.crossOrigin='anonymous'; } sc.onload=()=>res(); sc.onerror=()=>{ delete libs[url]; rej(new Error('net')); }; document.head.appendChild(sc); });
  return libs[url];
}
const loadPDF = ()=>loadLib('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', ()=>window.jspdf, 'sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk');
const loadZIP = ()=>loadLib('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js', ()=>window.JSZip, 'sha384-+mbV2IY1Zk/X1p/nWllGySJSUN8uMs+gUAN10Or95UBH0fpj6GfKgPmgC5EXieXG');

/* PDF: strani narišemo kot SVG (mm) in jih zapečemo v sliko – šumniki ostanejo pravilni */
const PDFCSS = `text{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;fill:#161616}.mono{font-family:"IBM Plex Mono",Menlo,monospace}.up{letter-spacing:.08em}[vector-effect=non-scaling-stroke]{stroke-width:2.2px}.cl{stroke-width:2.2px !important}
.p rect{fill:#fff;stroke:none}.cl{stroke:#161616;stroke-width:1;vector-effect:non-scaling-stroke}.p text{fill:#161616}.p .d{fill:#8C8C87}.p circle{fill:none;stroke:#161616}.p rect.band{fill:#E2E2DE;stroke:none}.p rect.ol{fill:none}.p rect.opg{fill:#DADAD5;stroke:#161616;stroke-width:1;vector-effect:non-scaling-stroke}.p circle.opd{fill:#161616;stroke:none}.p circle.oph{fill:#fff;stroke:#161616;stroke-width:1;vector-effect:non-scaling-stroke}.cut,.cutn{display:none}`;
const PX_W = 2480, PX_H = 3508; // 300 dpi
const pg = body => `<svg xmlns="http://www.w3.org/2000/svg" width="${PX_W}" height="${PX_H}" viewBox="0 0 210 297"><style>${PDFCSS}</style><rect width="210" height="297" fill="#fff"/>${body}</svg>`;
const tx = (x,y,str,o={}) => (str=tr(str), o.u&&(str=String(str).toUpperCase()), `<text${o.u?' class="mono up"':''} x="${x}" y="${y}" font-size="${o.s||3.2}"${o.w?` font-weight="${o.w}"`:''}${o.a?` text-anchor="${o.a}"`:''}${o.c?` style="fill:${o.c}"`:''}${o.m?' class="mono"':''}>${esc(str)}</text>`);
const cut = (str,n) => { str=String(str??''); return str.length>n ? str.slice(0,n-1)+'…' : str; };
/* pisava IBM Plex Mono vgrajena v strani PDF (latin + latin-ext za šumnike) */
let FONTCSS = '';
async function loadPdfFonts(){
  if (FONTCSS) return;
  try {
    const css = await (await fetch('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap')).text();
    const blocks = css.split('/*').filter(b=>/^\s*latin(-ext)? \*\//.test(b)).map(b=>'/*'+b);
    const out = [];
    for (const b of blocks){
      const m = b.match(/url\((https:[^)]+)\)/); if (!m) continue;
      const buf = await (await fetch(m[1])).arrayBuffer(); let bin=''; const u=new Uint8Array(buf); for (let i=0;i<u.length;i++) bin+=String.fromCharCode(u[i]);
      out.push(b.replace(m[1], 'data:font/woff2;base64,'+btoa(bin)).replace(/^\/\*[^*]*\*\//,''));
    }
    FONTCSS = out.join('\n');
  } catch(_){ FONTCSS = ''; }
}
function svgToJpeg(svg){
  return new Promise((res,rej)=>{
    const url = URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
    const img = new Image();
    img.onload = ()=>{ const c=document.createElement('canvas'); c.width=PX_W; c.height=PX_H; const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,PX_W,PX_H); g.drawImage(img,0,0,PX_W,PX_H); URL.revokeObjectURL(url); try { res(c.toDataURL('image/png')); } catch(e){ rej(e); } };
    img.onerror = e=>{ URL.revokeObjectURL(url); rej(e); };
    img.src = url;
  });
}
async function pagesToPDF(pages, tick, title){
  await loadPDF(); await loadPdfFonts();
  pages = pages.map(p=>p.replace('<style>', '<style>'+FONTCSS));
  const doc = new window.jspdf.jsPDF({unit:'mm', format:'a4', compress:true});
  doc.setProperties({title: title || P.name || L('Kosovnica','Cut list'), creator:'MISSION:CUTLIST'});
  for (let i=0;i<pages.length;i++){ if (i) doc.addPage(); doc.addImage(await svgToJpeg(pages[i]), 'PNG', 0, 0, 210, 297, undefined, 'FAST'); if (tick) await tick(i+1, pages.length); }
  return doc.output('arraybuffer');
}
function head(y, title, sub){ return tx(15,y,'MISSION:CUTLIST',{s:2.6,m:1,c:'#8C8C87'}) + tx(195,y,new Date().toLocaleDateString(EN()?'en-GB':'sl-SI'),{s:2.6,m:1,c:'#8C8C87',a:'end'}) + tx(15,y+11,title,{s:8,w:600}) + (sub?tx(15,y+18,sub,{s:3,m:1,c:'#5E5E5A'}):''); }
function table(x, y, cols, rows, rh=5.2){
  let o = cols.map(c=>tx(c.x, y, c.h, {s:2.2,u:1,c:'#8C8C87',a:c.a})).join('') + `<line x1="${x}" y1="${y+1.8}" x2="${cols[cols.length-1].end}" y2="${y+1.8}" stroke="#CFCFCA" stroke-width=".2"/>`;
  rows.forEach((r,i)=>{ const yy=y+1.8+rh*(i+1)-1.6; o += cols.map((c,k)=>tx(c.x, yy, r[k], {s:c.s||3, m:c.m, a:c.a, w:c.w})).join('') + `<line x1="${x}" y1="${yy+1.6}" x2="${cols[cols.length-1].end}" y2="${yy+1.6}" stroke="#E4E4E1" stroke-width=".2"/>`; });
  return o;
}
/* okvirni čas rezanja: nastavitev prislona in rokovanje na rez, pomik žage in menjava plošče */
function cutTimeMin(r){ let cuts=0, len=0; r.sheets.forEach(sh=>{ const q=sh.seq||cutSeq(sh.root); cuts+=q.length; len+=q.reduce((t,c)=>t+c.len,0); }); return cuts*40/60 + (len/1000)/6 + r.sheets.length*3; }
function fmtTime(min){ min=Math.max(5, Math.round(min/5)*5); if (min<100) return `${min} min`; const h=Math.floor(min/60), m=min%60; return m ? `${h} h ${m} min` : `${h} h`; }

/* PDF poročilo: samo podatki od materiala navzdol (brez kartic in povzetka) */
function buildReportPages(r){
  const pages = [], date = new Date().toLocaleDateString(EN()?'en-GB':'sl-SI'), proj = P.name || L('Kosovnica','Cut list');
  let body = '', y = 0;
  const top = () => tx(15,12,'MISSION:CUTLIST',{s:2.6,u:1,c:'#161616'}) + tx(195,12,`${proj} · ${date}`,{s:2.4,u:1,c:'#8C8C87',a:'end'}) + `<line x1="15" y1="15" x2="195" y2="15" stroke="#161616" stroke-width=".25"/>`;
  const newPage = () => { if (body) pages.push(pg(body)); body = top(); y = 26; };
  const need = h => { if (y + h > 284) newPage(); };
  const section = title => { need(24); body += tx(15, y+6, title, {s:5.2, w:600}); y += 14; };
  const flowTable = (cols, rows, rh=5.2) => {
    let i = 0;
    while (i < rows.length){
      need(rh*2 + 4);
      const fit = Math.max(1, Math.floor((284 - y - 2) / rh) - 1), chunk = rows.slice(i, i+fit);
      body += table(15, y, cols, chunk, rh); y += 1.8 + rh*(chunk.length) + 6; i += chunk.length;
    }
  };
  newPage();

  // plošče po materialih
  r.sheets.forEach((sh, si) => {
    const st = sh.stock, used = sh.parts.reduce((t,p)=>t+p.w*p.h,0)/(st.L*st.W);
    if (si) newPage();
    const m = (st.m||0);
    body += tx(15, y, `${L('Material','Material')} ${String(m+1).padStart(2,'0')} · ${st.name}`, {s:2.4, u:1, c:'#8C8C87'});
    body += tx(15, y+12, sheetLab(si), {s:11, w:600});
    body += tx(15, y+19, `${st.L} × ${st.W}${st.T?' × '+st.T:''} mm  ·  ${L('izkoristek','yield')} ${pct(used)} %  ·  ${L('kosi','parts')} ${sh.parts.length}  ·  ${L('rezi','cuts')} ${(sh.seq||cutSeq(sh.root)).length}`, {s:2.4, u:1, c:'#5E5E5A'});
    y += 26;
    const dw = 180, dh = Math.min(150, dw*(st.W+16)/(st.L+16)), dws = dh*(st.L+16)/(st.W+16);
    body += sheetSVG(sh, si).replace('<svg ', `<svg x="15" y="${y}" width="${dws}" height="${dh}" preserveAspectRatio="xMinYMin meet" `);
    y += dh + 8;
    const g = {}; sh.parts.forEach(p=>{ g[p.part.pi] = (g[p.part.pi]||0) + 1; });
    const rows = Object.entries(g).map(([pi,n]) => [String(+pi+1), cut(P.parts[pi].name||L('Kos','Part')+' '+(+pi+1), 34), `${P.parts[pi].l} × ${P.parts[pi].w}`, `× ${n}`]);
    flowTable([{x:15,h:'#',m:1},{x:24,h:L('KOS','PART')},{x:130,h:L('MERA (MM)','SIZE (MM)'),a:'end',m:1},{x:150,h:L('KOL.','QTY'),a:'end',m:1,end:195}], rows);
  });

  // ostanki
  newPage();
  const m0 = +P.minOff||0, offs = [];
  r.sheets.forEach((sh,si)=> sh.free.filter(F=>Math.min(F.w,F.h)>=m0).forEach(F=>offs.push([sheetLab(si), `${fmt(F.w)} × ${fmt(F.h)}`, String(sh.stock.T||'–'), m2(F.w*F.h)])));
  section(`${L('Ostanki','Offcuts')} ≥ ${m0} mm`);
  if (offs.length) flowTable([{x:15,h:L('PLOŠČA','SHEET'),m:1},{x:80,h:L('MERA (MM)','SIZE (MM)'),a:'end',m:1},{x:100,h:L('DEB.','THK.'),a:'end',m:1},{x:125,h:'M²',a:'end',m:1,end:195}], offs);
  else { body += tx(15, y, L('Ni uporabnih ostankov.','No usable offcuts.'), {s:3, c:'#8C8C87'}); y += 10; }

  // seznam kosov
  y += 4; section(L('Seznam kosov','Parts list'));
  const anyOps = P.mats.some(mt=>mt.ops), anyBand = P.mats.some(mt=>mt.band);
  const pcols = [{x:15,h:'#',m:1},{x:24,h:L('KOS','PART')},{x:96,h:L('MERA (MM)','SIZE (MM)'),a:'end',m:1},{x:108,h:L('DEB.','THK.'),a:'end',m:1},{x:120,h:L('KOL.','QTY'),a:'end',m:1}];
  if (anyBand) pcols.push({x:126,h:L('ROB','EDGE'),m:1});
  if (anyOps) pcols.push({x:anyBand?142:126,h:L('OBD.','OPS'),m:1,s:2.6});
  pcols.push({x:178,h:'MATERIAL',m:1}); pcols[pcols.length-1].end = 195;
  const prow = P.parts.map((p,i)=>[p,i]).filter(([p])=>+p.l>0&&+p.w>0&&+p.qty>0).map(([p,i])=>{
    const r2 = [String(i+1), cut(p.name||L('Kos','Part')+' '+(i+1), 26), `${p.l} × ${p.w}`, String(matT(p.m||0)||'–'), String(p.qty)];
    if (anyBand) r2.push(edgeCode(p)); if (anyOps) r2.push(cut(opsCode(p), 18)); r2.push(cut(matName(p.m||0), 10)); return r2; });
  flowTable(pcols, prow);

  // zaporedje rezov
  newPage(); section(L('Zaporedje rezov','Cut sequence'));
  { let cn=0, cl=0; r.sheets.forEach(sh=>{ const q=sh.seq||cutSeq(sh.root); cn+=q.length; cl+=q.reduce((t,c)=>t+c.len,0); });
    body += tx(15, y-4, `${L('ocena','est.')} ${fmtTime(cutTimeMin(r))} · ${cn} ${L('rezov','cuts')} · ${fmt(cl/1000)} m`, {s:2.4, u:1, c:'#5E5E5A'}); y += 6; }
  const ccols = [{x:15,h:'#',m:1},{x:25,h:L('KOS (MM)','PIECE (MM)'),m:1},{x:65,h:L('REZ','CUT')},{x:110,h:L('PRISLON','FENCE'),a:'end',m:1,w:600},{x:118,h:L('DOBIŠ','GIVES'),end:195}];
  r.sheets.forEach((sh,si)=>{
    const seq = (sh.seq||cutSeq(sh.root)); if (!seq.length) return;
    need(20); body += tx(15, y+2, `${sheetLab(si)} · ${sh.stock.name}`, {s:3.4, w:600}); y += 8;
    flowTable(ccols, seq.map((c,ci)=>{ const f=c.first; return [String(ci+1), `${fmt(c.node.w)} × ${fmt(c.node.h)}`, c.d==='H'?L('vzdolžno','rip'):L('prečno','cross'), fmt(c.at), f.part ? cut(((f.part.pi+1)+' '+(P.parts[f.part.pi].name||'')).trim(), 30) : L('trak','strip')+` ${fmt(f.w)} × ${fmt(f.h)}`]; }));
    y += 2;
  });
  if (body) pages.push(pg(body));
  return pages;
}
async function exportReportPDF(r){
  try { const bytes = await pagesToPDF(buildReportPages(r)); download(bytes, fname('pdf'), 'application/pdf'); }
  catch(e){ alert(L('Za izvoz PDF je potrebna internetna povezava.','PDF export needs an internet connection.')); }
}


/* urejevalnik obdelav */
document.addEventListener('focusout', e=>{ if (e.target.dataset && e.target.dataset.gname!==undefined) changed(); });

/* prenesi vse: en ZIP z vsemi datotekami */
let busyT;
function busy(txt, frac){ const b=$('#busy'); clearTimeout(busyT); b.classList.add('on'); $('#busyTxt').textContent=txt; if (frac!=null) $('#busyBar').style.width=Math.round(frac*100)+'%'; }
function busyDone(txt, ms=2500){ busy(txt, 1); busyT=setTimeout(()=>$('#busy').classList.remove('on'), ms); }
/* Prenesi vse (ZIP): PDF razrez, Excel, CSV in DXF.
   Če katera datoteka odpove, ZIP ni ustvarjen in sporočilo pove katera. */
async function downloadAll(){
  if (!LAST){ alert('Najprej dodaj ploščo in kose.'); return; }
  const r = LAST, frame = ()=>new Promise(res=>requestAnimationFrame(()=>setTimeout(res,0)));
  let cur = 'ZIP', files = [];   // cur = datoteka, ki se trenutno pripravlja (za jasno sporočilo o napaki)
  try {
    busy(L('Nalagam orodja …','Loading tools …'), 0); await frame();
    cur = 'ZIP'; await loadZIP(); cur = 'PDF'; await loadPDF();
    const base = fname('x').slice(0,-2);
    const lay = buildReportPages(r);
    const total = lay.length + 3; let done = 0;
    const step = async t => { done++; busy(t, Math.min(1, done/total)); await frame(); };
    const add = (name, data) => {
      const n = data && (data.length!=null ? data.length : data.byteLength!=null ? data.byteLength : data.size);
      if (!(n > 0)) throw new Error('empty');
      files.push({name, data});
    };
    cur = `${base} – ${L('razrez','layout')}.pdf`;
    add(cur, await pagesToPDF(lay, async (i,n)=>step(L(`Razrez – stran ${i} od ${n}`,`Layout – page ${i} of ${n}`))));
    cur = `${base}.xlsx`; add(cur, await buildXLSX(r, true)); await step('Excel');
    cur = `${base}.csv`; add(cur, toCSV(rowsParts())); await step('CSV');
    cur = `${base}.dxf`; add(cur, buildDXF(r));
    await step('DXF');
    cur = 'ZIP'; busy(L('Pakiram ZIP …','Packing ZIP …')); await frame();
    const zip = new window.JSZip(); files.forEach(f=>zip.file(f.name, f.data));
    const blob = await zip.generateAsync({type:'blob', compression:'DEFLATE'});
    download(blob, fname('zip'), 'application/zip');
    busyDone(`${fname('zip')} · ${files.length} ${L('datotek','files')} · ${dec((blob.size/1048576).toFixed(1))} MB`);
  } catch(e){
    const net = e && e.message==='net';
    busyDone(net ? L(`Za pripravo ZIP-a je potrebna internetna povezava (${cur}). ZIP ni ustvarjen.`,`Preparing the ZIP needs an internet connection (${cur}). No ZIP was created.`)
                 : L(`Datoteke ni bilo mogoče pripraviti: ${cur}. ZIP ni ustvarjen.`,`This file could not be prepared: ${cur}. No ZIP was created.`), 6000);
  } finally { files = []; }
}

/* deli povezavo: kosovnica stisnjena v povezavi (brez strežnika) */
const b64u = bytes => { let bin=''; for (let i=0;i<bytes.length;i++) bin+=String.fromCharCode(bytes[i]); return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const unb64u = str => { str=str.replace(/-/g,'+').replace(/_/g,'/'); while (str.length%4) str+='='; const bin=atob(str), u=new Uint8Array(bin.length); for (let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return u; };
async function packProject(p){
  const data = new TextEncoder().encode(JSON.stringify({v:1, p}));
  if (window.CompressionStream){ const cs = new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw')); return 'z'+b64u(new Uint8Array(await new Response(cs).arrayBuffer())); }
  return 'j'+b64u(data);
}
/* nezaupanje do tujih podatkov: ključ __proto__ se zavrže, razpakirana velikost je omejena (zaščita pred »bombo«) */
const noProto = (k,v) => k==='__proto__' ? undefined : v;
const SHARE_MAX = 8*1024*1024;
async function unpackProject(code){
  if (code.length > 4*1024*1024) throw new Error('big');
  let bytes = unb64u(code.slice(1));
  if (code[0]==='z'){
    const rd = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), parts = []; let n = 0;
    for (;;){ const {done, value} = await rd.read(); if (done) break; n += value.length; if (n > SHARE_MAX){ try { await rd.cancel(); } catch(_){} throw new Error('big'); } parts.push(value); }
    bytes = new Uint8Array(n); let at = 0; parts.forEach(u=>{ bytes.set(u, at); at += u.length; });
  } else if (bytes.length > SHARE_MAX) throw new Error('big');
  const o = JSON.parse(new TextDecoder().decode(bytes), noProto); return o.p || o;
}
async function shareLink(){
  try {
    const code = await packProject(P), url = location.href.split('#')[0] + '#k=' + code;
    let copied = false; try { await navigator.clipboard.writeText(url); copied = true; } catch(_){}
    if (location.protocol === 'file:'){
      ask(L('Povezava je pripravljena','Link is ready'), L('Aplikacija je odprta kot datoteka na tem računalniku, zato bo povezava delovala šele, ko bo aplikacija objavljena na spletnem naslovu.','The app is open as a file on this computer, so the link will only work once the app is published at a web address.') + (copied ? L(' Povezava je kopirana.',' The link is copied.') : ''), L('V redu','OK'), true);
    } else if (copied) busyDone(L(`Povezava kopirana · ${url.length} znakov`,`Link copied · ${url.length} characters`));
    else prompt(L('Kopiraj povezavo:','Copy the link:'), url);
  } catch(e){ alert(L('Povezave ni bilo mogoče pripraviti.','The link could not be created.')); }
}
async function openFromLink(){
  const h = location.hash; if (!h.startsWith('#k=')) return;
  try {
    const p = await unpackProject(h.slice(3));
    if (!p || !Array.isArray(p.parts) || !Array.isArray(p.stock)) throw 0;
    const ok = await ask(L('Odprem deljeno kosovnico?','Open shared cut list?'), L(`»${p.name||'Ime kosovnice…'}« · ${p.parts.length} vrst kosov. Zamenja trenutno odprto kosovnico »${P.name||'Ime kosovnice…'}«, ki bo izbrisana.`,`“${p.name||'Untitled'}” · ${p.parts.length} part rows. It replaces the open cut list “${P.name||'Untitled'}”, which will be deleted.`), L('Zamenjaj','Replace'));
    history.replaceState(null, '', location.href.split('#')[0]);
    if (!ok) return;
    db.projects[db.cur] = P = migrate(Object.assign(blank(), p)); undoReset(); save(); renderAll();
  } catch(_){ history.replaceState(null, '', location.href.split('#')[0]); alert(L('Povezava ni veljavna ali je poškodovana.','The link is invalid or damaged.')); }
}

/* izvoz */
const fname = ext => ((P.name||L('kosovnica','cutlist')).replace(/[\\/:*?"<>|]+/g,'').trim()||L('kosovnica','cutlist')) + '.' + ext;
function download(data, name, type){
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([data],{type})); a.download=name;
  document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();}, 500);
}
const num = n => String(Math.round(n*10)/10).replace('.',',');
function rowsParts(){
  const out=[];
  P.parts.forEach((p,i)=>{ if(+p.l>0&&+p.w>0&&+p.qty>0) out.push({'Št.':i+1,'Material':matName(p.m||0),'Skupina':grpName(p),'Naziv':p.name||'','Dolžina (mm)':+p.l,'Širina (mm)':+p.w,'Debelina (mm)':matT(p.m||0),'Količina':+p.qty,'Vrtenje':(P.grain==='off'||p.rot)?'da':'ne','Robni trak':edgeCode(p),'Opombe':p.note||'','Obdelave':opsCode(p),'Trak (m)':+(bandMM(p)/1000).toFixed(2),'Površina (m²)':+(p.l*p.w*p.qty/1e6).toFixed(3)}); });
  return out;
}
function rowsSheets(r){ return r.sheets.map((sh,i)=>({'Plošča':sheetLab(i),'Material':sh.stock.name,'Dolžina (mm)':sh.stock.L,'Širina (mm)':sh.stock.W,'Debelina (mm)':sh.stock.T||'','Kosi':sh.parts.length,'Rezi':(sh.seq||cutSeq(sh.root)).length,'Izkoristek (%)':+(sh.parts.reduce((t,p)=>t+p.w*p.h,0)/(sh.stock.L*sh.stock.W)*100).toFixed(1),'Cena (€)':sh.stock.price||''})); }
function rowsLayout(r){ const out=[]; r.sheets.forEach((sh,i)=>sh.parts.forEach(p=>out.push({'Plošča':sheetLab(i),'Št. kosa':p.part.pi+1,'Naziv':P.parts[p.part.pi].name||'','X (mm)':+p.x.toFixed(1),'Y (mm)':+p.y.toFixed(1),'Dolžina (mm)':p.part.l,'Širina (mm)':p.part.w,'Zasukan':p.w!==p.part.l?'da':'ne'}))); return out; }
function rowsCuts(r){ const out=[]; r.sheets.forEach((sh,i)=>(sh.seq||cutSeq(sh.root)).forEach((c,ci)=>{ const f=c.first; out.push({'Plošča':sheetLab(i),'#':ci+1,'Kos (mm)':num(c.node.w)+' × '+num(c.node.h),'Rez':c.d==='H'?'vzdolžno':'prečno','Prislon (mm)':+c.at.toFixed(1),'Dobiš':f.part?((f.part.pi+1)+' '+(P.parts[f.part.pi].name||'')).trim():'trak '+num(f.w)+' × '+num(f.h)}); })); return out; }
function rowsOff(r){ const m=+P.minOff||0, out=[]; r.sheets.forEach((sh,i)=>sh.free.filter(F=>Math.min(F.w,F.h)>=m).forEach(F=>out.push({'Plošča':sheetLab(i),'Dolžina (mm)':+F.w.toFixed(1),'Širina (mm)':+F.h.toFixed(1),'Debelina (mm)':sh.stock.T||'','Površina (m²)':+(F.w*F.h/1e6).toFixed(3)}))); return out; }

function trRows(rows){ if (!EN()) return rows; return rows.map(r=>{ const o={}; for (const k in r){ let v=r[k]; if (v==='da') v='yes'; else if (v==='ne') v='no'; else if (typeof v==='string') v=tr(v); o[tr(k)]=v; } return o; }); }
function toCSV(rows){ rows = trRows(rows);
  if (!rows.length) return '';
  const cols=Object.keys(rows[0]);
  const cell=v=>{ let t=typeof v==='number'?String(v).replace('.',','):String(v??''); return /[;"\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t; };
  return '﻿'+[cols.join(';')].concat(rows.map(r=>cols.map(c=>cell(r[c])).join(';'))).join('\r\n');
}
function loadXLSX(){
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((res,rej)=>{ const sc=document.createElement('script'); sc.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; sc.integrity='sha384-vtjasyidUo0kW94K5MXDXntzOJpQgBKXmE7e2Ga4LG0skTTLeBi97eFAXsqewJjw'; sc.crossOrigin='anonymous'; sc.onload=()=>res(window.XLSX); sc.onerror=()=>rej(); document.head.appendChild(sc); });
}
async function buildXLSX(r, silent){
  let X; try { X = await loadXLSX(); } catch(_){ if (silent) throw new Error('net'); alert('Za izvoz v Excel je potrebna internetna povezava. Uporabi CSV.'); return null; }
  const wb=X.utils.book_new();
  const add=(rows,name,w)=>{ rows=trRows(rows); name=tr(name); const ws=X.utils.json_to_sheet(rows.length?rows:[{'':'–'}]); if(w) ws['!cols']=w.map(x=>({wch:x})); X.utils.book_append_sheet(wb,ws,name); };
  const yieldR=r.partA/r.sheetA;
  add([{'Kosovnica':P.name||'Brez imena','Datum':new Date().toLocaleDateString(EN()?'en-GB':'sl-SI'),'Plošče':r.sheets.length,'Kosi':r.placed+'/'+r.total,'Izkoristek (%)':+(yieldR*100).toFixed(1),'Rez (mm)':+P.kerf||0,'Obrez (mm)':+P.trim||0,'Robni trak (m)':+(P.parts.reduce((t,p)=>t+bandMM(p),0)/1000).toFixed(2),'Cena plošč (€)':r.cost||'','Cena traku (€)':+(P.parts.reduce((t,p)=>t+bandMM(p)/1000*(+(bandOf(p.m||0)||{}).price||0),0)).toFixed(2)||''}],'Povzetek',[24,12,8,8,14,10,10,14,14,14]);
  add(rowsParts(),'Kosovnica',[6,20,28,14,14,10,9,12,20,10,14]);
  add(rowsSheets(r),'Plošče',[8,24,14,14,8,8,14,10]);
  add(rowsLayout(r),'Razrez',[8,10,28,10,10,14,14,9]);
  add(rowsCuts(r),'Zaporedje rezov',[8,5,18,10,14,28]);
  add(rowsOff(r),'Ostanki',[8,14,14,14]);
  return X.write(wb, {type:'array', bookType:'xlsx'});
}
async function exportXLSX(r){ const b = await buildXLSX(r); if (b) download(b, fname('xlsx'), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'); }
function buildDXF(r){
  const out=[], gap=300;
  const g=(c,v)=>{ out.push(c); out.push(v); };
  g(0,'SECTION'); g(2,'HEADER'); g(9,'$INSUNITS'); g(70,4); g(0,'ENDSEC');
  g(0,'SECTION'); g(2,'TABLES'); g(0,'TABLE'); g(2,'LAYER'); g(70,7);   // število slojev (IZREZI je bil uporabljen, a ni bil naveden)
  [['PLOSCA',8],['KOSI',7],['OSTANKI',2],['TEKST',3],['UTORI',5],['LUKNJE',1],['IZREZI',6]].forEach(([n,c])=>{ g(0,'LAYER'); g(2,n); g(70,0); g(62,c); g(6,'CONTINUOUS'); });
  g(0,'ENDTAB'); g(0,'ENDSEC');
  g(0,'SECTION'); g(2,'ENTITIES');
  const rect=(x,y,w,h,layer)=>{ const pts=[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]; for(let i=0;i<4;i++){ g(0,'LINE'); g(8,layer); g(10,pts[i][0].toFixed(2)); g(20,pts[i][1].toFixed(2)); g(30,0); g(11,pts[i+1][0].toFixed(2)); g(21,pts[i+1][1].toFixed(2)); g(31,0); } };
  const MAP={'č':'c','š':'s','ž':'z','Č':'C','Š':'S','Ž':'Z','×':'x','ć':'c','đ':'d'};
  const text=(x,y,h,t)=>{ g(0,'TEXT'); g(8,'TEKST'); g(10,x.toFixed(2)); g(20,y.toFixed(2)); g(30,0); g(40,h.toFixed(1)); g(1,t.replace(/[^\x20-\x7E]/g,c=>MAP[c]||'?')); };
  let ox=0; const m=+P.minOff||0;
  r.sheets.forEach((sh,i)=>{
    const L=sh.stock.L, W=sh.stock.W, Y=v=>W-v;
    rect(ox,0,L,W,'PLOSCA');
    text(ox, W+40, 40, sheetLab(i)+' '+sh.stock.name+' '+L+'x'+W);
    sh.parts.forEach(p=>{ const pr=opsAt(P.parts[p.part.pi], p.part.k), tr2 = p.w!==p.part.l && p.part.l!==p.part.w, M2=(x,y)=> tr2 ? [p.x+y, p.y+x] : [p.x+x, p.y+y];
      for (const o of partOps(pr)){
        if (o.t==='krog'){ const gg=opCut(pr,o), cc=M2(gg[0]+gg[2]/2, gg[1]+gg[3]/2); g(0,'CIRCLE'); g(8,'IZREZI'); g(10,(ox+cc[0]).toFixed(2)); g(20,Y(cc[1]).toFixed(2)); g(30,0); g(40,(+o.r||0).toFixed(2)); continue; }
        if (o.t==='izrez'){ const gg=opCut(pr,o), a=M2(gg[0],gg[1]), b2=M2(gg[0]+gg[2],gg[1]+gg[3]); const x0=Math.min(a[0],b2[0]), y0=Math.min(a[1],b2[1]), ww=Math.abs(b2[0]-a[0]), hh=Math.abs(b2[1]-a[1]); rect(ox+x0, Y(y0+hh), ww, hh, 'IZREZI'); continue; }
        if (o.t==='utor'){ const gg=opGroove(pr,o), a=M2(gg[0],gg[1]), b2=M2(gg[0]+gg[2],gg[1]+gg[3]); const x0=Math.min(a[0],b2[0]), y0=Math.min(a[1],b2[1]), ww=Math.abs(b2[0]-a[0]), hh=Math.abs(b2[1]-a[1]); rect(ox+x0, Y(y0+hh), ww, hh, 'UTORI'); }
        else for (const [hx,hy] of opHoles(pr,o)){ const [X,YY]=M2(hx,hy); g(0,'CIRCLE'); g(8,'LUKNJE'); g(10,(ox+X).toFixed(2)); g(20,Y(YY).toFixed(2)); g(30,0); g(40,((+o.dia||1)/2).toFixed(2)); }
      }
    });
    sh.parts.forEach(p=>{ rect(ox+p.x, Y(p.y+p.h), p.w, p.h, 'KOSI'); const nm=((p.part.pi+1)+' '+(P.parts[p.part.pi].name||'')).trim(); const th=Math.min(30, p.h/3, p.w/(nm.length*0.7+1)); if (th>=6) text(ox+p.x+th*0.6, Y(p.y+p.h)+p.h/2-th/2, th, nm); });
    sh.free.filter(F=>Math.min(F.w,F.h)>=m).forEach(F=>rect(ox+F.x, Y(F.y+F.h), F.w, F.h, 'OSTANKI'));
    ox += L + gap;
  });
  g(0,'ENDSEC'); g(0,'EOF');
  return out.join('\r\n');
}
function exportDXF(r){ download(buildDXF(r), fname('dxf'), 'application/dxf'); }
const expMenu = ()=>$('#expMenu');
$('#expBtn').onclick = e=>{ e.stopPropagation(); fitFloat(); const o=!expMenu().classList.contains('open'); expMenu().classList.toggle('open',o); $('#expBtn').setAttribute('aria-expanded',o); };
document.addEventListener('click', e=>{ if (!e.target.closest('.expwrap,#expHost')) { expMenu().classList.remove('open'); $('#expBtn').setAttribute('aria-expanded','false'); } });
document.addEventListener('keydown', e=>{ if (e.key==='Escape') expMenu().classList.remove('open'); });
expMenu().addEventListener('click', e=>{
  const b=e.target.closest('[data-exp]'); if(!b) return;
  expMenu().classList.remove('open');
  const t=b.dataset.exp;
  if (t==='pdf') { if (!LAST){ alert('Najprej dodaj ploščo in kose.'); return; } exportReportPDF(LAST); return; }
  if (t==='csv') { download(toCSV(rowsParts()), fname('csv'), 'text/csv;charset=utf-8'); return; }
  if (!LAST){ alert('Najprej dodaj ploščo in kose.'); return; }
  if (t==='xlsx') exportXLSX(LAST);
  if (t==='dxf') exportDXF(LAST);
  if (t==='all') downloadAll();
  if (t==='link') shareLink();
});

/* skok na ostanke */
document.addEventListener('click', e=>{ if (!e.target.closest('[data-tooffs]')) return; const t=document.querySelector('.offcard'); if (t){ t.scrollIntoView({behavior:'smooth', block:'center'}); t.classList.add('flash'); setTimeout(()=>t.classList.remove('flash'),1400); } });
/* skok na ploščo */
document.addEventListener('click', e=>{
  const a = e.target.closest('[data-jump]'); if (!a) return;
  e.preventDefault();
  const t = document.getElementById('sheet-'+a.dataset.jump); if (!t) return;
  t.scrollIntoView({behavior:'smooth', block:'start'});
  t.classList.add('flash'); setTimeout(()=>t.classList.remove('flash'), 1400);
});

/* knjižnica plošč */
function libCount(){ const n=db.lib.length; $('#libCount').textContent = n ? `V knjižnici: ${n}` : 'Knjižnica je prazna'; $('#libClear').style.visibility = n?'visible':'hidden'; }
function openLib(){ $('#libNote').textContent=''; libCount(); $('#libDlg').showModal(); $('#libText').focus(); }
function parseSheets(txt){
  const out=[];
  for (const ln of txt.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)){
    const sep = ln.includes('\t') ? '\t' : ln.includes(';') ? ';' : ',';
    const f = ln.split(sep).map(x=>x.trim().replace(/^"|"$/g,''));
    let name=''; if (isNaN(parseFloat(f[0].replace(',','.')))) name=f.shift();
    const nums = f.map(x=>parseFloat(String(x).replace(/\s|€/g,'').replace(',','.'))); const [l,w] = nums; let t='', price='';
    if (nums.length>=4){ t=nums[2]; price=nums[3]; } else if (nums.length===3){ if (nums[2]<=60 && Number.isInteger(nums[2])) t=nums[2]; else price=nums[2]; }
    if (l>0 && w>0) out.push({name: name || `${l} × ${w}`, l, w, t: t>0?t:'', price: price>0?price:''});
  }
  return out;
}
$('#libCancel').onclick = ()=>$('#libDlg').close();
$('#libFileBtn').onclick = ()=>$('#libFile').click();
$('#libFile').onchange = async e=>{ const f=e.target.files[0]; if(f){ $('#libText').value = await f.text(); $('#libNote').textContent = f.name; } e.target.value=''; };
$('#libClear').onclick = async ()=>{ $('#libDlg').close(); if (await ask('Počistim knjižnico?', 'Vse tvoje plošče bodo odstranjene iz izbirnika.', 'Počisti')){ db.lib=[]; save(); } openLib(); };
$('#libGo').onclick = ()=>{
  const list = parseSheets($('#libText').value);
  if (!list.length){ $('#libNote').textContent='Ni prepoznanih plošč – preveri obliko vrstic.'; return; }
  if ($('#libReplace').checked) db.lib = [];
  for (const p of list){ const i=db.lib.findIndex(x=>skey(x)===skey(p)); if (i>=0) db.lib[i]=p; else db.lib.push(p); }
  save(); libCount(); $('#libText').value=''; $('#libReplace').checked=false;
  $('#libNote').textContent = `Uvoženih ${list.length}. Najdeš jih v izbirniku pri nazivu plošče.`;
};


/* ozadje se ne premika, ko je odprto okno */
{ const lock = ()=>{ document.documentElement.style.overflow = document.querySelector('dialog[open]') ? 'hidden' : ''; }; new MutationObserver(lock).observe(document.body, {subtree:true, attributes:true, attributeFilter:['open']}); }
/* telefon in tablica: material, nastavitve in rezultati kot koraki */
let mstep = 'm0';
function renderSteps(){
  const bar = $('#stepbar'); if (!bar) return;
  const M = P.mats.length; if (mstep.startsWith('m') && +mstep.slice(1) >= M) mstep = 'm0';
  const steps = [...Array.from({length:Math.max(1,M)}, (_,m)=>['m'+m, M>1 ? `${L('Material','Material')} ${String(m+1).padStart(2,'0')}` : L('Material','Material')]), ['set', L('Nastavitve','Settings')], ['res', L('Razrez','Cutting')], ['exp', L('Izvoz','Export')]];
  bar.innerHTML = steps.map(([k,t],i)=>`<button data-step="${k}" class="${mstep===k?'on':''}"><i>${i+1}</i>${t}</button>`).join('');
  const cur = steps.findIndex(x=>x[0]===mstep), nx = steps[cur+1], nb = $('#stepNext');
  const ready = P.parts.some(p=>+p.l>0 && +p.w>0) && P.stock.some(x=>+x.l>0 && +x.w>0);
  if (nb){ nb.hidden = !nx; if (nx){ nb.dataset.step = nx[0]; nb.innerHTML = `<span class="nxw">${L('Naprej','Next')}: </span>${nx[1]}<svg class="nxa" width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 5h12M9 1l4 4-4 4"/></svg>`; nb.disabled = !ready && mstep.startsWith('m'); nb.dataset.tip = nb.disabled ? L('Najprej dodaj vsaj en kos in ploščo.','Add at least one part and a sheet first.') : ''; if (!nb.disabled) delete nb.dataset.tip; } }
  bar.querySelectorAll('button').forEach(b=>{ if (!b.dataset.step.startsWith('m')) b.disabled = !ready; });
  requestAnimationFrame(()=>{ const w = nb && !nb.hidden ? nb.offsetWidth : 0; document.documentElement.style.setProperty('--nbw', w+'px'); });
  document.body.dataset.step = mstep.startsWith('m') ? 'mat' : mstep;
  const em = $('#expMenu'), host = $('#expHost'), small = matchMedia('(max-width:1020px)').matches;
  if (em && host){ if (mstep==='exp' && small){ if (em.parentNode!==host) host.appendChild(em); } else if (em.parentNode===host) $('.expwrap').appendChild(em); }
  document.querySelectorAll('#matsHost .matpanel').forEach(el=>el.classList.toggle('cur', mstep==='m'+el.dataset.m));
}
document.addEventListener('input', ()=>setTimeout(renderSteps, 0));
document.addEventListener('click', e=>{ const b = e.target.closest && e.target.closest('#stepbar [data-step],#stepNext'); if (!b || b.disabled) return; mstep = b.dataset.step; renderSteps(); window.scrollTo({top:0, behavior:'smooth'}); });
matchMedia('(max-width:1020px)').addEventListener('change', ()=>renderSteps());




/* namestitev kot aplikacija (PWA): samostojen gumb v glavi; skrit, ko je aplikacija že nameščena */
const isPWA = () => (window.matchMedia && ['standalone','fullscreen','minimal-ui','window-controls-overlay'].some(m=>matchMedia(`(display-mode: ${m})`).matches)) || navigator.standalone === true;
const isSafari = () => /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(navigator.userAgent);
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const INSTALL_SVG = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.5" y="1.5" width="11" height="11" rx="3"/><path d="M7 3.9V9M5 7l2 2 2-2"/></svg>';
let installEvt = null;
// Donation link for the "Kupi mi pepsi" button. Owner fills this in; while empty the button is dimmed and inert.
const DONATE_URL = 'https://ko-fi.com/jureeruj';
{ const b=$('#pepsiBtn'); if (b && DONATE_URL) b.href = DONATE_URL; else if (b) b.setAttribute('data-tip', L('Povezava za donacijo še ni nastavljena','Donation link not set yet')); }
function syncInstall(){ const b = $('#installBtn'); b.hidden = isPWA(); const t = L('Namesti kot aplikacijo','Install as app'); b.dataset.tip = t; b.setAttribute('aria-label', t); }
$('#installBtn').innerHTML = INSTALL_SVG;
window.addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); installEvt = e; });
window.addEventListener('appinstalled', ()=>{ installEvt = null; syncInstall(); });
$('#installBtn').onclick = async ()=>{
  if (installEvt){ installEvt.prompt(); try { await installEvt.userChoice; } catch(_){} installEvt = null; syncInstall(); return; }
  if (location.protocol === 'file:'){ ask(L('Namesti kot aplikacijo','Install as app'), L('Namestitev bo mogoča, ko bo stran objavljena na spletnem naslovu.','Installing will be possible once the page is published at a web address.'), L('V redu','OK'), true); return; }
  ask(L('Namesti kot aplikacijo','Install as app'),
    (isSafari() ? (isIOS() ? L('Tapni Deli in nato Dodaj na začetni zaslon.','Tap Share, then Add to Home Screen.') : L('V meniju Datoteka izberi Dodaj v Dock.','In the File menu choose Add to Dock.'))
                : L('Klikni ikono Namesti v naslovni vrstici ali v meniju brskalnika izberi Namesti aplikacijo.','Click the Install icon in the address bar, or choose Install app in the browser menu.'))
    + L(' Nameščena aplikacija se odpre v svojem oknu, podatki pa ostanejo shranjeni trajno.',' The installed app opens in its own window and your data stays saved permanently.'),
    L('V redu','OK'), true);
};
syncInstall();
/* Safari: enkratno navodilo za namestitev, da se podatki ne brišejo */
function safariHint(){
  if (!isSafari() || isPWA() || db.safariTold || !P.parts.some(q => +q.l>0 && +q.w>0)) return;
  db.safariTold = true; save();
  ask(L('Namesti aplikacijo, da ne izgubiš podatkov','Install the app so you do not lose your data'),
      L('Safari izbriše podatke strani, ki je ne odpreš 7 dni. ','Safari deletes data of sites you do not open for 7 days. ')
      + (isIOS() ? L('Tapni Deli in nato Dodaj na začetni zaslon. ','Tap Share, then Add to Home Screen. ') : L('V meniju Datoteka izberi Dodaj v Dock. ','In the File menu choose Add to Dock. '))
      + L('Tako ostanejo tvoji podatki shranjeni trajno.','Your data then stays saved permanently.'),
      L('V redu','OK'), true);
}
setTimeout(safariHint, 4000);
/* service worker: aplikacija deluje tudi brez povezave */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) window.addEventListener('load', ()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* ura */
(function tick(){ const c=document.getElementById('clock'); if (c){ const d=new Date(), z=n=>String(n).padStart(2,'0'); c.textContent=`${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`; } setTimeout(tick, 1000 - Date.now()%1000); })();

/* klik na kos v razrezu ne odpira več obdelave kosa (obdelave in trak sta v vmesniku odstranjena; podatki ostanejo) */


// en gumb: prikaže jezik, v katerega bo preklopil
function syncLangBtn(){ const b = $('#langBtn'); if (!b) return; const to = EN() ? 'sl' : 'en'; b.textContent = EN() ? 'EN' : 'SI'; const t = to==='sl' ? 'Preklopi v slovenščino' : 'Switch to English'; b.setAttribute('aria-label', t); b.setAttribute('data-tip', t); b.lang = to; }
$('#langBtn').onclick = ()=>{
  LANG = EN() ? 'sl' : 'en'; try { localStorage.setItem(LANG_KEY, LANG); } catch(_){}
  applyLang(); renderAll(); fitFloat(); syncInstall(); syncLangBtn();
};
// žarnica: predlagaj izboljšavo
function syncIdea(){ const t=L('Predlagaj izboljšavo','Suggest an improvement'), b=$('#ideaBtn'); b.dataset.tip=t; b.setAttribute('aria-label',t); $('#ideaP').textContent=L('Predlagaj izboljšavo na:','Suggest an improvement at:'); }
function closeIdea(){ $('#ideaPop').hidden=true; $('#ideaBtn').setAttribute('aria-expanded','false'); }
$('#ideaBtn').onclick = e=>{ e.stopPropagation(); const p=$('#ideaPop'); if(!p.hidden){ closeIdea(); return; } tipEl.classList.remove('on'); syncIdea(); p.hidden=false; const r=$('#ideaBtn').getBoundingClientRect(); p.style.top=(r.bottom+8)+'px'; p.style.left=Math.max(16,Math.min(r.left+r.width/2-p.offsetWidth/2,innerWidth-p.offsetWidth-16))+'px'; $('#ideaBtn').setAttribute('aria-expanded','true'); };
document.addEventListener('click', e=>{ if(!e.target.closest('#ideaPop,#ideaBtn')) closeIdea(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeIdea(); });
window.addEventListener('resize', closeIdea);
applyLang();
syncLangBtn();
renderAll();
syncIdea();
// ob odprtju strani za hip pokaži opis žarnice, kot da bi bila pod miško (le če je gumb viden)
setTimeout(()=>{ const b=$('#ideaBtn'); if (b.offsetParent && $('#ideaPop').hidden){ showTip(b); setTimeout(()=>{ if (tipEl.textContent===b.dataset.tip) tipEl.classList.remove('on'); }, 4500); } }, 700);
openFromLink();
window.addEventListener('hashchange', openFromLink);
