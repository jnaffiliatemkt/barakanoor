const $ = (id) => document.getElementById(id);
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
};
const KEYS = { bookmarks: 'islamicShikkha.bookmarks', progress: 'islamicShikkha.progress', listen: 'islamicShikkha.listen', reciter: 'islamicShikkha.reciter', division: 'islamicShikkha.division', prayerPopup: 'islamicShikkha.prayerPopup', prayerTracker: 'islamicShikkha.prayerTracker', theme: 'islamicShikkha.theme' };
/* Premium inline SVG line icons (Lucide-style) — no emoji icons in the UI */
const ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  bookOpen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  mosque: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5c3 2 4.8 4.3 4.8 7.5H7.2C7.2 6.8 9 4.5 12 2.5Z"/><path d="M6.8 21V10h10.4v11"/><path d="M10.3 21v-3.2a1.7 1.7 0 0 1 3.4 0V21"/><path d="M3.6 21V8.5"/><path d="M2.9 8.5v-1l.7-1.2.7 1.2v1"/><path d="M20.4 21V8.5"/><path d="M19.7 8.5v-1l.7-1.2.7 1.2v1"/><path d="M2 21h20"/></svg>',
  scroll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>',
  beads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="3.6" r="1.15"/><circle cx="16.1" cy="5.4" r="1.15"/><circle cx="17.9" cy="9.5" r="1.15"/><circle cx="16.1" cy="13.6" r="1.15"/><circle cx="12" cy="15.4" r="1.15"/><circle cx="7.9" cy="13.6" r="1.15"/><circle cx="6.1" cy="9.5" r="1.15"/><circle cx="7.9" cy="5.4" r="1.15"/><path d="M12 16.6v3.4"/><circle cx="12" cy="21.3" r="1.1"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  coins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M7 4.8v14.4L19 12 7 4.8Z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>',
  volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
  arrowD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
  calculator: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/></svg>',
  rotateCcw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  trendUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
};
function ico(n){ return ICONS[n] || ''; }
const DIVISIONS = [
  { id:'dhaka', name:'ঢাকা', lat:23.8103, lon:90.4125 },
  { id:'chattogram', name:'চট্টগ্রাম', lat:22.3569, lon:91.7832 },
  { id:'khulna', name:'খুলনা', lat:22.8456, lon:89.5403 },
  { id:'rajshahi', name:'রাজশাহী', lat:24.3745, lon:88.6042 },
  { id:'barishal', name:'বরিশাল', lat:22.7010, lon:90.3535 },
  { id:'sylhet', name:'সিলেট', lat:24.8949, lon:91.8687 },
  { id:'rangpur', name:'রংপুর', lat:25.7439, lon:89.2752 },
  { id:'mymensingh', name:'ময়মনসিংহ', lat:24.7471, lon:90.4203 },
];
function divisionById(id){ return DIVISIONS.find(d => d.id === id) || DIVISIONS[0]; }
let coords = (() => { const dv = divisionById(store.get(KEYS.division, 'dhaka')); return { lat:dv.lat, lon:dv.lon, label:`${dv.name} বিভাগের সময়` }; })();
function applyDivision(id){
  const dv = divisionById(id); store.set(KEYS.division, dv.id);
  coords = { lat:dv.lat, lon:dv.lon, label:`${dv.name} বিভাগের সময়` };
  const sel = $('divisionSelect'); if (sel) { sel.value = dv.id; syncCustomSelect(sel); }
  loadPrayer();
}
function locateGPS(){
  if (!navigator.geolocation) { loadPrayer(); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    coords = { lat:pos.coords.latitude, lon:pos.coords.longitude, label:'আপনার অবস্থান অনুযায়ী' };
    const sel = $('divisionSelect'); if (sel) { sel.value = 'gps'; syncCustomSelect(sel); }
    loadPrayer();
  }, () => { const sel = $('divisionSelect'); if (sel) { sel.value = store.get(KEYS.division, 'dhaka'); syncCustomSelect(sel); } loadPrayer(); });
}
let prayerTimes = [];
let surahs = [];
let currentSurah = null;
let currentAyahs = [];
let hadithCache = new Map();
let hadithShown = 0;
let hadithFiltered = [];
let hadithParts = [];
let selectedHadithBook = null;
let hadithSections = {};

const bnNum = (n) => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// AI উত্তরে Markdown (###, **বোল্ড**, তালিকা) আসে, তাই সেটাকে নিরাপদ HTML-এ রূপান্তর করা হয়। প্রথমে HTML escape, তারপর শুধু Markdown চিহ্নগুলো বদলানো হয়, যাতে কোনো স্ক্রিপ্ট ঢুকতে না পারে।
function mdInline(s){
  return s
    .replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>');
}
function renderMarkdown(text){
  const lines = String(text ?? '').split('\n');
  let html = '', list = null;
  const closeList = () => { if (list) { html += list === 'ol' ? '</ol>' : '</ul>'; list = null; } };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { closeList(); continue; }
    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) { closeList(); html += `<h4>${mdInline(esc(heading[2]))}</h4>`; continue; }
    if (/^---+$/.test(line)) { closeList(); html += '<hr>'; continue; }
    const num = line.match(/^[\d০-৯]+[.)]\s+(.*)$/);
    if (num) { if (list !== 'ol') { closeList(); html += '<ol>'; list = 'ol'; } html += `<li>${mdInline(esc(num[1]))}</li>`; continue; }
    const bullet = line.match(/^[-*]\s+(.*)$/);
    if (bullet) { if (list !== 'ul') { closeList(); html += '<ul>'; list = 'ul'; } html += `<li>${mdInline(esc(bullet[1]))}</li>`; continue; }
    closeList();
    html += `<p>${mdInline(esc(line))}</p>`;
  }
  closeList();
  return html;
}

function getBookmarks(){ return store.get(KEYS.bookmarks, []); }
function setBookmarks(v){ store.set(KEYS.bookmarks, v); renderBookmarks(); renderProgress(); }
function toggleBookmark(item){
  const list = getBookmarks(); const i = list.findIndex(x => x.id === item.id);
  if (i >= 0) list.splice(i,1); else list.unshift({...item, savedAt: Date.now()});
  setBookmarks(list);
}
function isBookmarked(id){ return getBookmarks().some(x => x.id === id); }
function getProgress(){ return store.get(KEYS.progress, {lessons:[], hadith:[], surahs:[]}); }
function markProgress(type, id){
  const p = getProgress(); if (!p[type].includes(id)) p[type].push(id); store.set(KEYS.progress,p); renderProgress();
}
function renderProgress(){
  if (!$('progressBox')) return;
  const p = getProgress(); const b = getBookmarks();
  const rows = [
    ['কুরআন পাঠ', p.surahs.length, 114], ['হাদিস অধ্যয়ন', p.hadith.length, 40], ['নামাজ শিক্ষা', p.lessons.length, lessons.length], ['বুকমার্ক', b.length, Math.max(10,b.length)]
  ];
  $('progressBox').innerHTML = rows.map(([name,val,max]) => {
    const pct = Math.min(100, Math.round((val/max)*100));
    return `<div class="progress-row"><div class="row" style="justify-content:space-between"><strong>${name}</strong><span>${bnNum(pct)}%</span></div><div class="bar"><i style="width:${pct}%"></i></div><small class="muted">${bnNum(val)} / ${bnNum(max)}</small></div>`;
  }).join('');
}
/* নামাজ ট্র্যাকার — প্রতিদিনের ৫ ওয়াক্ত টিক দেওয়া যায়; অবস্থা localStorage-এ
   তারিখ (Asia/Dhaka, YYYY-MM-DD) অনুযায়ী জমা থাকে, তাই নতুন দিন খালি শুরু হয়।
   ৭ দিনের পুরোনো এন্ট্রি save-এর সময় মুছে ফেলা হয়, যাতে জমা বাড়তে না থাকে। */
const PRAYERS = [['fajr', 'ফজর'], ['dhuhr', 'যোহর'], ['asr', 'আসর'], ['maghrib', 'মাগরিব'], ['isha', 'এশা']];
function dhakaDateKey(d = new Date()) {
  return d.toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
}
function weekKeys(todayKey) {
  const [y, m, day] = todayKey.split('-').map(Number);
  const keys = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.UTC(y, m - 1, day - i));
    keys.push(d.toISOString().slice(0, 10));
  }
  return keys;
}
function getPrayerTracker() { return store.get(KEYS.prayerTracker, {}); }
function savePrayerTracker(data) {
  const cutoff = weekKeys(dhakaDateKey())[0];
  Object.keys(data).forEach(k => { if (k < cutoff) delete data[k]; });
  store.set(KEYS.prayerTracker, data);
}
function togglePrayer(id) {
  const todayKey = dhakaDateKey();
  const data = getPrayerTracker();
  const today = data[todayKey] || [];
  const i = today.indexOf(id);
  if (i >= 0) today.splice(i, 1); else today.push(id);
  data[todayKey] = today;
  savePrayerTracker(data);
  renderPrayerTracker();
}
function clearTodayPrayers() {
  const data = getPrayerTracker();
  delete data[dhakaDateKey()];
  savePrayerTracker(data);
  renderPrayerTracker();
}
function todayPrayerCount() {
  return (getPrayerTracker()[dhakaDateKey()] || []).length;
}
function weekPrayerCount() {
  const data = getPrayerTracker();
  return weekKeys(dhakaDateKey()).reduce((n, k) => n + (data[k] || []).length, 0);
}
function renderPrayerTracker() {
  if (!$('prayerTracker')) return;
  const todayKey = dhakaDateKey();
  const done = getPrayerTracker()[todayKey] || [];
  const today = done.length;
  const week = weekPrayerCount();
  const weekPct = Math.round((week / 35) * 100);
  $('prayerTracker').innerHTML = `
    <p class="tracker-summary"><strong>আজ ${bnNum(today)}/৫ ওয়াক্ত</strong> · এই সপ্তাহে ${bnNum(week)}/৩৫ ওয়াক্ত</p>
    <div class="tracker-grid">${PRAYERS.map(([id, name]) => {
      const isDone = done.includes(id);
      return `<button type="button" data-prayer="${id}" class="tracker-btn${isDone ? ' done' : ''}" aria-pressed="${isDone}"><span class="tracker-check">${isDone ? ICONS.check : ''}</span>${name}</button>`;
    }).join('')}</div>
    <div class="progress-row"><div class="bar"><i style="width:${weekPct}%"></i></div><small class="muted">এই সপ্তাহের অগ্রগতি: ${bnNum(weekPct)}%</small></div>
    <button type="button" class="small-btn" id="clearTodayBtn">${ICONS.trash}আজকেরটা মুছুন</button>`;
  document.querySelectorAll('[data-prayer]').forEach(btn => btn.onclick = () => togglePrayer(btn.dataset.prayer));
  const clearBtn = $('clearTodayBtn');
  if (clearBtn) clearBtn.onclick = clearTodayPrayers;
}
function renderBookmarks(){
  if (!$('bookmarkList')) return;
  const list = getBookmarks();
  $('bookmarkList').innerHTML = list.length ? list.map(x => `<div class="item"><strong>${esc(x.title)}</strong><p class="muted">${esc(x.type)}</p><p>${esc(x.note||'')}</p><button class="small-btn" data-remove-bookmark="${esc(x.id)}">${ICONS.trash}বুকমার্ক সরান</button></div>`).join('') : '<p class="muted">এখনো কোনো বুকমার্ক নেই।</p>';
  document.querySelectorAll('[data-remove-bookmark]').forEach(btn => btn.onclick = () => setBookmarks(getBookmarks().filter(x => x.id !== btn.dataset.removeBookmark)));
}

async function loadPrayer(){
  if (!$('prayerList') && !$('todayLine')) return;
  const ts = Math.floor(Date.now()/1000);
  const url = `https://api.aladhan.com/v1/timings/${ts}?latitude=${coords.lat}&longitude=${coords.lon}&method=1&school=1`;
  try {
    const data = await (await fetch(url)).json();
    const t = data.data.timings; const hijri = data.data.date.hijri;
    if ($('todayLine')) $('todayLine').textContent = `আজ — ${new Date().toLocaleDateString('bn-BD', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}`;
    if ($('hijriLine')) $('hijriLine').textContent = `· ${hijri.day} ${hijri.month.ar} ${hijri.year} হিজরি`;
    if ($('placeLine')) $('placeLine').textContent = coords.label;
    prayerTimes = [['ফজর',t.Fajr],['যোহর',t.Dhuhr],['আসর',t.Asr],['মাগরিব',t.Maghrib],['এশা',t.Isha]].map(([name,time]) => ({name,time:time.slice(0,5)}));
    renderPrayer(); updateQibla();
  } catch { const pl=$('prayerList'); if (pl) pl.textContent = 'নামাজের সময় লোড করা যায়নি। ইন্টারনেট সংযোগ দেখুন।'; }
}
function renderPrayer(){
  if (!$('prayerList')) return;
  const now = new Date(); const nowMin = now.getHours()*60+now.getMinutes();
  let next = null;
  $('prayerList').innerHTML = prayerTimes.map(p => {
    const [h,m] = p.time.split(':').map(Number); const mins = h*60+m; const active = !next && mins > nowMin; if (active) next = {...p, mins};
    return `<div class="prayer-row ${active?'active':''}"><span>${p.name}</span><strong>${bnNum(p.time)}</strong></div>`;
  }).join('');
  if (!next && prayerTimes[0]) next = {...prayerTimes[0], mins: prayerTimes[0].time.split(':').reduce((a,v,i)=>a+Number(v)*(i?1:60),0)+1440};
  if (next && $('nextPrayer')) {
    const diff = next.mins - nowMin; const h = Math.floor(diff/60), m = diff%60;
    $('nextPrayer').textContent = `পরের নামাজ: ${next.name} · আর ${bnNum(h)} ঘণ্টা ${bnNum(m)} মিনিট বাকি`;
  }
  checkPrayerPopup();
}
/* নামাজের সময়ের পপআপ — অ্যাপ/সাইট খোলা থাকলে ওয়াক্ত হলেই সুন্দর পপআপ দেখায়।
   (ফোনের অন্য অ্যাপের উপরে ভেসে ওঠে না — অ্যাপ বন্ধ থাকলে পপআপ আসে না।)
   ওয়াক্তের ৫ মিনিটের মধ্যে একবার দেখায়; "৫ মিনিট পরে" চাপলে একবার আবার দেখায়। */
let popupPrayer = null;
function prayerPopupEl(){
  let el = $('prayerPopup');
  if (el) return el;
  el = document.createElement('div');
  el.id = 'prayerPopup';
  el.className = 'prayer-popup';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = `<div class="prayer-popup-card">
    <button type="button" class="prayer-popup-close" aria-label="বন্ধ করুন">${ICONS.x}</button>
    <div class="prayer-popup-ico">${ICONS.mosque}</div>
    <p class="prayer-popup-kicker">নামাজের সময় হয়েছে</p>
    <h3 class="prayer-popup-name"></h3>
    <p class="prayer-popup-time"></p>
    <p class="prayer-popup-msg"></p>
    <div class="row gap" style="justify-content:center;flex-wrap:wrap">
      <button type="button" class="primary-btn prayer-popup-go">${ICONS.check}আলহামদুলিল্লাহ, পড়তে যাচ্ছি</button>
      <button type="button" class="secondary-btn prayer-popup-snooze">${ICONS.clock}৫ মিনিট পরে মনে করিয়ে দাও</button>
    </div>
  </div>`;
  document.body.appendChild(el);
  el.querySelector('.prayer-popup-close').onclick = () => dismissPrayerPopup(false);
  el.querySelector('.prayer-popup-go').onclick = () => dismissPrayerPopup(false);
  el.querySelector('.prayer-popup-snooze').onclick = () => dismissPrayerPopup(true);
  el.addEventListener('click', (e) => { if (e.target === el) dismissPrayerPopup(false); });
  return el;
}
function showPrayerPopup(p){
  popupPrayer = p;
  const el = prayerPopupEl();
  el.querySelector('.prayer-popup-name').textContent = `${p.name} নামাজ`;
  el.querySelector('.prayer-popup-time').textContent = `সময়: ${bnNum(p.time)}`;
  el.querySelector('.prayer-popup-msg').textContent = `আসুন, আল্লাহর ডাকে সাড়া দিই — এখন ${p.name} নামাজের সময়। দুনিয়ার সব কাজ রেখে নামাজে দাঁড়ানোর সময় হয়েছে।`;
  el.classList.add('show');
  const today = new Date().toDateString();
  store.set(KEYS.prayerPopup, { date: today, name: p.name });
}
function dismissPrayerPopup(snooze){
  const el = $('prayerPopup');
  if (el) el.classList.remove('show');
  if (snooze && popupPrayer) {
    const today = new Date().toDateString();
    store.set(KEYS.prayerPopup, { date: today, name: popupPrayer.name, snoozeUntil: Date.now() + 5*60*1000 });
  }
  popupPrayer = null;
}
function checkPrayerPopup(){
  if (!prayerTimes.length) return;
  const now = new Date(); const nowMin = now.getHours()*60 + now.getMinutes();
  const today = now.toDateString();
  const state = store.get(KEYS.prayerPopup, {});
  const due = prayerTimes.find((p) => {
    const [h, m] = p.time.split(':').map(Number); const mins = h*60 + m;
    return nowMin >= mins && nowMin < mins + 5;
  });
  if (!due) return;
  if (state.date === today && state.name === due.name) {
    if (state.snoozeUntil && Date.now() >= state.snoozeUntil) { showPrayerPopup(due); }
    return;
  }
  showPrayerPopup(due);
}
function qiblaBearing(lat, lon){
  const kaabaLat = 21.4225*Math.PI/180, kaabaLon = 39.8262*Math.PI/180, phi = lat*Math.PI/180, dLon = (39.8262-lon)*Math.PI/180;
  const y = Math.sin(dLon)*Math.cos(kaabaLat); const x = Math.cos(phi)*Math.sin(kaabaLat)-Math.sin(phi)*Math.cos(kaabaLat)*Math.cos(dLon);
  return (Math.atan2(y,x)*180/Math.PI+360)%360;
}
/* কম্পাস: একটাই deviceorientation লিসেনার (absolute + relative দুটো একসাথে
   লাগালে সুই লাফায়), ফোন খাড়া ধরলে টিল্ট-সহি হেডিং, আর হালকা স্মুথিং।
   iOS-এ webkitCompassHeading থাকলে সেটাই ব্যবহার হয় (ওটা নিজেই সঠিক হেডিং দেয়)। */
let qiblaStatus = '';
let compassOn = false;
let compassLastHeading = null;
let compassSawAbsolute = false;
function compassHeading(alpha, beta, gamma){
  const d = Math.PI/180;
  const a = alpha*d, b = beta*d, g = gamma*d;
  const sA = Math.sin(a), cA = Math.cos(a), sB = Math.sin(b), cB = Math.cos(b), sG = Math.sin(g), cG = Math.cos(g);
  // ফোন চিত করে ধরলে উপরের কিনারা (+Y), খাড়া ধরলে ফোনের পেছন দিক (-Z) — যেটা
  // আকাশের দিকে নয়, সেটার অনুভূমিক দিকই আসল হেডিং।
  let ex = -sA*cB, ny = cA*cB;
  if (Math.abs(cB) < 0.5) { ex = -(cA*sG + sA*sB*cG); ny = -(sA*sG - cA*sB*cG); }
  if (Math.hypot(ex, ny) < 0.01) return null;
  return (Math.atan2(ex, ny)*180/Math.PI + 360) % 360;
}
function updateQibla(heading=null){
  if (!$('needle') && !$('qiblaText')) return;
  const b = qiblaBearing(coords.lat, coords.lon);
  let rot;
  if (heading === null) { rot = b; compassLastHeading = null; }
  else {
    if (compassLastHeading === null) compassLastHeading = heading;
    else { const d = ((heading - compassLastHeading + 540) % 360) - 180; compassLastHeading = (compassLastHeading + d*0.3 + 360) % 360; }
    rot = (b - compassLastHeading + 360) % 360;
  }
  if ($('needle')) $('needle').style.transform = `translate(-50%,-100%) rotate(${rot}deg)`;
  if ($('qiblaText')) $('qiblaText').textContent = `কিবলা: ${bnNum(Math.round(b))}° · মক্কার দিক${qiblaStatus}`;
}
async function enableCompass(){
  if (compassOn) return;
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const res = await DeviceOrientationEvent.requestPermission(); if (res !== 'granted') throw new Error('permission');
    }
    window.addEventListener('deviceorientation', (e) => {
      let h = null;
      if (e.webkitCompassHeading !== null && e.webkitCompassHeading !== undefined) h = e.webkitCompassHeading;
      else if (e.alpha === null) return;
      else {
        if (e.absolute === true) compassSawAbsolute = true;
        else if (compassSawAbsolute) return;
        h = compassHeading(e.alpha, e.beta || 0, e.gamma || 0);
      }
      if (h !== null) updateQibla(h);
    });
    compassOn = true;
    qiblaStatus = ' · কম্পাস চালু হয়েছে';
    const cb = $('compassBtn'); if (cb) cb.innerHTML = ICONS.compass + 'কম্পাস চালু হয়েছে';
    updateQibla();
  } catch {
    qiblaStatus = ' · কম্পাস অনুমতি পাওয়া যায়নি, ডিগ্রি দেখানো হচ্ছে';
    updateQibla();
  }
}

async function loadSurahList(){
  try {
    const data = await (await fetch('https://api.alquran.cloud/v1/surah')).json();
    surahs = data.data; renderSurahList('');
  } catch { const sl=$('surahList'); if (sl) sl.textContent = 'সূরার তালিকা লোড করা যায়নি।'; }
}
function renderSurahList(q){
  if (!$('surahList')) return;
  const query = (q||'').trim().toLowerCase();
  const list = surahs.filter(s => !query || `${s.number} ${s.englishName} ${s.englishNameTranslation} ${s.name}`.toLowerCase().includes(query));
  $('surahList').innerHTML = list.map(s => `<button type="button" data-surah="${s.number}" class="${currentSurah?.number===s.number?'active':''}"><strong>${bnNum(s.number)}. ${esc(s.englishName)}</strong><br><span class="muted">${esc(s.name)} · ${bnNum(s.numberOfAyahs)} আয়াত</span></button>`).join('');
  document.querySelectorAll('[data-surah]').forEach(btn => btn.onclick = () => loadSurah(Number(btn.dataset.surah)));
}
async function loadSurah(num, ayahIndex=0){
  if (!$('surahReader')) return;
  $('surahReader').innerHTML = 'সূরা লোড হচ্ছে…';
  try {
    const data = await (await fetch(`https://api.alquran.cloud/v1/surah/${num}/editions/quran-uthmani,bn.bengali`)).json();
    const ar = data.data[0], bn = data.data[1]; currentSurah = ar;
    currentAyahs = ar.ayahs.map((a,i) => ({...a, translation: bn.ayahs[i]?.text || ''}));
    renderSurahList($('surahSearch') ? $('surahSearch').value : '');
    $('surahReader').innerHTML = `<h3>${bnNum(ar.number)}. ${esc(ar.englishName)} <span class="muted">${esc(ar.name)}</span></h3><div class="row gap wrap"><button class="primary-btn" id="playSurahBtn" type="button">${ICONS.play}তিলাওয়াত শুনুন</button><button class="secondary-btn" id="bookmarkSurahBtn" type="button">${ICONS.bookmark}বুকমার্ক</button><button class="secondary-btn" id="finishSurahBtn" type="button">${ICONS.check}পড়া শেষ</button></div>` + currentAyahs.map((a,i) => `<div class="ayah" id="ayah-${i}"><p class="arabic">${esc(a.text)}</p><p class="translation"><strong>${bnNum(a.numberInSurah)}.</strong> ${esc(a.translation)}</p><div class="ayah-actions"><button class="small-btn" data-play-ayah="${i}">${ICONS.play}শুনুন</button><button class="small-btn" data-bookmark-ayah="${i}">${ICONS.bookmark}বুকমার্ক</button><button class="small-btn" data-ask-ayah="${i}">${ICONS.sparkles}এআই বুঝিয়ে দাও</button></div></div>`).join('');
    $('playSurahBtn').onclick = () => playAyah(ayahIndex);
    $('bookmarkSurahBtn').onclick = () => toggleBookmark({id:`surah-${ar.number}`, type:'কুরআন', title:`সূরা ${ar.englishName}`, note:`${bnNum(ar.numberOfAyahs)} আয়াত`});
    $('finishSurahBtn').onclick = () => markProgress('surahs', ar.number);
    document.querySelectorAll('[data-play-ayah]').forEach(b => b.onclick = () => playAyah(Number(b.dataset.playAyah)));
    document.querySelectorAll('[data-bookmark-ayah]').forEach(b => b.onclick = () => { const a=currentAyahs[Number(b.dataset.bookmarkAyah)]; toggleBookmark({id:`ayah-${a.number}`, type:'আয়াত', title:`সূরা ${ar.englishName} · আয়াত ${bnNum(a.numberInSurah)}`, note:a.translation}); });
    document.querySelectorAll('[data-ask-ayah]').forEach(b => b.onclick = () => askAI(`এই আয়াতের সহজ অর্থ বুঝিয়ে দাও: ${currentAyahs[Number(b.dataset.askAyah)].translation}`));
    document.getElementById(`ayah-${ayahIndex}`)?.scrollIntoView({behavior:'smooth', block:'center'});
  } catch { const sr=$('surahReader'); if (sr) sr.textContent = 'সূরা লোড করা যায়নি।'; }
}
function audioUrl(globalAyah){ const reciter = $('reciterSelect') ? $('reciterSelect').value : 'ar.alafasy'; return `https://cdn.islamic.network/quran/audio/128/${reciter}/${globalAyah}.mp3`; }
function saveListen(index){
  if (!currentSurah) return; const a = currentAyahs[index]; if (!a) return;
  store.set(KEYS.listen, {surah: currentSurah.number, surahName: currentSurah.englishName, ayahIndex:index, ayahInSurah:a.numberInSurah, globalAyah:a.number, reciter:$('reciterSelect') ? $('reciterSelect').value : 'ar.alafasy', savedAt:Date.now()});
  renderResume();
}
function playAyah(index){
  const a = currentAyahs[index]; if (!a) return;
  const audio = $('audio'); if (!audio) return; audio.src = audioUrl(a.number); audio.play().catch(()=>{});
  if ($('nowPlaying')) $('nowPlaying').textContent = `চলছে: সূরা ${currentSurah.englishName} · আয়াত ${bnNum(a.numberInSurah)}`;
  saveListen(index);
  audio.onended = () => { if (index+1 < currentAyahs.length) playAyah(index+1); else markProgress('surahs', currentSurah.number); };
}
function renderResume(){
  if (!$('resumeText')) return;
  const s = store.get(KEYS.listen, null);
  $('resumeText').textContent = s ? `শেষ শুনেছিলেন: সূরা ${s.surahName} · আয়াত ${bnNum(s.ayahInSurah)}` : 'শেষ শোনার জায়গা পাওয়া যায়নি।';
}
async function resumeListen(fromStart=false){
  const s = store.get(KEYS.listen, null); const surah = fromStart ? 1 : (s?.surah || 1); const idx = fromStart ? 0 : (s?.ayahIndex || 0);
  if (location.pathname.endsWith('quran.html')) {
    if (s?.reciter && !fromStart && $('reciterSelect')) $('reciterSelect').value = s.reciter;
    await loadSurah(surah, idx); playAyah(idx); return;
  }
  location.href = `quran.html?surah=${surah}&ayah=${idx}`;
}

const collections = { bukhari:'সহিহ বুখারি', muslim:'সহিহ মুসলিম', abudawud:'আবু দাউদ', tirmidhi:'তিরমিজি', nasai:'নাসায়ি', ibnmajah:'ইবনে মাজাহ' };
const collectionEnglish = { bukhari:'Sahih al-Bukhari', muslim:'Sahih Muslim', abudawud:'Sunan Abu Dawud', tirmidhi:"Jami' at-Tirmidhi", nasai:"Sunan an-Nasa'i", ibnmajah:'Sunan Ibn Majah' };
let hadithBookKey = null;
async function openHadithBook(key){
  if (!$('hadithList') || !collections[key]) return;
  hadithBookKey = key; selectedHadithBook = null; hadithParts = []; hadithFiltered = []; hadithShown = 0;
  renderHadithCrumb(); renderHadithNav();
  $('hadithList').innerHTML = 'হাদিস লোড হচ্ছে…'; if ($('moreHadithBtn')) $('moreHadithBtn').classList.add('hidden');
  try {
    if (!hadithCache.has(key)) {
      const base = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions';
      const fetchJson = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error('http ' + r.status); return r.json(); };
      const [bn, ar] = await Promise.all([
        fetchJson(`${base}/ben-${key}.min.json`).catch(() => fetchJson(`${base}/ben-${key}.json`)),
        fetchJson(`${base}/ara-${key}.min.json`).catch(() => fetchJson(`${base}/ara-${key}.json`))
      ]);
      const arMap = new Map((ar.hadiths||[]).map(h => [h.hadithnumber, h.text]));
      hadithCache.set(key, (bn.hadiths||[]).map(h => ({...h, arabic: arMap.get(h.hadithnumber)||''})));
      hadithSections[key] = (bn.metadata && bn.metadata.sections) || {};
    }
    buildHadithParts();
    renderHadithCrumb(); renderHadithNav();
    $('hadithList').innerHTML = '<p class="muted">একটি পার্ট বেছে নিন — সেই পার্টের হাদিস ৩০টি করে দেখাবে। অথবা উপরের খোঁজার ঘরে লিখে পুরো বইয়ে খুঁজুন।</p>';
  } catch { const hl=$('hadithList'); if (hl) hl.textContent = 'হাদিস লোড করা যায়নি। পরে আবার চেষ্টা করুন।'; }
}
function buildHadithParts(){
  const all = hadithCache.get(hadithBookKey) || [];
  const counts = new Map();
  all.forEach(h => { const b = (h.reference && h.reference.book !== undefined && h.reference.book !== null) ? h.reference.book : -1; counts.set(b, (counts.get(b) || 0) + 1); });
  hadithParts = [...counts.entries()].sort((a, b) => a[0] - b[0]).map(([book, count]) => ({ book, count }));
}
function partLabel(book){ return book < 0 ? 'অন্যান্য' : `পার্ট ${bnNum(book)}`; }
function hadithHint(msg){ if ($('hadithList')) $('hadithList').innerHTML = `<p class="muted">${msg}</p>`; if ($('moreHadithBtn')) $('moreHadithBtn').classList.add('hidden'); }
function renderHadithCrumb(){
  const el = $('hadithCrumb'); if (!el) return;
  if (!hadithBookKey) { el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = `<button type="button" data-crumb="books">হাদিসের বই</button><span class="crumb-sep" aria-hidden="true">›</span><button type="button" data-crumb="parts">${collections[hadithBookKey]}</button>` + (selectedHadithBook !== null ? `<span class="crumb-sep" aria-hidden="true">›</span><span class="crumb-current">${partLabel(selectedHadithBook)}</span>` : '');
  el.querySelector('[data-crumb="books"]').onclick = () => { hadithBookKey = null; selectedHadithBook = null; hadithParts = []; hadithFiltered = []; hadithShown = 0; renderHadithCrumb(); renderHadithNav(); hadithHint('একটি বই বেছে নিন — বইটি খুলে পার্ট দেখা যাবে।'); };
  el.querySelector('[data-crumb="parts"]').onclick = () => { selectedHadithBook = null; renderHadithCrumb(); renderHadithNav(); hadithHint('একটি পার্ট বেছে নিন — সেই পার্টের হাদিস ৩০টি করে দেখাবে। অথবা উপরের খোঁজার ঘরে লিখে পুরো বইয়ে খুঁজুন।'); };
}
function renderHadithNav(){
  const el = $('hadithNav'); if (!el) return;
  if (!hadithBookKey) {
    el.innerHTML = `<p class="muted" style="margin:0">হাদিসের বই বেছে নিন</p><div class="book-grid">` + Object.keys(collections).map(k => `<button type="button" class="book-card" data-book="${k}"><span class="book-ico" aria-hidden="true">${ICONS.book}</span><span class="book-name"><strong>${collections[k]}</strong><small class="muted">${collectionEnglish[k]}</small></span><span class="book-go" aria-hidden="true">${ICONS.chevR}</span></button>`).join('') + `</div>`;
    el.querySelectorAll('[data-book]').forEach(btn => btn.onclick = () => openHadithBook(btn.dataset.book));
    return;
  }
  if (!hadithParts.length) { el.innerHTML = ''; return; }
  const secs = hadithSections[hadithBookKey] || {};
  if (selectedHadithBook === null) {
    el.innerHTML = `<div class="hadith-nav-head"><button type="button" class="secondary-btn" id="hadithBackBtn">${ICONS.arrowL} সব বই</button></div><p class="muted" style="margin:0">পার্ট বেছে নিন — ${bnNum(hadithParts.length)}টি পার্ট</p><div class="parts-list">` + hadithParts.map(p => {
      const name = p.book >= 0 ? (secs[String(p.book)] || '') : '';
      return `<button type="button" class="part-row" data-part="${p.book}"><span class="part-label"><strong>${partLabel(p.book)}</strong>${name ? `<small class="muted">${esc(name)}</small>` : ''}</span><span class="part-count muted">${bnNum(p.count)}টি হাদিস</span><span class="part-go" aria-hidden="true">${ICONS.chevR}</span></button>`;
    }).join('') + `</div>`;
    el.querySelectorAll('[data-part]').forEach(btn => btn.onclick = () => { selectedHadithBook = Number(btn.dataset.part); renderHadithCrumb(); renderHadithNav(); filterHadith(); });
  } else {
    el.innerHTML = `<div class="hadith-nav-head"><button type="button" class="secondary-btn" id="hadithBackBtn">${ICONS.arrowL} পার্টের তালিকা</button><span class="part-current">${partLabel(selectedHadithBook)}</span></div>`;
  }
  const backBtn = $('hadithBackBtn');
  if (backBtn) backBtn.onclick = () => {
    if (selectedHadithBook !== null) { selectedHadithBook = null; renderHadithCrumb(); renderHadithNav(); hadithHint('একটি পার্ট বেছে নিন — সেই পার্টের হাদিস ৩০টি করে দেখাবে। অথবা উপরের খোঁজার ঘরে লিখে পুরো বইয়ে খুঁজুন।'); }
    else { hadithBookKey = null; hadithParts = []; hadithFiltered = []; hadithShown = 0; renderHadithCrumb(); renderHadithNav(); hadithHint('একটি বই বেছে নিন — বইটি খুলে পার্ট দেখা যাবে।'); }
  };
}
function renderHadithParts(){ renderHadithNav(); }
function filterHadith(){
  if (!$('hadithList')) return;
  if (!hadithBookKey) { hadithHint('প্রথমে একটি বই বেছে নিন, তারপর খুঁজুন।'); return; }
  const key = hadithBookKey; const all = hadithCache.get(key) || []; const q = $('hadithSearch') ? $('hadithSearch').value.trim().toLowerCase() : '';
  const base = selectedHadithBook === null ? all : all.filter(h => h.reference && h.reference.book === selectedHadithBook);
  hadithFiltered = q ? base.filter(h => `${h.text} ${h.arabic} ${h.hadithnumber}`.toLowerCase().includes(q)) : base;
  hadithShown = 0; $('hadithList').innerHTML = ''; showMoreHadith();
}
function showMoreHadith(){
  const key = hadithBookKey; if (!key || !$('hadithList')) return;
  const next = hadithFiltered.slice(hadithShown, hadithShown+30); hadithShown += next.length;
  $('hadithList').insertAdjacentHTML('beforeend', next.map(h => `<div class="item"><strong>${collections[key]} · হাদিস ${bnNum(h.hadithnumber)}</strong>${h.arabic?`<p class="dua-ar">${esc(h.arabic)}</p>`:''}<p>${esc(h.text)}</p><div class="ayah-actions"><button class="small-btn" data-hadith-bookmark="${esc(key)}-${esc(h.hadithnumber)}">${ICONS.bookmark}বুকমার্ক</button><button class="small-btn" data-hadith-read="${esc(key)}-${esc(h.hadithnumber)}">${ICONS.check}পড়েছি</button><button class="small-btn" data-hadith-ask="${esc(h.hadithnumber)}">${ICONS.sparkles}এআই বুঝিয়ে দাও</button></div></div>`).join('') || '<p class="muted">কোনো হাদিস পাওয়া যায়নি।</p>');
  document.querySelectorAll('[data-hadith-bookmark]').forEach(b => b.onclick = () => { const h = hadithFiltered.find(x => `${key}-${x.hadithnumber}`===b.dataset.hadithBookmark); toggleBookmark({id:`hadith-${b.dataset.hadithBookmark}`, type:'হাদিস', title:`${collections[key]} · হাদিস ${bnNum(h.hadithnumber)}`, note:h.text.slice(0,160)}); });
  document.querySelectorAll('[data-hadith-read]').forEach(b => b.onclick = () => markProgress('hadith', b.dataset.hadithRead));
  document.querySelectorAll('[data-hadith-ask]').forEach(b => b.onclick = () => { const h = hadithFiltered.find(x => String(x.hadithnumber)===b.dataset.hadithAsk); askAI(`এই হাদিসের সহজ ব্যাখ্যা দাও: ${h.text}`); });
  if ($('moreHadithBtn')) $('moreHadithBtn').classList.toggle('hidden', hadithShown >= hadithFiltered.length);
}

// ---------------- সূরা অডিও (তিলাওয়াত) ----------------
let surahAudio = null, surahAudioBtn = null;
function surahAudioUrl(num){ const r = store.get(KEYS.reciter, 'ar.alafasy'); return `https://cdn.islamic.network/quran/audio/128/${r}/${num}.mp3`; }
function setSurahAudioBtn(btn, playing){ btn.innerHTML = (playing ? ICONS.stop : ICONS.play) + (playing ? 'থামান' : 'শুনুন'); btn.setAttribute('aria-pressed', String(playing)); }
function stopSurahAudio(){ if (surahAudio) { surahAudio.pause(); surahAudio = null; } if (surahAudioBtn) { setSurahAudioBtn(surahAudioBtn, false); surahAudioBtn = null; } }
function audioNote(btn, cls, msg){ const art = btn.closest('article') || btn.closest('section') || btn.parentNode; const old = art ? art.querySelector('.' + cls) : null; if (old) old.remove(); const wrap = btn.closest('.ayah-actions'); if (wrap) wrap.insertAdjacentHTML('afterend', `<p class="muted ${cls}">${msg}</p>`); }
function clearAudioNote(btn, cls){ const art = btn.closest('article') || btn.closest('section') || btn.parentNode; const old = art ? art.querySelector('.' + cls) : null; if (old) old.remove(); }
function toggleSurahAudio(num, btn){
  stopDuaTts();
  if (surahAudioBtn === btn && surahAudio) { stopSurahAudio(); return; }
  stopSurahAudio();
  clearAudioNote(btn, 'audio-err');
  const a = new Audio(surahAudioUrl(num)); surahAudio = a; surahAudioBtn = btn;
  setSurahAudioBtn(btn, true);
  const fail = () => { stopSurahAudio(); audioNote(btn, 'audio-err', 'অডিও লোড করা যায়নি। ইন্টারনেট সংযোগ দেখুন।'); };
  a.onended = () => stopSurahAudio();
  a.onerror = fail;
  a.play().catch(fail);
}

// ---------------- দোয়া অডিও (ডিভাইসের আরবি ভয়েস) ----------------
let duaTtsBtn = null;
function setDuaTtsBtn(btn, speaking){ btn.innerHTML = (speaking ? ICONS.stop : ICONS.volume) + (speaking ? 'থামান' : 'শুনুন'); btn.setAttribute('aria-pressed', String(speaking)); }
function stopDuaTts(){ if ('speechSynthesis' in window) speechSynthesis.cancel(); if (duaTtsBtn) { setDuaTtsBtn(duaTtsBtn, false); duaTtsBtn = null; } }
function arabicVoice(){ if (!('speechSynthesis' in window)) return null; const vs = speechSynthesis.getVoices(); return vs.find(v => (v.lang || '').toLowerCase().startsWith('ar')) || null; }
function speakDua(btn){
  stopSurahAudio();
  if (duaTtsBtn === btn) { stopDuaTts(); return; }
  stopDuaTts();
  const art = btn.closest('article'); const arEl = art ? art.querySelector('.dua-ar') : null;
  const text = arEl ? arEl.textContent.replace(/\s+/g, ' ').trim() : '';
  if (!text) return;
  if (!('speechSynthesis' in window)) { audioNote(btn, 'tts-note', 'এই ব্রাউজারে ভয়েস সাপোর্ট নেই।'); return; }
  const noVoice = () => audioNote(btn, 'tts-note', 'এই ফোনে আরবি ভয়েস পাওয়া যায়নি। ফোনের সেটিংসে আরবি ভয়েস থাকলে আবার চেষ্টা করুন।');
  const voice = arabicVoice();
  if (voice) { startDuaTts(btn, text, voice); return; }
  if (speechSynthesis.getVoices().length) { noVoice(); return; }
  let done = false;
  const to = setTimeout(() => { if (!done) { done = true; noVoice(); } }, 1500);
  const onVoices = () => { if (done) return; done = true; clearTimeout(to); speechSynthesis.removeEventListener('voiceschanged', onVoices); const v = arabicVoice(); if (v) startDuaTts(btn, text, v); else noVoice(); };
  speechSynthesis.addEventListener('voiceschanged', onVoices);
}
function startDuaTts(btn, text, voice){
  const u = new SpeechSynthesisUtterance(text); u.lang = 'ar-SA'; u.voice = voice;
  duaTtsBtn = btn; setDuaTtsBtn(btn, true);
  clearAudioNote(btn, 'tts-note');
  u.onend = () => { if (duaTtsBtn === btn) stopDuaTts(); };
  u.onerror = () => { if (duaTtsBtn === btn) stopDuaTts(); };
  speechSynthesis.speak(u);
}

const lessons = [
  {id:'wudu', title:'অজু', steps:['নিয়ত করুন','বিসমিল্লাহ বলুন','হাত, মুখ, নাক ও বাহু ধুয়ে নিন','মাথা মাসেহ করুন','পা ধুয়ে নিন']},
  {id:'conditions', title:'নামাজের শর্ত', steps:['শরীর ও কাপড় পবিত্র','নামাজের সময় হয়েছে','কিবলামুখী হওয়া','সতর ঢাকা','নিয়ত করা']},
  {id:'rakats', title:'পাঁচ ওয়াক্তের রাকাত', steps:['ফজর: ২ সুন্নত + ২ ফরজ','যোহর: ৪ সুন্নত + ৪ ফরজ + ২ সুন্নত','আসর: ৪ ফরজ','মাগরিব: ৩ ফরজ + ২ সুন্নত','এশা: ৪ ফরজ + ২ সুন্নত + বিতর']},
  {id:'steps', title:'ধাপে ধাপে নামাজ', steps:['তাকবিরে তাহরিমা','কিয়ামে সূরা ফাতিহা ও অন্য সূরা','রুকু','সিজদা','তাশাহহুদ ও সালাম']},
  {id:'mistakes', title:'সাধারণ ভুল', steps:['তাড়াহুড়া করা','রুকু-সিজদায় স্থির না থাকা','মনোযোগ ছাড়া পড়া','ওয়াক্তের শেষে পড়া']}
];
const duas = [
  {id:'sleep', title:'ঘুমানোর আগের দোয়া', ar:'اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا', tr:'আল্লাহুম্মা বিসমিকা আমুতু ওয়া আহইয়া', meaning:'হে আল্লাহ, আপনার নামেই আমি মৃত্যুবরণ করি ও জীবিত হই।'},
  {id:'wake', title:'ঘুম থেকে ওঠার দোয়া', ar:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', tr:'আলহামদুলিল্লাহিল্লাজি আহইয়ানা বা‘দা মা আমাতানা ওয়া ইলাইহিন নুশুর', meaning:'সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের মৃত্যুর পর জীবন দিলেন এবং তাঁর দিকেই প্রত্যাবর্তন।'},
  {id:'distress', title:'বিপদে পড়লে দোয়া', ar:'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', tr:'হাসবুনাল্লাহু ওয়া নি‘মাল ওয়াকিল', meaning:'আল্লাহই আমাদের জন্য যথেষ্ট এবং তিনি সর্বোত্তম কর্মবিধায়ক।'},
  {id:'knowledge', title:'জ্ঞান বাড়ানোর দোয়া', ar:'رَبِّ زِدْنِي عِلْمًا', tr:'রাব্বি যিদনি ইলমা', meaning:'হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন।'},
  {id:'eatBefore', title:'খাওয়ার আগের দোয়া', ar:'بِسْمِ اللَّهِ', tr:'বিসমিল্লাহ', meaning:'আল্লাহর নামে।'},
  {id:'eatAfter', title:'খাওয়ার পরের দোয়া', ar:'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ', tr:'আলহামদুলিল্লাহিল্লাজি আতআমানি হাজা ওয়া রাজাকানিহি মিন গাইরি হাউলিম মিন্নি ওয়া লা কুওয়াহ', meaning:'সমস্ত প্রশংসা আল্লাহর, যিনি আমাকে এই খাবার খাওয়ালেন ও দান করলেন — আমার কোনো শক্তি বা সামর্থ্য ছাড়াই।'},
  {id:'leaveHome', title:'ঘর থেকে বের হওয়ার দোয়া', ar:'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', tr:'বিসমিল্লাহি তাওয়াক্কালতু আলাল্লাহি ওয়া লা হাউলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ', meaning:'আল্লাহর নামে (বের হচ্ছি), আল্লাহর ওপর ভরসা করলাম; আল্লাহ ছাড়া কোনো শক্তি ও ক্ষমতা নেই।'},
  {id:'enterMosque', title:'মসজিদে ঢোকার দোয়া', ar:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', tr:'আল্লাহুম্মাফতাহ লি আবওয়াবা রাহমাতিক', meaning:'হে আল্লাহ, আমার জন্য আপনার রহমতের দরজাগুলো খুলে দিন।'},
  {id:'leaveMosque', title:'মসজিদ থেকে বের হওয়ার দোয়া', ar:'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ', tr:'আল্লাহুম্মা ইন্নি আসআলুকা মিন ফাদলিক', meaning:'হে আল্লাহ, আমি আপনার অনুগ্রহ চাই।'},
  {id:'afterWudu', title:'অজুর পরের দোয়া', ar:'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', tr:'আশহাদু আল লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারিকা লাহু ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসুলুহু', meaning:'আমি সাক্ষ্য দিচ্ছি, আল্লাহ ছাড়া ইবাদতের যোগ্য আর কেউ নেই, তিনি এক, তাঁর কোনো শরিক নেই; আর আমি সাক্ষ্য দিচ্ছি, মুহাম্মাদ (সা.) তাঁর বান্দা ও রাসুল।'},
  {id:'travel', title:'সফরে ওঠার দোয়া', ar:'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ', tr:'সুবহানাল্লাজি সাখখারা লানা হাজা ওয়া মা কুন্না লাহু মুকরিনিন ওয়া ইন্না ইলা রাব্বিনা লামুনকালিবুন', meaning:'পবিত্র সেই সত্তা, যিনি এই বাহনকে আমাদের বশীভূত করে দিলেন, যদিও আমরা একে বশীভূত করতে পারতাম না; আর নিশ্চয়ই আমরা আমাদের রবের দিকেই ফিরে যাব।'},
  {id:'enterToilet', title:'টয়লেটে ঢোকার দোয়া', ar:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ', tr:'আল্লাহুম্মা ইন্নি আউজু বিকা মিনাল খুবুসি ওয়াল খাবাইস', meaning:'হে আল্লাহ, আমি আপনার কাছে অপবিত্র নর ও নারী শয়তান থেকে আশ্রয় চাই।'},
  {id:'leaveToilet', title:'টয়লেট থেকে বের হওয়ার দোয়া', ar:'غُفْرَانَكَ', tr:'গুফরানাক', meaning:'হে আল্লাহ, আমাকে ক্ষমা করুন।'},
  {id:'rain', title:'বৃষ্টি দেখলে দোয়া', ar:'اللَّهُمَّ صَيِّبًا نَافِعًا', tr:'আল্লাহুম্মা সাইয়্যিবান নাফিআন', meaning:'হে আল্লাহ, (এই বৃষ্টিকে) উপকারী বৃষ্টি বানিয়ে দিন।'},
  {id:'parents', title:'বাবা-মায়ের জন্য দোয়া', ar:'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', tr:'রাব্বিরহামহুমা কামা রাব্বায়ানি সাগিরা', meaning:'হে আমার রব, তাঁদের দুজনের প্রতি দয়া করুন, যেমন তাঁরা ছোটবেলায় আমাকে লালন-পালন করেছেন।'}
];
function renderLessons(){
  if (!$('lessonList')) return;
  $('lessonList').innerHTML = lessons.map(l => `<article class="card lesson"><h3>${l.title}</h3><ol>${l.steps.map(s=>`<li>${s}</li>`).join('')}</ol><div class="ayah-actions"><button class="small-btn" data-lesson-done="${l.id}">${ICONS.check}শেষ করেছি</button><button class="small-btn" data-lesson-bookmark="${l.id}">${ICONS.bookmark}বুকমার্ক</button></div></article>`).join('');
  document.querySelectorAll('[data-lesson-done]').forEach(b => b.onclick = () => markProgress('lessons', b.dataset.lessonDone));
  document.querySelectorAll('[data-lesson-bookmark]').forEach(b => b.onclick = () => { const l=lessons.find(x=>x.id===b.dataset.lessonBookmark); toggleBookmark({id:`lesson-${l.id}`, type:'নামাজ শিক্ষা', title:l.title, note:l.steps.join(' · ')}); });
}
function renderDuas(){
  if (!$('duaList')) return;
  $('duaList').innerHTML = duas.map(d => `<article class="card"><h3>${d.title}</h3><p class="dua-ar">${d.ar}</p><p><strong>উচ্চারণ:</strong> ${d.tr}</p><p><strong>অর্থ:</strong> ${d.meaning}</p><div class="ayah-actions"><button class="small-btn" data-dua-tts="${d.id}">${ICONS.volume}শুনুন</button><button class="small-btn" data-dua-bookmark="${d.id}">${ICONS.bookmark}বুকমার্ক</button><button class="small-btn" data-dua-ask="${d.id}">${ICONS.sparkles}এআই বুঝিয়ে দাও</button></div></article>`).join('');
  document.querySelectorAll('[data-dua-bookmark]').forEach(b => b.onclick = () => { const d=duas.find(x=>x.id===b.dataset.duaBookmark); toggleBookmark({id:`dua-${d.id}`, type:'দোয়া', title:d.title, note:d.meaning}); });
  document.querySelectorAll('[data-dua-ask]').forEach(b => b.onclick = () => { const d=duas.find(x=>x.id===b.dataset.duaAsk); askAI(`এই দোয়ার সহজ ব্যাখ্যা দাও: ${d.title} — ${d.meaning}`); });
  document.querySelectorAll('[data-dua-tts]').forEach(b => b.onclick = () => speakDua(b));
}
/* প্রতিদিনের আয়াত ও হাদিস — Home কার্ড। দিনের নম্বর (day-of-year) দিয়ে
   নির্ধারণ করা হয়, তাই একই দিনে সবাই একই আয়াত ও হাদিস দেখে।
   আয়াত AlQuran Cloud থেকে আসে (quran-uthmani আরবি + bn.bengali অনুবাদ),
   হাদিস নিচের তালিকায় এমবেড করা — সহিহ বুখারির বাংলা পাঠ, fawazahmed0
   hadith-api (ben-bukhari.json) থেকে হুবহু নেওয়া, তাই অফলাইনেও দেখায়। */
const DAILY_AYAH_REFS = ['1:2', '1:5', '2:43', '2:152', '2:153', '3:8', '13:28', '40:60', '55:13', '93:5', '94:5', '103:2', '108:2', '112:2'];
const DAILY_HADITHS = [
  { n: 10, text: '‘আবদুল্লাহ ইবনু ‘আমর (রাঃ) হতে বর্ণিত। আল্লাহর রাসূল সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম ইরশাদ করেন, সে-ই মুসলিম, যার জিহবা ও হাত হতে সকল মুসলিম নিরাপদ এবং সে-ই প্রকৃত মুহাজির, আল্লাহ যা নিষেধ করেছেন তা যে ত্যাগ করে। (৬৪৮৪; মুসলিম ১/১৪ হাঃ ৪০, আহমাদ ৬৭৬৫) (আধুনিক প্রকাশনীঃ ৯, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 11, text: 'আবূ মূসা (রাঃ) হতে বর্ণিত। তিনি বলেন, তারা (সহাবাগণ) জিজ্ঞেস করলেন, হে আল্লাহর রাসূল! ইসলামে কোন্ জিনিসটি উত্তম? তিনি বললেনঃ যার জিহবা ও হাত হতে মুসলিমগণ নিরাপদ থাকে। (মুসলিম ১/১৪ হাঃ ৪২, আহমাদ ৬৭৬৫) (আধুনিক প্রকাশনীঃ ১০, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 12, text: '‘আবদুল্লাহ্ ইবনু ‘আমর (রাঃ) হতে বর্ণিত। জনৈক ব্যক্তি আল্লাহর রাসূল সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম -কে জিজ্ঞেস করল, ইসলামের কোন্ জিনিসটি উত্তম? তিনি বললেন, তুমি খাদ্য খাওয়াবে ও চেনা অচেনা সকলকে সালাম দিবে। (২৮, ৬২৩৬; মুসলিম ১/১৪ হাঃ ৪২, আহমাদ ৬৭৬৫) (আধুনিক প্রকাশনীঃ ১১, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 13, text: 'আনাস (রাযি.) হতে বর্ণিত। নবী সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেনঃ তোমাদের কেউ প্রকৃত মু‘মিন হতে পারবে না, যতক্ষণ না সে তার ভাইয়ের জন্য সেটাই পছন্দ করবে, যা তার নিজের জন্য পছন্দ করে। (মুসলিম ১/১৭ হাঃ ৪৫, আহমাদ ১২৮০১, ১৩৮৭৫) (আধুনিক প্রকাশনীঃ ১২, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 14, text: 'আবূ হুরাইরাহ (রাযি.) হতে বর্ণিত। আল্লাহর রাসূল সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেনঃ সেই আল্লাহর শপথ, যাঁর হাতে আমার প্রাণ, তোমাদের কেউ প্রকৃত মু‘মিন হতে পারবে না, যতক্ষণ না আমি তার নিকট তার পিতা ও সন্তানাদির চেয়ে অধিক ভালবাসার পাত্র হই। (আধুনিক প্রকাশনীঃ ১৩, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 16, text: 'আনাস (রাযি.) হতে বর্ণিত। নবী সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেছেনঃ তিনটি গুণ যার মধ্যে আছে, সে ঈমানের স্বাদ আস্বাদন করতে পারেঃ ১। আল্লাহ্ ও তাঁর রাসূল তার নিকট অন্য সকল কিছু হতে অধিক প্রিয় হওয়া; ২। কাউকে একমাত্র আল্লাহর জন্যই ভালবাসা; ৩। কুফরীতে প্রত্যাবর্তনকে আগুনে নিক্ষিপ্ত হবার মত অপছন্দ করা। (২১, ৬০৪১, ৬৯৪১; মুসলিম ১/১৫ হাঃ ৪৩, আহমাদ ১২০০২) (আধুনিক প্রকাশনীঃ ১৫, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 33, text: 'আবূ হুরাইরাহ (রাযি.) থেকে বর্ণনা করেন, আল্লাহর রাসূল সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেছেন, মুনাফিকের চিহ্ন তিনটিঃ ১. যখন কথা বলে মিথ্যা বলে; ২. যখন অঙ্গীকার করে ভঙ্গ করে এবং ৩. আমানত রাখা হলে খিয়ানাত করে। (২৬৮২,২৭৪৯,৬০৯৫; মুসলিম ১/২৫ হাঃ ৫৯, আহমাদ ৯১৬২) (আধুনিক প্রকাশনীঃ ৩২, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 35, text: 'আবূ হুরাইরাহ (রাযি.) হতে বর্ণিত তিনি বলেন, আল্লাহর রাসূল সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম এরশাদ করেনঃ যে ব্যক্তি ঈমানের সঙ্গে নেকির আশায় কদরের রাতে ইবাদতের মধ্যে রাত্রি জাগবে, তার পূর্বের গুনাহ্ ক্ষমা করে দেয়া হবে। (৩৭, ৩৮, ১৯০১, ২০০৮, ২০০৯, ২০১৪; মুসলিম ২/২৫ হাঃ ৭৬০) (আধুনিক প্রকাশনীঃ ৩৪, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 38, text: 'আবূ হুরাইরাহ (রাযি.) হতে বর্ণিত। তিনি বলেন, আল্লাহর রাসূল সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেছেনঃ যে ব্যক্তি ঈমানসহ পুণ্যের আশায় রমাযানের সিয়াম ব্রত পালন করে, তার পূর্বের গুনাহ ক্ষমা করে দেয়া হয়। (৩৫) (আধুনিক প্রকাশনীঃ ৩৭, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 55, text: 'আবূ মাস‘ঊদ (রাযি.) হতে বর্ণিত। আল্লাহর রাসূল সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেছেনঃ মানুষ স্বীয় পরিবার-পরিজনের জন্য পুণ্যের আশায় যখন ব্যয় করে তখন সেটা তার জন্য সদাকাহ হয়ে যায়। (৪০০৬, ৫৩৫১) (আধুনিক প্রকাশনীঃ ৫৩, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 69, text: 'আনাস (রাযি.) থেকে বর্ণিত, নবী সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেছেনঃ তোমরা সহজ পন্থা অবলম্বন কর, কঠিন পন্থা অবলম্বন করো না, মানুষকে সুসংবাদ দাও, বিরক্তি সৃষ্টি করো না। (৬১২৫; মুসলিম ৩২/৩ হাঃ ১৭৩৪, আহমাদ ১৩১৭৪) (আধুনিক প্রকাশনীঃ ৬৯, .ফা)' },
  { n: 95, text: 'আনাস (রাযি.) হতে বর্ণিত। তিনি বলেন, নবী সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম যখন কোন কথা বলতেন তখন তা বুঝে নেয়ার জন্য তিনবার বলতেন। আর যখন তিনি কোন গোত্রের নিকট এসে সালাম দিতেন, তাদের প্রতি তিনবার সালাম দিতেন। (৯৪) (আধুনিক প্রকাশনীঃ ৯৪, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 168, text: '‘আয়িশাহ (রাযি.) হতে বর্ণিত। তিনি বলেনঃ নবী সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম জুতা পরা, চুল আঁচড়ানো এবং পবিত্রতা অর্জন করা তথা প্রত্যেক কাজই ডান দিক হতে আরম্ভ করতে পছন্দ করতেন। (৪২৬, ৫৩৮০, ৫৮৫৪, ৫৯২৬; মুসলিম ১৫/৫, হাঃ ১১৮৭) (আধুনিক প্রকাশনীঃ ১৬৪, ইসলামিক ফাউন্ডেশনঃ)' },
  { n: 6015, text: 'ইবনু ‘উমার (রাঃ) হতে বর্ণিত। তিনি বলেন, রাসূলুল্লাহ সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেছেনঃ জিবরীল (আঃ) সর্বদা আমাকে প্রতিবেশীর ব্যাপারেঅসীয়ত করে থাকেন। এমনকি আমার ধারণা হয় যে, শীঘ্রই তিনি প্রতিবেশীকে ওয়ারিস করে দিবেন। [মুসলিম ৪৫/৪২, হাঃ ২৬২৫, আহমাদ ২৬০৭২] (আধুনিক প্রকাশনী- ৫৫৮১, ইসলামিক ফাউন্ডেশন)' }
];
function dayOfYear(date) { const start = new Date(date.getFullYear(), 0, 0); return Math.floor((date - start) / 86400000); }
function dailyIndex(date, count) { return dayOfYear(date) % count; }
async function renderDaily() {
  if (!$('dailyAyah') && !$('dailyHadith')) return;
  const idx = dailyIndex(new Date(), DAILY_AYAH_REFS.length);
  if ($('dailyDate')) $('dailyDate').textContent = new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' });
  const h = DAILY_HADITHS[idx % DAILY_HADITHS.length];
  if ($('dailyHadith')) $('dailyHadith').innerHTML = `<p class="daily-hadith">${esc(h.text)}</p><p class="muted">সহিহ বুখারি · হাদিস ${bnNum(h.n)}</p>`;
  if (!$('dailyAyah')) return;
  const ref = DAILY_AYAH_REFS[idx];
  $('dailyAyah').innerHTML = 'আয়াত লোড হচ্ছে…';
  try {
    const data = await (await fetch(`https://api.alquran.cloud/v1/ayah/${ref}/editions/quran-uthmani,bn.bengali`)).json();
    const ar = data.data[0], bn = data.data[1];
    if (!ar || !bn || !ar.text || !bn.text) throw new Error('bad data');
    $('dailyAyah').innerHTML = `<p class="arabic">${esc(ar.text)}</p><p class="translation">${esc(bn.text)}</p><p class="muted">সূরা ${bnNum(ar.surah.number)} · আয়াত ${bnNum(ar.numberInSurah)}</p>`;
  } catch { $('dailyAyah').textContent = 'আজকের আয়াত লোড করা যায়নি। ইন্টারনেট সংযোগ দেখুন।'; }
}
async function askAI(question){
  const q = (question || ($('aiQuestion') ? $('aiQuestion').value : '')).trim(); if (!q) return;
  if (!$('aiQuestion') || !$('aiAnswer')) return;
  $('aiQuestion').value = q; $('aiAnswer').textContent = 'উত্তর তৈরি হচ্ছে…';
  try { $('aiAnswer').scrollIntoView({behavior:'smooth', block:'center'}); } catch {}
  try {
    const res = await fetch('/api/ai', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({question:q})});
    const data = await res.json(); $('aiAnswer').innerHTML = renderMarkdown(data.answer || data.error || 'উত্তর পাওয়া যায়নি।');
  } catch { $('aiAnswer').textContent = 'এআই সহায়তা শীঘ্রই আসছে।'; }
}

/* থিম-মেলানো কাস্টম ড্রপডাউন — ফোনে নেটিভ সিলেক্টের খোলা তালিকাটা OS আঁকে,
   তাই সাইটের থিমের সঙ্গে মেলে না। নেটিভ <select> DOM-এই থাকে (সব পুরোনো কোড
   .value পড়ে), শুধু দেখতে কাস্টম বোতাম+তালিকা; বেছে নিলে select-এর value
   বদলে 'change' ইভেন্ট ছোড়া হয়, তাই আগের আচরণ একই থাকে। */
function syncCustomSelect(sel){
  if (!sel) return;
  const wrap = sel.closest('.custom-select'); if (!wrap) return;
  const btn = wrap.querySelector('.custom-select-btn'); if (!btn) return;
  const opt = sel.options[sel.selectedIndex];
  btn.innerHTML = `<span>${esc(opt ? opt.textContent : '')}</span><span class="custom-select-caret">${ICONS.chevD}</span>`;
  wrap.querySelectorAll('.custom-select-option').forEach(o => o.classList.toggle('active', o.dataset.value === sel.value));
}
function makeCustomSelect(sel){
  if (!sel || sel.dataset.customSelect) return;
  sel.dataset.customSelect = '1';
  const wrap = document.createElement('div');
  wrap.className = 'custom-select';
  sel.parentNode.insertBefore(wrap, sel);
  wrap.appendChild(sel);
  sel.classList.add('custom-select-native');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'custom-select-btn';
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  const list = document.createElement('div');
  list.className = 'custom-select-list';
  list.setAttribute('role', 'listbox');
  [...sel.options].forEach(opt => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'custom-select-option'; b.setAttribute('role', 'option');
    b.dataset.value = opt.value; b.textContent = opt.textContent;
    b.onclick = () => { sel.value = opt.value; sel.dispatchEvent(new Event('change', { bubbles: true })); syncCustomSelect(sel); closeList(); };
    list.appendChild(b);
  });
  const closeList = () => { list.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.onclick = (e) => { e.stopPropagation(); const open = list.classList.toggle('open'); btn.setAttribute('aria-expanded', String(open)); };
  sel.addEventListener('change', () => syncCustomSelect(sel));
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) closeList(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeList(); });
  wrap.appendChild(btn); wrap.appendChild(list);
  syncCustomSelect(sel);
}

/* ডার্ক মোড — data-theme বসে <html>-এ। সংরক্ষিত পছন্দ (localStorage) থাকলে
   সেটাই জেতে; না থাকলে ডিভাইসের prefers-color-scheme মানে; সংরক্ষিত কিছু
   না থাকলে সিস্টেম বদলালে থিমও সঙ্গে সঙ্গে বদলায়। <head>-এর ছোট স্ক্রিপ্ট
   প্রথম পেইন্টের আগেই একই সিদ্ধান্ত নেয়, যাতে আলো ঝলক না দেয়। */
function getPreferredTheme() {
  const saved = store.get(KEYS.theme, null);
  if (saved === 'dark' || saved === 'light') return saved;
  return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = $('themeToggle');
  if (btn) {
    const dark = theme === 'dark';
    btn.innerHTML = dark ? ICONS.sun : ICONS.moon;
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন');
    btn.title = dark ? 'লাইট মোড' : 'ডার্ক মোড';
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#121a14' : '#d9a441');
}
function toggleTheme() {
  const next = (document.documentElement.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
  store.set(KEYS.theme, next);
  applyTheme(next);
}
function initTheme() {
  applyTheme(getPreferredTheme());
  const btn = $('themeToggle');
  if (btn) btn.addEventListener('click', toggleTheme);
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => { if (store.get(KEYS.theme, null) !== 'dark' && store.get(KEYS.theme, null) !== 'light') applyTheme(e.matches ? 'dark' : 'light'); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
}
function init(){
  initTheme();
  const on = (id, ev, fn) => { const el = $(id); if (el) el.addEventListener(ev, fn); };
  const reciter = $('reciterSelect');
  if (reciter) {
    reciter.value = store.get(KEYS.reciter, 'ar.alafasy');
    reciter.onchange = () => store.set(KEYS.reciter, reciter.value);
  }
  on('locateBtn', 'click', locateGPS);
  const divSel = $('divisionSelect');
  if (divSel) {
    divSel.value = store.get(KEYS.division, 'dhaka');
    divSel.onchange = () => { const v = divSel.value; if (v === 'gps') locateGPS(); else applyDivision(v); };
  }
  on('compassBtn', 'click', enableCompass);
  makeCustomSelect($('divisionSelect')); makeCustomSelect($('reciterSelect'));
  on('resumeBtn', 'click', () => resumeListen(false)); on('restartBtn', 'click', () => resumeListen(true));
  on('surahSearch', 'input', e => renderSurahList(e.target.value));
  on('hadithSearch', 'input', filterHadith); on('moreHadithBtn', 'click', showMoreHadith);
  const aiForm = $('aiForm'); if (aiForm) aiForm.onsubmit = e => { e.preventDefault(); askAI(); };
  document.querySelectorAll('[data-surah-audio]').forEach(b => b.onclick = () => toggleSurahAudio(Number(b.dataset.surahAudio), b));
  document.querySelectorAll('[data-dua-tts]').forEach(b => b.onclick = () => speakDua(b));
  renderHadithCrumb(); renderHadithNav();
  renderLessons(); renderDuas(); renderDaily(); renderBookmarks(); renderProgress(); renderPrayerTracker(); renderResume(); loadPrayer(); loadSurahList(); setInterval(renderPrayer, 60000); setInterval(checkPrayerPopup, 30000); setInterval(() => { if ($('prayerList')) loadPrayer(); }, 3600000);
  // Quran page: open ?surah=&ayah= from Home resume
  const params = new URLSearchParams(location.search);
  if (params.get('surah') && $('surahReader')) {
    const n = Number(params.get('surah')) || 1, ay = Number(params.get('ayah')) || 0;
    loadSurah(n, ay).then(() => playAyah(ay));
  }
}
document.addEventListener('DOMContentLoaded', init);
