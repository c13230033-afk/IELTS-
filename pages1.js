/* ===================== LAYOUT, FOCUS TIMER, DASHBOARD, LIBRARY, IMPORT ===================== */
const NAV = [
  { r: 'home', label: 'Home', icon: 'home' },
  { r: 'library', label: 'Library', icon: 'library' },
  { r: 'learn', label: 'Modules', icon: 'learn', sub: CONTENT.modules.map(m => ({ r: 'module/' + m.id, label: m.name })) },
  { r: 'guide', label: 'Study Guide', icon: 'book' },
  { r: 'mock', label: 'Mock Test', icon: 'test' },
  { r: 'review', label: 'Review Mistakes', icon: 'review' },
  { r: 'progress', label: 'Progress', icon: 'chart' },
  { r: 'resources', label: 'Resources', icon: 'link' },
  { r: 'settings', label: 'Settings', icon: 'settings' }
];
const Layout = {
  mount() {
    document.body.innerHTML = `
    <a href="#view" class="sr-only">Skip to content</a>
    <div class="app">
      <nav class="sidebar" aria-label="Main navigation">
        <div class="brand"><div class="logo">7+</div><div>IELTS Prep<div class="muted" style="font-size:.72rem;font-weight:500">Academic & General</div></div></div>
        ${NAV.map(n => `<a class="nav-item" data-nav="${n.r}" href="#/${n.r}">${icon(n.icon)}<span>${n.label}</span></a>${n.sub ? `<div class="nav-sub">${n.sub.map(s => `<a class="nav-item" data-nav="${s.r}" href="#/${s.r}"><span>${s.label}</span></a>`).join('')}</div>` : ''}`).join('')}
        <div style="flex:1"></div>
        <div class="muted" style="font-size:.72rem;padding:8px 12px">Data saved in this browser<span id="sync-dot"></span><br>v${APP_VERSION}</div>
      </nav>
      <div class="main">
        <header class="topbar">
          <div class="title" id="page-title">IELTS Prep</div>
          <div class="seg" role="group" aria-label="Explanation language">
            <button data-lang="en" title="English only">EN</button><button data-lang="id" title="Bahasa Indonesia">ID</button><button data-lang="both" title="English + Indonesia">EN+ID</button>
          </div>
          <button class="btn ghost icon" id="btn-pomo" aria-label="Focus timer (Pomodoro)" title="Focus timer">${icon('focus')}</button>
          <button class="btn ghost icon" id="btn-theme" aria-label="Toggle dark mode" title="Dark / light">${icon('moon')}</button>
        </header>
        <main id="view" class="content" tabindex="-1"></main>
      </div>
    </div>
    <nav class="bottomnav" aria-label="Main navigation">
      <a href="#/home" data-nav="home">${icon('home')}Home</a>
      <a href="#/library" data-nav="library">${icon('library')}Library</a>
      <a href="#/learn" data-nav="learn">${icon('learn')}Modules</a>
      <a href="#/review" data-nav="review">${icon('review')}Review</a>
      <button id="btn-more" data-nav="more">${icon('more')}More</button>
    </nav>
    <div id="timer-slot"></div><div id="pomo-slot"></div>
    <div class="toasts" id="toasts" aria-live="polite"></div>
    <div class="hl-toolbar" id="hl-toolbar" role="toolbar" aria-label="Highlight"></div>
    <div class="scrim" id="scrim"></div><div class="drawer" id="drawer" role="dialog" aria-label="Panel"></div>`;
    $$('[data-lang]').forEach(b => b.onclick = () => { S.settings.lang = b.dataset.lang; save(); this.paintLang(); Router.render(); });
    $('#btn-theme').onclick = () => { const dark = document.documentElement.getAttribute('data-theme') === 'dark'; S.settings.theme = dark ? 'light' : 'dark'; save(); applyPrefs(); this.paintTheme(); };
    $('#btn-pomo').onclick = () => Pomo.toggleWidget();
    $('#btn-more').onclick = () => {
      const d = $('#drawer'), sc = $('#scrim');
      d.innerHTML = `<div class="row between"><h3>More</h3><button class="btn sm" data-dclose>Close</button></div><div class="stack" style="gap:4px">${NAV.filter(n => !['home', 'library', 'review'].includes(n.r)).map(n => `<a class="nav-item" href="#/${n.r}" data-dclose>${icon(n.icon)}<span>${n.label}</span></a>`).join('')}</div>`;
      d.classList.add('open'); sc.classList.add('open');
      const close = () => { d.classList.remove('open'); sc.classList.remove('open'); };
      sc.onclick = close; d.onclick = (e) => { if (e.target.closest('[data-dclose]')) close(); };
    };
    this.paintLang(); this.paintTheme();
  },
  paintLang() { $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang())); },
  paintTheme() { const dark = document.documentElement.getAttribute('data-theme') === 'dark'; $('#btn-theme').innerHTML = icon(dark ? 'sun' : 'moon'); },
  setActive(r) {
    const skillMap = { vocab: 'module/vocabulary', writing: 'module/writing', write: 'module/writing', speaking: 'module/speaking', dictation: 'module/listening', grammar: 'module/grammar' };
    if (['placement', 'mock-writing', 'mock-report'].includes(r.name)) r = { ...r, name: 'mock' };
    if (skillMap[r.name]) r = { ...r, name: 'module', args: [skillMap[r.name].split('/')[1]] };
    const key = r.name === 'module' ? 'module/' + r.args[0] : r.name === 'chapter' ? 'module/' + ((CONTENT.chapters.find(c => c.id === r.args[0]) || {}).module) : (['practice', 'start', 'results', 'import'].includes(r.name) ? 'library' : r.name);
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === key || (a.dataset.nav === 'learn' && (key.startsWith('module/')))));
    $$('.sidebar [data-nav="learn"]').forEach(a => a.classList.toggle('active', r.name === 'learn'));
  }
};

// ---------- Pomodoro focus timer ----------
const Pomo = {
  FOCUS: 25 * 60, BREAK: 5 * 60, iv: null, acc: 0,
  st() { if (!S.pomo) S.pomo = { phase: 'focus', running: false, remaining: this.FOCUS, endsAt: 0, visible: false, cycles: 0 }; return S.pomo; },
  focusRunning() { const p = S.pomo; return !!(p && p.running && p.phase === 'focus'); },
  remaining() { const p = this.st(); return p.running ? Math.max(0, Math.round((p.endsAt - Date.now()) / 1000)) : p.remaining; },
  toggleWidget() { const p = this.st(); p.visible = !p.visible; save(); this.paint(); },
  start() { const p = this.st(); p.running = true; p.endsAt = Date.now() + p.remaining * 1000; save(); this.loop(); this.paint(); },
  pause() { const p = this.st(); p.remaining = this.remaining(); p.running = false; this.flush(); save(); this.paint(); },
  reset() { const p = this.st(); this.flush(); p.running = false; p.phase = 'focus'; p.remaining = this.FOCUS; save(); this.paint(); },
  flush() { if (this.acc > 0) { addStudy(this.acc); this.acc = 0; save(); } },
  beep() { try { const C = window.AudioContext || window.webkitAudioContext; const c = new C(); const o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = 0.08; o.start(); setTimeout(() => { o.stop(); c.close(); }, 350); } catch (e) {} },
  loop() {
    clearInterval(this.iv);
    this.iv = setInterval(() => {
      const p = this.st(); if (!p.running) { clearInterval(this.iv); return; }
      if (p.phase === 'focus') { this.acc++; if (this.acc >= 30) this.flush(); }
      const rem = this.remaining();
      if (rem <= 0) {
        this.flush(); this.beep();
        if (p.phase === 'focus') { p.cycles = (p.cycles || 0) + 1; p.phase = 'break'; p.remaining = this.BREAK; toast('Focus session done! Take a 5-minute break.', 'ok'); }
        else { p.phase = 'focus'; p.remaining = this.FOCUS; toast('Break over. Ready for another focus session?', 'warn'); }
        p.running = false; save(); this.paint(); return;
      }
      const t = $('#pomo-t'); if (t) t.textContent = fmtClock(rem);
    }, 1000);
  },
  paint() {
    const p = this.st(), slot = $('#pomo-slot'); if (!slot) return;
    if (!p.visible) { slot.innerHTML = ''; return; }
    slot.innerHTML = `<div class="timer pomo" role="timer" aria-label="Focus timer"><div><div class="lbl">${p.phase === 'focus' ? 'Focus' : 'Break'} ${p.cycles ? '· ' + p.cycles + '✓' : ''}</div><div class="t" id="pomo-t">${fmtClock(this.remaining())}</div></div>
      <button id="pomo-go" aria-label="${p.running ? 'Pause' : 'Start'} focus timer">${icon(p.running ? 'pause' : 'play')}</button>
      <button id="pomo-reset" aria-label="Reset focus timer">${icon('reset')}</button>
      <button id="pomo-x" aria-label="Hide focus timer">${icon('x')}</button></div>`;
    $('#pomo-go').onclick = () => p.running ? this.pause() : this.start();
    $('#pomo-reset').onclick = () => this.reset();
    $('#pomo-x').onclick = () => this.toggleWidget();
  },
  init() { const p = this.st(); if (p.running) { if (this.remaining() <= 0) { p.running = false; p.remaining = 0; } this.loop(); } this.paint(); }
};

// ---------- badges ----------
const BADGES = [
  { id: 'first', label: 'First set completed', test: () => S.attempts.length >= 1 },
  { id: 'streak3', label: '3-day streak', test: () => streak() >= 3 },
  { id: 'streak7', label: '7-day streak', test: () => streak() >= 7 },
  { id: 'c100', label: '100 correct answers', test: () => S.attempts.reduce((a, t) => a + t.score, 0) >= 100 },
  { id: 'perfect', label: 'Perfect score on a set', test: () => S.attempts.some(a => !a.partial && a.total >= 8 && a.score === a.total) },
  { id: 'band7', label: 'Estimated band 7+ on a full set', test: () => S.attempts.some(a => !a.partial && a.total >= 8 && (estimateBand(a.score, a.total, a.skill, a.testType) || {}).band >= 7) },
  { id: 'chapter', label: 'First chapter completed', test: () => Object.values(S.chapters).some(c => c.status === 'done') },
  { id: 'placement', label: 'Placement test done', test: () => !!(S.profile.placement) },
  { id: 'grammar', label: 'Perfect grammar topic', test: () => Object.values(S.grammar || {}).some(g => g.best >= 5) },
  { id: 'mock', label: 'First mock test', test: () => S.attempts.some(a => String(a.setId).startsWith('mock-')) || (S.mockWriting || []).length > 0 },
  { id: 'guide', label: 'Study guide completed', test: () => S.guide && CONTENT.guide.sections.every(s => (S.guide.read || {})[s.id]) },
  { id: 'fullmock', label: 'Full mock test completed', test: () => (S.fullMocks || []).length > 0 },
  { id: 'bandup', label: 'Band went up', test: () => ['reading', 'listening'].some(sk => { const a = S.attempts.filter(x => x.skill === sk && !x.partial && x.total >= 8).map(x => (estimateBand(x.score, x.total, sk, x.testType) || {}).band); return a.length > 1 && a[a.length - 1] > a[0]; }) }
];
function checkBadges() { BADGES.forEach(b => { if (!S.badges[b.id] && b.test()) { S.badges[b.id] = Date.now(); setTimeout(() => toast('🏅 Badge earned: ' + b.label, 'ok'), 600); } }); }

// ---------- stats helpers ----------
function typeStats(attempts = S.attempts) {
  const m = {}; attempts.forEach(a => a.items.forEach(it => { const k = it.type; m[k] = m[k] || { c: 0, t: 0 }; m[k].t++; if (it.correct) m[k].c++; })); return m;
}
function weakestType(min = 3) {
  const ts = typeStats(); let w = null;
  Object.entries(ts).forEach(([k, v]) => { if (v.t >= min) { const p = v.c / v.t; if (!w || p < w.p) w = { type: k, p, ...v }; } });
  return w;
}
function setStatus(id) {
  if (S.inProgress[id]) return 'in_progress';
  return S.attempts.some(a => a.setId === id && !a.partial) ? 'done' : 'new';
}
function bestScore(id) { const a = S.attempts.filter(x => x.setId === id && !x.partial); return a.length ? Math.max(...a.map(x => pct(x.score, x.total))) : null; }
function setsWithType(type, exclude, skill) { return allSetsRaw().filter(s => (skill ? (s.skill || 'reading') === skill : ['reading', 'listening'].includes(s.skill || 'reading')) && s.set_id !== exclude && setTypes(s).includes(type)); }
function missionValue(m, d = dayKey()) {
  const l = S.log[d] || { sec: 0, q: 0, sets: 0, chapters: 0 };
  if (m.metric === 'sets') return l.sets || 0;
  if (m.metric === 'questions') return l.q || 0;
  if (m.metric === 'minutes') return Math.floor((l.sec || 0) / 60);
  if (m.metric === 'chapters') return l.chapters || 0;
  if (m.metric === 'cards') return l.cards || 0;
  if (m.metric === 'writing') return l.writing || 0;
  if (m.metric === 'rec') return l.rec || 0;
  if (m.metric === 'dict') return l.dict || 0;
  return ((S.daily.manual[d] || {})[m.id]) ? 1 : 0;
}
function recommendations() {
  const recs = [];
  const avail = CONTENT.chapters.filter(c => c.status === 'available');
  if (!S.attempts.length) {
    const ch = avail.find(c => (S.chapters[c.id] || {}).status !== 'done');
    if (ch) recs.push({ text: `Start the chapter "${ch.title}"`, id: 'Mulai chapter ' + ch.title, href: '#/chapter/' + ch.id, btn: 'Start' });
    if (!Object.keys((S.guide || {}).read || {}).length) recs.push({ text: 'Read the Study Guide: how IELTS works and how it is scored', id: 'Baca Study Guide: cara kerja dan penilaian IELTS', href: '#/guide/about', btn: 'Read' });
    recs.push({ text: 'Try the sample set "Phantom Traffic Jams" to see your report', id: 'Coba set contoh untuk melihat laporan hasil', href: '#/start/builtin-reading-mixed-01', btn: 'Practice' });
    return recs;
  }
  const w = weakestType(3);
  if (w && w.p < 0.7) {
    const chId = (QTYPES[w.type] || {}).chapter; const ch = CONTENT.chapters.find(c => c.id === chId);
    if (ch && ch.status === 'available') recs.push({ text: `Review "${ch.title}" (your ${typeLabel(w.type)} accuracy is ${Math.round(w.p * 100)}%)`, id: `Ulangi chapter ${ch.title}, akurasi ${typeLabel(w.type)} kamu ${Math.round(w.p * 100)}%`, href: '#/chapter/' + ch.id, btn: 'Review' });
    const s = setsWithType(w.type).sort((a, b) => (bestScore(a.set_id) ?? -1) - (bestScore(b.set_id) ?? -1))[0];
    if (s) recs.push({ text: `Practise ${typeLabel(w.type)} with "${s.title}"`, id: `Latihan ${typeLabel(w.type)}`, href: '#/start/' + encodeURIComponent(s.set_id), btn: 'Practice' });
  }
  const fresh = allSetsRaw().find(s => ['reading', 'listening'].includes(s.skill || 'reading') && setStatus(s.set_id) === 'new');
  if (fresh) recs.push({ text: `Try a new set: "${fresh.title}"`, id: 'Coba set baru', href: '#/start/' + encodeURIComponent(fresh.set_id), btn: 'Start' });
  const fc = dueToday(); if (fc) recs.unshift({ text: `Review ${fc} flashcard(s) due today`, id: `Ulangi ${fc} flashcard hari ini`, href: '#/vocab?deck=all', btn: 'Study' });
  const wrongCount = reviewItems().length;
  if (wrongCount) recs.push({ text: `Redo ${wrongCount} question(s) you got wrong`, id: `Kerjakan ulang ${wrongCount} soal yang salah`, href: '#/review', btn: 'Review' });
  return recs.slice(0, 4);
}

// ---------- DASHBOARD ----------
function homePage(view) {
  setTitle('Home');
  const today = dayKey(), l = S.log[today] || { sec: 0, q: 0, c: 0 };
  const missions = S.daily.missions;
  const doneCount = missions.filter(m => missionValue(m) >= m.target).length;
  const ringP = missions.length ? Math.round(doneCount / missions.length * 100) : 0;
  const acc = l.q ? pct(l.c, l.q) : null;
  const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
  const mins = days.map(d => Math.round(((S.log[dayKey(d)] || {}).sec || 0) / 60));
  const maxM = Math.max(30, ...mins);
  const exam = S.profile.examDate ? Math.ceil((new Date(S.profile.examDate + 'T00:00:00') - new Date(new Date().toDateString())) / 86400000) : null;
  const w = weakestType(3);
  const last = S.lastSession;
  const recs = recommendations();
  const hr = new Date().getHours();
  const greet = hr < 11 ? 'Good morning' : hr < 15 ? 'Good afternoon' : hr < 19 ? 'Good evening' : 'Good evening';
  const lastBand = (() => { const a = S.attempts.filter(a => !a.partial).slice(-5); if (!a.length) return null; const c = a.reduce((s, x) => s + x.score, 0), t = a.reduce((s, x) => s + x.total, 0); return estimateBand(c, t, 'reading'); })();
  view.innerHTML = `
  <div class="stack" style="gap:18px">
    <div class="row between">
      <div><h1>${greet}! 👋</h1><div class="muted">${S.profile.level ? `<span class="pill blue">Level: ${esc(S.profile.level)}</span> ` : `<a class="pill" href="#/placement">Take the placement test</a> `}${S.profile.testType === 'general' ? 'General Training' : 'Academic'} · Target band ${esc(S.profile.targetBand)}${exam != null ? ` · ${exam >= 0 ? `<b>${exam}</b> days until your exam` : 'Exam date passed'}` : ` · <a href="#/settings">Set exam date</a>`}</div></div>
      ${last ? `<a class="btn primary" href="${esc(last.route)}">${icon('play')}Continue: ${esc(last.label.length > 34 ? last.label.slice(0, 34) + '…' : last.label)}</a>` : ''}
    </div>
    <div class="grid g3">
      <section class="card" style="grid-column:span 2" aria-labelledby="dm-h">
        <div class="row between"><h2 id="dm-h">Daily Mission</h2><button class="btn sm ghost" id="edit-m">${icon('edit')}Edit</button></div>
        <div class="row" style="gap:20px;align-items:flex-start;flex-wrap:nowrap">
          <div class="ring" style="--p:${ringP}" role="img" aria-label="${doneCount} of ${missions.length} missions done"><div>${doneCount}/${missions.length}<small>done</small></div></div>
          <div style="flex:1;min-width:0">${missions.map(m => { const v = missionValue(m), done = v >= m.target; return `<div class="mission ${done ? 'done' : ''}">
            <button class="tick" ${m.metric === 'manual' ? `data-man="${esc(m.id)}"` : 'tabindex="-1" aria-hidden="true"'} aria-label="${esc(m.label)}: ${done ? 'done' : 'not done'}">${done ? icon('check', 'width="16" height="16"') : ''}</button>
            <span class="mlabel">${esc(m.label)}</span>${m.metric !== 'manual' ? `<span class="muted" style="font-size:.85rem">${Math.min(v, m.target)}/${m.target}${m.metric === 'minutes' ? ' min' : ''}</span>` : ''}</div>`; }).join('') || '<p class="muted">No missions. Click Edit to add some.</p>'}</div>
        </div>
      </section>
      <section class="card" aria-labelledby="today-h"><h2 id="today-h">Today</h2>
        <div class="grid g2" style="gap:14px">
          <div class="stat"><b>${fmtDur(l.sec)}</b><span>Study time</span></div>
          <div class="stat"><b>${l.q}</b><span>Questions</span></div>
          <div class="stat"><b>${acc == null ? '–' : acc + '%'}</b><span>Accuracy</span></div>
          <div class="stat"><b>${icon('fire', 'width="20" height="20" style="color:#f08c00;vertical-align:-3px"')} ${streak()}</b><span>Day streak</span></div>
        </div>
        <hr class="sep"><div class="row"><button class="btn sm" id="dash-pomo">${icon('focus')}Focus timer 25/5</button><a class="btn sm" href="#/vocab">${icon('cards')}Flashcards (${dueToday()})</a></div>
      </section>
    </div>
    <div class="grid g3">
      <section class="card" style="grid-column:span 2"><h2>Recommended for you today</h2>
        ${recs.map(r => `<div class="rec"><div>${TE(r.text, r.id)}</div><a class="btn sm primary" href="${esc(r.href)}">${esc(r.btn)}</a></div>`).join('')}
      </section>
      <section class="card"><h2>Weakest area</h2>
        ${w ? `<p><b>${esc(typeLabel(w.type))}</b><br><span class="muted">${w.c}/${w.t} correct (${Math.round(w.p * 100)}%)</span></p>
          <a class="btn primary sm" href="${(() => { const s = setsWithType(w.type)[0]; return s ? '#/start/' + encodeURIComponent(s.set_id) : '#/library'; })()}">Practice now</a>` :
          `<p class="muted">${TE('Answer at least 3 questions of one type to see your weakest area.', 'Jawab minimal 3 soal dari satu tipe untuk melihat kelemahanmu.')}</p>`}
        <hr class="sep"><div class="stat"><b>${lastBand ? lastBand.band.toFixed(1) : '–'}</b><span>Estimated Reading band (last 5 sets, estimate)</span></div>
      </section>
    </div>
    <div class="grid g2">
      <section class="card"><h2>Study time this week</h2>
        <div class="weekchart" role="img" aria-label="Minutes studied in the last 7 days: ${mins.join(', ')}">${days.map((d, i) => `<div class="col ${i === 6 ? 'today' : ''}"><span>${mins[i] || ''}</span><i style="height:${Math.round(mins[i] / maxM * 100)}%"></i><span>${d.toLocaleDateString(undefined, { weekday: 'short' })}</span></div>`).join('')}</div>
      </section>
      <section class="card"><h2>Study calendar</h2>${heatmapHTML(16)}</section>
    </div>
    <div class="grid g2">
      <section class="card"><h2>Mock test</h2><p class="muted" style="font-size:.9rem">${TE('Timed Reading (60 min), Listening and Writing (60 min) tests, or a full test with an overall band.', 'Tes Reading (60 menit), Listening, dan Writing (60 menit) dengan waktu, atau full test dengan band keseluruhan.')}</p>
        ${S.fullMock ? `<a class="btn primary sm" href="#/mock">${icon('play')}Continue full mock (${esc(S.fullMock.step)})</a>` : `<a class="btn sm" href="#/mock">${icon('timer')}Open Mock Test</a>`}</section>
      <section class="card"><h2>Badges</h2>
        <div class="row" style="gap:8px">${BADGES.map(b => `<span class="pill ${S.badges[b.id] ? 'ok' : ''}" title="${S.badges[b.id] ? 'Earned ' + fmtDate(S.badges[b.id]) : 'Not yet earned'}">${S.badges[b.id] ? '🏅' : '🔒'} ${esc(b.label)}</span>`).join('')}</div>
      </section>
    </div>
  </div>`;
  $$('[data-man]', view).forEach(b => b.onclick = () => { const d = dayKey(); S.daily.manual[d] = S.daily.manual[d] || {}; S.daily.manual[d][b.dataset.man] = !S.daily.manual[d][b.dataset.man]; save(); homePage(view); });
  $('#dash-pomo', view).onclick = () => { const p = Pomo.st(); if (!p.visible) Pomo.toggleWidget(); if (!p.running) Pomo.start(); };
  $('#edit-m', view).onclick = () => editMissions(() => homePage(view));
  if (!S.profile.onboarded) onboarding();
}
function editMissions(done) {
  const list = clone(S.daily.missions);
  const metricOpts = [['sets', 'Reading sets completed'], ['questions', 'Questions answered'], ['minutes', 'Study minutes'], ['chapters', 'Chapters completed'], ['cards', 'Flashcards reviewed'], ['writing', 'Writing tasks submitted'], ['rec', 'Speaking recordings'], ['dict', 'Dictation sentences'], ['manual', 'Manual checkbox']];
  modal(`<h2>Edit Daily Mission</h2><p class="muted" style="font-size:.88rem">Automatic missions track themselves. Manual ones are ticked by you.</p><div id="ml"></div>
    <button class="btn sm" id="m-add">${icon('plus')}Add mission</button>
    <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-close>Cancel</button><button class="btn primary" id="m-save">Save</button></div>`, {
    onMount(m, close) {
      const paint = () => { $('#ml', m).innerHTML = list.map((x, i) => `<div class="qedit"><div class="grid" style="grid-template-columns:1fr;gap:8px">
        <input class="input" data-i="${i}" data-k="label" value="${esc(x.label)}" aria-label="Mission label">
        <div class="row"><select class="input" data-i="${i}" data-k="metric" style="flex:1" aria-label="Type">${metricOpts.map(([v, l]) => `<option value="${v}" ${x.metric === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
        <input class="input" type="number" min="1" data-i="${i}" data-k="target" value="${x.target}" style="width:90px" aria-label="Target" ${x.metric === 'manual' ? 'disabled' : ''}>
        <button class="btn icon danger" data-del="${i}" aria-label="Delete mission">${icon('trash')}</button></div></div></div>`).join(''); };
      paint();
      m.addEventListener('input', e => { const t = e.target; if (t.dataset.i == null) return; const x = list[+t.dataset.i]; x[t.dataset.k] = t.dataset.k === 'target' ? Math.max(1, +t.value || 1) : t.value; if (t.dataset.k === 'metric') { if (x.metric === 'manual') x.target = 1; paint(); } });
      m.addEventListener('click', e => { const d = e.target.closest('[data-del]'); if (d) { list.splice(+d.dataset.del, 1); paint(); } });
      $('#m-add', m).onclick = () => { list.push({ id: uid('m'), label: 'New mission', metric: 'manual', target: 1 }); paint(); };
      $('#m-save', m).onclick = () => { S.daily.missions = list.filter(x => x.label.trim()); save(); close(); done(); };
    }
  });
}
function onboarding() {
  if ($('.modal-wrap')) return;
  modal(`<h2>Welcome to IELTS Prep 👋</h2><p class="muted">${TE('A few quick questions so we can personalise your plan. You can change these later in Settings.', 'Beberapa pertanyaan singkat untuk menyesuaikan rencana belajarmu. Bisa diubah nanti di Pengaturan.')}</p>
    <div class="stack">
      <div><b>Which test are you taking?</b><div class="row" style="margin-top:6px"><div class="seg" role="group"><button data-tt="academic" aria-pressed="true">Academic</button><button data-tt="general" aria-pressed="false">General Training</button></div></div></div>
      <label class="field">Target band<select class="input" id="ob-band">${[5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(b => `<option ${b === 7 ? 'selected' : ''}>${b}</option>`).join('')}</select></label>
      <label class="field">Exam date <span class="hint">(optional)</span><input class="input" type="date" id="ob-date"></label>
      <div><b>Explanations language</b><div class="row" style="margin-top:6px"><div class="seg" role="group"><button data-ol="en" aria-pressed="false">English</button><button data-ol="id" aria-pressed="false">Indonesia</button><button data-ol="both" aria-pressed="true">Both</button></div></div></div>
    </div>
    <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" id="ob-skip">Skip</button><button class="btn" id="ob-go">Start learning</button><button class="btn primary" id="ob-pl">Take placement test (5 min)</button></div>`, {
    dismissable: false,
    onMount(m, close) {
      let tt = 'academic', ol = 'both';
      $$('[data-tt]', m).forEach(b => b.onclick = () => { tt = b.dataset.tt; $$('[data-tt]', m).forEach(x => x.setAttribute('aria-pressed', x === b)); });
      $$('[data-ol]', m).forEach(b => b.onclick = () => { ol = b.dataset.ol; $$('[data-ol]', m).forEach(x => x.setAttribute('aria-pressed', x === b)); });
      const finish = (apply) => { if (apply) { S.profile.testType = tt; S.profile.targetBand = +$('#ob-band', m).value; S.profile.examDate = $('#ob-date', m).value || ''; S.settings.lang = ol; } S.profile.onboarded = true; save(); close(); Layout.paintLang(); Router.render(); };
      $('#ob-go', m).onclick = () => finish(true); $('#ob-pl', m).onclick = () => { finish(true); Router.go('#/placement'); }; $('#ob-skip', m).onclick = () => finish(false);
    }
  });
}

// ---------- LIBRARY ----------
const libState = { q: '', source: '', skill: '', type: '', diff: '', status: '', sort: 'recent' };
function libraryPage(view, r) {
  setTitle('Library');
  if (r && r.params.skill != null) libState.skill = r.params.skill;
  const sets = allSetsRaw();
  const sources = [...new Set(sets.map(s => s.source_label || 'Imported'))].sort();
  const types = [...new Set(sets.flatMap(s => setTypes(s)))];
  view.innerHTML = `<div class="stack" style="gap:16px">
    <div class="row between"><div><h1>Question Library</h1><p class="muted" style="margin:0">${sets.length} sets · ${TE('practice any set with instant feedback or exam mode.', 'kerjakan set mana pun dengan feedback langsung atau mode ujian.')}</p></div>
      <div class="row"><a class="btn primary" href="#/import">${icon('upload')}Import questions</a></div></div>
    <div class="card" style="padding:14px"><div class="filters">
      <label class="search"><span class="sr-only">Search</span><input class="input" id="f-q" placeholder="Search title, source, tag…" value="${esc(libState.q)}"></label>
      <select class="input" id="f-source" aria-label="Source"><option value="">All sources</option>${sources.map(s => `<option ${libState.source === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select>
      <select class="input" id="f-skill" aria-label="Skill"><option value="">All skills</option>${SKILLS.map(s => `<option value="${s}" ${libState.skill === s ? 'selected' : ''}>${s[0].toUpperCase() + s.slice(1)}</option>`).join('')}</select>
      <select class="input" id="f-type" aria-label="Question type"><option value="">All types</option>${types.map(t => `<option value="${t}" ${libState.type === t ? 'selected' : ''}>${esc(typeLabel(t))}</option>`).join('')}</select>
      <select class="input" id="f-diff" aria-label="Difficulty"><option value="">Any difficulty</option>${DIFFS.map(d => `<option value="${d}" ${libState.diff === d ? 'selected' : ''}>${d[0].toUpperCase() + d.slice(1)}</option>`).join('')}</select>
      <select class="input" id="f-status" aria-label="Status"><option value="">Any status</option><option value="new" ${libState.status === 'new' ? 'selected' : ''}>Not started</option><option value="in_progress" ${libState.status === 'in_progress' ? 'selected' : ''}>In progress</option><option value="done" ${libState.status === 'done' ? 'selected' : ''}>Completed</option></select>
    </div><div class="row between" style="margin-top:10px"><span class="muted" id="f-count" style="font-size:.85rem"></span>
      <label class="row" style="gap:6px;font-size:.88rem">Sort <select class="input" id="f-sort" style="min-height:36px;padding:4px 8px;width:auto">${[['recent', 'Recently added'], ['title', 'Title A-Z'], ['best', 'Best score'], ['diff', 'Difficulty'], ['size', 'Number of questions']].map(([v, l]) => `<option value="${v}" ${libState.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label></div></div>
    <div class="grid g3" id="lib-grid"></div>
    <p class="muted" style="font-size:.8rem;text-align:center">Imported content is for your personal study only.</p></div>`;
  const paint = () => {
    const q = libState.q.toLowerCase();
    let list = sets.filter(s => {
      if (q && !(`${s.title} ${s.source_label} ${(s.tags || []).join(' ')}`.toLowerCase().includes(q))) return false;
      if (libState.source && (s.source_label || 'Imported') !== libState.source) return false;
      if (libState.skill && (s.skill || 'reading') !== libState.skill) return false;
      if (libState.type && !setTypes(s).includes(libState.type)) return false;
      if (libState.diff && s.difficulty !== libState.diff) return false;
      if (libState.status && setStatus(s.set_id) !== libState.status) return false;
      return true;
    });
    const dOrd = { easy: 0, medium: 1, hard: 2 };
    list.sort((a, b) => libState.sort === 'title' ? a.title.localeCompare(b.title) : libState.sort === 'best' ? (bestScore(b.set_id) ?? -1) - (bestScore(a.set_id) ?? -1) : libState.sort === 'diff' ? dOrd[a.difficulty] - dOrd[b.difficulty] : libState.sort === 'size' ? b.questions.length - a.questions.length : (b.importedAt || 0) - (a.importedAt || 0));
    $('#f-count', view).textContent = `${list.length} of ${sets.length} sets`;
    $('#lib-grid', view).innerHTML = list.map(s => {
      const st = setStatus(s.set_id), best = bestScore(s.set_id);
      const stPill = st === 'done' ? '<span class="pill ok">✓ Completed</span>' : st === 'in_progress' ? '<span class="pill blue">● In progress</span>' : '<span class="pill">○ Not started</span>';
      return `<article class="card setcard">
        <div class="meta"><span class="pill blue">${esc(s.source_label || 'Imported')}</span><span class="pill">${esc(s.skill || 'reading')}</span><span class="pill">${esc(s.difficulty || 'medium')}</span>${s.answer_key_verified === false ? '<span class="pill warn" title="Answer key generated by AI, please verify">⚠ verify key</span>' : ''}</div>
        <h3>${esc(s.title)}</h3>
        <div class="muted" style="font-size:.82rem">${esc(setTypes(s).map(typeLabel).join(' · '))}</div>
        ${s.source_url ? `<a href="${esc(s.source_url)}" target="_blank" rel="noopener" style="font-size:.82rem;word-break:break-all">${icon('link', 'width="13" height="13"')} ${esc(s.source_url.replace(/^https?:\/\//, '').slice(0, 48))}</a>` : ''}
        <div class="facts"><div><b>${s.questions.length}</b>questions</div><div><b>${s.time_limit_minutes || 20}m</b>est. time</div><div><b>${best == null ? '–' : best + '%'}</b>best</div></div>
        <div class="row between">${stPill}<div class="row" style="gap:4px">
          ${!s.builtin ? `<button class="btn icon sm ghost" data-edit="${esc(s.set_id)}" aria-label="Edit set">${icon('edit')}</button><button class="btn icon sm ghost" data-exp="${esc(s.set_id)}" aria-label="Export set">${icon('download')}</button><button class="btn icon sm ghost" data-del="${esc(s.set_id)}" aria-label="Delete set">${icon('trash')}</button>` : ''}
          <a class="btn sm primary" href="${st === 'in_progress' ? '#/practice/' : '#/start/'}${encodeURIComponent(s.set_id)}">${st === 'in_progress' ? 'Continue' : 'Start'}</a></div></div>
      </article>`;
    }).join('') || `<div class="card empty" style="grid-column:1/-1">No sets match your filters.</div>`;
  };
  paint();
  $('#f-q', view).oninput = debounce(e => { libState.q = e.target.value; paint(); }, 150);
  [['f-source', 'source'], ['f-skill', 'skill'], ['f-type', 'type'], ['f-diff', 'diff'], ['f-status', 'status'], ['f-sort', 'sort']].forEach(([id, k]) => $('#' + id, view).onchange = e => { libState[k] = e.target.value; paint(); });
  $('#lib-grid', view).onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.exp) download(b.dataset.exp + '.json', stripInternal(S.sets[b.dataset.exp]));
    if (b.dataset.edit) { Import.draft = clone(stripInternal(S.sets[b.dataset.edit])); Import.editing = true; Router.go('#/import?preview=1'); }
    if (b.dataset.del && await confirmBox('Delete this set?', `"${esc(S.sets[b.dataset.del].title)}" will be removed from this browser. Your past results stay in Progress.`, 'Delete', true)) { delete S.sets[b.dataset.del]; delete S.inProgress[b.dataset.del]; save(); libraryPage(view); toast('Set deleted'); }
  };
}
function stripInternal(s) { const o = clone(s); delete o._rev; delete o.builtin; return o; }

// ---------- IMPORT ----------
const Import = { draft: null, editing: false, text: '' };
function importPage(view, r) {
  setTitle('Import questions');
  if (r.params.preview && Import.draft) return renderPreview(view);
  view.innerHTML = `<div class="stack" style="gap:16px;max-width:980px;margin:0 auto">
    <a href="#/library" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Library</a>
    <div><h1>Import questions</h1><p class="muted">${TE('Add practice sets from any source. No paid API needed.', 'Tambahkan set latihan dari sumber mana pun. Tidak perlu API berbayar.')}</p></div>
    <div class="notice"><b>Imported content is for your personal study only.</b> Respect the copyright of the original source.</div>
    <section class="card"><h2>How it works</h2>
      <ol class="lesson" style="margin:0">
        <li>${TE('Click <b>Copy AI prompt</b> below.', 'Klik <b>Copy AI prompt</b> di bawah.')}</li>
        <li>${TE('Open any free AI chat (Claude, ChatGPT, Gemini…). Paste the prompt, then paste the passage, questions and answer key from your source (copy the text from the website or PDF).', 'Buka AI chat gratis mana pun (Claude, ChatGPT, Gemini…). Tempel prompt, lalu tempel teks bacaan, soal, dan kunci jawaban dari sumbermu (salin teks dari website atau PDF).')}</li>
        <li>${TE('Copy the JSON the AI gives you and paste it in the box below. Click <b>Validate & preview</b>, check it, then save.', 'Salin JSON yang diberikan AI dan tempel di kotak bawah. Klik <b>Validate & preview</b>, periksa, lalu simpan.')}</li>
      </ol>
      <div class="row" style="margin-top:12px"><button class="btn primary" id="cp-prompt">${icon('copy')}Copy AI prompt</button><button class="btn" id="cp-tpl">${icon('copy')}Copy template</button><button class="btn" id="dl-tpl">${icon('download')}Download template</button><button class="btn ghost" id="show-tpl">Show template</button></div>
      <pre class="code" id="tpl-box" style="display:none;margin-top:10px"></pre>
    </section>
    <section class="card"><h2>Paste JSON</h2>
      <label class="sr-only" for="json-in">JSON</label>
      <textarea class="input" id="json-in" style="min-height:220px" placeholder='{ "set_id": "web-a-reading-001", "title": "...", ... }'>${esc(Import.text)}</textarea>
      <div id="val-out" aria-live="polite"></div>
      <div class="row" style="margin-top:10px"><button class="btn primary" id="validate">${icon('check')}Validate & preview</button><button class="btn ghost" id="clear">Clear</button></div>
    </section>
    <section class="card"><h2>Bulk import / export</h2>
      <p class="muted" style="font-size:.9rem">${TE('A .json file can contain one set, an array of sets, or {"sets":[...]}.', 'File .json bisa berisi satu set, array beberapa set, atau {"sets":[...]}.')}</p>
      <div class="row"><label class="btn">${icon('upload')}Import file(s)<input type="file" id="bulk-file" accept=".json,application/json" multiple hidden></label>
        <button class="btn" id="bulk-exp" ${Object.keys(S.sets).length ? '' : 'disabled'}>${icon('download')}Export all imported sets (${Object.keys(S.sets).length})</button></div>
      <div id="bulk-out" aria-live="polite"></div>
    </section></div>`;
  const tplStr = JSON.stringify(TEMPLATE, null, 2);
  $('#cp-prompt', view).onclick = () => copyText(aiPrompt());
  $('#cp-tpl', view).onclick = () => copyText(tplStr);
  $('#dl-tpl', view).onclick = () => download('ielts-set-template.json', tplStr);
  $('#show-tpl', view).onclick = (e) => { const b = $('#tpl-box', view); const on = b.style.display === 'none'; b.style.display = on ? 'block' : 'none'; b.textContent = tplStr; e.target.textContent = on ? 'Hide template' : 'Show template'; };
  const ta = $('#json-in', view); ta.oninput = () => { Import.text = ta.value; };
  $('#clear', view).onclick = () => { ta.value = ''; Import.text = ''; $('#val-out', view).innerHTML = ''; };
  $('#validate', view).onclick = () => {
    const out = $('#val-out', view);
    let obj; try { obj = parseJSONFriendly(ta.value); } catch (e) { out.innerHTML = `<div class="notice bad" style="margin-top:10px">${esc(e.message)}</div>`; return; }
    if (Array.isArray(obj) || (obj && Array.isArray(obj.sets))) { out.innerHTML = `<div class="notice warn" style="margin-top:10px">This looks like several sets. Use <b>Bulk import</b> below (save it as a .json file), or paste one set at a time.</div>`; return; }
    const v = validateSet(obj);
    if (v.errors.length) { out.innerHTML = `<div class="notice bad" style="margin-top:10px"><b>${v.errors.length} error(s) to fix:</b><ul class="errlist">${v.errors.map(e => `<li><code>${esc(e.path)}</code>: ${esc(e.msg)}</li>`).join('')}</ul>${v.warnings.length ? `<b>Warnings:</b><ul class="errlist">${v.warnings.map(e => `<li><code>${esc(e.path)}</code>: ${esc(e.msg)}</li>`).join('')}</ul>` : ''}</div>`; return; }
    Import.draft = obj; Import.editing = false; Router.go('#/import?preview=1');
  };
  $('#bulk-exp', view).onclick = () => download('ielts-imported-sets-' + dayKey() + '.json', { sets: Object.values(S.sets).map(stripInternal) });
  $('#bulk-file', view).onchange = async (e) => {
    const out = $('#bulk-out', view); let added = 0, updated = 0; const errs = [];
    for (const f of e.target.files) {
      try {
        const obj = parseJSONFriendly(await readFile(f));
        const arr = Array.isArray(obj) ? obj : (obj && Array.isArray(obj.sets) ? obj.sets : [obj]);
        arr.forEach((s, i) => { const v = validateSet(s); if (v.errors.length) errs.push(`${f.name} [${i}] ${s && s.title ? '"' + s.title + '"' : ''}: ${v.errors.slice(0, 3).map(x => x.path + ' ' + x.msg).join('; ')}`); else { const ex = S.sets[s.set_id]; const c = cleanSet({ ...s, _rev: ex ? ex._rev : 0 }); ex ? updated++ : added++; S.sets[c.set_id] = c; } });
      } catch (err) { errs.push(f.name + ': ' + err.message); }
    }
    save(); e.target.value = '';
    out.innerHTML = `<div class="notice ${errs.length ? 'warn' : 'ok'}" style="margin-top:10px">Added ${added}, updated ${updated}.${errs.length ? `<ul class="errlist">${errs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''} <a href="#/library">Open Library</a></div>`;
    const be = $('#bulk-exp', view); be.disabled = !Object.keys(S.sets).length; be.innerHTML = `${icon('download')}Export all imported sets (${Object.keys(S.sets).length})`;
  };
}
function renderPreview(view) {
  const d = Import.draft;
  const v = validateSet(d);
  const n = normalizeSet({ ...d, set_id: d.set_id || 'preview', _rev: Date.now() });
  const exists = S.sets[d.set_id];
  view.innerHTML = `<div class="stack" style="gap:16px;max-width:980px;margin:0 auto">
    <a href="#/import" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Back to import</a>
    <div class="row between"><h1>${Import.editing ? 'Edit set' : 'Preview & edit'}</h1>${d.answer_key_verified === false ? '<span class="pill warn">⚠ Answer key generated by AI, please verify</span>' : '<span class="pill ok">✓ Answer key verified</span>'}</div>
    ${v.warnings.length ? `<div class="notice warn"><b>Warnings</b> (you can still save):<ul class="errlist">${v.warnings.map(e => `<li><code>${esc(e.path)}</code>: ${esc(e.msg)}</li>`).join('')}</ul></div>` : ''}
    ${exists && !Import.editing ? `<div class="notice warn">A set with id <code>${esc(d.set_id)}</code> already exists. Saving will replace it.</div>` : ''}
    <section class="card"><h2>Set details</h2><div class="grid g2">
      <label class="field">Title<input class="input" data-f="title" value="${esc(d.title || '')}"></label>
      <label class="field">Set ID<input class="input" data-f="set_id" value="${esc(d.set_id || '')}" ${Import.editing ? 'readonly' : ''}></label>
      <label class="field">Source label<input class="input" data-f="source_label" value="${esc(d.source_label || '')}" placeholder="Web A, Buatan sendiri…"></label>
      <label class="field">Source link<input class="input" data-f="source_url" value="${esc(d.source_url || '')}" placeholder="https://"></label>
      <label class="field">Difficulty<select class="input" data-f="difficulty">${DIFFS.map(x => `<option ${d.difficulty === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
      <label class="field">Time limit (minutes)<input class="input" type="number" min="1" data-f="time_limit_minutes" value="${esc(d.time_limit_minutes || 20)}"></label>
      <label class="field">Skill<select class="input" data-f="skill">${SKILLS.map(x => `<option ${(d.skill || 'reading') === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
      <label class="check"><input type="checkbox" data-f="answer_key_verified" ${d.answer_key_verified === true ? 'checked' : ''}> Answer key is verified (official key)</label>
    </div>
    <p class="muted" style="font-size:.88rem;margin-top:10px">Passage: <b>${esc((d.passage || {}).title || '-')}</b> · ${((d.passage || {}).paragraphs || []).length} paragraphs · ${n.questions.length} questions</p></section>
    <section class="card"><h2>Questions & answer key</h2>
      <p class="muted" style="font-size:.85rem">For fill-in answers, separate alternatives with <code>|</code> (e.g. <code>tides | the tides</code>). For multi-answer questions, separate with commas.</p>
      ${n.questions.map((q, i) => `<div class="qedit" data-qi="${i}"><div class="row between"><b>Q${q.num} · ${esc(typeLabel(q.type))}</b><button class="btn sm ghost danger" data-qdel="${i}">${icon('trash')}Remove</button></div>
        <div class="grid" style="grid-template-columns:1fr;margin-top:6px">
          <label class="field">Question<input class="input" data-q="${i}" data-k="statement" value="${esc(d.questions[i].statement || '')}"></label>
          ${q.kind !== 'text' ? `<div class="muted" style="font-size:.82rem">Options: ${q.opts.map(o => esc(o.value === o.text ? o.value : o.value + ' = ' + o.text)).join(' · ')}</div>` : ''}
          <label class="field">Correct answer<input class="input" data-q="${i}" data-k="correct" value="${esc(Array.isArray(d.questions[i].correct) ? d.questions[i].correct.join(q.kind === 'multi' ? ', ' : ' | ') : (d.questions[i].correct ?? ''))}"></label>
          <label class="field">Explanation (English)<textarea class="input" style="min-height:60px;font-family:var(--font-ui)" data-q="${i}" data-k="explanation">${esc(d.questions[i].explanation || '')}</textarea></label>
          <label class="field">Penjelasan (Bahasa Indonesia)<textarea class="input" style="min-height:60px;font-family:var(--font-ui)" data-q="${i}" data-k="explanation_id">${esc(d.questions[i].explanation_id || '')}</textarea></label>
          <label class="field">Trap type<input class="input" data-q="${i}" data-k="trap_type" value="${esc(d.questions[i].trap_type || '')}" list="trap-list"></label>
        </div></div>`).join('')}
      <datalist id="trap-list">${Object.keys(TRAP_TIPS).map(t => `<option value="${esc(t)}">`).join('')}</datalist>
    </section>
    <div id="save-out" aria-live="polite"></div>
    <div class="row savebar"><button class="btn primary" id="save-set">${icon('check')}Save to Library</button><button class="btn" id="raw-json">Edit raw JSON</button><a class="btn ghost" href="#/import">Cancel</a></div>
  </div>`;
  const root = view.firstElementChild;
  root.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.f) d[t.dataset.f] = t.type === 'checkbox' ? t.checked : t.type === 'number' ? +t.value : t.value;
    if (t.dataset.q != null) {
      const q = d.questions[+t.dataset.q], k = t.dataset.k;
      if (k === 'correct') { const kind = n.questions[+t.dataset.q].kind; q.correct = kind === 'multi' ? t.value.split(',').map(s => s.trim()).filter(Boolean) : kind === 'text' ? t.value.split('|').map(s => s.trim()).filter(Boolean) : t.value.trim(); }
      else q[k] = t.value;
    }
  });
  root.addEventListener('change', (e) => { if (e.target.dataset.f === 'answer_key_verified') renderPreview(view); });
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-qdel]'); if (b) { d.questions.splice(+b.dataset.qdel, 1); renderPreview(view); } });
  $('#raw-json', view).onclick = () => { Import.text = JSON.stringify(d, null, 2); Router.go('#/import'); };
  $('#save-set', view).onclick = () => {
    const vv = validateSet(d);
    if (vv.errors.length) { $('#save-out', view).innerHTML = `<div class="notice bad"><b>Fix these first:</b><ul class="errlist">${vv.errors.map(e => `<li><code>${esc(e.path)}</code>: ${esc(e.msg)}</li>`).join('')}</ul></div>`; return; }
    const ex = S.sets[d.set_id];
    const c = cleanSet({ ...d, _rev: ex ? ex._rev : 0, importedAt: ex ? ex.importedAt : Date.now() });
    S.sets[c.set_id] = c; save();
    Import.draft = null; Import.text = ''; Import.editing = false;
    toast('Saved to Library', 'ok'); Router.go('#/library');
  };
}
