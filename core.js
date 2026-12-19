/* ===================== CORE: utils, storage, sync, i18n, router ===================== */
'use strict';
const CONTENT = JSON.parse(document.getElementById('app-content').textContent);
const APP_VERSION = '3.1.0-guide';

// ---------- tiny helpers ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>');
const uid = (p = 'id') => p + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
const pad = (n) => String(n).padStart(2, '0');
function dayKey(d = new Date()) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function fmtClock(sec) { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' + pad(m) : m) + ':' + pad(s); }
function fmtDur(sec) { sec = Math.round(sec || 0); if (sec < 60) return sec + 's'; const m = Math.round(sec / 60); if (m < 60) return m + ' min'; return Math.floor(m / 60) + 'h ' + (m % 60) + 'm'; }
function fmtDate(ts) { try { return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
function fmtDateTime(ts) { try { return new Date(ts).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function pct(c, t) { return t ? Math.round(c / t * 100) : 0; }
function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
function download(name, data) {
  const blob = new Blob([typeof data === 'string' ? data : JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied to clipboard', 'ok'); return true; }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
    ta.remove(); toast(ok ? 'Copied to clipboard' : 'Copy failed. Select the text and copy manually.', ok ? 'ok' : 'bad'); return ok;
  }
}
function readFile(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsText(file); }); }

// ---------- toasts & modal ----------
function toast(msg, kind = '') {
  const box = $('#toasts'); if (!box) return;
  const t = document.createElement('div'); t.className = 'toast ' + kind; t.setAttribute('role', 'status'); t.textContent = msg; box.appendChild(t);
  setTimeout(() => { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 320); }, 2800);
}
function modal(html, { onMount, dismissable = true } = {}) {
  const wrap = document.createElement('div'); wrap.className = 'modal-wrap';
  wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(wrap);
  const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = (e) => { if (e.key === 'Escape' && dismissable) close(); };
  document.addEventListener('keydown', onKey);
  if (dismissable) wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  wrap.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  if (onMount) onMount(wrap.firstElementChild, close);
  const f = wrap.querySelector('button, input, select, textarea'); if (f) f.focus();
  return close;
}
function confirmBox(title, text, okLabel = 'OK', danger = false) {
  return new Promise(res => {
    modal(`<h2>${esc(title)}</h2><p>${text}</p><div class="row" style="justify-content:flex-end;margin-top:14px">
      <button class="btn" data-close data-v="0">Cancel</button><button class="btn ${danger ? 'danger' : 'primary'}" data-close data-v="1">${esc(okLabel)}</button></div>`,
    { onMount: (m) => { m.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) res(b.dataset.v === '1'); }); } });
  });
}

// ---------- icons ----------
const ICON_PATHS = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  library: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  learn: '<path d="M2 7l10-4 10 4-10 4z"/><path d="M6 9v5c0 1.5 3 3 6 3s6-1.5 6-3V9"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  headphones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  test: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  review: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4h4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  focus: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  cloud: '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>',
  fire: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-6 6-6 9-1-1-2-2-2-4-2 2-3 5-3 7 0 4 4 7 9 7z"/>',
  minus: '<path d="M5 12h14"/>',
  reset: '<path d="M4 4v6h6"/><path d="M20 12A8 8 0 0 0 5.3 7.6L4 10"/><path d="M4 12a8 8 0 0 0 14.7 4.4"/>'
};
const icon = (n, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICON_PATHS[n] || ''}</svg>`;

// ---------- storage ----------
const STORE_KEY = 'ielts_prep_v1';
const SYNC_KEY = 'ielts_prep_sync_v1';
function defaultState() {
  return {
    v: 1, updatedAt: 0,
    profile: { testType: 'academic', targetBand: 7, examDate: '', onboarded: false },
    settings: { lang: 'both', theme: 'auto', fontSize: 16, unlockAll: false, timerType: 'countdown' },
    chapters: {}, sets: {}, attempts: [], inProgress: {}, highlights: {},
    notes: { sets: {}, saved: [] }, bookmarks: [],
    daily: { missions: [
      { id: 'm1', label: 'Complete 1 Reading passage', metric: 'sets', target: 1 },
      { id: 'm2', label: 'Answer 20 questions', metric: 'questions', target: 20 },
      { id: 'm3', label: 'Study for 30 minutes', metric: 'minutes', target: 30 },
      { id: 'm4', label: 'Review my mistakes', metric: 'manual', target: 1 }
    ], manual: {} },
    log: {}, resources: null, lastSession: null, pomo: null, badges: {},
    writing: {}, speaking: { evals: {}, notes: {} }, vocab: { cards: {}, my: [] },
    grammar: {}, mocks: {}, fullMock: null, fullMocks: [], mockWriting: [], mockWritingDraft: null, guide: {}
  };
}
let S = defaultState();
function deepMerge(base, add) {
  if (!add || typeof add !== 'object' || Array.isArray(add)) return add === undefined ? base : add;
  const out = Array.isArray(base) ? [] : { ...base };
  for (const k of Object.keys(add)) {
    const b = base ? base[k] : undefined;
    out[k] = (b && typeof b === 'object' && !Array.isArray(b) && add[k] && typeof add[k] === 'object' && !Array.isArray(add[k])) ? deepMerge(b, add[k]) : add[k];
  }
  return out;
}
function loadState() {
  try { const raw = localStorage.getItem(STORE_KEY); S = raw ? deepMerge(defaultState(), JSON.parse(raw)) : defaultState(); }
  catch (e) { console.warn('Storage read failed', e); S = defaultState(); }
  if (!Array.isArray(S.attempts)) S.attempts = [];
  if (!Array.isArray(S.bookmarks)) S.bookmarks = [];
  if (!S.resources) S.resources = CONTENT.resources.map(r => ({ id: uid('res'), ...r }));
}
let storageWarned = false;
function save(opts = {}) {
  if (!opts.keepStamp) S.updatedAt = Date.now();
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
  catch (e) { if (!storageWarned) { toast('Could not save to this browser (storage full or blocked). Export a backup.', 'bad'); storageWarned = true; } }
  if (!opts.noSync) Sync.schedule();
}
function loadSyncCfg() { try { return JSON.parse(localStorage.getItem(SYNC_KEY) || '{}') || {}; } catch (e) { return {}; } }
function saveSyncCfg(c) { try { localStorage.setItem(SYNC_KEY, JSON.stringify(c)); } catch (e) {} }

// ---------- daily log & streak ----------
function logDay(d = dayKey()) { if (!S.log[d]) S.log[d] = { sec: 0, q: 0, c: 0, sets: 0, chapters: 0, cards: 0, writing: 0, rec: 0, dict: 0 }; return S.log[d]; }
function addStudy(sec) { logDay().sec += sec; }
function streak() {
  const active = (k) => { const l = S.log[k]; return l && (l.sec >= 60 || l.q > 0 || l.chapters > 0); };
  let n = 0; const d = new Date();
  if (!active(dayKey(d))) d.setDate(d.getDate() - 1);
  while (active(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---------- sync (optional Supabase) ----------
const Sync = {
  cfg: {}, status: '', busy: false,
  init() { this.cfg = loadSyncCfg(); },
  enabled() { return !!(this.cfg.url && this.cfg.key && this.cfg.session && this.cfg.session.access_token); },
  base() { return String(this.cfg.url || '').replace(/\/+$/, ''); },
  headers(auth = true) { const h = { apikey: this.cfg.key, 'Content-Type': 'application/json' }; if (auth && this.cfg.session) h.Authorization = 'Bearer ' + this.cfg.session.access_token; return h; },
  setSession(data) {
    this.cfg.session = { access_token: data.access_token, refresh_token: data.refresh_token, expires_at: Date.now() + (data.expires_in || 3600) * 1000, user: data.user ? { id: data.user.id, email: data.user.email } : (this.cfg.session || {}).user };
    saveSyncCfg(this.cfg);
  },
  async auth(path, body) {
    const r = await fetch(this.base() + '/auth/v1/' + path, { method: 'POST', headers: this.headers(false), body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error_description || j.msg || j.message || ('HTTP ' + r.status));
    return j;
  },
  async signIn(email, password) { const j = await this.auth('token?grant_type=password', { email, password }); this.setSession(j); await this.syncNow(true); },
  async signUp(email, password) {
    const j = await this.auth('signup', { email, password });
    if (j.access_token) { this.setSession(j); await this.syncNow(true); return 'signed-in'; }
    return 'confirm-email';
  },
  signOut() { delete this.cfg.session; saveSyncCfg(this.cfg); this.status = 'Signed out'; },
  async refresh() {
    const s = this.cfg.session; if (!s) return;
    if (s.expires_at && Date.now() < s.expires_at - 60000) return;
    const j = await this.auth('token?grant_type=refresh_token', { refresh_token: s.refresh_token }); this.setSession(j);
  },
  async pull() {
    await this.refresh();
    const uidv = this.cfg.session.user.id;
    const r = await fetch(this.base() + '/rest/v1/ielts_user_data?select=data,updated_at&user_id=eq.' + encodeURIComponent(uidv), { headers: this.headers() });
    if (!r.ok) throw new Error('Pull failed: HTTP ' + r.status + (r.status === 404 ? ' (did you run the setup SQL?)' : ''));
    const rows = await r.json(); return rows[0] || null;
  },
  async push() {
    await this.refresh();
    const body = { user_id: this.cfg.session.user.id, data: S, updated_at: new Date(S.updatedAt || Date.now()).toISOString() };
    const r = await fetch(this.base() + '/rest/v1/ielts_user_data?on_conflict=user_id', { method: 'POST', headers: { ...this.headers(), Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(body) });
    if (!r.ok) { const t = await r.text().catch(() => ''); throw new Error('Push failed: HTTP ' + r.status + ' ' + t.slice(0, 120)); }
    this.cfg.lastSync = Date.now(); saveSyncCfg(this.cfg);
  },
  async syncNow(loud = false) {
    if (!this.enabled() || this.busy) return;
    this.busy = true; this.status = 'Syncing…'; this.paint();
    try {
      const remote = await this.pull();
      const remoteTs = remote && remote.data ? (remote.data.updatedAt || 0) : 0;
      if (remote && remoteTs > (S.updatedAt || 0)) {
        S = deepMerge(defaultState(), remote.data); save({ keepStamp: true, noSync: true });
        this.cfg.lastSync = Date.now(); saveSyncCfg(this.cfg);
        this.status = 'Downloaded newer progress from the cloud'; applyPrefs(); Router.render();
      } else { await this.push(); this.status = 'Up to date'; }
      if (loud) toast('Sync complete', 'ok');
    } catch (e) { this.status = 'Sync error: ' + e.message; if (loud) toast(this.status, 'bad'); }
    this.busy = false; this.paint();
  },
  schedule: debounce(function () { if (Sync.enabled()) Sync.pushSafe(); }, 4000),
  async pushSafe() { try { await this.push(); this.status = 'Saved to cloud ' + new Date().toLocaleTimeString(); } catch (e) { this.status = 'Sync error: ' + e.message; } this.paint(); },
  paint() { const el = $('#sync-status'); if (el) el.textContent = this.status; const dot = $('#sync-dot'); if (dot) dot.title = this.status; }
};

// ---------- language ----------
function lang() { return S.settings.lang || 'both'; }
// x may be string, or {en, id}
function T(x, opts = {}) {
  if (x == null) return '';
  if (typeof x === 'string') return md(x);
  const en = x.en || '', id = x.id || '';
  const L = lang();
  if (L === 'en' || !id) return md(en);
  if (L === 'id') return md(id);
  return md(en) + `<span class="tr${opts.inline ? ' inline' : ''}" lang="id">${md(id)}</span>`;
}
function TE(en, id) { return T({ en, id }); }

// ---------- prefs ----------
function applyPrefs() {
  const th = S.settings.theme;
  const dark = th === 'dark' || (th === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.documentElement.style.setProperty('--fs', (S.settings.fontSize || 16) + 'px');
}

// ---------- router ----------
const Router = {
  routes: {}, cleanup: null, current: null,
  on(name, fn) { this.routes[name] = fn; },
  parse() {
    const h = location.hash.replace(/^#\/?/, '') || 'home';
    const [path, qs] = h.split('?');
    const parts = path.split('/').map(decodeURIComponent);
    const params = {}; new URLSearchParams(qs || '').forEach((v, k) => params[k] = v);
    return { name: parts[0] || 'home', args: parts.slice(1), params, raw: h };
  },
  go(h) { if (location.hash === h) this.render(); else location.hash = h; },
  render() {
    if (this.cleanup) { try { this.cleanup(); } catch (e) { console.error(e); } this.cleanup = null; }
    const r = this.parse(); this.current = r;
    const fn = this.routes[r.name] || this.routes.home;
    const view = $('#view');
    view.className = 'content';
    $('#timer-slot').innerHTML = '';
    try { this.cleanup = fn(view, r) || null; }
    catch (e) { console.error(e); view.innerHTML = `<div class="card"><h2>Something went wrong</h2><p class="muted">${esc(e.message)}</p><a class="btn" href="#/home">Back to Home</a></div>`; }
    Layout.setActive(r);
    window.scrollTo(0, 0);
  }
};
function setTitle(t) { const el = $('#page-title'); if (el) el.textContent = t; document.title = t + ' · IELTS Prep'; }
