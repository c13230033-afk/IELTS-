/* ===================== RESULTS, MODULES, CHAPTERS, REVIEW, PROGRESS, RESOURCES, SETTINGS ===================== */
function barColor(p) { return p >= 70 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)'; }
function hbar(label, c, t, extra = '') { const p = pct(c, t); return `<div class="hbar"><span>${label}</span><div class="track" role="img" aria-label="${p}%"><i style="width:${Math.max(2, p)}%;background:${barColor(p)}"></i></div><span class="val">${c}/${t}${extra}</span></div>`; }

// ---------- RESULTS ----------
function resultsPage(view, r) {
  const att = S.attempts.find(a => a.id === r.args[0]);
  if (!att) { view.innerHTML = `<div class="card empty"><h2>Result not found</h2><a class="btn" href="#/progress">Progress</a></div>`; return; }
  setTitle('Results: ' + att.title);
  const set = getSet(att.setId);
  const qById = {}; if (set) set.questions.forEach(q => qById[q.id] = q);
  const p = pct(att.score, att.total);
  const band = estimateBand(att.score, att.total, att.skill, att.testType);
  const byType = {}; att.items.forEach(it => { byType[it.type] = byType[it.type] || { c: 0, t: 0 }; byType[it.type].t++; if (it.correct) byType[it.type].c++; });
  const wrong = att.items.filter(i => !i.correct);
  // --- patterns ---
  const patterns = [];
  const trapCount = {}; wrong.forEach(i => { if (i.trap) trapCount[i.trap] = (trapCount[i.trap] || 0) + 1; });
  let ngF = 0, fNg = 0, assume = 0;
  wrong.forEach(i => { const q = qById[i.qid]; if (!q || !['true_false_not_given', 'yes_no_not_given'].includes(q.type) || !i.answer) return;
    const neg = q.type === 'true_false_not_given' ? 'False' : 'No', pos = q.type === 'true_false_not_given' ? 'True' : 'Yes';
    if (q.correct === 'Not Given' && i.answer === neg) ngF++; else if (q.correct === neg && i.answer === 'Not Given') fNg++; else if (q.correct === 'Not Given' && i.answer === pos) assume++; });
  if (ngF) patterns.push(TE(`You chose False/No when the answer was Not Given (${ngF}×). The passage was silent, not contradicting.`, `Kamu memilih False/No padahal jawabannya Not Given (${ngF}×). Teks tidak membantah, hanya tidak menyebutkan.`));
  if (fNg) patterns.push(TE(`You chose Not Given when the passage actually contradicted the statement (${fNg}×). Look harder for opposite meanings.`, `Kamu memilih Not Given padahal teks membantah pernyataan (${fNg}×). Cari makna yang berlawanan dengan lebih teliti.`));
  if (assume) patterns.push(TE(`You chose True/Yes for information that was not in the passage (${assume}×). Avoid using your own knowledge or logic.`, `Kamu memilih True/Yes untuk informasi yang tidak ada di teks (${assume}×). Jangan pakai pengetahuan atau logika sendiri.`));
  const wl = wrong.filter(i => i.issue === 'word_limit').length, sp = wrong.filter(i => i.issue === 'spelling').length;
  if (wl) patterns.push(TE(`${wl} answer(s) went over the word limit.`, `${wl} jawaban melebihi batas kata.`)); if (wl) trapCount['Word limit'] = (trapCount['Word limit'] || 0) + wl;
  if (sp) patterns.push(TE(`${sp} answer(s) were very close but misspelled.`, `${sp} jawaban hampir benar tetapi salah ejaan.`)); if (sp) trapCount['Spelling'] = (trapCount['Spelling'] || 0) + sp;
  const skipped = att.items.filter(i => i.skipped).length;
  const over = att.limitSec && att.durationSec > att.limitSec;
  if (over || skipped) patterns.push(TE(`${over ? `You went ${fmtDur(att.durationSec - att.limitSec)} over the time limit. ` : ''}${skipped ? `${skipped} question(s) were left unanswered.` : ''}`, `${over ? `Kamu melewati batas waktu ${fmtDur(att.durationSec - att.limitSec)}. ` : ''}${skipped ? `${skipped} soal tidak dijawab.` : ''}`));
  if (over || skipped) trapCount['Time'] = (trapCount['Time'] || 0) + 1;
  const timed = att.items.filter(i => i.timeSec > 0); const avg = timed.length ? timed.reduce((s, i) => s + i.timeSec, 0) / timed.length : 0;
  const slow = att.items.filter(i => i.timeSec > Math.max(90, avg * 2));
  if (slow.length) patterns.push(TE(`Questions ${slow.map(i => i.num).join(', ')} took much longer than the others (avg ${Math.round(avg)}s per question).`, `Soal ${slow.map(i => i.num).join(', ')} memakan waktu jauh lebih lama (rata-rata ${Math.round(avg)} detik per soal).`));
  const topTraps = Object.entries(trapCount).sort((a, b) => b[1] - a[1]);
  // --- comparison ---
  const prevSame = S.attempts.filter(a => a.setId === att.setId && a.id !== att.id && a.finishedAt < att.finishedAt && !a.partial).pop();
  const prevSkill = S.attempts.filter(a => a.skill === att.skill && a.id !== att.id && a.finishedAt < att.finishedAt && !a.partial).pop();
  const cmp = (a, lbl) => { if (!a) return ''; const d = p - pct(a.score, a.total); return `<li>${lbl}: ${pct(a.score, a.total)}% → ${p}% <b style="color:${d > 0 ? 'var(--ok)' : d < 0 ? 'var(--bad)' : 'inherit'}">${d > 0 ? '▲ +' + d : d < 0 ? '▼ ' + d : '= 0'}%</b></li>`; };
  // --- suggestions ---
  const sugg = [];
  Object.entries(byType).forEach(([t, v]) => {
    if (pct(v.c, v.t) >= 60) return;
    const chId = att.skill === 'listening' ? 'listening-ch2' : (QTYPES[t] || {}).chapter, ch = CONTENT.chapters.find(c => c.id === chId);
    if (ch) sugg.push({ html: TE(`Review chapter: <b>${esc(ch.title)}</b> (${typeLabel(t)} ${pct(v.c, v.t)}%)`, `Ulangi chapter ${esc(ch.title)}`), href: ch.status === 'available' ? '#/chapter/' + ch.id : '#/module/' + ch.module, btn: ch.status === 'available' ? 'Open chapter' : 'Coming soon' });
    const s = setsWithType(t, att.setId, att.skill)[0];
    if (s) sugg.push({ html: TE(`More ${typeLabel(t)} practice: <b>${esc(s.title)}</b>`, `Latihan ${typeLabel(t)} lanjutan`), href: '#/start/' + encodeURIComponent(s.set_id), btn: 'Practice' });
  });
  const tips = topTraps.slice(0, 3).map(([t]) => TRAP_TIPS[t] ? `<li><b>${esc(t)}:</b> ${T(TRAP_TIPS[t])}</li>` : '').join('');
  const target = p < 60 ? TE('Next session: redo the wrong questions, then repeat this set in Practice mode. Aim for 70%.', 'Sesi berikutnya: kerjakan ulang soal yang salah, lalu ulangi set ini di mode Latihan. Target 70%.')
    : p < 85 ? TE(`Next session: try a new set in Exam mode within ${Math.round((att.limitSec || 1200) / 60)} minutes. Aim for ${Math.min(100, p + 10)}%.`, `Sesi berikutnya: coba set baru di mode Ujian dalam ${Math.round((att.limitSec || 1200) / 60)} menit. Target ${Math.min(100, p + 10)}%.`)
    : TE('Next session: try a Hard set in Exam mode, or reduce the time limit by 3 minutes.', 'Sesi berikutnya: coba set Hard di mode Ujian, atau kurangi batas waktu 3 menit.');
  const nextSet = (() => { const w = Object.entries(byType).sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t)[0]; const cands = w ? setsWithType(w[0], att.setId, att.skill) : []; const s = cands.find(x => setStatus(x.set_id) !== 'done') || cands[0] || allSetsRaw().find(x => x.set_id !== att.setId && (x.skill || 'reading') === att.skill); return s; })();
  const wrongIds = wrong.map(i => i.qid);

  view.innerHTML = `<div class="stack" style="gap:16px;max-width:1000px;margin:0 auto">
    <div class="row between"><a href="#/library" class="btn ghost sm">${icon('back')}Library</a><span class="muted" style="font-size:.85rem">${fmtDateTime(att.finishedAt)} · ${att.mode === 'exam' ? 'Exam mode' : 'Practice mode'}${att.partial ? ' · retry of wrong answers' : ''}</span></div>
    ${fullMockBanner(att)}<section class="card"><h1>${esc(att.title)}</h1>
      <div class="score-hero">
        <div class="ring" style="--p:${p};--size:130px" role="img" aria-label="Score ${p}%"><div>${p}%<small>${att.score}/${att.total} correct</small></div></div>
        <div class="grid g3" style="flex:1;min-width:240px">
          <div class="stat"><b>${band ? band.band.toFixed(1) : '–'}</b><span>Estimated band<br><small>(estimate, scaled to 40 questions)</small></span></div>
          <div class="stat"><b>${fmtClock(att.durationSec)}</b><span>Time used<br><small>target ${fmtClock(att.limitSec || 0)} ${over ? '<span style="color:var(--bad)">· over</span>' : '<span style="color:var(--ok)">· within</span>'}</small></span></div>
          <div class="stat"><b>${att.total - att.score}</b><span>Wrong / skipped<br><small>${skipped} skipped</small></span></div>
        </div>
      </div>
      ${att.mode === 'practice' ? `<p class="muted" style="font-size:.8rem;margin-top:10px">Score uses your first answer to each question.</p>` : ''}
      <div class="row" style="margin-top:14px">
        ${set ? `<a class="btn" href="#/practice/${encodeURIComponent(att.setId)}?review=${att.id}">${icon('review')}Review Wrong Answers</a>` : ''}
        ${set && wrongIds.length ? `<a class="btn" href="#/practice/${encodeURIComponent(att.setId)}?only=${wrongIds.join(',')}&mode=practice">${icon('reset')}Retry Wrong Only</a>` : ''}
        ${nextSet ? `<a class="btn primary" href="#/start/${encodeURIComponent(nextSet.set_id)}">${icon('next')}Next Recommended Set</a>` : ''}
        <button class="btn" id="save-note">${icon('note')}Save to Notes</button>
      </div>
    </section>
    <div class="grid g2">
      <section class="card"><h2>Score by question type</h2>${Object.entries(byType).map(([t, v]) => hbar(esc(typeLabel(t)), v.c, v.t)).join('')}</section>
      <section class="card"><h2>Question by question</h2><div class="qnav">${att.items.map(i => `<a class="btn sm" style="min-width:44px;padding:0;${i.correct ? 'background:var(--ok-bg);border-color:var(--ok);color:var(--ok)' : 'background:var(--bad-bg);border-color:var(--bad);color:var(--bad)'}" href="${set ? `#/practice/${encodeURIComponent(att.setId)}?review=${att.id}&focus=all` : '#'}" title="Q${i.num}: ${i.correct ? 'correct' : 'wrong'} · ${i.timeSec}s" aria-label="Question ${i.num} ${i.correct ? 'correct' : 'wrong'}">${i.num}${i.correct ? '✓' : '✗'}</a>`).join('')}</div>
        ${slow.length ? `<p class="muted" style="font-size:.85rem;margin-top:10px">⏱ Slow: ${slow.map(i => `Q${i.num} (${i.timeSec}s)`).join(', ')}</p>` : ''}</section>
    </div>
    <section class="card"><h2>Weakness analysis</h2>
      ${patterns.length ? `<h3>Mistake patterns</h3><ul class="analysis">${patterns.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p>${TE('No clear mistake pattern. Great work!', 'Tidak ada pola kesalahan yang jelas. Bagus!')}</p>`}
      ${topTraps.length ? `<h3>Traps that caught you most</h3><div class="row">${topTraps.map(([t, n]) => `<span class="pill bad">${esc(t)} × ${n}</span>`).join('')}</div>` : ''}
      ${prevSame || prevSkill ? `<h3 style="margin-top:12px">Compared with before</h3><ul class="analysis">${cmp(prevSame, 'This set, last time')}${prevSkill && prevSkill !== prevSame ? cmp(prevSkill, 'Your previous ' + att.skill + ' set') : ''}</ul>` : ''}
    </section>
    <section class="card"><h2>What to do next</h2>
      ${sugg.map(s => `<div class="rec"><div>${s.html}</div><a class="btn sm primary" href="${esc(s.href)}">${esc(s.btn)}</a></div>`).join('')}
      ${tips ? `<h3 style="margin-top:12px">Strategies for your mistakes</h3><ul class="analysis">${tips}</ul>` : ''}
      <div class="tipbox"><b>Target:</b> ${target}</div>
    </section></div>`;
  $('#save-note', view).onclick = () => {
    const txt = `${att.title} (${fmtDateTime(att.finishedAt)})\nScore ${att.score}/${att.total} (${p}%), est. band ${band ? band.band : '-'}\nBy type: ${Object.entries(byType).map(([t, v]) => typeLabel(t) + ' ' + v.c + '/' + v.t).join(', ')}\nTraps: ${topTraps.map(([t, n]) => t + ' x' + n).join(', ') || '-'}\nSlow: ${slow.map(i => 'Q' + i.num).join(', ') || '-'}`;
    S.notes.saved.unshift({ id: uid('n'), at: Date.now(), title: 'Report: ' + att.title, text: txt }); save(); toast('Saved to Notes (see Progress page)', 'ok');
  };
}

// ---------- MODULES & CHAPTERS ----------
const SECS = [['objectives', 'Objectives'], ['content', 'Lesson'], ['strategy', 'Strategy & Tips'], ['examples', 'Worked Examples'], ['mistakes', 'Common Mistakes'], ['practice', 'Practice'], ['summary', 'Summary'], ['quiz', 'Chapter Quiz']];
function chState(id) { return S.chapters[id] || { status: 'new', seen: [], sec: 0, quiz: { answers: {} } }; }
function chapterUnlocked(ch) {
  if (ch.status !== 'available') return false;
  if (S.settings.unlockAll) return true;
  const prev = CONTENT.chapters.filter(c => c.module === ch.module && c.status === 'available' && c.num < ch.num);
  return prev.every(c => chState(c.id).status === 'done');
}
function learnPage(view) {
  setTitle('Modules');
  view.innerHTML = `<h1>Modules</h1><p class="muted">${TE('Each skill has chapters in order. Finish a chapter (quiz) to unlock the next.', 'Setiap skill punya chapter berurutan. Selesaikan chapter (kuis) untuk membuka chapter berikutnya.')}</p>
    <div class="grid g3">${CONTENT.modules.map(m => { const chs = CONTENT.chapters.filter(c => c.module === m.id); const av = chs.filter(c => c.status === 'available'); const done = av.filter(c => chState(c.id).status === 'done').length;
      return `<a class="card module-card" href="#/module/${m.id}"><div class="row between"><span style="color:var(--primary)">${icon(m.icon, 'width="28" height="28"')}</span>${av.length ? `<span class="pill blue">${av.length} ready</span>` : '<span class="pill">Coming soon</span>'}</div><h2>${m.name}</h2><div class="muted" style="font-size:.9rem">${T(m.desc)}</div><div class="bar" style="margin-top:6px"><i style="width:${pct(done, chs.length)}%"></i></div><small class="muted">${done}/${chs.length} chapters completed</small></a>`; }).join('')}</div>`;
}
const MODULE_TOOLS = {
  reading: [['#/library?skill=reading', 'Reading sets', 'library']],
  listening: [['#/library?skill=listening', 'Listening sets', 'headphones'], ['#/dictation', 'Dictation', 'pen']],
  writing: [['#/writing', 'Writing tasks', 'pen']],
  speaking: [['#/speaking', 'Speaking practice', 'mic'], ['#/speaking?tab=recordings', 'My recordings', 'play']],
  vocabulary: [['#/vocab', 'Flashcards', 'cards'], ['#/vocab?tab=my', 'My Word List', 'plus']],
  grammar: [['#/grammar', 'Grammar exercises', 'spark']]
};
function modulePage(view, r) {
  const m = CONTENT.modules.find(x => x.id === r.args[0]); if (!m) return learnPage(view);
  setTitle(m.name);
  const chs = CONTENT.chapters.filter(c => c.module === m.id);
  view.innerHTML = `<div class="stack" style="max-width:860px;margin:0 auto">
    <a href="#/learn" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Modules</a>
    <h1>${m.name}</h1><p class="muted">${T(m.desc)}</p>
    ${MODULE_TOOLS[m.id] ? `<div class="row">${MODULE_TOOLS[m.id].map(([h, l, ic], i) => `<a class="btn ${i === 0 ? 'primary' : ''}" href="${h}">${icon(ic)}${l}</a>`).join('')}</div>` : ''}
    ${chs.map(c => { const st = chState(c.id), un = chapterUnlocked(c), soon = c.status !== 'available';
      const tag = soon ? '<span class="pill">Coming soon</span>' : st.status === 'done' ? '<span class="pill ok">✓ Done</span>' : !un ? `<span class="pill">${icon('lock', 'width="12" height="12"')} Locked</span>` : st.status === 'in_progress' ? '<span class="pill blue">In progress</span>' : '<span class="pill blue">Start</span>';
      const inner = `<span class="num">${st.status === 'done' ? '✓' : c.num}</span><span class="body"><b>Ch.${c.num} ${esc(c.title)}</b>${!soon ? `<div class="bar" style="margin-top:6px;max-width:260px"><i style="width:${pct((st.seen || []).length, SECS.length)}%"></i></div>` : ''}</span>${tag}`;
      return soon || !un ? `<div class="chap ${soon ? 'soon' : 'locked'}" aria-disabled="true" title="${soon ? 'Coming soon' : 'Finish the previous chapter first (or unlock all in Settings)'}">${inner}</div>` : `<a class="chap ${st.status === 'done' ? 'done' : ''}" href="#/chapter/${c.id}">${inner}</a>`; }).join('')}
    ${m.id === 'reading' && !S.settings.unlockAll ? `<p class="muted" style="font-size:.85rem">Chapters marked "Coming soon" are skipped when unlocking. <a href="#/settings">Unlock all chapters</a></p>` : ''}</div>`;
}
function renderBlocks(blocks) {
  return (blocks || []).map(b => {
    if (b.t === 'p') return `<p>${T(b)}</p>`;
    if (b.t === 'h') return `<h3>${T(b)}</h3>`;
    if (b.t === 'ul' || b.t === 'ol') return `<${b.t}>${b.items.map(i => `<li>${T(i)}</li>`).join('')}</${b.t}>`;
    if (b.t === 'tip') return `<div class="tipbox">💡 ${T(b)}</div>`;
    if (b.t === 'table') return `<div style="overflow-x:auto"><table><thead><tr>${b.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(rw => `<tr>${rw.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.caption ? `<p class="muted" style="font-size:.85rem">${T(b.caption)}</p>` : ''}`;
    if (b.t === 'example') return `<div class="example"><h3>${esc(b.title)}</h3><div class="muted" style="font-size:.8rem;font-weight:600">TEXT</div><blockquote>${esc(b.text)}</blockquote><div class="muted" style="font-size:.8rem;font-weight:600">QUESTION</div><p><b>${esc(b.statement)}</b></p>
      <details><summary style="cursor:pointer;font-weight:600;min-height:32px">Show thinking steps & answer</summary><ol>${b.steps.map(s => `<li>${T(s)}</li>`).join('')}</ol><p><span class="pill ok">Answer: ${esc(b.answer)}</span></p></details></div>`;
    return '';
  }).join('');
}
function chapterPage(view, r) {
  const ch = CONTENT.chapters.find(c => c.id === r.args[0]);
  if (!ch || ch.status !== 'available') { view.innerHTML = `<div class="card empty"><h2>Coming soon</h2><p>This chapter is not available yet.</p><a class="btn" href="#/learn">Modules</a></div>`; return; }
  if (!chapterUnlocked(ch)) { view.innerHTML = `<div class="card empty"><h2>${icon('lock', 'width="22" height="22"')} Locked</h2><p>Finish the previous chapter first, or turn on "Unlock all chapters" in Settings.</p><a class="btn" href="#/module/${ch.module}">Back</a></div>`; return; }
  setTitle(ch.title);
  const st = S.chapters[ch.id] = S.chapters[ch.id] || { status: 'in_progress', seen: [], sec: 0, quiz: { answers: {} } };
  if (st.status === 'new') st.status = 'in_progress';
  st.sec = Math.min(+(r.params.s || st.sec || 0), SECS.length - 1);
  S.lastSession = { route: '#/chapter/' + ch.id, label: 'Ch.' + ch.num + ' ' + ch.title, at: Date.now(), kind: 'chapter' };
  const paint = () => {
    const i = st.sec; if (!st.seen.includes(i)) st.seen.push(i); save();
    const [key, label] = SECS[i];
    let body = '';
    if (key === 'practice' && ch.practice) {
      body = `<p>${TE('Put this chapter into practice now.', 'Langsung praktikkan materi chapter ini.')}</p><a class="btn primary" href="${esc(ch.practice.route)}">${icon('play')}${esc(ch.practice.label)}</a>` + (ch.set ? '' : '');
      if (ch.set) { const s2 = getSetRaw(ch.set); if (s2) body += `<div class="card" style="box-shadow:none;margin-top:12px"><h3>${esc(s2.title)}</h3><a class="btn" href="#/start/${encodeURIComponent(s2.set_id)}">Open set</a></div>`; }
    } else if (key === 'practice') {
      const s = getSetRaw(ch.set); const best = s ? bestScore(s.set_id) : null;
      body = s ? `<p>${TE('Practise this question type with a full passage. Use Practice mode first for instant feedback, then try Exam mode.', 'Latih tipe soal ini dengan satu passage lengkap. Gunakan mode Latihan dulu untuk feedback langsung, lalu coba mode Ujian.')}</p>
        <div class="card" style="box-shadow:none"><h3>${esc(s.title)}</h3><p class="muted">${s.questions.length} questions · ${s.time_limit_minutes} min${best != null ? ` · best ${best}%` : ''}</p>
        <div class="row"><a class="btn primary" href="#/practice/${encodeURIComponent(s.set_id)}?mode=practice&fresh=${S.inProgress[s.set_id] ? '' : '1'}">${icon('play')}${S.inProgress[s.set_id] ? 'Continue practice' : 'Practice mode'}</a><a class="btn" href="#/start/${encodeURIComponent(s.set_id)}">Exam mode / options</a></div></div>` : '<p class="muted">Practice set coming soon.</p>';
    } else if (key === 'quiz') body = quizHTML();
    else body = renderBlocks(ch.sections[key]);
    view.innerHTML = `<div class="stack" style="max-width:860px;margin:0 auto">
      <div class="row between"><a href="#/module/${ch.module}" class="btn ghost sm">${icon('back')}${esc(ch.module[0].toUpperCase() + ch.module.slice(1))}</a>${st.status === 'done' ? '<span class="pill ok">✓ Chapter completed</span>' : '<span class="pill blue">In progress</span>'}</div>
      <div><div class="muted" style="font-weight:600;font-size:.85rem">Chapter ${ch.num}</div><h1>${esc(ch.title)}</h1>
        <div class="bar" aria-label="Chapter progress"><i style="width:${pct(st.seen.length, SECS.length)}%"></i></div><small class="muted">${st.seen.length}/${SECS.length} sections viewed</small></div>
      <nav class="steps" aria-label="Chapter sections">${SECS.map(([k, l], j) => `<button data-s="${j}" class="${j === i ? 'cur' : ''} ${st.seen.includes(j) ? 'seen' : ''}" aria-current="${j === i ? 'step' : 'false'}">${j + 1}. ${l}</button>`).join('')}</nav>
      <article class="card lesson"><h2>${i + 1}. ${label}</h2>${body}</article>
      <div class="row between"><button class="btn" id="prev" ${i === 0 ? 'disabled' : ''}>${icon('back')}Previous</button>${i < SECS.length - 1 ? `<button class="btn primary" id="next">Next${icon('next')}</button>` : nextChapterBtn()}</div></div>`;
    $$('[data-s]', view).forEach(b => b.onclick = () => { st.sec = +b.dataset.s; paint(); window.scrollTo(0, 0); });
    const pv = $('#prev', view); if (pv) pv.onclick = () => { st.sec--; paint(); window.scrollTo(0, 0); };
    const nx = $('#next', view); if (nx) nx.onclick = () => { st.sec++; paint(); window.scrollTo(0, 0); };
    const qz = $('#quiz', view); if (qz) qz.onclick = onQuiz;
    const rq = $('#quiz-reset', view); if (rq) rq.onclick = () => { st.quiz = { answers: {} }; paint(); };
  };
  function nextChapterBtn() {
    const nxt = CONTENT.chapters.find(c => c.module === ch.module && c.status === 'available' && c.num > ch.num);
    return st.status === 'done' ? (nxt ? `<a class="btn primary" href="#/chapter/${nxt.id}">Next chapter: ${esc(nxt.title)}${icon('next')}</a>` : `<a class="btn primary" href="#/module/${ch.module}">Back to module</a>`) : `<span class="muted" style="font-size:.88rem">Answer all quiz questions to complete the chapter.</span>`;
  }
  function quizHTML() {
    const a = st.quiz.answers; const n = ch.quiz.length; const answered = Object.keys(a).length; const score = ch.quiz.filter((q, i) => a[i] === q.correct).length;
    return `<p class="muted">${TE('Answer every question. The chapter is completed when the quiz is finished.', 'Jawab semua soal. Chapter selesai ketika kuis selesai.')}</p><div id="quiz">${ch.quiz.map((q, i) => {
      const chosen = a[i]; const done = chosen !== undefined;
      return `<div class="q ${done ? (chosen === q.correct ? 'is-correct' : 'is-wrong') : ''}"><div class="qhead"><span class="qnum">${i + 1}</span><div class="qtext">${md(q.q)}</div></div>
        <div class="opts">${q.options.map((o, j) => { let cls = 'opt', ico = ''; if (done) { if (j === q.correct) { cls += ' correct'; ico = `<span class="ico">${icon('check', 'width="16" height="16"')}${j === chosen ? 'Correct' : 'Answer'}</span>`; } else if (j === chosen) { cls += ' wrong'; ico = `<span class="ico">${icon('x', 'width="16" height="16"')}Your answer</span>`; } else cls += ' dim'; }
          return `<button class="${cls}" data-qi="${i}" data-oi="${j}" ${done ? 'disabled' : ''}><span class="key">${String.fromCharCode(65 + j)}</span><span>${esc(o)}</span>${ico}</button>`; }).join('')}</div>
        ${done ? `<div class="fb ${chosen === q.correct ? 'ok' : 'bad'}" role="status"><h4>${chosen === q.correct ? icon('check', 'width="18" height="18"') + ' Correct' : icon('x', 'width="18" height="18"') + ' Incorrect'}</h4>${T(q.explanation)}</div>` : ''}</div>`; }).join('')}</div>
      ${answered === n ? `<div class="notice ${score / n >= 0.6 ? 'ok' : 'warn'}"><b>Quiz score: ${score}/${n} (${pct(score, n)}%)</b>. ${score / n >= 0.6 ? 'Chapter completed!' : 'Chapter completed, but consider reviewing the lesson and retrying.'} <button class="btn sm" id="quiz-reset">Retry quiz</button></div>` : `<p class="muted">${answered}/${n} answered</p>`}`;
  }
  function onQuiz(e) {
    const b = e.target.closest('[data-qi]'); if (!b) return;
    st.quiz.answers[+b.dataset.qi] = +b.dataset.oi;
    if (Object.keys(st.quiz.answers).length === ch.quiz.length) {
      const score = ch.quiz.filter((q, i) => st.quiz.answers[i] === q.correct).length;
      st.quiz.score = score; st.quiz.total = ch.quiz.length;
      if (st.status !== 'done') { st.status = 'done'; st.completedAt = Date.now(); logDay().chapters++; toast('🎉 Chapter completed!', 'ok'); checkBadges(); }
    }
    paint();
  }
  paint();
}

// ---------- REVIEW ----------
function reviewItems() {
  const latest = {};
  S.attempts.forEach(a => a.items.forEach(it => { latest[a.setId + '|' + it.qid] = { att: a, it }; }));
  return Object.values(latest).filter(x => !x.it.correct).map(x => { const set = getSet(x.att.setId); const q = set && set.questions.find(q => q.id === x.it.qid); return q ? { set, q, it: x.it, att: x.att } : null; }).filter(Boolean);
}
const revState = { tab: 'mistakes', skill: '', type: '', source: '' };
function reviewPage(view) {
  setTitle('Review Mistakes');
  const all = reviewItems();
  const types = [...new Set(all.map(x => x.q.type))], sources = [...new Set(all.map(x => x.set.source_label))];
  const list = all.filter(x => (!revState.skill || (x.set.skill || 'reading') === revState.skill) && (!revState.type || x.q.type === revState.type) && (!revState.source || x.set.source_label === revState.source));
  const bySet = {}; list.forEach(x => (bySet[x.set.set_id] = bySet[x.set.set_id] || { set: x.set, items: [] }).items.push(x));
  const bms = S.bookmarks.map(b => { const set = getSet(b.setId); const q = set && set.questions.find(q => q.id === b.qid); return q ? { set, q, b } : null; }).filter(Boolean);
  view.innerHTML = `<div class="stack" style="gap:16px;max-width:980px;margin:0 auto"><h1>Review</h1>
    <div class="seg" role="tablist"><button data-tab="mistakes" aria-pressed="${revState.tab === 'mistakes'}">Mistakes (${all.length})</button><button data-tab="bookmarks" aria-pressed="${revState.tab === 'bookmarks'}">Bookmarks (${bms.length})</button></div>
    ${revState.tab === 'mistakes' ? `
    <div class="card" style="padding:12px"><div class="filters" style="grid-template-columns:repeat(3,minmax(0,1fr))">
      <select class="input" data-rf="skill" aria-label="Skill"><option value="">All skills</option>${SKILLS.map(s => `<option value="${s}" ${revState.skill === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
      <select class="input" data-rf="type" aria-label="Type"><option value="">All types</option>${types.map(t => `<option value="${t}" ${revState.type === t ? 'selected' : ''}>${esc(typeLabel(t))}</option>`).join('')}</select>
      <select class="input" data-rf="source" aria-label="Source"><option value="">All sources</option>${sources.map(s => `<option ${revState.source === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></div></div>
    <p class="muted" style="margin:0">${TE('Questions whose latest attempt was wrong. Get them right to clear them.', 'Soal yang jawaban terakhirnya salah. Jawab dengan benar untuk menghapusnya dari daftar.')}</p>
    ${Object.values(bySet).map(g => `<section class="card"><div class="row between"><div><h2 style="margin:0">${esc(g.set.title)}</h2><span class="muted" style="font-size:.85rem">${esc(g.set.source_label)} · ${g.items.length} to review</span></div>
      <a class="btn primary sm" href="#/practice/${encodeURIComponent(g.set.set_id)}?only=${g.items.map(x => x.q.id).join(',')}&mode=practice">${icon('reset')}Redo these</a></div>
      ${g.items.map(x => `<details class="qedit"><summary style="cursor:pointer"><b>Q${x.q.num}</b> <span class="pill">${esc(typeLabel(x.q.type))}</span> ${md(x.q.statement || ('Paragraph ' + (x.q.paragraph || '')))}</summary>
        <p><span class="pill bad">✗ Your answer: ${esc(answerText(x.q, x.it.answer))}</span> <span class="pill ok">✓ Correct: ${esc(correctText(x.q))}</span> ${x.q.trap_type ? `<span class="pill warn">${esc(x.q.trap_type)}</span>` : ''}</p>
        ${x.q.explanation ? `<div>${T({ en: x.q.explanation, id: x.q.explanation_id })}</div>` : ''}${x.q.evidence.filter(e => e.text).map(e => `<div class="fb neutral" style="font-family:var(--font-read)">“${esc(e.text)}” (Paragraph ${esc(e.paragraph)})</div>`).join('')}</details>`).join('')}</section>`).join('') || `<div class="card empty">${all.length ? 'No mistakes match these filters.' : '🎉 No mistakes to review yet. Practise a set first!'}</div>`}` : `
    ${bms.map(x => `<div class="card"><div class="row between"><div><span class="pill">${esc(x.set.title)}</span> <span class="pill">${esc(typeLabel(x.q.type))}</span><p style="margin:.5rem 0 0"><b>Q${x.q.num}.</b> ${md(x.q.statement || 'Paragraph ' + (x.q.paragraph || ''))}</p></div>
      <div class="row"><a class="btn sm primary" href="#/practice/${encodeURIComponent(x.set.set_id)}?only=${x.q.id}&mode=practice">Practise</a><button class="btn sm ghost" data-unbm="${esc(x.b.setId + '|' + x.b.qid)}" aria-label="Remove bookmark">${icon('trash')}</button></div></div></div>`).join('') || `<div class="card empty">No bookmarks yet. Tap the bookmark icon on any question.</div>`}`}
  </div>`;
  $$('[data-tab]', view).forEach(b => b.onclick = () => { revState.tab = b.dataset.tab; reviewPage(view); });
  $$('[data-rf]', view).forEach(s => s.onchange = () => { revState[s.dataset.rf] = s.value; reviewPage(view); });
  $$('[data-unbm]', view).forEach(b => b.onclick = () => { const [sid, qid] = b.dataset.unbm.split('|'); S.bookmarks = S.bookmarks.filter(x => !(x.setId === sid && x.qid === qid)); save(); reviewPage(view); });
}

// ---------- PROGRESS ----------
let progRange = 7;
function progressPage(view) {
  setTitle('Progress');
  const pdays = []; for (let i = progRange - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); pdays.push(d); }
  const sb = skillBands();
  const bandRow = (lbl, arr) => { const v = arr.filter(x => x.band != null).slice(-10); if (!v.length) return `<div class="row between" style="padding:6px 0"><b>${lbl}</b><span class="muted" style="font-size:.85rem">No data yet</span></div>`;
    const last = v[v.length - 1].band, first = v[0].band, d = last - first;
    return `<div style="padding:6px 0;border-bottom:1px dashed var(--border)"><div class="row between"><b>${lbl}</b><span><b>${last.toFixed(1)}</b> ${v.length > 1 ? `<span style="color:${d > 0 ? 'var(--ok)' : d < 0 ? 'var(--bad)' : 'var(--muted)'};font-size:.85rem">${d > 0 ? '▲ +' + d.toFixed(1) : d < 0 ? '▼ ' + d.toFixed(1) : '='}</span>` : ''}</span></div>
      <div class="spark" role="img" aria-label="${lbl} band trend: ${v.map(x => x.band).join(', ')}">${v.map(x => `<i title="${fmtDate(x.at)}: ${x.band}" style="height:${Math.max(6, Math.round((x.band - 2) / 7 * 100))}%"></i>`).join('')}</div></div>`; };
  const full = S.attempts.filter(a => !a.partial);
  const totQ = S.attempts.reduce((s, a) => s + a.total, 0), totC = S.attempts.reduce((s, a) => s + a.score, 0);
  const totSec = Object.values(S.log).reduce((s, l) => s + (l.sec || 0), 0);
  const ts = typeStats();
  const last10 = full.slice(-10);
  const chs = CONTENT.chapters.filter(c => c.status === 'available');
  view.innerHTML = `<div class="stack" style="gap:16px"><h1>Progress</h1>
    <div class="grid g4">
      <div class="card stat"><b>${full.length}</b><span>Sets completed</span></div>
      <div class="card stat"><b>${totQ}</b><span>Questions answered</span></div>
      <div class="card stat"><b>${totQ ? pct(totC, totQ) + '%' : '–'}</b><span>Overall accuracy</span></div>
      <div class="card stat"><b>${fmtDur(totSec)}</b><span>Total study time</span></div>
    </div>
    <section class="card"><div class="row between"><h2 style="margin:0">Study calendar</h2><span class="muted" style="font-size:.85rem">${icon('fire', 'width="16" height="16" style="color:#f08c00;vertical-align:-3px"')} ${streak()}-day streak</span></div><div style="margin-top:10px">${heatmapHTML(26)}</div></section>
    <div class="row between"><h2 style="margin:0">Daily trend</h2><div class="seg" role="group" aria-label="Range"><button data-range="7" aria-pressed="${progRange === 7}">7 days</button><button data-range="30" aria-pressed="${progRange === 30}">30 days</button></div></div>
    <div class="grid g2">
      <section class="card"><h2>Study minutes</h2>${dayBars(pdays, d => Math.round(((S.log[dayKey(d)] || {}).sec || 0) / 60), v => v + 'm')}</section>
      <section class="card"><h2>Accuracy</h2>${dayBars(pdays, d => { const l = S.log[dayKey(d)] || {}; return l.q ? pct(l.c, l.q) : null; }, v => v + '%', v => v >= 75 ? 'var(--ok)' : v >= 50 ? '#f08c00' : 'var(--bad)')}</section>
    </div>
    <div class="grid g2">
      <section class="card"><h2>Band trend per skill <span class="hint">(estimate)</span></h2>
        ${bandRow('Reading', sb.reading)}${bandRow('Listening', sb.listening)}${bandRow('Writing (mock, self-assessed)', sb.writing)}
        <div class="row between" style="padding:6px 0"><b>Speaking self-rating</b><span>${sb.speakingRating ? sb.speakingRating.toFixed(1) + ' / 5' : '<span class="muted" style="font-size:.85rem">No data yet</span>'}</span></div></section>
      <section class="card"><h2>Full mock tests</h2>${(S.fullMocks || []).length ? (S.fullMocks || []).slice().reverse().map(m => `<a class="row between" href="#/mock-report/${esc(m.id)}" style="padding:8px 0;border-bottom:1px dashed var(--border);text-decoration:none;color:inherit"><span>${fmtDate(m.at)}</span><b>Overall ${m.overall != null ? (+m.overall).toFixed(1) : '–'}</b></a>`).join('') : `<p class="muted">${TE('No full mock test yet.', 'Belum ada full mock test.')}</p><a class="btn sm primary" href="#/mock">Take a mock test</a>`}</section>
    </div>
    <div class="grid g2">
      <section class="card"><h2>Accuracy by question type</h2>${Object.keys(ts).length ? Object.entries(ts).sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t).map(([t, v]) => hbar(esc(typeLabel(t)), v.c, v.t)).join('') : '<p class="muted">No data yet.</p>'}
        ${(() => { const w = weakestType(3); if (!w) return ''; const ch = CONTENT.chapters.find(c => c.id === (QTYPES[w.type] || {}).chapter); return `<div class="tipbox">Weakest: <b>${esc(typeLabel(w.type))}</b>. ${ch ? (ch.status === 'available' ? `<a href="#/chapter/${ch.id}">Review "${esc(ch.title)}"</a>` : `Chapter "${esc(ch.title)}" is coming soon.`) : ''}</div>`; })()}</section>
      <section class="card"><h2>Estimated band, last ${last10.length || ''} sets</h2>
        ${last10.length ? `<div class="weekchart" style="height:150px" role="img" aria-label="Band estimates">${last10.map(a => { const b = (estimateBand(a.score, a.total, a.skill, a.testType) || { band: 0 }).band; return `<div class="col"><span>${b.toFixed(1)}</span><i style="height:${b / 9 * 100}%;background:${barColor(b >= S.profile.targetBand ? 80 : b >= S.profile.targetBand - 1 ? 60 : 30)}"></i><span>${new Date(a.finishedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'numeric' })}</span></div>`; }).join('')}</div><p class="muted" style="font-size:.8rem">Estimates only, scaled from your score to a 40-question test. Target: ${esc(S.profile.targetBand)}.</p>` : '<p class="muted">Complete a set to see your trend.</p>'}</section>
    </div>
    <section class="card"><h2>Chapters</h2>${chs.map(c => { const st = chState(c.id); return `<div class="row between" style="padding:6px 0;border-bottom:1px dashed var(--border)"><span>${esc(c.module)} · Ch.${c.num} ${esc(c.title)}</span><span>${st.status === 'done' ? `<span class="pill ok">✓ Quiz ${st.quiz.score}/${st.quiz.total}</span>` : st.status === 'in_progress' ? '<span class="pill blue">In progress</span>' : '<span class="pill">Not started</span>'}</span></div>`; }).join('')}</section>
    <section class="card"><h2>History</h2>${S.attempts.length ? `<div style="overflow-x:auto"><table class="lesson" style="width:100%;border-collapse:collapse;font-size:.9rem"><thead><tr><th>Date</th><th>Set</th><th>Mode</th><th>Score</th><th>Band*</th><th>Time</th><th></th></tr></thead><tbody>${S.attempts.slice().reverse().slice(0, 50).map(a => `<tr><td>${fmtDateTime(a.finishedAt)}</td><td>${esc(a.title)}${a.partial ? ' <small class="muted">(retry)</small>' : ''}</td><td>${a.mode}</td><td>${a.score}/${a.total}</td><td>${a.partial ? '–' : (estimateBand(a.score, a.total, a.skill, a.testType) || {}).band}</td><td>${fmtClock(a.durationSec)}</td><td><a href="#/results/${a.id}">Report</a></td></tr>`).join('')}</tbody></table></div><p class="muted" style="font-size:.8rem">*Band = estimate.</p>` : '<p class="muted">No attempts yet.</p>'}</section>
    <section class="card"><h2>My notes</h2>${S.notes.saved.length ? S.notes.saved.map(n => `<div class="qedit"><div class="row between"><b>${esc(n.title)}</b><button class="btn sm ghost" data-ndel="${n.id}" aria-label="Delete note">${icon('trash')}</button></div><pre style="white-space:pre-wrap;font-family:var(--font-ui);margin:6px 0 0">${esc(n.text)}</pre></div>`).join('') : '<p class="muted">Use "Save to Notes" on a results page.</p>'}
      ${Object.entries(S.notes.sets).filter(([, t]) => t && t.trim()).map(([id, t]) => { const s = getSetRaw(id); return `<div class="qedit"><b>Notes: ${esc(s ? s.title : id)}</b><pre style="white-space:pre-wrap;font-family:var(--font-ui);margin:6px 0 0">${esc(t)}</pre></div>`; }).join('')}</section>
  </div>`;
  $$('[data-range]', view).forEach(b => b.onclick = () => { progRange = +b.dataset.range; progressPage(view); });
  $$('[data-ndel]', view).forEach(b => b.onclick = () => { S.notes.saved = S.notes.saved.filter(n => n.id !== b.dataset.ndel); save(); progressPage(view); });
}

// ---------- RESOURCES ----------
function resourcesPage(view) {
  setTitle('Resources');
  view.innerHTML = `<div class="stack" style="gap:16px;max-width:860px;margin:0 auto"><div class="row between"><h1>Resources</h1><button class="btn primary" id="r-add">${icon('plus')}Add link</button></div>
    <p class="muted">${TE('Official and free practice sources. Add, edit or delete your own.', 'Sumber latihan resmi dan gratis. Tambah, ubah, atau hapus sesukamu.')}</p>
    ${S.resources.map(x => `<div class="card"><div class="row between"><div style="min-width:0;flex:1"><h3 style="margin:0"><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a></h3><div class="muted" style="font-size:.85rem;word-break:break-all">${esc(x.url)}</div>${x.note ? `<p style="margin:.4rem 0 0">${esc(x.note)}</p>` : ''}</div>
      <div class="row" style="gap:4px"><button class="btn icon sm ghost" data-redit="${x.id}" aria-label="Edit">${icon('edit')}</button><button class="btn icon sm ghost" data-rdel="${x.id}" aria-label="Delete">${icon('trash')}</button></div></div></div>`).join('') || '<div class="card empty">No links yet.</div>'}
    <p class="muted" style="font-size:.85rem">${TE('Found a good test? Copy its text, use the AI prompt on the Import page, and add it to your Library.', 'Menemukan soal bagus? Salin teksnya, pakai AI prompt di halaman Import, lalu tambahkan ke Library.')} <a href="#/import">Import</a></p></div>`;
  const edit = (x) => modal(`<h2>${x ? 'Edit' : 'Add'} link</h2><div class="stack"><label class="field">Title<input class="input" id="rt" value="${esc(x ? x.title : '')}"></label><label class="field">URL<input class="input" id="ru" value="${esc(x ? x.url : 'https://')}"></label><label class="field">Note<input class="input" id="rn" value="${esc(x ? x.note || '' : '')}"></label></div>
    <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-close>Cancel</button><button class="btn primary" id="rs">Save</button></div>`, {
    onMount(m, close) { $('#rs', m).onclick = () => { const t = $('#rt', m).value.trim(), u = $('#ru', m).value.trim(); if (!t || !/^https?:\/\//.test(u)) { toast('Enter a title and a URL starting with https://', 'bad'); return; } if (x) Object.assign(x, { title: t, url: u, note: $('#rn', m).value }); else S.resources.push({ id: uid('res'), title: t, url: u, note: $('#rn', m).value }); save(); close(); resourcesPage(view); }; }
  });
  $('#r-add', view).onclick = () => edit(null);
  $$('[data-redit]', view).forEach(b => b.onclick = () => edit(S.resources.find(x => x.id === b.dataset.redit)));
  $$('[data-rdel]', view).forEach(b => b.onclick = async () => { if (await confirmBox('Delete link?', '', 'Delete', true)) { S.resources = S.resources.filter(x => x.id !== b.dataset.rdel); save(); resourcesPage(view); } });
}

// ---------- SETTINGS ----------
const SETUP_SQL = `-- Run once in Supabase: SQL Editor > New query > paste > Run
create table if not exists public.ielts_user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.ielts_user_data enable row level security;
create policy "read own" on public.ielts_user_data for select using (auth.uid() = user_id);
create policy "insert own" on public.ielts_user_data for insert with check (auth.uid() = user_id);
create policy "update own" on public.ielts_user_data for update using (auth.uid() = user_id);`;
function settingsPage(view) {
  setTitle('Settings');
  const c = Sync.cfg, signed = Sync.enabled();
  const seg = (name, cur, opts) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button data-set="${name}" data-val="${v}" aria-pressed="${String(cur) === String(v)}">${l}</button>`).join('')}</div>`;
  view.innerHTML = `<div class="stack" style="gap:16px;max-width:820px;margin:0 auto"><h1>Settings</h1>
    <section class="card"><h2>Profile</h2><div class="stack">
      <div><b>Test type</b><div style="margin-top:6px">${seg('testType', S.profile.testType, [['academic', 'Academic'], ['general', 'General Training']])}</div></div>
      <div class="grid g2"><label class="field">Target band<select class="input" id="s-band">${[5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map(b => `<option ${+S.profile.targetBand === b ? 'selected' : ''}>${b}</option>`).join('')}</select></label>
      <label class="field">Exam date<input class="input" type="date" id="s-date" value="${esc(S.profile.examDate)}"></label></div>
      <div class="row between"><span>Level: <b>${esc(S.profile.level || 'not tested')}</b>${S.profile.placement ? ` <span class="muted" style="font-size:.85rem">(${S.profile.placement.score}/${CONTENT.placement.length}, ${fmtDate(S.profile.placement.at)})</span>` : ''}</span><a class="btn sm" href="#/placement">${S.profile.placement ? 'Retake placement test' : 'Take placement test'}</a></div></div></section>
    <section class="card"><h2>Display</h2><div class="stack">
      <div><b>Theme</b><div style="margin-top:6px">${seg('theme', S.settings.theme, [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']])}</div></div>
      <div><b>Explanation language</b><div style="margin-top:6px">${seg('lang', S.settings.lang, [['en', 'English'], ['id', 'Indonesia'], ['both', 'Both']])}</div></div>
      <label class="field">Font size: <span id="fs-val">${S.settings.fontSize}px</span><input type="range" min="14" max="21" step="1" id="s-fs" value="${S.settings.fontSize}" style="min-height:44px"></label></div></section>
    <section class="card"><h2>Learning</h2>
      <label class="check"><input type="checkbox" id="s-unlock" ${S.settings.unlockAll ? 'checked' : ''}> Unlock all chapters (no need to finish in order)</label>
      <div style="margin-top:8px"><b>Default timer</b><div style="margin-top:6px">${seg('timerType', S.settings.timerType, [['countdown', 'Countdown'], ['stopwatch', 'Stopwatch']])}</div></div></section>
    <section class="card"><h2>Backup</h2>
      <p class="muted" style="font-size:.9rem">${TE('Your data is stored in this browser only (unless cloud sync is on). Export a backup file regularly, and import it on another device. Voice recordings and attached audio files are not included.', 'Datamu hanya tersimpan di browser ini (kecuali sinkron cloud aktif). Ekspor file cadangan secara rutin, dan impor di perangkat lain. Rekaman suara dan file audio tidak ikut tersimpan di cadangan.')}</p>
      <div class="row"><button class="btn" id="exp-all">${icon('download')}Export all progress</button><label class="btn">${icon('upload')}Import progress<input type="file" id="imp-all" accept=".json,application/json" hidden></label><button class="btn danger" id="reset-all">${icon('trash')}Reset everything</button></div></section>
    <section class="card"><h2>${icon('cloud', 'width="20" height="20" style="vertical-align:-4px"')} Cloud sync (optional)</h2>
      <p class="muted" style="font-size:.9rem">${TE('Sync progress across laptop and phone with a free Supabase account. The app works fully without this.', 'Sinkronkan progres antara laptop dan HP dengan akun Supabase gratis. Aplikasi tetap berjalan penuh tanpa fitur ini.')}</p>
      <details style="margin-bottom:12px"><summary style="cursor:pointer;font-weight:600;min-height:32px">Setup guide (one time, ~5 minutes)</summary>
        <ol class="lesson"><li>Create a free account at <a href="https://supabase.com" target="_blank" rel="noopener">supabase.com</a> and click <b>New project</b>.</li>
        <li>Open <b>SQL Editor</b>, paste the SQL below and click <b>Run</b>.</li>
        <li>Open <b>Project Settings › API</b> (or <b>Connect</b>). Copy the <b>Project URL</b> and the <b>anon / publishable</b> key into the fields below. Never use the secret/service_role key.</li>
        <li>Click <b>Create account</b> with your email and a password. Confirm the email Supabase sends you, then click <b>Sign in</b>. Do the same sign-in on your other devices.</li></ol>
        <pre class="code">${esc(SETUP_SQL)}</pre><button class="btn sm" id="cp-sql">${icon('copy')}Copy SQL</button></details>
      <div class="grid g2"><label class="field">Project URL<input class="input" id="sb-url" value="${esc(c.url || '')}" placeholder="https://xxxx.supabase.co"></label>
        <label class="field">Anon (public) key<input class="input" id="sb-key" value="${esc(c.key || '')}" placeholder="eyJhbGciOi… or sb_publishable_…"></label></div>
      ${signed ? `<div class="notice ok" style="margin-top:12px">Signed in as <b>${esc((c.session.user || {}).email || '')}</b>${c.lastSync ? ` · last sync ${fmtDateTime(c.lastSync)}` : ''}</div>
        <div class="row" style="margin-top:10px"><button class="btn primary" id="sb-sync">${icon('cloud')}Sync now</button><button class="btn" id="sb-out">Sign out</button></div>` :
      `<div class="grid g2" style="margin-top:12px"><label class="field">Email<input class="input" id="sb-email" type="email" autocomplete="email"></label><label class="field">Password<input class="input" id="sb-pw" type="password" autocomplete="current-password" minlength="6"></label></div>
        <div class="row" style="margin-top:10px"><button class="btn primary" id="sb-in">Sign in</button><button class="btn" id="sb-up">Create account</button></div>`}
      <p class="muted" id="sync-status" style="font-size:.85rem;margin-top:8px">${esc(Sync.status)}</p></section>
    <p class="muted" style="font-size:.8rem;text-align:center">IELTS Prep v${APP_VERSION}. Band scores are estimates only. IELTS is a registered trademark of its owners; this app is not affiliated with them.</p></div>`;
  $$('[data-set]', view).forEach(b => b.onclick = () => {
    const k = b.dataset.set, v = b.dataset.val;
    if (k === 'testType') S.profile.testType = v; else S.settings[k] = v;
    save(); applyPrefs(); Layout.paintTheme(); Layout.paintLang(); settingsPage(view);
  });
  $('#s-band', view).onchange = e => { S.profile.targetBand = +e.target.value; save(); };
  $('#s-date', view).onchange = e => { S.profile.examDate = e.target.value; save(); };
  $('#s-fs', view).oninput = e => { S.settings.fontSize = +e.target.value; $('#fs-val', view).textContent = e.target.value + 'px'; applyPrefs(); };
  $('#s-fs', view).onchange = () => save();
  $('#s-unlock', view).onchange = e => { S.settings.unlockAll = e.target.checked; save(); };
  $('#exp-all', view).onclick = () => download('ielts-progress-backup-' + dayKey() + '.json', { app: 'ielts-prep', exportedAt: new Date().toISOString(), state: S });
  $('#imp-all', view).onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { const obj = JSON.parse(await readFile(f)); const st = obj.state || obj; if (!st || typeof st !== 'object' || !st.profile) throw new Error('This is not a progress backup file.');
      if (!(await confirmBox('Replace your progress?', 'All progress in this browser will be replaced by the backup file.', 'Replace', true))) return;
      S = deepMerge(defaultState(), st); save(); applyPrefs(); toast('Progress imported', 'ok'); Router.render();
    } catch (err) { toast('Import failed: ' + err.message, 'bad'); }
    e.target.value = '';
  };
  $('#reset-all', view).onclick = async () => { if (await confirmBox('Reset everything?', 'This deletes all progress, imported sets and notes in this browser. Export a backup first if you might need it.', 'Delete everything', true)) { S = defaultState(); S.resources = CONTENT.resources.map(r => ({ id: uid('res'), ...r })); save(); applyPrefs(); toast('All data reset'); Router.go('#/home'); } };
  $('#cp-sql', view).onclick = () => copyText(SETUP_SQL);
  const keepCfg = () => { Sync.cfg.url = $('#sb-url', view).value.trim(); Sync.cfg.key = $('#sb-key', view).value.trim(); saveSyncCfg(Sync.cfg); };
  $('#sb-url', view).onchange = keepCfg; $('#sb-key', view).onchange = keepCfg;
  const busy = async (fn) => { keepCfg(); if (!Sync.cfg.url || !Sync.cfg.key) { toast('Enter the Project URL and anon key first', 'bad'); return; } try { await fn(); } catch (e) { Sync.status = 'Error: ' + e.message; toast(Sync.status, 'bad'); } settingsPage(view); };
  const inB = $('#sb-in', view); if (inB) inB.onclick = () => busy(() => Sync.signIn($('#sb-email', view).value.trim(), $('#sb-pw', view).value));
  const upB = $('#sb-up', view); if (upB) upB.onclick = () => busy(async () => { const r = await Sync.signUp($('#sb-email', view).value.trim(), $('#sb-pw', view).value); Sync.status = r === 'confirm-email' ? 'Account created. Check your email to confirm it, then click Sign in.' : 'Signed in.'; toast(Sync.status, 'ok'); });
  const sy = $('#sb-sync', view); if (sy) sy.onclick = () => busy(() => Sync.syncNow(true));
  const so = $('#sb-out', view); if (so) so.onclick = () => { Sync.signOut(); settingsPage(view); };
}

// ---------- BOOT ----------
function boot() {
  loadState(); Sync.init(); applyPrefs(); Layout.mount();
  Router.on('home', homePage); Router.on('library', libraryPage); Router.on('import', importPage); Router.on('start', startPage);
  Router.on('practice', practicePage); Router.on('results', resultsPage); Router.on('learn', learnPage); Router.on('module', modulePage);
  Router.on('chapter', chapterPage); Router.on('review', reviewPage); Router.on('progress', progressPage); Router.on('resources', resourcesPage);
  Router.on('settings', settingsPage); Router.on('mock', mockPage);
  Router.on('writing', writingListPage); Router.on('write', writePage); Router.on('speaking', speakingPage); Router.on('vocab', vocabPage); Router.on('dictation', dictationPage);
  Router.on('grammar', (v, r) => r.args[0] ? grammarTopicPage(v, r) : grammarListPage(v)); Router.on('placement', placementPage); Router.on('guide', (v, r) => r.args[0] ? guidePage(v, r) : guideListPage(v)); Router.on('mock-writing', mockWritingPage); Router.on('mock-report', mockReportPage);
  TTS.init();
  window.addEventListener('hashchange', () => Router.render());
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { applyPrefs(); Layout.paintTheme(); });
  Router.render(); Pomo.init();
  // passive study time while reading chapters
  setInterval(() => { if (!document.hidden && Router.current && Router.current.name === 'chapter' && !Pomo.focusRunning()) { addStudy(15); save(); } }, 15000);
  if (Sync.enabled()) Sync.syncNow();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Sync.enabled() && !(Router.current && Router.current.name === 'practice')) Sync.syncNow(); });
}
boot();
