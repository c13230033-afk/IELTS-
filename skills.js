/* ===================== WRITING, SPEAKING, VOCABULARY ===================== */
const DAY = 86400000;

// ---------- chart SVG for Task 1 ----------
function chartSVG(c) {
  const W = 600, H = 320, L = 44, R = 12, T = 40, B = 46;
  const max = Math.max(...c.series.flatMap(s => s.values)); const top = Math.ceil(max / 10) * 10 || 10;
  const pw = W - L - R, ph = H - T - B, gw = pw / c.categories.length, bw = Math.min(28, (gw - 16) / c.series.length);
  const colors = ['#2f5bea', '#20a39e', '#f08c00', '#c2255c'];
  const y = v => T + ph - v / top * ph;
  let g = '';
  for (let v = 0; v <= top; v += 10) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity=".15"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="currentColor" opacity=".7">${v}${c.unit || ''}</text>`;
  c.categories.forEach((cat, i) => {
    const x0 = L + i * gw + (gw - bw * c.series.length) / 2;
    c.series.forEach((s, k) => { const v = s.values[i]; g += `<rect x="${x0 + k * bw}" y="${y(v)}" width="${bw - 2}" height="${T + ph - y(v)}" rx="2" fill="${colors[k]}"><title>${esc(cat)} ${esc(s.name)}: ${v}${c.unit || ''}</title></rect><text x="${x0 + k * bw + (bw - 2) / 2}" y="${y(v) - 4}" text-anchor="middle" font-size="10" fill="currentColor">${v}</text>`; });
    g += `<text x="${L + i * gw + gw / 2}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="currentColor">${esc(cat)}</text>`;
  });
  const legend = c.series.map((s, k) => `<rect x="${L + k * 90}" y="10" width="12" height="12" rx="2" fill="${colors[k]}"/><text x="${L + k * 90 + 18}" y="20" font-size="12" fill="currentColor">${esc(s.name)}</text>`).join('');
  const aria = c.title + '. ' + c.categories.map((cat, i) => cat + ': ' + c.series.map(s => s.name + ' ' + s.values[i] + (c.unit || '')).join(', ')).join('; ');
  return `<figure style="margin:10px 0"><figcaption style="font-weight:700;font-size:.9rem;text-align:center">${esc(c.title)}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(aria)}" style="width:100%;height:auto;color:var(--text)">${legend}${g}<line x1="${L}" x2="${W - R}" y1="${T + ph}" y2="${T + ph}" stroke="currentColor" stroke-opacity=".5"/></svg></figure>`;
}

// ---------- WRITING ----------
const WCHECK = {
  t1a: { TA: ['I paraphrased the question in the introduction', 'I wrote a clear overview of the main trends', 'I reported key figures accurately', 'I made comparisons, with no opinions or reasons not in the chart'] },
  t1g: { TA: ['I covered all three bullet points', 'The purpose of the letter is clear in the first lines', 'The tone (formal / semi-formal / informal) fits the reader', 'I used an appropriate opening and closing'] },
  t2: { TR: ['I answered ALL parts of the question', 'My position is clear from the introduction to the conclusion', 'Each main idea is explained and supported with an example', 'My conclusion matches my opinion'] },
  common: {
    CC: ['Each paragraph has one clear focus', 'I used linking words naturally, not in every sentence', 'I used referencing words (this, these, which, such)'],
    LR: ['I used topic vocabulary and collocations', 'I avoided repeating the same words', 'My spelling is correct'],
    GRA: ['I used a mix of simple and complex sentences', 'Subject-verb agreement is correct (he has, the government has)', 'Tenses, plurals and articles (a/the) are correct']
  }
};
const CRIT_NAMES = { TA: 'Task Achievement', TR: 'Task Response', CC: 'Coherence & Cohesion', LR: 'Lexical Resource', GRA: 'Grammatical Range & Accuracy' };
function wordCountRaw(s) { const t = String(s || '').trim(); return t ? t.split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length : 0; }
function writingListPage(view) {
  setTitle('Writing');
  const P = CONTENT.writing.prompts;
  view.innerHTML = `<div class="stack" style="max-width:920px;margin:0 auto"><a href="#/module/writing" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Writing module</a>
    <h1>Writing practice</h1><p class="muted">${TE('Write with a timer and live word count, then compare with band 6, 7 and 8 samples and check yourself against the official criteria.', 'Menulis dengan timer dan penghitung kata, lalu bandingkan dengan contoh band 6, 7, dan 8 serta nilai dirimu dengan kriteria resmi.')}</p>
    ${P.map(p => { const w = S.writing[p.id] || {}; const words = wordCountRaw(w.text); return `<a class="chap" href="#/write/${p.id}"><span class="num">T${p.task}</span><span class="body"><b>${esc(p.title)}</b><div class="muted" style="font-size:.85rem">${p.minutes} min · min. ${p.minWords} words · ${p.samples.length} sample${p.samples.length > 1 ? 's' : ''}</div></span>${w.submittedAt ? `<span class="pill ok">✓ Submitted</span>` : words ? `<span class="pill blue">Draft: ${words} words</span>` : '<span class="pill">Not started</span>'}</a>`; }).join('')}</div>`;
}
function writePage(view, r) {
  const p = CONTENT.writing.prompts.find(x => x.id === r.args[0]);
  if (!p) return writingListPage(view);
  setTitle(p.title);
  const W = S.writing[p.id] = S.writing[p.id] || { text: '', versions: [], checklist: {}, submittedAt: null, timeSec: 0 };
  S.lastSession = { route: '#/write/' + p.id, label: p.title, at: Date.now(), kind: 'writing' }; save();
  const key = p.task === 2 ? 't2' : p.variant === 'general' ? 't1g' : 't1a';
  const crit = { ...WCHECK[key], ...WCHECK.common };
  const T_ = { limit: p.minutes * 60, running: false, iv: null, w5: false, w1: false };
  let showSamples = !!W.submittedAt, sampleIdx = p.samples.length - 1, helpTab = 'template';
  view.innerHTML = `<div class="stack" style="gap:14px">
    <div class="row between"><a href="#/writing" class="btn ghost sm">${icon('back')}All tasks</a><span class="pill blue">Task ${p.task}${p.variant === 'general' ? ' · General Training' : p.variant === 'academic' ? ' · Academic' : ''}</span></div>
    <div class="grid g2" style="align-items:start">
      <div class="stack">
        <section class="card"><h2>${esc(p.title)}</h2><div style="white-space:pre-line">${esc(p.prompt)}</div>${p.chart ? chartSVG(p.chart) : ''}</section>
        <section class="card"><div class="seg" role="tablist" id="help-tabs"><button data-h="template">Template</button><button data-h="linking">Linking words</button><button data-h="vocab">Topic vocabulary</button></div><div id="help" style="margin-top:12px;font-size:.93rem"></div></section>
      </div>
      <div class="stack">
        <section class="card">
          <div class="row between"><b>Your answer</b><div class="row" style="gap:6px"><span class="pill" id="wc" aria-live="polite"></span><button class="btn sm" id="w-timer">${icon('timer')}Start ${p.minutes}-min timer</button></div></div>
          <label class="sr-only" for="w-text">Your answer</label>
          <textarea class="input" id="w-text" style="min-height:380px;font-family:var(--font-read);font-size:1.05rem;line-height:1.7;margin-top:10px" placeholder="Start writing here… (saved automatically)">${esc(W.text)}</textarea>
          <div class="row" style="margin-top:10px"><button class="btn primary" id="w-submit">${icon('check')}${W.submittedAt ? 'Submit again' : 'Submit & compare'}</button><button class="btn" id="w-ver">${icon('note')}Save version</button><button class="btn ghost" id="w-show">${showSamples ? 'Samples shown below' : 'Show samples without submitting'}</button></div>
          <p class="muted" style="font-size:.8rem;margin:8px 0 0" id="w-saved">${W.text ? 'Draft saved in this browser.' : ''}</p>
        </section>
        <section class="card" id="w-versions"></section>
      </div>
    </div>
    <section class="card" id="w-samples"></section>
    <section class="card" id="w-check"></section></div>`;
  const ta = $('#w-text', view);
  const paintWC = () => { const n = wordCountRaw(ta.value); const el = $('#wc', view); el.textContent = `${n} words`; el.className = 'pill ' + (n >= p.minWords ? 'ok' : n >= p.minWords * 0.8 ? 'warn' : ''); el.title = n < p.minWords ? `At least ${p.minWords} words required` : 'Minimum length reached'; };
  paintWC();
  ta.addEventListener('input', () => { paintWC(); saveText(); });
  const saveText = debounce(() => { W.text = ta.value; save(); $('#w-saved', view).textContent = 'Draft saved ' + new Date().toLocaleTimeString(); }, 700);
  const paintHelp = () => {
    $$('[data-h]', view).forEach(b => b.setAttribute('aria-pressed', b.dataset.h === helpTab));
    const h = $('#help', view);
    if (helpTab === 'template') { const t = CONTENT.writing.templates[p.task === 2 ? 1 : p.variant === 'general' ? 2 : 0]; h.innerHTML = `<b>${esc(t.title)}</b><ul class="lesson" style="padding-left:1.2rem">${t.items.map(i => `<li>${T(i)}</li>`).join('')}</ul>`; }
    else if (helpTab === 'linking') h.innerHTML = CONTENT.writing.linking.map(g => `<div style="margin-bottom:8px"><b>${esc(g.cat)}</b><div class="row" style="gap:6px;margin-top:4px">${g.words.map(w => `<span class="pill">${esc(w)}</span>`).join('')}</div></div>`).join('');
    else h.innerHTML = CONTENT.writing.topicVocab.map(g => `<div style="margin-bottom:8px"><b>${esc(g.topic)}</b><div class="row" style="gap:6px;margin-top:4px">${g.words.map(w => `<span class="pill">${esc(w)}</span>`).join('')}</div></div>`).join('') + `<a href="#/vocab">More vocabulary in Flashcards →</a>`;
  };
  $$('[data-h]', view).forEach(b => b.onclick = () => { helpTab = b.dataset.h; paintHelp(); }); paintHelp();
  const paintVersions = () => {
    $('#w-versions', view).innerHTML = `<h3>Version history (${W.versions.length})</h3>${W.versions.length ? W.versions.slice().reverse().map((v, i) => { const idx = W.versions.length - 1 - i; return `<details class="qedit"><summary style="cursor:pointer">${fmtDateTime(v.at)} · ${v.words} words ${v.label ? `<span class="pill ${v.label === 'submitted' ? 'ok' : ''}">${esc(v.label)}</span>` : ''}</summary><div style="white-space:pre-wrap;font-family:var(--font-read);margin:8px 0">${esc(v.text)}</div><button class="btn sm" data-restore="${idx}">Restore this version</button></details>`; }).join('') : '<p class="muted" style="font-size:.88rem">Save versions to track your revisions. Submitting also saves a version.</p>'}`;
    $$('[data-restore]', view).forEach(b => b.onclick = async () => { if (!(await confirmBox('Restore this version?', 'Your current text will be replaced (save a version first if you want to keep it).', 'Restore'))) return; ta.value = W.versions[+b.dataset.restore].text; W.text = ta.value; save(); paintWC(); toast('Version restored'); });
  };
  paintVersions();
  const addVersion = (label) => { W.text = ta.value; W.versions.push({ at: Date.now(), text: ta.value, words: wordCountRaw(ta.value), label: label || '' }); if (W.versions.length > 40) W.versions.shift(); save(); paintVersions(); };
  $('#w-ver', view).onclick = () => { if (!ta.value.trim()) { toast('Nothing to save yet'); return; } addVersion(); toast('Version saved', 'ok'); };
  $('#w-submit', view).onclick = async () => {
    const n = wordCountRaw(ta.value);
    if (!n) { toast('Write your answer first'); return; }
    if (n < p.minWords && !(await confirmBox('Under the word limit', `You have written <b>${n}</b> words. Task ${p.task} needs at least <b>${p.minWords}</b>, and short answers lose marks. Submit anyway?`, 'Submit anyway'))) return;
    stopTimer(); W.submittedAt = Date.now(); addVersion('submitted'); const lg = logDay(); lg.writing = (lg.writing || 0) + 1; save();
    showSamples = true; paintSamples(); paintCheck(); toast('Submitted. Compare with the samples below.', 'ok');
    $('#w-samples', view).scrollIntoView({ behavior: 'smooth' });
  };
  $('#w-show', view).onclick = () => { showSamples = true; paintSamples(); $('#w-samples', view).scrollIntoView({ behavior: 'smooth' }); };
  function paintSamples() {
    const el = $('#w-samples', view);
    if (!showSamples) { el.innerHTML = `<h2>Model answers</h2><p class="muted">${TE('Submit your answer to see band 6, 7 and 8 samples with examiner-style notes.', 'Submit jawabanmu untuk melihat contoh band 6, 7, dan 8 beserta catatan penilaian.')}</p>`; return; }
    const s = p.samples[sampleIdx];
    el.innerHTML = `<div class="row between"><h2 style="margin:0">Model answers</h2><div class="seg" role="tablist">${p.samples.map((x, i) => `<button data-sm="${i}" aria-pressed="${i === sampleIdx}">Band ${x.band}</button>`).join('')}</div></div>
      <div class="grid g2" style="margin-top:12px;align-items:start"><div><div class="muted" style="font-size:.8rem;font-weight:700">BAND ${s.band} SAMPLE · ${wordCountRaw(s.text)} words</div><div style="white-space:pre-wrap;font-family:var(--font-read);line-height:1.75;margin-top:6px">${esc(s.text)}</div></div>
      <div><div class="muted" style="font-size:.8rem;font-weight:700">WHY THIS IS BAND ${s.band}</div><ul class="lesson" style="padding-left:1.2rem">${s.notes.map(n => `<li>${T(n)}</li>`).join('')}</ul>
      <p class="muted" style="font-size:.8rem">${TE('Sample bands are estimates written for practice, not official marks.', 'Band contoh adalah perkiraan untuk latihan, bukan nilai resmi.')}</p></div></div>`;
    $$('[data-sm]', el).forEach(b => b.onclick = () => { sampleIdx = +b.dataset.sm; paintSamples(); });
  }
  function paintCheck() {
    const el = $('#w-check', view); const ck = W.checklist;
    const total = Object.values(crit).flat().length, done = Object.values(crit).flat().filter(i => ck[i]).length;
    el.innerHTML = `<div class="row between"><h2 style="margin:0">Self-assessment checklist</h2><span class="pill ${done === total ? 'ok' : ''}">${done}/${total}</span></div>
      <p class="muted" style="font-size:.88rem">${TE('Re-read your answer and tick what is true. Unticked items are what to improve next time.', 'Baca ulang jawabanmu dan centang yang sudah terpenuhi. Yang belum dicentang adalah hal yang perlu diperbaiki.')}</p>
      <div class="grid g2">${Object.entries(crit).map(([k, items]) => `<div><h3>${CRIT_NAMES[k]}</h3>${items.map(i => `<label class="check" style="min-height:36px;align-items:flex-start"><input type="checkbox" data-ck="${esc(i)}" ${ck[i] ? 'checked' : ''}><span>${esc(i)}</span></label>`).join('')}</div>`).join('')}</div>`;
    $$('[data-ck]', el).forEach(c => c.onchange = () => { ck[c.dataset.ck] = c.checked; save(); paintCheck(); });
  }
  paintSamples(); paintCheck();
  // timer
  const slot = $('#timer-slot');
  function paintTimer() {
    const rem = T_.limit - W.timeSec;
    slot.innerHTML = `<div class="timer ${rem <= 60 ? 'crit' : rem <= 300 ? 'warn' : ''}" role="timer"><div><div class="lbl">${rem >= 0 ? 'Remaining' : 'Overtime'}</div><div class="t">${rem >= 0 ? fmtClock(rem) : '+' + fmtClock(-rem)}</div></div>
      <button id="wt-p" aria-label="${T_.running ? 'Pause' : 'Resume'} timer">${icon(T_.running ? 'pause' : 'play')}</button><button id="wt-r" aria-label="Reset timer">${icon('reset')}</button></div>`;
    $('#wt-p').onclick = () => T_.running ? stopTimer() : startTimer();
    $('#wt-r').onclick = () => { stopTimer(); W.timeSec = 0; T_.w5 = T_.w1 = false; save(); paintTimer(); };
  }
  function startTimer() {
    T_.running = true; paintTimer(); clearInterval(T_.iv);
    T_.iv = setInterval(() => {
      if (document.hidden) return; W.timeSec++; if (W.timeSec % 15 === 0) { if (!Pomo.focusRunning()) addStudy(15); save(); }
      const rem = T_.limit - W.timeSec;
      if (!T_.w5 && rem === 300) { T_.w5 = true; toast('5 minutes left', 'warn'); paintTimer(); }
      if (!T_.w1 && rem === 60) { T_.w1 = true; toast('1 minute left', 'bad'); paintTimer(); }
      if (rem === 0) { toast("Time's up! Finish your sentence and submit.", 'bad'); paintTimer(); }
      const t = $('.t', slot); if (t) t.textContent = rem >= 0 ? fmtClock(rem) : '+' + fmtClock(-rem);
    }, 1000);
  }
  function stopTimer() { T_.running = false; clearInterval(T_.iv); if (slot.innerHTML) paintTimer(); save(); }
  $('#w-timer', view).onclick = () => { if (!T_.running) { startTimer(); ta.focus(); } };
  if (W.timeSec) paintTimer();
  return () => { clearInterval(T_.iv); W.text = ta.value; save(); };
}

// ---------- SPEAKING ----------
const SEVAL = [
  ['fluency', 'Fluency & Coherence', 'Did I keep talking without long pauses, and organise my ideas?'],
  ['vocabulary', 'Lexical Resource', 'Did I use varied, precise words and some less common phrases?'],
  ['grammar', 'Grammatical Range & Accuracy', 'Did I use correct tenses and some complex sentences?'],
  ['pronunciation', 'Pronunciation', 'Were my words clear, with natural stress and intonation?']
];
function evalForm(recId) {
  const e = S.speaking.evals[recId] || {};
  return `<div class="grid g2" style="gap:10px">${SEVAL.map(([k, n, h]) => `<label class="field" style="font-size:.85rem">${n}<span class="hint">${h}</span><select class="input" data-ev-rec="${recId}" data-k="${k}"><option value="">Rate…</option>${[1, 2, 3, 4, 5].map(v => `<option value="${v}" ${+e[k] === v ? 'selected' : ''}>${v} · ${['Needs a lot of work', 'Weak', 'OK', 'Good', 'Very good'][v - 1]}</option>`).join('')}</select></label>`).join('')}</div>
    <label class="field" style="margin-top:8px;font-size:.85rem">Notes to self<input class="input" data-ev-rec="${recId}" data-k="note" value="${esc(e.note || '')}" placeholder="e.g. used 'very' too often; past tense errors"></label>`;
}
function bindEval(root) {
  const h = (ev) => { const t = ev.target; if (!t.dataset.evRec) return; const e = S.speaking.evals[t.dataset.evRec] = S.speaking.evals[t.dataset.evRec] || {}; e[t.dataset.k] = t.dataset.k === 'note' ? t.value : +t.value; save(); toast('Self-assessment saved'); };
  root.addEventListener('change', h); return () => root.removeEventListener('change', h);
}
const spState = { tab: 'part1', topic: 0, cue: 0 };
function speakingPage(view, r) {
  setTitle('Speaking');
  if (r && r.params.tab) spState.tab = r.params.tab;
  const SP = CONTENT.speaking; const widgets = []; const urls = [];
  let prepIv = null;
  const cleanup = () => { widgets.forEach(w => w.destroy()); widgets.length = 0; urls.forEach(u => URL.revokeObjectURL(u)); urls.length = 0; clearInterval(prepIv); TTS.stop(); };
  const paint = async () => {
    cleanup();
    const tabs = [['part1', 'Part 1'], ['part2', 'Part 2'], ['part3', 'Part 3'], ['recordings', 'My recordings'], ['phrases', 'Useful phrases']];
    let body = '';
    if (spState.tab === 'part1') {
      const t = SP.part1[spState.topic];
      body = `<div class="row" style="gap:6px">${SP.part1.map((x, i) => `<button class="btn sm ${i === spState.topic ? 'primary' : ''}" data-topic="${i}">${esc(x.topic)}</button>`).join('')}</div>
        <p class="muted" style="margin-top:12px">${TE('Part 1 lasts 4-5 minutes. Give 2-3 sentence answers: answer + reason + example.', 'Part 1 berlangsung 4-5 menit. Jawab 2-3 kalimat: jawaban + alasan + contoh.')}</p>
        ${t.questions.map((q, i) => `<div class="q"><div class="qhead"><span class="qnum">${i + 1}</span><div class="qtext">${esc(q)}</div><div class="qtools"><button data-say="${esc(q)}" aria-label="Listen to the question" title="Listen">${icon('headphones')}</button></div></div><div data-recw="${i}" style="margin-top:8px"></div>
          ${t.model.q === q ? `<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:600">Model answer</summary><div class="fb neutral">${md(t.model.a)}</div><p class="muted" style="font-size:.8rem">Bold = useful vocabulary.</p></details>` : ''}</div>`).join('')}`;
    } else if (spState.tab === 'part2') {
      const c = SP.part2[spState.cue];
      body = `<div class="row" style="gap:6px">${SP.part2.map((x, i) => `<button class="btn sm ${i === spState.cue ? 'primary' : ''}" data-cue="${i}">Card ${i + 1}</button>`).join('')}</div>
        <div class="card" style="margin-top:12px;border:2px solid var(--primary);box-shadow:none"><h2>${esc(c.title)}</h2><p style="margin:0">You should say:</p><ul>${c.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
          <div class="row"><button class="btn sm" data-say="${esc(c.title + ' You should say: ' + c.bullets.join(', '))}">${icon('headphones')}Listen</button></div></div>
        <div class="card" style="margin-top:12px;box-shadow:none" id="p2-flow"><div class="row between"><h3 style="margin:0" id="p2-stage">Step 1 · Prepare (1 minute)</h3><span class="pill" id="p2-clock">1:00</span></div>
          <label class="field" style="margin-top:10px">Your notes (keywords only)<textarea class="input" id="p2-notes" style="min-height:110px;font-family:var(--font-ui)">${esc(S.speaking.notes[c.id] || '')}</textarea></label>
          <div class="row" style="margin-top:10px"><button class="btn primary" id="p2-start">${icon('timer')}Start 1-minute preparation</button><button class="btn" id="p2-skip">Skip to speaking</button></div>
          <div id="p2-rec" style="margin-top:12px"></div><div id="p2-eval" style="margin-top:12px"></div></div>
        <details class="card" style="margin-top:12px;box-shadow:none"><summary style="cursor:pointer;font-weight:700">Model answer (about 2 minutes)</summary><div style="white-space:pre-line;margin-top:8px;line-height:1.7">${md(c.model)}</div><p class="muted" style="font-size:.8rem">Bold = useful vocabulary.</p></details>`;
    } else if (spState.tab === 'part3') {
      body = `<p class="muted">${TE('Part 3 is a 4-5 minute discussion. Give longer answers: opinion, reason, example, and a contrasting idea.', 'Part 3 adalah diskusi 4-5 menit. Beri jawaban lebih panjang: opini, alasan, contoh, dan ide pembanding.')}</p>` +
        SP.part2.map((c, ci) => `<h3 style="margin-top:16px">Topic: ${esc(c.title.replace(/^Describe /, '').replace(/\.$/, ''))}</h3>` + c.part3.map((q, i) => `<div class="q"><div class="qhead"><span class="qnum">${i + 1}</span><div class="qtext">${esc(q)}</div><div class="qtools"><button data-say="${esc(q)}" aria-label="Listen" title="Listen">${icon('headphones')}</button></div></div><div data-recw3="${ci}-${i}" style="margin-top:8px"></div>
          ${c.part3model.q === q ? `<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:600">Model answer</summary><div class="fb neutral">${md(c.part3model.a)}</div></details>` : ''}</div>`).join('')).join('');
    } else if (spState.tab === 'recordings') {
      const recs = (await IDB.all('recordings')).sort((a, b) => b.at - a.at);
      const evs = recs.map(x => S.speaking.evals[x.id]).filter(e => e && SEVAL.some(([k]) => e[k]));
      const avg = k => { const v = evs.map(e => e[k]).filter(Boolean); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : '–'; };
      body = `<p class="muted">${recs.length} recording(s), stored in this browser only (not included in backups or cloud sync).</p>
        ${evs.length ? `<div class="grid g4" style="margin-bottom:12px">${SEVAL.map(([k, n]) => `<div class="card stat" style="box-shadow:none"><b>${avg(k)}/5</b><span>${n}</span></div>`).join('')}</div>` : ''}
        ${recs.map(x => { const u = URL.createObjectURL(x.blob); urls.push(u); return `<div class="card" style="margin-bottom:10px;box-shadow:none"><div class="row between"><div><span class="pill blue">${esc(x.part || '')}</span> <b>${esc(x.prompt || '')}</b><div class="muted" style="font-size:.8rem">${fmtDateTime(x.at)} · ${fmtClock(x.durationSec || 0)}</div></div><button class="btn sm ghost danger" data-delrec="${x.id}" aria-label="Delete recording">${icon('trash')}</button></div>
          <audio controls src="${u}" style="width:100%;margin:8px 0"></audio>${evalForm(x.id)}</div>`; }).join('') || `<div class="empty">No recordings yet. Record an answer in Part 1, 2 or 3.</div>`}`;
    } else {
      body = `<div class="grid g2">${SP.phrases.map(g => `<div class="card" style="box-shadow:none"><h3>${esc(g.cat)}</h3><ul class="lesson" style="padding-left:1.2rem;margin:0">${g.items.map(i => `<li>${esc(i)} <button class="btn sm ghost" style="min-height:28px;padding:0 6px" data-say="${esc(i)}" aria-label="Listen">${icon('headphones', 'width="14" height="14"')}</button></li>`).join('')}</ul></div>`).join('')}</div>`;
    }
    view.innerHTML = `<div class="stack" style="max-width:920px;margin:0 auto"><a href="#/module/speaking" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Speaking module</a>
      <h1>Speaking practice</h1>
      ${!Rec.supported() ? `<div class="notice warn">${TE('Recording is not supported in this browser. You can still practise with the questions and model answers.', 'Browser ini tidak mendukung perekaman. Kamu tetap bisa berlatih dengan soal dan contoh jawaban.')}</div>` : ''}
      <div class="seg" role="tablist" style="flex-wrap:wrap">${tabs.map(([k, l]) => `<button data-tab="${k}" aria-pressed="${spState.tab === k}">${l}</button>`).join('')}</div><div id="sp-body">${body}</div></div>`;
    $$('[data-tab]', view).forEach(b => b.onclick = () => { spState.tab = b.dataset.tab; paint(); });
    $$('[data-topic]', view).forEach(b => b.onclick = () => { spState.topic = +b.dataset.topic; paint(); });
    $$('[data-cue]', view).forEach(b => b.onclick = () => { spState.cue = +b.dataset.cue; paint(); });
    $$('[data-say]', view).forEach(b => b.onclick = () => { if (!TTS.ok) { toast('Text-to-speech is not supported in this browser', 'bad'); return; } TTS.stop(); TTS.speak(b.dataset.say, { rate: 0.95 }); });
    if (spState.tab === 'part1') { const t = SP.part1[spState.topic]; $$('[data-recw]', view).forEach(el => widgets.push(RecorderWidget(el, { meta: { part: 'Part 1', prompt: t.questions[+el.dataset.recw] }, maxSec: 60 }))); }
    if (spState.tab === 'part3') $$('[data-recw3]', view).forEach(el => { const [ci, i] = el.dataset.recw3.split('-').map(Number); widgets.push(RecorderWidget(el, { meta: { part: 'Part 3', prompt: SP.part2[ci].part3[i] }, maxSec: 120 })); });
    if (spState.tab === 'part2') {
      const c = SP.part2[spState.cue];
      const notes = $('#p2-notes', view); notes.oninput = debounce(() => { S.speaking.notes[c.id] = notes.value; save(); }, 400);
      const rw = RecorderWidget($('#p2-rec', view), { meta: { part: 'Part 2', prompt: c.title }, maxSec: 120, onSaved: (rec) => { $('#p2-stage', view).textContent = 'Step 3 · Listen and assess yourself'; $('#p2-clock', view).textContent = 'Done'; $('#p2-eval', view).innerHTML = `<h3>How did it go?</h3>${evalForm(rec.id)}`; } });
      widgets.push(rw);
      const speak = () => { clearInterval(prepIv); $('#p2-stage', view).textContent = 'Step 2 · Speak (up to 2 minutes)'; $('#p2-clock', view).textContent = 'Recording'; $('#p2-start', view).disabled = true; $('#p2-skip', view).disabled = true; if (Rec.supported()) rw.start(); else toast('Recording not supported. Speak aloud and time yourself.', 'warn'); };
      $('#p2-start', view).onclick = () => {
        let left = 60; $('#p2-start', view).disabled = true; notes.focus();
        prepIv = setInterval(() => { left--; const ck = $('#p2-clock', view); if (ck) ck.textContent = fmtClock(left); if (left === 10) toast('10 seconds left to prepare', 'warn'); if (left <= 0) { toast('Start speaking now!', 'ok'); speak(); } }, 1000);
      };
      $('#p2-skip', view).onclick = speak;
    }
    $$('[data-delrec]', view).forEach(b => b.onclick = async () => { if (!(await confirmBox('Delete this recording?', 'It cannot be recovered.', 'Delete', true))) return; await IDB.del('recordings', b.dataset.delrec); delete S.speaking.evals[b.dataset.delrec]; save(); paint(); });
  };
  const unbind = bindEval(view);
  paint();
  return () => { cleanup(); unbind(); };
}

// ---------- VOCABULARY (spaced repetition) ----------
function allCards() { return [...CONTENT.vocab.decks.flatMap(d => d.words.map(w => ({ ...w, deck: d.id, deckName: d.name }))), ...(S.vocab.my || []).map(w => ({ ...w, deck: 'my', deckName: 'My Word List' }))]; }
const NEW_PER_DAY = 10;
function newLeftToday() { const n = S.vocab.newDay && S.vocab.newDay.d === dayKey() ? S.vocab.newDay.n : 0; return Math.max(0, NEW_PER_DAY - n); }
function cardCounts(deck) {
  const now = Date.now(); const cs = allCards().filter(c => !deck || c.deck === deck);
  let due = 0, fresh = 0, learned = 0;
  cs.forEach(c => { const s = S.vocab.cards[c.id]; if (!s) fresh++; else { if (s.due <= now) due++; if (s.interval >= 21) learned++; } });
  return { total: cs.length, due, fresh, learned };
}
function dueToday() { const c = cardCounts(); return c.due + Math.min(c.fresh, newLeftToday()); }
function srsNext(st, grade) {
  const now = Date.now(); const c = st ? { ...st } : { ease: 2.5, interval: 0, reps: 0, lapses: 0 };
  if (grade === 0) { c.reps = 0; c.lapses++; c.ease = Math.max(1.3, c.ease - 0.2); c.interval = 0; c.due = now + 60000; }
  else if (grade === 1) { if (c.reps === 0) { c.interval = 0; c.due = now + 10 * 60000; } else { c.interval = Math.max(1, Math.round(c.interval * 1.2)); c.due = now + c.interval * DAY; c.reps++; } c.ease = Math.max(1.3, c.ease - 0.15); }
  else if (grade === 2) { c.interval = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(Math.max(1, c.interval) * c.ease); c.reps++; c.due = now + c.interval * DAY; }
  else { c.interval = c.reps === 0 ? 4 : Math.round(Math.max(1, c.interval) * c.ease * 1.3); c.ease += 0.15; c.reps++; c.due = now + c.interval * DAY; }
  c.last = now; return c;
}
function fmtIvl(c) { const ms = c.due - Date.now(); if (ms < 3600000) return Math.max(1, Math.round(ms / 60000)) + 'm'; if (ms < DAY) return Math.round(ms / 3600000) + 'h'; const d = Math.round(ms / DAY); return d < 30 ? d + 'd' : Math.round(d / 30) + 'mo'; }
const vState = { tab: 'decks', session: null, q: '' };
function vocabPage(view, r) {
  setTitle('Vocabulary');
  if (r && r.params.tab) vState.tab = r.params.tab;
  if (r && r.params.deck && !vState.session) { startSession(r.params.deck); }
  function startSession(deck) {
    const now = Date.now(); const cs = allCards().filter(c => !deck || deck === 'all' || c.deck === deck);
    const due = cs.filter(c => S.vocab.cards[c.id] && S.vocab.cards[c.id].due <= now).sort((a, b) => S.vocab.cards[a.id].due - S.vocab.cards[b.id].due);
    const fresh = cs.filter(c => !S.vocab.cards[c.id]).slice(0, newLeftToday());
    vState.session = { deck, queue: [...due, ...fresh].map(c => c.id), flipped: false, done: 0, again: 0 };
    vState.tab = 'study';
  }
  const paint = () => {
    const counts = cardCounts(); let body = '';
    if (vState.tab === 'study' && vState.session) {
      const s = vState.session; const id = s.queue[0]; const card = allCards().find(c => c.id === id);
      if (!card) {
        body = `<div class="card empty"><h2>🎉 Session complete</h2><p>${s.done} card(s) reviewed${s.again ? `, ${s.again} marked Again` : ''}. ${dueToday() ? `${dueToday()} more available today.` : 'Come back tomorrow for your next reviews.'}</p><div class="row" style="justify-content:center"><button class="btn primary" data-back>Back to decks</button></div></div>`;
      } else {
        const st = S.vocab.cards[id];
        const ex = esc(card.example || '').replace(new RegExp('(' + esc(card.word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i'), '<b>$1</b>');
        body = `<div class="row between"><button class="btn ghost sm" data-back>${icon('back')}End session</button><span class="muted">${s.queue.length} left · ${s.done} done</span></div>
          <div class="card" style="text-align:center;padding:28px 20px;margin-top:10px">
            <div class="row" style="justify-content:center;gap:6px"><span class="pill">${esc(card.deckName)}</span>${!st ? '<span class="pill blue">New</span>' : ''}</div>
            <h1 style="font-size:2rem;margin:16px 0 4px">${esc(card.word)}</h1><div class="muted">${esc(card.pos || '')}</div>
            <button class="btn sm ghost" data-say="${esc(card.word)}" style="margin-top:6px">${icon('headphones')}Pronounce</button>
            ${s.flipped ? `<hr class="sep"><div style="text-align:left" class="lesson">
              <p style="font-size:1.15rem"><b>${esc(card.meaning || '')}</b></p>${card.def ? `<p class="muted">${esc(card.def)}</p>` : ''}
              ${card.example ? `<blockquote style="font-family:var(--font-read);margin:8px 0;padding:8px 12px;border-left:3px solid var(--primary);background:var(--surface-2);border-radius:8px">${ex} <button class="btn sm ghost" style="min-height:28px" data-say="${esc(card.example)}" aria-label="Listen to the example">${icon('headphones', 'width="14" height="14"')}</button></blockquote>` : ''}
              ${card.colloc ? `<p><b>Collocations:</b> ${esc(card.colloc)}</p>` : ''}${card.para ? `<p><b>Paraphrase:</b> ${esc(card.para)}</p>` : ''}</div>
              <div class="grid g4" style="margin-top:12px">${[['Again', 0, 'danger'], ['Hard', 1, ''], ['Good', 2, 'primary'], ['Easy', 3, '']].map(([l, g, cls]) => `<button class="btn ${cls}" data-grade="${g}" aria-keyshortcuts="${g + 1}"><span>${l}<br><small style="font-weight:500;opacity:.8">${fmtIvl(srsNext(st, g))}</small></span></button>`).join('')}</div>
              <p class="muted" style="font-size:.78rem;margin-top:8px">Keyboard: 1 Again · 2 Hard · 3 Good · 4 Easy</p>` :
            `<div style="margin-top:20px"><button class="btn primary" data-flip>Show answer</button><p class="muted" style="font-size:.78rem;margin-top:8px">Try to recall the meaning first. Press Space.</p></div>`}
          </div>`;
      }
    } else if (vState.tab === 'my') {
      body = `<div class="card"><h2>Add a word</h2><div class="grid g2"><label class="field">Word / phrase<input class="input" id="mw-word"></label><label class="field">Meaning (Indonesia)<input class="input" id="mw-mean"></label>
        <label class="field">Example sentence<input class="input" id="mw-ex"></label><label class="field">Collocations / notes<input class="input" id="mw-col"></label></div>
        <div class="row" style="margin-top:10px"><button class="btn primary" id="mw-add">${icon('plus')}Add to My Word List</button></div></div>
        ${(S.vocab.my || []).length ? S.vocab.my.slice().reverse().map(w => `<div class="card" style="margin-top:10px;box-shadow:none"><div class="row between"><div><b>${esc(w.word)}</b> · ${esc(w.meaning || '')}<div class="muted" style="font-size:.85rem">${esc(w.example || '')}${w.colloc ? ' · ' + esc(w.colloc) : ''}</div></div><div class="row" style="gap:4px"><button class="btn icon sm ghost" data-say="${esc(w.word)}" aria-label="Pronounce">${icon('headphones')}</button><button class="btn icon sm ghost" data-mwdel="${w.id}" aria-label="Delete">${icon('trash')}</button></div></div></div>`).join('') : `<div class="card empty" style="margin-top:10px">No words yet. Words you add here join your flashcard reviews.</div>`}`;
    } else if (vState.tab === 'browse') {
      const q = vState.q.toLowerCase(); const list = allCards().filter(c => !q || (c.word + ' ' + c.meaning + ' ' + (c.colloc || '')).toLowerCase().includes(q));
      body = `<input class="input" id="vb-q" placeholder="Search words, meanings, collocations…" value="${esc(vState.q)}" aria-label="Search vocabulary">
        <div style="margin-top:10px">${list.map(c => { const st = S.vocab.cards[c.id]; return `<div class="row between" style="padding:10px 4px;border-bottom:1px dashed var(--border)"><div style="min-width:0;flex:1"><b>${esc(c.word)}</b> <span class="muted">${esc(c.pos || '')}</span> · ${esc(c.meaning || '')}<div class="muted" style="font-size:.82rem">${esc(c.colloc || '')}</div></div><span class="pill ${st ? (st.interval >= 21 ? 'ok' : 'blue') : ''}">${st ? (st.interval >= 21 ? 'Learned' : 'Learning') : 'New'}</span><button class="btn icon sm ghost" data-say="${esc(c.word)}" aria-label="Pronounce">${icon('headphones')}</button></div>`; }).join('') || '<p class="muted">No matches.</p>'}</div>`;
    } else {
      const decks = [...CONTENT.vocab.decks.map(d => ({ id: d.id, name: d.name })), { id: 'my', name: 'My Word List' }];
      body = `<div class="grid g4" style="margin-bottom:14px"><div class="card stat"><b>${dueToday()}</b><span>Cards to study today</span></div><div class="card stat"><b>${counts.due}</b><span>Reviews due</span></div><div class="card stat"><b>${counts.fresh}</b><span>New cards (max ${NEW_PER_DAY}/day)</span></div><div class="card stat"><b>${counts.learned}</b><span>Learned (21+ days)</span></div></div>
        <div class="row" style="margin-bottom:14px"><button class="btn primary" data-study="all" ${dueToday() ? '' : 'disabled'}>${icon('play')}Study all due (${dueToday()})</button></div>
        <div class="grid g3">${decks.map(d => { const c = cardCounts(d.id); const n = c.due + Math.min(c.fresh, newLeftToday()); return `<div class="card"><h3>${esc(d.name)}</h3><p class="muted" style="font-size:.85rem">${c.total} words · ${c.due} due · ${c.fresh} new · ${c.learned} learned</p><div class="bar"><i style="width:${pct(c.total - c.fresh, c.total)}%"></i></div><div class="row" style="margin-top:10px"><button class="btn sm primary" data-study="${d.id}" ${n ? '' : 'disabled'}>Study (${n})</button>${d.id === 'my' ? `<button class="btn sm" data-gotab="my">Manage</button>` : ''}</div></div>`; }).join('')}</div>`;
    }
    view.innerHTML = `<div class="stack" style="max-width:920px;margin:0 auto"><a href="#/module/vocabulary" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Vocabulary module</a><h1>Flashcards</h1>
      ${vState.tab !== 'study' ? `<div class="seg" role="tablist">${[['decks', 'Decks'], ['my', 'My Word List'], ['browse', 'Browse all']].map(([k, l]) => `<button data-vtab="${k}" aria-pressed="${vState.tab === k}">${l}</button>`).join('')}</div>` : ''}<div>${body}</div></div>`;
    $$('[data-vtab]', view).forEach(b => b.onclick = () => { vState.tab = b.dataset.vtab; paint(); });
    $$('[data-gotab]', view).forEach(b => b.onclick = () => { vState.tab = b.dataset.gotab; paint(); });
    $$('[data-study]', view).forEach(b => b.onclick = () => { startSession(b.dataset.study); paint(); });
    $$('[data-back]', view).forEach(b => b.onclick = () => { vState.session = null; vState.tab = 'decks'; if (location.hash.includes('deck=')) history.replaceState(null, '', '#/vocab'); paint(); });
    $$('[data-say]', view).forEach(b => b.onclick = () => { if (!TTS.ok) { toast('Text-to-speech is not supported in this browser', 'bad'); return; } TTS.stop(); TTS.speak(b.dataset.say, { rate: 0.9 }); });
    const fl = $('[data-flip]', view); if (fl) fl.onclick = flip;
    $$('[data-grade]', view).forEach(b => b.onclick = () => grade(+b.dataset.grade));
    const vq = $('#vb-q', view); if (vq) { vq.oninput = debounce(() => { vState.q = vq.value; paint(); const n = $('#vb-q', view); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 200); }
    const add = $('#mw-add', view); if (add) add.onclick = () => { const w = $('#mw-word', view).value.trim(); if (!w) { toast('Enter a word first'); return; } S.vocab.my = S.vocab.my || []; S.vocab.my.push({ id: uid('my'), word: w, meaning: $('#mw-mean', view).value.trim(), example: $('#mw-ex', view).value.trim(), colloc: $('#mw-col', view).value.trim(), pos: '' }); save(); toast('Added', 'ok'); paint(); };
    $$('[data-mwdel]', view).forEach(b => b.onclick = async () => { if (!(await confirmBox('Delete this word?', '', 'Delete', true))) return; S.vocab.my = S.vocab.my.filter(x => x.id !== b.dataset.mwdel); delete S.vocab.cards[b.dataset.mwdel]; save(); paint(); });
  };
  function flip() { if (vState.session) { vState.session.flipped = true; paint(); } }
  function grade(g) {
    const s = vState.session; if (!s || !s.flipped) return; const id = s.queue.shift();
    const wasNew = !S.vocab.cards[id];
    S.vocab.cards[id] = srsNext(S.vocab.cards[id], g);
    if (wasNew) { const nd = S.vocab.newDay && S.vocab.newDay.d === dayKey() ? S.vocab.newDay : { d: dayKey(), n: 0 }; nd.n++; S.vocab.newDay = nd; }
    if (g <= 1 && S.vocab.cards[id].due - Date.now() < 3600000) { s.queue.splice(Math.min(s.queue.length, 3), 0, id); }
    s.done++; if (g === 0) s.again++; s.flipped = false;
    const lg = logDay(); lg.cards = (lg.cards || 0) + 1; addStudy(8); save(); paint();
  }
  const onKey = (e) => { if (vState.tab !== 'study' || !vState.session || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; if (e.code === 'Space' && !vState.session.flipped) { e.preventDefault(); flip(); } else if (['1', '2', '3', '4'].includes(e.key)) grade(+e.key - 1); };
  document.addEventListener('keydown', onKey);
  paint();
  return () => { document.removeEventListener('keydown', onKey); TTS.stop(); };
}
