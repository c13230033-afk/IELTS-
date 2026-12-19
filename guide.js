// ---------- STUDY GUIDE ----------
function guideState() { S.guide = S.guide || {}; const g = S.guide; g.read = g.read || {}; g.done = g.done || {}; return g; }
function guideText(sec) {
  const parts = [sec.title];
  (sec.blocks || []).forEach(b => { ['en', 'id'].forEach(k => b[k] && parts.push(b[k])); (b.items || []).forEach(i => parts.push(i.en, i.id)); (b.rows || []).forEach(r => parts.push(r.join(' '))); });
  return parts.join(' ').toLowerCase();
}
function guidePlanProgress(n) {
  const g = guideState(), P = CONTENT.guide.plans[n]; if (!P) return { done: 0, total: 0 };
  let done = 0, total = 0; P.weeks.forEach((w, wi) => w.tasks.forEach((t, ti) => { total++; if (g.done[n + '-' + wi + '-' + ti]) done++; }));
  return { done, total };
}
let guideQuery = '';
function guideListPage(view) {
  setTitle('Study Guide');
  const G = CONTENT.guide, g = guideState();
  const readN = G.sections.filter(s => g.read[s.id]).length;
  const next = G.sections.find(s => !g.read[s.id]);
  const plan = g.plan ? guidePlanProgress(g.plan) : null;
  const card = (s) => { const i = G.sections.indexOf(s); return `<a class="chap ${g.read[s.id] ? 'done' : ''}" href="#/guide/${s.id}" data-gs="${s.id}"><span class="num">${g.read[s.id] ? icon('check', 'width="18" height="18"') : i + 1}</span><span class="body"><b>${esc(s.title)}</b><div class="muted" style="font-size:.85rem">${s.mins} min read${s.planner ? ' · interactive checklist' : ''}</div></span>${g.read[s.id] ? '<span class="pill ok">Read</span>' : ''}</a>`; };
  view.innerHTML = `<div class="stack" style="gap:16px;max-width:900px;margin:0 auto">
    <div><h1>IELTS Study Guide</h1><p class="muted" style="margin:0">${TE('Everything you need to prepare: how the test works, how it is scored, strategies for each skill, study plans and exam-day advice. Works offline.', 'Semua yang kamu butuhkan untuk persiapan: cara kerja tes, cara penilaian, strategi tiap skill, rencana belajar, dan tips hari ujian. Bisa dipakai offline.')}</p></div>
    <section class="card"><div class="row between"><div style="flex:1;min-width:200px"><b>${readN} of ${G.sections.length} sections read</b><div class="bar" style="margin-top:8px"><i style="width:${pct(readN, G.sections.length)}%"></i></div></div>
      ${next ? `<a class="btn primary" href="#/guide/${next.id}">${icon('book')}${readN ? 'Continue' : 'Start reading'}: ${esc(next.title.length > 30 ? next.title.slice(0, 30) + '…' : next.title)}</a>` : `<span class="pill ok">🎉 Guide completed</span>`}</div>
      ${plan ? `<hr class="sep"><div class="row between"><span><b>${plan.done}/${plan.total}</b> tasks done · ${T(CONTENT.guide.plans[g.plan], { inline: true })}</span><a class="btn sm" href="#/guide/plans">Open my plan</a></div>` : `<hr class="sep"><div class="row between"><span>${TE('No study plan chosen yet.', 'Belum memilih rencana belajar.')}</span><a class="btn sm" href="#/guide/plans">Choose a 4, 8 or 12-week plan</a></div>`}</section>
    <label class="field"><span class="sr-only">Search the guide</span><input class="input" id="g-q" type="search" placeholder="Search the guide (e.g. Not Given, overview, Part 2)" value="${esc(guideQuery)}"></label>
    <div id="g-list">${G.groups.map(gr => { const ss = G.sections.filter(s => s.group === gr.id); return `<section class="stack" data-gg="${gr.id}" style="gap:8px;margin-bottom:14px"><h2 style="margin:0">${T({ en: gr.en, id: gr.id_ })}</h2>${ss.map(card).join('')}</section>`; }).join('')}
      <p class="muted" id="g-none" hidden>No section matches your search.</p></div></div>`;
  const filter = () => {
    const q = guideQuery.trim().toLowerCase(); let any = false;
    $$('[data-gs]', view).forEach(a => { const s = G.sections.find(x => x.id === a.dataset.gs); const ok = !q || guideText(s).includes(q); a.hidden = !ok; if (ok) any = true; });
    $$('[data-gg]', view).forEach(sec => sec.hidden = !$$('[data-gs]', sec).some(a => !a.hidden));
    $('#g-none', view).hidden = any;
  };
  $('#g-q', view).oninput = (e) => { guideQuery = e.target.value; filter(); };
  filter();
}
function guidePlanner(view) {
  const g = guideState(), plans = CONTENT.guide.plans;
  let rec = 8;
  if (S.profile.examDate) { const days = Math.ceil((new Date(S.profile.examDate + 'T00:00:00') - new Date()) / 86400000); rec = days <= 42 ? 4 : days <= 70 ? 8 : 12; }
  const n = g.plan;
  const head = `<div class="row" style="margin:10px 0">${Object.keys(plans).map(k => `<button class="btn ${+k === n ? 'primary' : ''}" data-plan="${k}">${k} weeks${+k === rec ? ' (recommended)' : ''}</button>`).join('')}</div>
    ${S.profile.examDate ? '' : `<p class="muted" style="font-size:.85rem">${TE('Tip: set your exam date in Settings to get a recommendation.', 'Tips: isi tanggal ujian di Settings untuk mendapat rekomendasi.')}</p>`}`;
  if (!n) return head;
  const P = plans[n], pr = guidePlanProgress(n);
  return head + `<h3>${T(P)}</h3><div class="row between"><span><b>${pr.done}/${pr.total}</b> tasks done</span><button class="btn sm ghost" id="plan-reset">${icon('reset')}Reset ticks</button></div><div class="bar" style="margin:8px 0 14px"><i style="width:${pct(pr.done, pr.total)}%"></i></div>
    ${P.weeks.map((w, wi) => { const keys = w.tasks.map((t, ti) => n + '-' + wi + '-' + ti); const all = keys.every(k => g.done[k]); return `<details class="card plan-week" ${!all && wi === P.weeks.findIndex((ww, i) => !ww.tasks.every((t, ti) => g.done[n + '-' + i + '-' + ti])) ? 'open' : ''}><summary><span style="flex:1;min-width:0"><b>${T(w)}</b></span> <span class="pill ${all ? 'ok' : ''}">${keys.filter(k => g.done[k]).length}/${keys.length}</span></summary>
      <div class="stack" style="gap:2px;margin-top:8px">${w.tasks.map((t, ti) => { const k = n + '-' + wi + '-' + ti; return `<div class="row between plan-task"><label class="check" style="flex:1;min-width:0"><input type="checkbox" data-task="${k}" ${g.done[k] ? 'checked' : ''}><span>${T(t)}</span></label>${t.r ? `<a class="btn sm ghost" href="${esc(t.r)}">Open</a>` : ''}</div>`; }).join('')}</div></details>`; }).join('')}`;
}
function guidePage(view, r) {
  const G = CONTENT.guide, s = G.sections.find(x => x.id === r.args[0]);
  if (!s) return guideListPage(view);
  setTitle(s.title);
  const g = guideState(); g.last = s.id;
  S.lastSession = { route: '#/guide/' + s.id, label: 'Guide: ' + s.title, at: Date.now(), kind: 'guide' }; save();
  const i = G.sections.indexOf(s), prev = G.sections[i - 1], nxt = G.sections[i + 1];
  const paint = () => {
    view.innerHTML = `<div class="stack" style="gap:14px;max-width:860px;margin:0 auto">
      <a href="#/guide" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Study Guide</a>
      <div><div class="muted" style="font-size:.85rem">Section ${i + 1} of ${G.sections.length} · ${s.mins} min read</div><h1 style="margin:4px 0 0">${esc(s.title)}</h1></div>
      <section class="card lesson">${renderBlocks(s.blocks)}${s.planner ? `<div id="planner">${guidePlanner(view)}</div>` : ''}</section>
      ${s.practice ? `<section class="card"><h2>Practise this in the app</h2><div class="row">${s.practice.map(([h, l], k) => `<a class="btn ${k === 0 ? 'primary' : ''}" href="${esc(h)}">${esc(l)}</a>`).join('')}</div></section>` : ''}
      <div class="row between">${prev ? `<a class="btn" href="#/guide/${prev.id}">${icon('back')}${esc(prev.title.length > 28 ? prev.title.slice(0, 28) + '…' : prev.title)}</a>` : '<span></span>'}
        <div class="row">${g.read[s.id] ? `<button class="btn ghost" id="g-unread">Mark as unread</button>` : ''}${nxt ? `<button class="btn primary" id="g-next">${g.read[s.id] ? '' : 'Mark as read & '}Next${icon('next')}</button>` : `<button class="btn primary" id="g-next">${g.read[s.id] ? 'Back to guide' : 'Mark as read & finish'}</button>`}</div></div></div>`;
    $('#g-next', view).onclick = () => { if (!g.read[s.id]) { g.read[s.id] = Date.now(); const lg = logDay(); lg.guide = (lg.guide || 0) + 1; checkBadges(); save(); } Router.go(nxt ? '#/guide/' + nxt.id : '#/guide'); };
    const ur = $('#g-unread', view); if (ur) ur.onclick = () => { delete g.read[s.id]; save(); paint(); };
    bindPlanner();
  };
  const bindPlanner = () => {
    $$('[data-plan]', view).forEach(b => b.onclick = () => { g.plan = +b.dataset.plan; save(); repaintPlanner(); });
    $$('[data-task]', view).forEach(c => c.onchange = () => { if (c.checked) g.done[c.dataset.task] = Date.now(); else delete g.done[c.dataset.task]; save(); checkBadges(); repaintPlanner(); });
    const rs = $('#plan-reset', view); if (rs) rs.onclick = async () => { if (await confirmBox('Reset all ticks for this plan?', '', 'Reset', true)) { Object.keys(g.done).filter(k => k.startsWith(g.plan + '-')).forEach(k => delete g.done[k]); save(); repaintPlanner(); } };
  };
  const repaintPlanner = () => { const el = $('#planner', view); if (!el) return; const open = $$('details.plan-week', el).map(d => d.open); el.innerHTML = guidePlanner(view); $$('details.plan-week', el).forEach((d, k) => { if (open[k] != null) d.open = open[k]; }); bindPlanner(); };
  paint(); window.scrollTo(0, 0);
}
