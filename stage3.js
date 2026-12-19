/* ===================== STAGE 3: GRAMMAR, PLACEMENT, MOCK TESTS, CHARTS ===================== */
function normSentence(s) { return String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?,;:]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function roundBand(x) { const f = Math.floor(x), r = x - f; return r < 0.25 ? f : r < 0.75 ? f + 0.5 : f + 1; }

// ---------- GRAMMAR ----------
function grammarListPage(view) {
  setTitle('Grammar');
  const G = CONTENT.grammar.topics;
  view.innerHTML = `<div class="stack" style="max-width:900px;margin:0 auto"><a href="#/module/grammar" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Grammar module</a>
    <h1>Grammar practice</h1><p class="muted">${TE('Short explanations, common errors of Indonesian learners, and interactive exercises: choose, fill the gap, and correct the sentence.', 'Penjelasan singkat, kesalahan umum pelajar Indonesia, dan latihan interaktif: pilih jawaban, isi celah, dan perbaiki kalimat.')}</p>
    ${G.map((t, i) => { const g = (S.grammar || {})[t.id]; return `<a class="chap ${g && g.best === t.exercises.length ? 'done' : ''}" href="#/grammar/${t.id}"><span class="num">${i + 1}</span><span class="body"><b>${esc(t.title)}</b><div class="muted" style="font-size:.85rem">${t.exercises.length} exercises</div></span>${g ? `<span class="pill ${g.best === t.exercises.length ? 'ok' : 'blue'}">Best ${g.best}/${t.exercises.length}</span>` : '<span class="pill">Not started</span>'}</a>`; }).join('')}</div>`;
}
function grammarTopicPage(view, r) {
  const t = CONTENT.grammar.topics.find(x => x.id === r.args[0]); if (!t) return grammarListPage(view);
  setTitle(t.title);
  S.lastSession = { route: '#/grammar/' + t.id, label: 'Grammar: ' + t.title, at: Date.now(), kind: 'grammar' }; save();
  const ans = {}; // i -> {value, ok}
  const paint = () => {
    const done = Object.keys(ans).length, score = Object.values(ans).filter(a => a.ok).length;
    view.innerHTML = `<div class="stack" style="max-width:860px;margin:0 auto"><a href="#/grammar" class="btn ghost sm" style="align-self:flex-start">${icon('back')}All grammar topics</a>
      <h1>${esc(t.title)}</h1>
      <section class="card lesson"><h2>Explanation</h2><p>${T(t.explain)}</p><h3>Examples</h3><ul>${t.examples.map(e => `<li>${md(e)}</li>`).join('')}</ul>
        <h3>🇮🇩 Common errors of Indonesian learners</h3><ul>${t.indo.map(e => `<li>${T(e)}</li>`).join('')}</ul></section>
      <section class="card"><div class="row between"><h2 style="margin:0">Exercises</h2><span class="pill ${done === t.exercises.length ? (score === done ? 'ok' : 'warn') : ''}">${score}/${t.exercises.length} correct · ${done} answered</span></div>
        ${t.exercises.map((e, i) => exHTML(e, i)).join('')}
        ${done === t.exercises.length ? `<div class="notice ${score / done >= 0.8 ? 'ok' : 'warn'}"><b>Score: ${score}/${done}</b>. ${score === done ? 'Excellent!' : 'Review the explanations above, then try again.'} <button class="btn sm" id="g-retry">${icon('reset')}Try again</button></div>` : ''}
      </section></div>`;
    $$('[data-gopt]', view).forEach(b => b.onclick = () => { const [i, j] = b.dataset.gopt.split('-').map(Number); record(i, j, t.exercises[i].correct === j); });
    $$('[data-gcheck]', view).forEach(b => b.onclick = () => {
      const i = +b.dataset.gcheck, e = t.exercises[i], v = $('#g-in-' + i, view).value;
      if (!v.trim()) { toast('Type your answer first'); return; }
      const ok = e.kind === 'fill' ? e.answers.some(a => normText(a) === normText(v)) : e.answers.some(a => normSentence(a) === normSentence(v));
      record(i, v, ok);
    });
    $$('.g-in', view).forEach(inp => inp.onkeydown = (ev) => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); $(`[data-gcheck="${inp.dataset.i}"]`, view).click(); } });
    const rt = $('#g-retry', view); if (rt) rt.onclick = () => { Object.keys(ans).forEach(k => delete ans[k]); paint(); };
  };
  function record(i, value, ok) {
    ans[i] = { value, ok }; const lg = logDay(); lg.q++; if (ok) lg.c++;
    if (Object.keys(ans).length === t.exercises.length) { const score = Object.values(ans).filter(a => a.ok).length; S.grammar = S.grammar || {}; const g = S.grammar[t.id] || { best: 0 }; g.best = Math.max(g.best, score); g.last = score; g.at = Date.now(); S.grammar[t.id] = g; checkBadges(); }
    save(); const y = window.scrollY; paint(); window.scrollTo(0, y);
  }
  function exHTML(e, i) {
    const a = ans[i]; const label = { choose: 'Choose the correct answer', fill: 'Fill the gap', correct: 'Correct the sentence' }[e.kind];
    let body = '';
    if (e.kind === 'choose') body = `<div class="opts inline">${e.options.map((o, j) => { let cls = 'opt', ico = ''; if (a) { if (j === e.correct) { cls += ' correct'; ico = `<span class="ico">${icon('check', 'width="16" height="16"')}</span>`; } else if (j === a.value) { cls += ' wrong'; ico = `<span class="ico">${icon('x', 'width="16" height="16"')}</span>`; } else cls += ' dim'; } return `<button class="${cls}" data-gopt="${i}-${j}" ${a ? 'disabled' : ''}>${esc(o)}${ico}</button>`; }).join('')}</div>`;
    else body = `<div class="fill">${e.kind === 'fill' ? `<input class="input g-in ${a ? (a.ok ? 'correct' : 'wrong') : ''}" id="g-in-${i}" data-i="${i}" value="${esc(a ? a.value : '')}" ${a ? 'disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">` : `<textarea class="input g-in ${a ? (a.ok ? 'correct' : 'wrong') : ''}" id="g-in-${i}" data-i="${i}" ${a ? 'disabled' : ''} style="min-height:60px;font-family:var(--font-ui);font-size:1rem;flex:1" aria-label="Corrected sentence" spellcheck="false">${esc(a ? a.value : e.wrong)}</textarea>`}${a ? '' : `<button class="btn primary" data-gcheck="${i}">Check</button>`}</div>`;
    const fb = a ? `<div class="fb ${a.ok ? 'ok' : 'bad'}" role="status"><h4>${a.ok ? icon('check', 'width="18" height="18"') + ' Correct' : icon('x', 'width="18" height="18"') + ' Incorrect'}</h4>${!a.ok ? `<p style="margin:0 0 6px"><b>Correct answer:</b> ${esc(e.kind === 'choose' ? e.options[e.correct] : e.answers[0])}</p>` : ''}${T(e.ex)}</div>` : '';
    return `<div class="q ${a ? (a.ok ? 'is-correct' : 'is-wrong') : ''}"><div class="qhead"><span class="qnum">${i + 1}</span><div class="qtext"><div class="muted" style="font-size:.75rem;font-weight:700;text-transform:uppercase">${label}</div>${e.kind === 'correct' ? `<span style="text-decoration:underline wavy var(--bad)">${esc(e.wrong)}</span>` : esc(e.q)}</div></div>${body}<div aria-live="polite">${fb}</div></div>`;
  }
  paint();
}

// ---------- PLACEMENT TEST ----------
function placementPage(view) {
  setTitle('Placement test');
  const Q = CONTENT.placement; const ans = {}; let submitted = false;
  const paint = () => {
    const n = Object.keys(ans).length;
    let res = '';
    if (submitted) {
      const score = Q.filter((q, i) => ans[i] === q.correct).length;
      const level = score >= 8 ? 'Advanced' : score >= 4 ? 'Intermediate' : 'Beginner';
      const by = {}; Q.forEach((q, i) => { by[q.skill] = by[q.skill] || { c: 0, t: 0 }; by[q.skill].t++; if (ans[i] === q.correct) by[q.skill].c++; });
      const path = {
        Beginner: [['#/chapter/grammar-ch7', 'Grammar: Common errors of Indonesian learners'], ['#/vocab', 'Vocabulary flashcards every day (10 new words)'], ['#/chapter/reading-ch3', 'Reading: True/False/Not Given in Practice mode'], ['#/chapter/listening-ch2', 'Listening Section 1 + Dictation']],
        Intermediate: [['#/chapter/reading-ch3', 'Reading: TFNG, then Matching Headings'], ['#/library?skill=reading', 'Practise full sets in Exam mode'], ['#/chapter/writing-ch6', 'Writing Task 2 planning, then timed essays'], ['#/chapter/speaking-ch3', 'Speaking Part 2 with recordings']],
        Advanced: [['#/mock', 'A mock test every week'], ['#/library', 'Hard sets in Exam mode with less time'], ['#/write/w-t2-university', 'Timed writing; compare with band 8 samples'], ['#/speaking?tab=part3', 'Speaking Part 3 with longer, nuanced answers']]
      }[level];
      res = `<section class="card"><h2>Your level: ${level}</h2><p>${score}/10 correct.</p>${Object.entries(by).map(([k, v]) => hbar(k, v.c, v.t)).join('')}
        <h3>Recommended study path</h3><ol class="lesson">${path.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ol>
        <p class="muted" style="font-size:.85rem">${TE('This is a short indication, not an IELTS score. You can retake it any time from Settings.', 'Ini hanya gambaran singkat, bukan skor IELTS. Kamu bisa mengulangnya kapan saja dari Pengaturan.')}</p><a class="btn primary" href="#/home">Go to Home</a></section>`;
      if (!S.profile.placement || S.profile.placement.at !== submitted) { S.profile.level = level; S.profile.placement = { score, at: submitted, by }; save(); checkBadges(); }
    }
    view.innerHTML = `<div class="stack" style="max-width:820px;margin:0 auto"><h1>Placement test</h1><p class="muted">${TE('10 quick questions (Reading, Grammar, Vocabulary), about 5 minutes. No feedback until the end.', '10 soal singkat (Reading, Grammar, Vocabulary), sekitar 5 menit. Tidak ada feedback sampai selesai.')}</p>
      ${res}
      ${Q.map((q, i) => { const a = ans[i]; return `<div class="q ${submitted ? (a === q.correct ? 'is-correct' : 'is-wrong') : ''}"><div class="qhead"><span class="qnum">${i + 1}</span><div class="qtext"><span class="pill">${q.skill}</span>${q.text ? `<blockquote style="font-family:var(--font-read);margin:8px 0;padding:8px 12px;background:var(--surface-2);border-radius:8px">${esc(q.text)}</blockquote>` : ' '}${esc(q.q)}</div></div>
        <div class="opts">${q.options.map((o, j) => { let cls = 'opt', ico = ''; if (submitted) { if (j === q.correct) { cls += ' correct'; ico = `<span class="ico">${icon('check', 'width="16" height="16"')}Answer</span>`; } else if (j === a) { cls += ' wrong'; ico = `<span class="ico">${icon('x', 'width="16" height="16"')}Your answer</span>`; } else cls += ' dim'; } else if (j === a) cls += ' selected'; return `<button class="${cls}" data-pq="${i}-${j}" ${submitted ? 'disabled' : ''} aria-pressed="${j === a}">${esc(o)}${ico}</button>`; }).join('')}</div>
        ${submitted ? `<div class="fb ${a === q.correct ? 'ok' : 'bad'}">${esc(q.ex)}</div>` : ''}</div>`; }).join('')}
      ${submitted ? '' : `<div class="row" style="justify-content:center"><button class="btn primary" id="pl-submit" ${n === Q.length ? '' : 'disabled'}>Submit (${n}/${Q.length})</button></div>`}</div>`;
    $$('[data-pq]', view).forEach(b => b.onclick = () => { const [i, j] = b.dataset.pq.split('-').map(Number); ans[i] = j; const y = window.scrollY; paint(); window.scrollTo(0, y); });
    const sb = $('#pl-submit', view); if (sb) sb.onclick = () => { submitted = Date.now(); paint(); window.scrollTo(0, 0); };
  };
  paint();
}

// ---------- MOCK TESTS ----------
function getMockRaw(id) { return (S.mocks || {})[id] || null; }
function buildMock(kind, setIds) {
  const parts = setIds.map(getSetRaw).filter(Boolean);
  const id = 'mock-' + kind + '-' + Date.now().toString(36);
  const listen = kind === 'listening';
  const raw = { set_id: id, title: (listen ? 'Listening' : 'Reading') + ' Mock Test (' + parts.length + (listen ? ' section' : ' passage') + (parts.length > 1 ? 's' : '') + ')', source_label: 'Mock test', source_url: '', skill: kind, difficulty: 'hard',
    time_limit_minutes: listen ? Math.round(parts.length * 7.5) + 2 : (parts.length >= 3 ? 60 : parts.length * 20), answer_key_verified: parts.every(p => p.answer_key_verified !== false), mock: kind, components: parts.map(p => p.set_id), groups: [], questions: [] };
  if (listen) { raw.transcript = []; raw.speakers = {}; } else raw.passage = { title: raw.title, paragraphs: [] };
  parts.forEach((p, pi) => {
    const pre = 'P' + (pi + 1) + '-'; const offset = listen ? raw.transcript.length : 0;
    if (listen) {
      (p.transcript || []).forEach((t, i) => { const sp = typeof t === 'string' ? '' : t.speaker || ''; raw.transcript.push({ speaker: sp ? (pi + 1) + ':' + sp : '', text: typeof t === 'string' ? t : t.text, heading: i === 0 ? `Section ${pi + 1}: ${p.title}` : undefined }); });
      Object.entries(p.speakers || {}).forEach(([k, v]) => raw.speakers[(pi + 1) + ':' + k] = v);
    } else {
      (p.passage.paragraphs || []).forEach((pp, i) => { const lab = typeof pp === 'string' ? String.fromCharCode(65 + i) : String(pp.label || String.fromCharCode(65 + i)); raw.passage.paragraphs.push({ label: (pi + 1) + lab, text: typeof pp === 'string' ? pp : pp.text, heading: i === 0 ? `Passage ${pi + 1}: ${p.passage.title || p.title}` : undefined }); });
    }
    (p.groups || []).forEach(g => raw.groups.push({ ...clone(g), id: pre + g.id }));
    p.questions.forEach((q, qi) => {
      const nq = clone(q); nq.id = pre + (q.id || 'q' + (qi + 1)); if (q.group) nq.group = pre + q.group;
      if (!q.group) nq.group = pre + '_solo_' + (q.type || '');
      const evs = q.evidence ? (Array.isArray(q.evidence) ? q.evidence : [q.evidence]) : [];
      nq.evidence = evs.map(e => ({ ...e, paragraph: listen ? String(+e.paragraph + offset) : (pi + 1) + String(e.paragraph) }));
      raw.questions.push(nq);
    });
  });
  raw.questions.forEach(q => { if (q.group && q.group.includes('_solo_') && !raw.groups.find(g => g.id === q.group)) raw.groups.push({ id: q.group, type: q.type }); });
  S.mocks = S.mocks || {}; S.mocks[id] = raw;
  const ids = Object.keys(S.mocks); if (ids.length > 30) delete S.mocks[ids[0]];
  save(); return id;
}
const mockSel = { reading: null, listening: null };
function mockPage(view) {
  setTitle('Mock Test');
  const reading = allSetsRaw().filter(s => (s.skill || 'reading') === 'reading');
  const listening = allSetsRaw().filter(s => s.skill === 'listening');
  if (!mockSel.reading) mockSel.reading = reading.slice(0, 3).map(s => s.set_id);
  if (!mockSel.listening) mockSel.listening = listening.slice(0, 4).map(s => s.set_id);
  const fm = S.fullMock;
  const history = (S.fullMocks || []).slice().reverse();
  const mockAtts = S.attempts.filter(a => a.setId.startsWith('mock-')).slice().reverse().slice(0, 10);
  const pick = (kind, list, max) => `<div class="stack" style="gap:4px;margin:8px 0">${list.map(s => `<label class="check" style="min-height:36px"><input type="checkbox" data-pick="${kind}" value="${esc(s.set_id)}" ${mockSel[kind].includes(s.set_id) ? 'checked' : ''}><span>${esc(s.title)} <span class="muted" style="font-size:.8rem">· ${normalizeSet(s).questions.length} q · ${esc(s.source_label)}</span></span></label>`).join('') || '<p class="muted">No sets available. Import some first.</p>'}</div><p class="muted" style="font-size:.8rem">Choose up to ${max}.</p>`;
  view.innerHTML = `<div class="stack" style="gap:16px;max-width:980px;margin:0 auto"><h1>Mock Test</h1>
    <p class="muted">${TE('Timed like the real test, no feedback until you submit, with a band estimate and full explanations.', 'Waktu seperti ujian asli, tanpa feedback sampai submit, dengan estimasi band dan pembahasan lengkap.')}</p>
    ${fm && fm.step !== 'done' ? `<div class="notice ok"><b>Full mock in progress</b> · next step: ${esc(fm.step)}. <a class="btn sm primary" href="${fullMockNextHref(fm)}">Continue</a> <button class="btn sm ghost" id="fm-cancel">Cancel full mock</button></div>` : ''}
    <section class="card"><h2>Full test</h2><p>${TE('Listening → Reading → Writing in one sitting (about 2 hours 40 minutes), then add a speaking self-estimate for an overall band.', 'Listening → Reading → Writing dalam satu sesi (sekitar 2 jam 40 menit), lalu tambahkan perkiraan speaking untuk band keseluruhan.')}</p>
      <button class="btn primary" id="fm-start" ${mockSel.listening.length && mockSel.reading.length ? '' : 'disabled'}>${icon('play')}Start full mock test</button>
      <p class="muted" style="font-size:.8rem">Uses the Listening and Reading sets selected below.</p></section>
    <div class="grid g2">
      <section class="card"><h2>${icon('book', 'width="20" height="20" style="vertical-align:-3px"')} Reading</h2><p class="muted">Real test: 3 passages, 40 questions, 60 minutes.</p>${pick('reading', reading, 3)}
        <button class="btn primary" id="m-read" ${mockSel.reading.length ? '' : 'disabled'}>Start Reading mock</button></section>
      <section class="card"><h2>${icon('headphones', 'width="20" height="20" style="vertical-align:-3px"')} Listening</h2><p class="muted">Real test: 4 sections, 40 questions, about 30 min + 2 min to check (computer test).</p>${pick('listening', listening, 4)}
        <button class="btn primary" id="m-listen" ${mockSel.listening.length ? '' : 'disabled'}>Start Listening mock</button>
        ${listening.length < 4 ? `<p class="muted" style="font-size:.8rem;margin-top:8px">${TE('Only ' + listening.length + ' Listening section(s) available, so this is a mini mock. Import more Listening sets to build a full 4-section test.', 'Baru ada ' + listening.length + ' section Listening, jadi ini mini mock. Impor set Listening lain untuk tes 4 section penuh.')}</p>` : ''}</section>
      <section class="card"><h2>${icon('pen', 'width="20" height="20" style="vertical-align:-3px"')} Writing</h2><p class="muted">Real test: Task 1 + Task 2, 60 minutes.</p><a class="btn primary" href="#/mock-writing">Start Writing mock</a></section>
      <section class="card"><h2>History</h2>
        ${history.length ? history.map(h => `<div class="row between" style="padding:6px 0;border-bottom:1px dashed var(--border)"><span>Full mock · ${fmtDateTime(h.at)}</span><a href="#/mock-report/${h.id}"><b>Overall ${h.overall != null ? h.overall.toFixed(1) : '–'}</b></a></div>`).join('') : ''}
        ${mockAtts.map(a => `<div class="row between" style="padding:6px 0;border-bottom:1px dashed var(--border)"><span>${esc(a.title)} · ${fmtDate(a.finishedAt)}</span><a href="#/results/${a.id}">${a.score}/${a.total} · band ${(estimateBand(a.score, a.total, a.skill, a.testType) || {}).band}</a></div>`).join('')}
        ${(S.mockWriting || []).slice().reverse().slice(0, 5).map(w => `<div class="row between" style="padding:6px 0;border-bottom:1px dashed var(--border)"><span>Writing mock · ${fmtDate(w.at)}</span><span>${w.band != null ? 'self-est. ' + w.band.toFixed(1) : '–'}</span></div>`).join('') || (history.length || mockAtts.length ? '' : '<p class="muted">No mock tests yet.</p>')}
      </section></div></div>`;
  $$('[data-pick]', view).forEach(c => c.onchange = () => {
    const k = c.dataset.pick, max = k === 'reading' ? 3 : 4; const cur = mockSel[k];
    if (c.checked) { if (cur.length >= max) { c.checked = false; toast('Maximum ' + max); return; } cur.push(c.value); } else mockSel[k] = cur.filter(v => v !== c.value);
    mockPage(view);
  });
  const go = (kind) => { const id = buildMock(kind, mockSel[kind]); const raw = getMockRaw(id); Router.go(`#/practice/${id}?mode=exam&timer=countdown&limit=${raw.time_limit_minutes}&fresh=1`); return id; };
  $('#m-read', view).onclick = () => go('reading');
  $('#m-listen', view).onclick = () => go('listening');
  $('#fm-start', view).onclick = async () => {
    if (fm && fm.step !== 'done' && !(await confirmBox('Start a new full mock?', 'The current full mock in progress will be discarded.', 'Start new', true))) return;
    const lId = buildMock('listening', mockSel.listening), rId = buildMock('reading', mockSel.reading);
    S.fullMock = { id: uid('fm'), at: Date.now(), step: 'listening', sets: { listening: lId, reading: rId } }; save();
    Router.go(fullMockNextHref(S.fullMock));
  };
  const fc = $('#fm-cancel', view); if (fc) fc.onclick = () => { S.fullMock = null; save(); mockPage(view); };
}
function fullMockNextHref(fm) {
  if (fm.step === 'listening' || fm.step === 'reading') { const raw = getMockRaw(fm.sets[fm.step]); return raw ? `#/practice/${raw.set_id}?mode=exam&timer=countdown&limit=${raw.time_limit_minutes}&fresh=${S.inProgress[raw.set_id] ? '' : '1'}` : '#/mock'; }
  if (fm.step === 'writing') return '#/mock-writing';
  return '#/mock-report/' + fm.id;
}
// called from the results page
function fullMockBanner(att) {
  const fm = S.fullMock; if (!fm || fm.step === 'done') return '';
  const step = Object.keys(fm.sets).find(k => fm.sets[k] === att.setId);
  if (!step) return '';
  if (!fm[step + 'Att']) { fm[step + 'Att'] = att.id; fm.step = step === 'listening' ? 'reading' : 'writing'; save(); }
  return `<div class="notice ok"><b>Full mock test:</b> ${esc(step)} done. <a class="btn sm primary" href="${fullMockNextHref(fm)}">Continue to ${esc(fm.step)}${icon('next')}</a></div>`;
}
function mockWritingPage(view) {
  setTitle('Writing mock');
  const t1 = CONTENT.writing.prompts.find(p => p.task === 1 && (S.profile.testType === 'general' ? p.variant === 'general' : p.variant === 'academic'));
  const t2 = CONTENT.writing.prompts.find(p => p.task === 2);
  const D = S.mockWritingDraft = S.mockWritingDraft || { t1: '', t2: '', sec: 0, started: Date.now() };
  let tab = 't1', running = true, done = false; const LIMIT = 3600;
  const slot = $('#timer-slot');
  const paintTimer = () => { const rem = LIMIT - D.sec; slot.innerHTML = done ? '' : `<div class="timer ${rem <= 60 ? 'crit' : rem <= 300 ? 'warn' : ''}" role="timer"><div><div class="lbl">${rem >= 0 ? 'Remaining' : 'Overtime'}</div><div class="t">${rem >= 0 ? fmtClock(rem) : '+' + fmtClock(-rem)}</div></div><button id="mw-p" aria-label="Pause or resume">${icon(running ? 'pause' : 'play')}</button></div>`; const b = $('#mw-p'); if (b) b.onclick = () => { running = !running; paintTimer(); }; };
  const iv = setInterval(() => { if (!running || done || document.hidden) return; D.sec++; if (D.sec % 15 === 0) { if (!Pomo.focusRunning()) addStudy(15); save(); } const rem = LIMIT - D.sec; if (rem === 1200) toast('20 minutes left. Make sure you have started Task 2.', 'warn'); if (rem === 300) toast('5 minutes left', 'warn'); if (rem === 60) toast('1 minute left', 'bad'); if (rem === 0) toast("Time's up! Submit when you finish your sentence.", 'bad'); const t = $('.t', slot); if (t) t.textContent = rem >= 0 ? fmtClock(rem) : '+' + fmtClock(-rem); if ([1200, 300, 60, 0].includes(rem)) paintTimer(); }, 1000);
  const paint = () => {
    const p = tab === 't1' ? t1 : t2;
    view.innerHTML = `<div class="stack" style="gap:14px"><div class="row between"><h1 style="margin:0">Writing mock test</h1><div class="seg" role="tablist"><button data-wt="t1" aria-pressed="${tab === 't1'}">Task 1 (${wordCountRaw(D.t1)}w)</button><button data-wt="t2" aria-pressed="${tab === 't2'}">Task 2 (${wordCountRaw(D.t2)}w)</button></div></div>
      <p class="muted" style="margin:0">${TE('60 minutes for both tasks. Suggested: 20 minutes for Task 1, 40 minutes for Task 2 (it is worth twice as much).', '60 menit untuk dua tugas. Saran: 20 menit Task 1, 40 menit Task 2 (nilainya dua kali lipat).')}</p>
      <div class="grid g2" style="align-items:start"><section class="card"><h2>${esc(p.title)}</h2><div style="white-space:pre-line">${esc(p.prompt)}</div>${p.chart ? chartSVG(p.chart) : ''}</section>
      <section class="card"><div class="row between"><b>Your answer</b><span class="pill" id="mw-wc"></span></div><textarea class="input" id="mw-text" style="min-height:420px;font-family:var(--font-read);font-size:1.05rem;line-height:1.7;margin-top:10px" aria-label="Your answer">${esc(D[tab])}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn primary" id="mw-submit">${icon('check')}Submit both tasks</button><button class="btn ghost danger" id="mw-reset">Discard & restart</button></div></section></div></div>`;
    const ta = $('#mw-text', view);
    const wc = () => { const n = wordCountRaw(ta.value); const el = $('#mw-wc', view); el.textContent = n + ' / ' + p.minWords + ' words'; el.className = 'pill ' + (n >= p.minWords ? 'ok' : ''); };
    wc(); ta.oninput = () => { D[tab] = ta.value; wc(); saveSoon(); };
    $$('[data-wt]', view).forEach(b => b.onclick = () => { D[tab] = ta.value; save(); tab = b.dataset.wt; paint(); });
    $('#mw-submit', view).onclick = submit;
    $('#mw-reset', view).onclick = async () => { if (await confirmBox('Discard this mock?', 'Both answers and the timer will be reset.', 'Discard', true)) { S.mockWritingDraft = null; save(); clearInterval(iv); Router.render(); } };
  };
  const saveSoon = debounce(() => save(), 600);
  async function submit() {
    const w1 = wordCountRaw(D.t1), w2 = wordCountRaw(D.t2);
    if (!(await confirmBox('Submit both tasks?', `Task 1: <b>${w1}</b> words${w1 < t1.minWords ? ' (under 150)' : ''}. Task 2: <b>${w2}</b> words${w2 < t2.minWords ? ' (under 250)' : ''}.`, 'Submit'))) return;
    done = true; slot.innerHTML = '';
    const rec = { id: uid('mw'), at: Date.now(), sec: D.sec, t1: { id: t1.id, text: D.t1, words: w1 }, t2: { id: t2.id, text: D.t2, words: w2 }, band: null };
    S.mockWriting = S.mockWriting || []; S.mockWriting.push(rec); S.mockWritingDraft = null; const lg = logDay(); lg.writing = (lg.writing || 0) + 2; save();
    resultView(rec);
  }
  function resultView(rec) {
    const bandOpts = (sel) => ['', 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(b => `<option value="${b}" ${b === sel ? 'selected' : ''}>${b === '' ? 'Choose…' : b}</option>`).join('');
    view.innerHTML = `<div class="stack" style="max-width:900px;margin:0 auto"><h1>Writing mock: submitted</h1>
      <section class="card"><p>Time used: <b>${fmtClock(rec.sec)}</b> of 60:00 ${rec.sec > LIMIT ? '<span class="pill bad">over time</span>' : '<span class="pill ok">within time</span>'}</p>
        <p>Task 1: <b>${rec.t1.words}</b> words ${rec.t1.words < 150 ? '<span class="pill bad">under 150, penalty likely</span>' : ''} · Task 2: <b>${rec.t2.words}</b> words ${rec.t2.words < 250 ? '<span class="pill bad">under 250, penalty likely</span>' : ''}</p>
        <p>${TE('Compare your answers with the band 6, 7 and 8 samples and the checklist, then estimate your band for each task. The app combines them like IELTS (Task 2 counts double).', 'Bandingkan jawabanmu dengan contoh band 6, 7, 8 dan checklist, lalu perkirakan band tiap tugas. Aplikasi menggabungkannya seperti IELTS (Task 2 bernilai dua kali).')}</p>
        <div class="row"><a class="btn" href="#/write/${rec.t1.id}" target="_blank" rel="noopener">Task 1 samples ↗</a><a class="btn" href="#/write/${rec.t2.id}" target="_blank" rel="noopener">Task 2 samples ↗</a></div>
        <div class="grid g2" style="margin-top:12px"><label class="field">My Task 1 band (self-estimate)<select class="input" id="b1">${bandOpts(rec.b1)}</select></label><label class="field">My Task 2 band (self-estimate)<select class="input" id="b2">${bandOpts(rec.b2)}</select></label></div>
        <p id="wb" style="font-size:1.1rem;margin-top:10px"></p><div id="wb-next"></div></section>
      <section class="card"><h2>Your Task 1</h2><div style="white-space:pre-wrap;font-family:var(--font-read)">${esc(rec.t1.text) || '<i>(empty)</i>'}</div></section>
      <section class="card"><h2>Your Task 2</h2><div style="white-space:pre-wrap;font-family:var(--font-read)">${esc(rec.t2.text) || '<i>(empty)</i>'}</div></section></div>`;
    const upd = () => {
      const b1 = parseFloat($('#b1', view).value), b2 = parseFloat($('#b2', view).value);
      rec.b1 = isNaN(b1) ? undefined : b1; rec.b2 = isNaN(b2) ? undefined : b2;
      rec.band = (!isNaN(b1) && !isNaN(b2)) ? roundBand((b1 + 2 * b2) / 3) : null; save();
      $('#wb', view).innerHTML = rec.band != null ? `Writing band (self-estimate): <b>${rec.band.toFixed(1)}</b>` : '';
      const fm = S.fullMock;
      if (fm && fm.step === 'writing' && rec.band != null) { fm.writingBand = rec.band; fm.writingId = rec.id; fm.step = 'speaking'; save(); }
      const n = $('#wb-next', view); if (n) n.innerHTML = fm && fm.writingId === rec.id ? `<a class="btn primary" href="#/mock-report/${fm.id}">Finish full mock: add Speaking & see overall band${icon('next')}</a>` : '';
    };
    $('#b1', view).onchange = upd; $('#b2', view).onchange = upd; upd();
  }
  paint(); paintTimer();
  return () => { clearInterval(iv); if (!done) save(); slot.innerHTML = ''; };
}
function mockReportPage(view, r) {
  setTitle('Full mock report');
  let fm = S.fullMock && S.fullMock.id === r.args[0] ? S.fullMock : (S.fullMocks || []).find(x => x.id === r.args[0]);
  if (!fm) { view.innerHTML = `<div class="card empty"><h2>Report not found</h2><a class="btn" href="#/mock">Mock Test</a></div>`; return; }
  const att = (id) => S.attempts.find(a => a.id === id);
  const lA = att(fm.listeningAtt), rA = att(fm.readingAtt);
  const lb = lA ? (estimateBand(lA.score, lA.total, 'listening') || {}).band : null, rb = rA ? (estimateBand(rA.score, rA.total, 'reading', rA.testType) || {}).band : null;
  const sp = fm.speakingBand;
  const paint = () => {
    const parts = [lb, rb, fm.writingBand, fm.speakingBand];
    const overall = parts.every(v => v != null) ? roundBand(parts.reduce((a, b) => a + b, 0) / 4) : null;
    if (overall != null && fm.step !== 'done') { fm.overall = overall; fm.step = 'done'; S.fullMocks = S.fullMocks || []; if (!S.fullMocks.find(x => x.id === fm.id)) S.fullMocks.push(clone(fm)); S.fullMock = null; checkBadges(); save(); }
    const row = (n, b, link, note) => `<div class="row between" style="padding:10px 0;border-bottom:1px dashed var(--border)"><span><b>${n}</b> <span class="muted" style="font-size:.85rem">${note || ''}</span></span><span>${b != null ? `<b style="font-size:1.3rem">${(+b).toFixed(1)}</b>` : '–'} ${link || ''}</span></div>`;
    view.innerHTML = `<div class="stack" style="max-width:760px;margin:0 auto"><h1>Full mock report</h1><p class="muted">${fmtDateTime(fm.at)}</p>
      <section class="card">
        ${row('Listening', lb, lA ? `<a href="#/results/${lA.id}">report</a>` : '', lA ? `${lA.score}/${lA.total}, estimate` : 'not done')}
        ${row('Reading', rb, rA ? `<a href="#/results/${rA.id}">report</a>` : '', rA ? `${rA.score}/${rA.total}, estimate` : 'not done')}
        ${row('Writing', fm.writingBand, '', 'self-estimate')}
        <div class="row between" style="padding:10px 0"><span><b>Speaking</b> <span class="muted" style="font-size:.85rem">self-estimate (record a Part 2 answer and judge it with the checklist)</span></span><select class="input" id="spb" style="width:110px">${['', 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(b => `<option value="${b}" ${b === fm.speakingBand ? 'selected' : ''}>${b === '' ? 'Choose…' : b}</option>`).join('')}</select></div>
        <hr class="sep"><div class="row between"><b style="font-size:1.2rem">Overall band</b><b style="font-size:2rem">${fm.overall != null ? fm.overall.toFixed(1) : '–'}</b></div>
        <p class="muted" style="font-size:.8rem">${TE('Estimate only: average of the four skills, rounded like IELTS (.25 → .5, .75 → next band). Listening and Reading are scaled from your raw score to 40 questions.', 'Hanya estimasi: rata-rata empat skill, dibulatkan seperti IELTS (.25 → .5, .75 → band berikutnya). Listening dan Reading diskalakan dari skor mentah ke 40 soal.')}</p>
        ${fm.overall != null && S.profile.targetBand ? `<div class="tipbox">${fm.overall >= S.profile.targetBand ? `🎉 At or above your target (${S.profile.targetBand}).` : `${(S.profile.targetBand - fm.overall).toFixed(1)} below your target (${S.profile.targetBand}). Focus on your lowest skill first.`}</div>` : ''}
      </section><a class="btn" href="#/mock">Back to Mock Test</a></div>`;
    $('#spb', view).onchange = (e) => { const v = parseFloat(e.target.value); fm.speakingBand = isNaN(v) ? undefined : v; const saved = (S.fullMocks || []).find(x => x.id === fm.id); if (saved) { saved.speakingBand = fm.speakingBand; fm = saved; fm.overall = null; fm.step = 'speaking'; } save(); paint(); };
  };
  paint();
}

// ---------- CHARTS ----------
function heatmapHTML(weeks = 16) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const start = new Date(today); start.setDate(start.getDate() - (weeks * 7 - 1) - ((today.getDay() + 6) % 7 === 6 ? 0 : 0));
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // back to Monday
  const level = (m) => m <= 0 ? 0 : m < 15 ? 1 : m < 30 ? 2 : m < 60 ? 3 : 4;
  const colors = ['var(--surface-2)', 'color-mix(in srgb, var(--primary) 30%, var(--surface))', 'color-mix(in srgb, var(--primary) 55%, var(--surface))', 'color-mix(in srgb, var(--primary) 80%, var(--surface))', 'var(--primary)'];
  let cols = '', d = new Date(start), active = 0, total = 0;
  while (d <= today) {
    let cells = '';
    for (let i = 0; i < 7; i++) {
      const k = dayKey(d); const l = S.log[k] || {}; const m = Math.round((l.sec || 0) / 60); const future = d > today;
      if (!future) { total++; if (m > 0 || l.q > 0) active++; }
      cells += `<i title="${future ? '' : k + ': ' + m + ' min, ' + (l.q || 0) + ' questions'}" style="background:${future ? 'transparent' : colors[level(m || (l.q ? 1 : 0))]}"></i>`;
      d.setDate(d.getDate() + 1);
    }
    cols += `<div class="hm-col">${cells}</div>`;
  }
  return `<div class="heatmap" role="img" aria-label="Study calendar: active on ${active} of the last ${total} days">${cols}</div>
    <div class="row between" style="margin-top:6px"><span class="muted" style="font-size:.75rem">Active ${active}/${total} days</span><span class="muted" style="font-size:.72rem;display:flex;gap:3px;align-items:center">Less ${colors.map(c => `<i style="display:inline-block;width:11px;height:11px;border-radius:2px;background:${c}"></i>`).join('')} More</span></div>`;
}
function dayBars(days, valueFn, fmt, color) {
  const vals = days.map(valueFn); const max = Math.max(1, ...vals.filter(v => v != null));
  return `<div class="weekchart" style="height:140px">${days.map((d, i) => { const v = vals[i]; return `<div class="col ${i === days.length - 1 ? 'today' : ''}" title="${dayKey(d)}: ${v == null ? '–' : fmt(v)}"><span style="font-size:.62rem">${v ? fmt(v) : ''}</span><i style="height:${v == null ? 0 : Math.round(v / max * 100)}%;${color ? 'background:' + color(v) : ''}"></i><span style="font-size:.62rem">${days.length > 10 ? (i % 5 === 0 || i === days.length - 1 ? d.getDate() : '') : d.toLocaleDateString(undefined, { weekday: 'short' })}</span></div>`; }).join('')}</div>`;
}
function skillBands() {
  const out = {};
  ['reading', 'listening'].forEach(sk => { const a = S.attempts.filter(x => x.skill === sk && !x.partial && x.total >= 8); out[sk] = a.map(x => ({ at: x.finishedAt, band: (estimateBand(x.score, x.total, sk, x.testType) || {}).band })); });
  out.writing = (S.mockWriting || []).filter(w => w.band != null).map(w => ({ at: w.at, band: w.band }));
  const ev = Object.values(S.speaking.evals || {}).filter(e => SEVAL.every(([k]) => e[k]));
  out.speakingRating = ev.length ? (ev.reduce((s, e) => s + SEVAL.reduce((a, [k]) => a + e[k], 0) / 4, 0) / ev.length) : null;
  return out;
}
