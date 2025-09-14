// ===== I18N =====
const I18N = {
  ko: {
    title_home: "Seoul 00 Festival",
    qr_scan: "QR 스캔",
    scan: "스캔",
    start_camera: "카메라 시작",
    stop_camera: "정지",
    pick_photo: "사진 선택",
    not_recognized: "인식할 수 없는 코드예요. 아래 추천을 참고하세요.",
    special_diet: "식이 설정",
    map: "지도",
    home: "홈",
    mypage: "마이페이지",
    menu: "메뉴",
    view_featured: "대표메뉴 보기",
    back: "← 뒤로",
    price: "가격",
    profile: "마이페이지",
    language: "언어",
    name: "이름",
    national: "국적",
    save: "저장",
    halal: "할랄",
    vegan: "비건",
    noPork: "돼지고기 제외",
    noAlcohol: "알코올 제외",
    ok: "적합",
    caution: "주의",
    avoid: "부적합",
    no_halal: "No Halal",
    halal_ok: "Halal"
  },
  en: {
    title_home: "Seoul 00 Festival",
    qr_scan: "QR Scan",
    scan: "Scan",
    start_camera: "Start Camera",
    stop_camera: "Stop",
    pick_photo: "Choose Photo",
    not_recognized: "Couldn’t read a code. Showing recommendations instead.",
    special_diet: "Special diet",
    map: "MAP",
    home: "HOME",
    mypage: "MYPAGE",
    menu: "Menu",
    view_featured: "View featured",
    back: "← Back",
    price: "Price",
    profile: "MyPage",
    language: "Language",
    name: "Name",
    national: "National",
    save: "Save",
    halal: "Halal",
    vegan: "Vegan",
    noPork: "No Pork",
    noAlcohol: "No Alcohol",
    ok: "OK",
    caution: "Caution",
    avoid: "Avoid",
    no_halal: "No Halal",
    halal_ok: "Halal"
  },
  ar: {
    title_home: "مهرجان سيول 00",
    qr_scan: "مسح QR",
    scan: "مسح",
    start_camera: "تشغيل الكاميرا",
    stop_camera: "إيقاف",
    pick_photo: "اختيار صورة",
    not_recognized: "تعذر قراءة الرمز. نعرض التوصيات بدلاً من ذلك.",
    special_diet: "نظام غذائي",
    map: "الخريطة",
    home: "الرئيسية",
    mypage: "صفحتي",
    menu: "القائمة",
    view_featured: "عرض الطبق المميز",
    back: "← رجوع",
    price: "السعر",
    profile: "صفحتي",
    language: "اللغة",
    name: "الاسم",
    national: "الجنسية",
    save: "حفظ",
    halal: "حلال",
    vegan: "نباتي",
    noPork: "بدون لحم خنزير",
    noAlcohol: "بدون كحول",
    ok: "مناسب",
    caution: "بحذر",
    avoid: "غير مناسب",
    no_halal: "غير حلال",
    halal_ok: "حلال"
  }
};
function getLang(){ return localStorage.getItem('lang') || 'ko'; }
function setLang(l){ localStorage.setItem('lang', l); document.documentElement.lang = l; document.documentElement.dir = (l==='ar'?'rtl':'ltr'); }
function t(key){ const lang = getLang(); return (I18N[lang] && I18N[lang][key]) || (I18N.ko[key] || key); }
function applyI18n() {
  document.title = t('title_home');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
}

// ===== Profile (name/national/lang) =====
function loadProfile() {
  try { return JSON.parse(localStorage.getItem('profile')||'{}'); } catch { return {}; }
}
function saveProfile(p) {
  localStorage.setItem('profile', JSON.stringify(p));
}

// ===== Global state (localStorage-backed) =====
const defaultPrefs = { halal: true, vegan: false, noPork: true, noAlcohol: true, nutFree: false, shellfishFree: false };
function loadPrefs(){ try { return { ...defaultPrefs, ...(JSON.parse(localStorage.getItem('prefs')||'{}')) }; } catch { return { ...defaultPrefs }; } }
function savePrefs(prefs){ localStorage.setItem('prefs', JSON.stringify(prefs)); }

// ===== Dummy data (booths) =====
const BOOTHS = [
  { id: 'a1', name: '빙수연구소', x: 20, y: 22, tags: ['vegan-options'], menu: [
    { id:'a1-1', name:'팥빙수', suitability:'ok', reasons:['식물성 토핑 선택'], allergens:['milk'] },
    { id:'a1-2', name:'인절미빙수', suitability:'caution', reasons:['콩가루 교차오염 가능'], allergens:['gluten'] },
  ]},
  { id: 'b2', name: '케밥의 숲', x: 48, y: 48, tags: ['halal-friendly'], menu: [
    { id:'b2-1', name:'치킨 케밥', suitability:'ok', reasons:['할랄 치킨 사용'] },
    { id:'b2-2', name:'비프 케밥', suitability:'ok', reasons:['할랄 비프 사용'] },
    { id:'b2-3', name:'요거트 드링크', suitability:'caution', reasons:['유제품'], allergens:['milk'] },
  ]},
  { id: 'c3', name: '모둠 꼬치', x: 70, y: 30, tags: ['grill'], menu: [
    { id:'c3-1', name:'돼지고기 꼬치', suitability:'avoid', reasons:['pork'] },
    { id:'c3-2', name:'닭꼬치(간장)', suitability:'caution', reasons:['미림(알코올) 사용'] },
    { id:'c3-3', name:'어묵탕', suitability:'caution', reasons:['젤라틴(E441) 가능성'], allergens:['fish'] },
  ]},
  { id: 'd4', name: '비건 델리', x: 32, y: 76, tags: ['vegan-options','halal-friendly'], menu: [
    { id:'d4-1', name:'비건 김밥', suitability:'ok', reasons:['동물성 재료 없음'] },
    { id:'d4-2', name:'병아리콩 샐러드', suitability:'ok', reasons:['식물성 단백질'] },
  ]},
  { id: 'e5', name: '수제 맥주', x: 86, y: 66, tags: ['alcohol'], menu: [
    { id:'e5-1', name:'IPA', suitability:'avoid', reasons:['알코올 포함'] },
    { id:'e5-2', name:'무알콜 맥주', suitability:'caution', reasons:['미량 알코올 잔존 가능'] },
  ]},
  { id: 'f6', name: '해물파전', x: 56, y: 18, tags: ['seafood'], menu: [
    { id:'f6-1', name:'해물파전', suitability:'avoid', reasons:['조개/갑각류 포함 가능'], allergens:['shellfish'] },
    { id:'f6-2', name:'야채전', suitability:'caution', reasons:['계란 반죽'], allergens:['egg','gluten'] },
  ]},
];

// ===== Places for real map (with menu images via links) =====
const PLACES = [
  { id:'place1', name:'강남교자 스타필드코엑스점', x:62, y:46, halal:false, distance:'18km', address:'서울 강남구', menus:[
    { id:'m1', name:'칼국수', price:13000, suit:'ok', desc:'진하고 담백한 닭 육수와 부드러운 면발의 조화', img:'https://i.namu.wiki/i/XOXY4Q4ix1v8LxEHg0MejrPs8uT6SKWM57pexVwJ-pqK0c7y8so9b70RMIRqaJ0aI1lVD7Uy0auXNyP_bk8_Ig.webp' },
    { id:'m2', name:'교자만두', price:14000, suit:'ok', desc:'비법 양념으로 잘 버무려 만든 소를 채워 한 입 가득', img:'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop' },
    { id:'m3', name:'콩국수', price:13000, suit:'ok', desc:'영양만점 콩크림', img:'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=800&auto=format&fit=crop' },
    { id:'m4', name:'얼큰자제비', price:13000, suit:'ok', desc:'얼큰한 식감과 비법 양념', img:'https://images.unsplash.com/photo-1606086202011-834a8da9d51b?q=80&w=800&auto=format&fit=crop' },
  ]},
];

// ===== Utils =====
function $(sel, root=document){ return root.querySelector(sel); }
function $all(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }
function getParam(name){ const url = new URL(location.href); return url.searchParams.get(name); }
function h(tag, attrs={}, children=[]) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=>{
    if (k==='class') el.className = v;
    else if (k==='style') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v==='function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  });
  (Array.isArray(children)?children:[children]).filter(Boolean).forEach(c=> el.appendChild(typeof c==='string'?document.createTextNode(c):c));
  return el;
}

// ===== Filter / Recommend =====
function badgeLabel(kind){ return t(kind==='ok'?'ok':kind==='caution'?'caution':'avoid'); }
function filterScore(booth, prefs){
  const ok = booth.menu.filter(m=>m.suitability==='ok').length;
  const caution = booth.menu.filter(m=>m.suitability==='caution').length;
  let score = ok*2 + caution*1;
  if (prefs.vegan && !booth.tags.includes('vegan-options')) score -= 2;
  if (prefs.halal && !booth.tags.includes('halal-friendly')) score -= 2;
  if (prefs.noAlcohol && booth.tags.includes('alcohol')) score -= 1;
  if (prefs.noPork && booth.menu.some(m=>m.reasons?.includes('pork'))) score -= 1;
  return score;
}
function dist(a,b){ return Math.hypot(a.x-b.x, a.y-b.y); }
function filterBooths(booths, prefs){ return booths.map(b=>({b,score:filterScore(b,prefs)})).sort((a,z)=>z.score-a.score).map(x=>x.b); }
function recommendFrom(currentId, booths, prefs){
  const curr = booths.find(b=>b.id===currentId) || booths[0];
  return booths.filter(b=>b.id!==curr.id)
    .map(b=>({ b, score: filterScore(b,prefs) - 0.03*dist(curr,b) }))
    .sort((a,z)=>z.score-a.score)
    .slice(0,5).map(x=>x.b);
}

// ===== Chips (prefs toggling) =====
function wireChips(container){
  if (!container) return;
  const prefs = loadPrefs();
  $all('.chip', container).forEach(btn=>{
    const key = btn.dataset.key; if (prefs[key]) btn.classList.add('active');
    btn.addEventListener('click', ()=>{
      btn.classList.toggle('active');
      const on = btn.classList.contains('active');
      prefs[key]=on; savePrefs(prefs);
    });
  });
}

// ===== Map (SVG booth layout) =====
function renderMap(container, booths){
  if (!container) return;
  container.innerHTML = '';
  const svg = `<svg viewBox="0 0 1000 600" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" stroke-width="1" /></pattern></defs>
    <rect x="0" y="0" width="1000" height="600" fill="#f8fafc" />
    <rect x="0" y="0" width="1000" height="600" fill="url(#grid)" opacity="0.5" />
    <g>
      <rect x="40" y="60" width="280" height="480" rx="16" fill="#dbeafe" />
      <rect x="360" y="60" width="280" height="480" rx="16" fill="#e9d5ff" />
      <rect x="680" y="60" width="280" height="480" rx="16" fill="#bbf7d0" />
      <text x="180" y="55" text-anchor="middle" fill="#1e3a8a" font-weight="700">Zone A</text>
      <text x="500" y="55" text-anchor="middle" fill="#6b21a8" font-weight="700">Zone B</text>
      <text x="820" y="55" text-anchor="middle" fill="#065f46" font-weight="700">Zone C</text>
    </g>
    <rect x="40" y="300" width="920" height="36" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="6 6" rx="8" />
    <g><rect x="740" y="80" width="220" height="100" rx="12" fill="#fee2e2" stroke="#ef4444" />
      <text x="850" y="140" text-anchor="middle" fill="#b91c1c" font-weight="800">STAGE</text></g>
    <g><polygon points="60,40 80,40 70,68" fill="#10b981" />
      <text x="70" y="32" text-anchor="middle" fill="#065f46" font-size="12">Entrance</text>
      <polygon points="940,560 920,560 930,532" fill="#10b981" />
      <text x="930" y="590" text-anchor="middle" fill="#065f46" font-size="12">Entrance</text></g>
  </svg>`;
  const wrap = h('div', { class:'map-wrap' });
  wrap.insertAdjacentHTML('afterbegin', svg);
  container.appendChild(wrap);
  booths.forEach(b=>{
    const pin = h('a', { class:'pin', href:`booth.html?id=${encodeURIComponent(b.id)}`, title:b.name, style:{ left: b.x+'%', top: b.y+'%' } });
    wrap.appendChild(pin);
  });
  wrap.appendChild(h('div', { class:'legend' }, [ h('div', {}, 'Legend'), h('div', {}, '● Booth / ━ Walkway / [Stage]') ]));
}

// ===== Booth list cards =====
function boothCard(b){
  const ok = b.menu.filter(m=>m.suitability==='ok').length;
  const ca = b.menu.filter(m=>m.suitability==='caution').length;
  const av = b.menu.filter(m=>m.suitability==='avoid').length;
  return h('a', { class:'card', href:`booth.html?id=${encodeURIComponent(b.id)}` }, [
    h('div', { class:'row', style:{ justifyContent:'space-between' } }, [
      h('div', { class:'title' }, b.name),
      h('div', { class:'badges' }, [
        ok? h('span',{class:'badge ok'},t('ok')):null,
        ca? h('span',{class:'badge caution'},t('caution')):null,
        av? h('span',{class:'badge avoid'},t('avoid')):null,
      ])
    ]),
    h('div', { class:'tag', style:{ marginTop:'6px' } }, '태그: ' + (b.tags.join(', ')||'없음')),
    h('div', { class:'tag' }, `메뉴 ${b.menu.length}개`)
  ]);
}

// ===== HOME with QR camera =====
let qrStream = null, qrRunning = false, qrDetector = null, qrRaf = 0;
async function startCamera() {
  try {
    qrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    const v = document.getElementById('qr-video');
    v.srcObject = qrStream;
    await v.play();
    if ('BarcodeDetector' in window) {
      qrDetector = new BarcodeDetector({ formats: ['qr_code'] });
      qrRunning = true; requestAnimationFrame(qrTick);
    }
  } catch (e) {
    alert('카메라를 시작할 수 없어요: ' + e.message);
  }
}
function stopCamera() {
  qrRunning = false;
  cancelAnimationFrame(qrRaf);
  const v = document.getElementById('qr-video');
  if (v) v.pause();
  if (qrStream) qrStream.getTracks().forEach(t=>t.stop());
  qrStream = null;
}
async function qrTick() {
  const v = document.getElementById('qr-video');
  if (!qrRunning || !qrDetector || v.readyState < 2) { qrRaf = requestAnimationFrame(qrTick); return; }
  try {
    const codes = await qrDetector.detect(v);
    if (codes && codes.length) {
      const raw = codes[0].rawValue.trim();
      handleQR(raw);
      // small cooldown to avoid repeated navigation
      qrRunning = false; setTimeout(()=>{ qrRunning = true; requestAnimationFrame(qrTick); }, 1500);
    }
  } catch (e) {}
  qrRaf = requestAnimationFrame(qrTick);
}
async function handleQR(text) {
  const result = document.getElementById('qr-result');
  result.textContent = 'QR: ' + text;
  const id = text.toLowerCase();
  const found = BOOTHS.find(b=>b.id.toLowerCase()===id);
  if (found) {
    location.href = `booth.html?id=${found.id}`;
  } else {
    // also allow place navigation
    const p = PLACES.find(p=>p.id.toLowerCase()===id);
    if (p) location.href = `menu-list.html?place=${p.id}`;
  }
}
async function detectFromFile(file) {
  if (!('BarcodeDetector' in window)) { alert('이 브라우저는 QR 디코더를 지원하지 않아요. 입력창에 코드를 직접 입력해주세요.'); return; }
  const bmp = await createImageBitmap(file);
  const codes = await qrDetector.detect(bmp);
  if (codes && codes.length) handleQR(codes[0].rawValue.trim());
}

// ===== Pages =====
function page_home(){
  setLang(getLang()); applyI18n();

  const prefsBox = $('#prefs'); wireChips(prefsBox);
  const prefs = loadPrefs();
  const input = $('#qr-input'); const scanBtn = $('#qr-scan');
  const resultBox = $('#scan-result'); const errorBox = $('#scan-error');
  const recBox = $('#recommend-top');

  // camera controls
  $('#qr-start')?.addEventListener('click', startCamera);
  $('#qr-stop')?.addEventListener('click', stopCamera);
  $('#qr-file')?.addEventListener('change', (e)=>{ const f = e.target.files[0]; if (f) detectFromFile(f); });

  scanBtn?.addEventListener('click', ()=>{
    const id = (input.value||'').trim().toLowerCase();
    const found = BOOTHS.find(b=>b.id.toLowerCase()===id);
    resultBox.innerHTML = ''; errorBox.textContent='';
    if (found){
      resultBox.appendChild(boothCard(found));
      const row = h('div', { class:'row' }, [
        h('button', { class:'btn secondary', onclick:()=>location.href=`booth.html?id=${found.id}` }, '자세히 보기'),
        h('button', { class:'btn', onclick:()=>location.href=`recommend.html?from=${found.id}` }, '대안 부스 추천')
      ]);
      resultBox.appendChild(row);
    } else {
      errorBox.textContent = t('not_recognized');
    }
  });

  const top = filterBooths(BOOTHS, prefs).slice(0,5);
  top.forEach(b=> recBox.appendChild(boothCard(b)));
}

function page_map_v2(){
  setLang(getLang()); applyI18n();
  const wrap = document.getElementById('realMap');
  if (!wrap) return;
  const bg = document.createElement('div');
  bg.className = 'bg';
  bg.style.backgroundImage = 'url(assets/map-bg.jpg)';
  wrap.appendChild(bg);
  PLACES.forEach(p=>{
    const pin = document.createElement('a');
    pin.className = 'pin'; pin.style.left = p.x+'%'; pin.style.top = p.y+'%';
    pin.href = `menu-list.html?place=${p.id}`; pin.title = p.name; wrap.appendChild(pin);
  });
  const suggestBtn = document.getElementById('btnSuggest');
  const banner = document.getElementById('suggestBanner');
  let suggested = false; let ghosts = [];
  suggestBtn?.addEventListener('click', ()=>{
    suggested = !suggested; banner.classList.toggle('hidden', !suggested);
    if (suggested) {
      const pts = [{x:28,y:36,label:'NAme'}, {x:58,y:62,label:'NAme'}];
      ghosts = pts.map(pt=>{
        const g = document.createElement('div'); g.className = 'pin suggest'; g.style.left=pt.x+'%'; g.style.top=pt.y+'%'; g.title=pt.label; wrap.appendChild(g); return g;
      });
    } else { ghosts.forEach(g=>g.remove()); ghosts=[]; }
  });
  const sName = document.getElementById('sheetName');
  const sBadge = document.getElementById('sheetBadge');
  const place = PLACES[0];
  sName.textContent = place.name;
  sBadge.textContent = place.halal? t('halal_ok') : t('no_halal');
}

function page_menu_list(){
  setLang(getLang()); applyI18n();
  const id = getParam('place');
  const p = PLACES.find(x=>x.id===id) || PLACES[0];
  $('#ml-title').textContent = p.name;
  const list = $('#ml-list');
  p.menus.forEach(m=>{
    const row = h('a',{ class:'item', href:`menu-detail.html?place=${p.id}&menu=${m.id}` },[
      h('img',{class:'thumb', src:m.img, alt:m.name}),
      h('div',{class:'meta'},[
        h('div',{class:'name'},m.name),
        h('div',{class:'price'}, `${m.price.toLocaleString()}원`),
        h('div',{class:'muted'}, m.desc||'')
      ]),
      h('span',{class:'ok-dot'})
    ]);
    list.appendChild(row);
  });
}

function page_menu_detail(){
  setLang(getLang()); applyI18n();
  const pid = getParam('place'); const mid = getParam('menu');
  const p = PLACES.find(x=>x.id===pid) || PLACES[0];
  const m = p.menus.find(x=>x.id===mid) || p.menus[0];
  $('#md-title').textContent = p.name + ' · ' + t('menu');
  $('#md-name').textContent = m.name;
  $('#md-price').textContent = `${m.price.toLocaleString()}원`;
  const hero = document.querySelector('.hero');
  hero.style.backgroundImage = `url('${m.img}')`;
  hero.style.backgroundSize = 'cover';
  hero.style.backgroundPosition = 'center';
}

function page_mypage(){
  setLang(getLang()); applyI18n();
  // show profile
  const profile = loadProfile();
  const nameInput = $('#input-name'); const natInput = $('#input-national');
  nameInput.value = profile.name || ''; natInput.value = profile.national || '';

  // language select
  const langSel = $('#select-lang'); langSel.value = getLang();
  langSel.addEventListener('change', ()=>{ setLang(langSel.value); applyI18n(); });

  // save profile
  $('#btn-save')?.addEventListener('click', ()=>{
    const p = loadProfile(); p.name = nameInput.value.trim(); p.national = natInput.value.trim();
    saveProfile(p); alert(t('save'));
  });

  // render pills from prefs
  const prefs = loadPrefs();
  const dietBox = document.getElementById('diet');
  const algBox = document.getElementById('allergy');
  const pills = [ [t('halal'), prefs.halal], [t('vegan'), prefs.vegan], [t('noPork'), prefs.noPork], [t('noAlcohol'), prefs.noAlcohol] ];
  pills.forEach(([label, on])=> dietBox.appendChild(h('span',{class:'pill', style:{ background: on? '#dbeafe':'#e5e7eb'}}, label)));
  ['우유','글루텐','갑각류','난류','견과'].forEach(a=> algBox.appendChild(h('span',{class:'pill'}, a)));
}

function page_booth(){
  setLang(getLang()); applyI18n();
  const id = getParam('id');
  const b = BOOTHS.find(x=>x.id===id);
  if (!b){ $('#detail').innerHTML = '<div class="card">부스를 찾을 수 없어요.</div>'; return; }
  $('#title').textContent = b.name;
  $('#tags').textContent = b.tags.join(', ') || '없음';
  const menuBox = $('#menus');
  b.menu.forEach(m=>{
    const card = h('div', { class:'card' }, [
      h('div', { class:'row', style:{ justifyContent:'space-between' } }, [
        h('div', { class:'title' }, m.name),
        h('span', { class:`badge ${m.suitability}` }, badgeLabel(m.suitability))
      ]),
      m.price? h('div', {}, `₩${m.price.toLocaleString()}`): null,
      h('div', { class:'muted' }, '검출 근거: ' + (m.reasons||[]).join(', ')),
      (m.allergens && m.allergens.length) ? h('div', { class:'badge caution', style:{ display:'inline-block', marginTop:'6px' } }, '알레르겐: ' + m.allergens.join(', ')) : null
    ]);
    menuBox.appendChild(card);
  });
  $('#actions').appendChild(h('div', { class:'row' }, [
    h('a', { class:'btn secondary', href:'map.html' }, t('back')),
    h('a', { class:'btn', href:`recommend.html?from=${b.id}` }, '대안 부스 추천')
  ]));
}

function page_festival(){
  setLang(getLang()); applyI18n();
  const byDate = SCHEDULE.reduce((acc,ev)=>{ (acc[ev.date] ||= []).push(ev); return acc; },{});
  const dates = Object.keys(byDate).sort();
  const root = $('#sched');
  dates.forEach(d=>{
    const sec = h('section', { class:'card' }, [ h('h3', {}, d) ]);
    const table = h('table', { class:'table' });
    table.appendChild(h('thead', {}, h('tr', {}, [ h('th',{},'시간'), h('th',{},'제목'), h('th',{},'장소'), h('th',{},'비고') ])));
    const tb = h('tbody');
    byDate[d].forEach(ev=> tb.appendChild(h('tr', {}, [ h('td',{},ev.time), h('td',{},ev.title), h('td',{},ev.location), h('td',{},ev.note||'') ])));
    table.appendChild(tb);
    sec.appendChild(table); root.appendChild(sec);
  });
}

function page_recommend(){
  setLang(getLang()); applyI18n();
  const from = getParam('from'); const prefs = loadPrefs();
  const curr = BOOTHS.find(b=>b.id===from) || BOOTHS[0];
  $('#from').textContent = curr ? curr.name : '(알 수 없음)';
  renderMap($('#mapMini'), [curr, ...recommendFrom(curr.id, BOOTHS, prefs)]);
  const list = $('#recList');
  recommendFrom(curr.id, BOOTHS, prefs).forEach(b=> list.appendChild(boothCard(b)));
}

function page_map(){ // legacy svg map
  setLang(getLang()); applyI18n();
  const prefs = loadPrefs(); renderMap($('#mapArea'), filterBooths(BOOTHS, prefs));
  const list = $('#boothList'); filterBooths(BOOTHS, prefs).forEach(b=> list.appendChild(boothCard(b)));
}

function page_operator(){
  setLang(getLang()); applyI18n();
  const out = $('#ocrs'); const btn = $('#ocrs-btn');
  btn?.addEventListener('click', ()=>{
    out.innerHTML = '';
    const res = { file: 'invoice_sample.pdf', detected: ['E441(젤라틴)','미림(알코올)','굴 엑기스'], mapping: { '비프 케밥':'ok', '치킨 케밥':'ok', '어묵탕':'caution', '수제 맥주':'avoid' }, notes: '룰셋과 키워드 매칭으로 산출된 데모 결과입니다.' };
    out.appendChild(h('div',{class:'card'},[ h('h3',{},'검출 성분'), h('ul',{}, res.detected.map(d=>h('li',{},d))) ]));
    const mapBox = h('div',{class:'card'}); mapBox.appendChild(h('h3',{},'메뉴 라벨링'));
    Object.entries(res.mapping).forEach(([k,v])=>{
      mapBox.appendChild(h('div',{class:'row', style:{justifyContent:'space-between', border:'1px solid #e5e7eb', borderRadius:'12px', padding:'8px 10px', marginTop:'8px'}},[ h('span',{},k), h('span',{class:`badge ${v}`}, v) ]));
    });
    out.appendChild(mapBox); out.appendChild(h('p',{class:'muted'}, res.notes));
  });
}

// ===== Router =====
document.addEventListener('DOMContentLoaded', ()=>{
  setLang(getLang()); applyI18n();
  const page = document.body.dataset.page;
  if (page==='home') page_home();
  if (page==='map') page_map();
  if (page==='booth') page_booth();
  if (page==='recommend') page_recommend();
  if (page==='festival') page_festival();
  if (page==='operator') page_operator();
  if (page==='map-v2') page_map_v2();
  if (page==='menu-list') page_menu_list();
  if (page==='menu-detail') page_menu_detail();
  if (page==='mypage') page_mypage();
});
