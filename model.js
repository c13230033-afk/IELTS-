/* ===================== MODEL: sets, questions, scoring, validation ===================== */
const QTYPES = {
  multiple_choice: { label: 'Multiple Choice', kind: 'choice', chapter: 'reading-ch5' },
  multiple_choice_multi: { label: 'Multiple Choice (multi)', kind: 'multi', chapter: 'reading-ch5' },
  true_false_not_given: { label: 'True/False/Not Given', short: 'TFNG', kind: 'choice', chapter: 'reading-ch3', defaults: ['True', 'False', 'Not Given'] },
  yes_no_not_given: { label: 'Yes/No/Not Given', short: 'YNNG', kind: 'choice', chapter: 'reading-ch4', defaults: ['Yes', 'No', 'Not Given'] },
  matching_headings: { label: 'Matching Headings', kind: 'choice', compact: true, chapter: 'reading-ch6' },
  matching_information: { label: 'Matching Information', kind: 'choice', compact: true, chapter: 'reading-ch7' },
  matching_features: { label: 'Matching Features', kind: 'choice', compact: true, chapter: 'reading-ch7' },
  matching_sentence_endings: { label: 'Matching Sentence Endings', kind: 'choice', compact: true, chapter: 'reading-ch7' },
  sentence_completion: { label: 'Sentence Completion', kind: 'text', chapter: 'reading-ch8' },
  summary_completion: { label: 'Summary Completion', kind: 'text', chapter: 'reading-ch8' },
  note_completion: { label: 'Note Completion', kind: 'text', chapter: 'reading-ch8' },
  table_completion: { label: 'Table Completion', kind: 'text', chapter: 'reading-ch8' },
  flow_chart_completion: { label: 'Flow-chart Completion', kind: 'text', chapter: 'reading-ch8' },
  short_answer: { label: 'Short Answer', kind: 'text', chapter: 'reading-ch9' },
  diagram_label_completion: { label: 'Diagram Label Completion', kind: 'text', chapter: 'reading-ch9' }
};
const SKILLS = ['reading', 'listening', 'writing', 'speaking', 'vocabulary', 'grammar'];
const DIFFS = ['easy', 'medium', 'hard'];
const typeLabel = (t) => (QTYPES[t] && (QTYPES[t].short || QTYPES[t].label)) || t;

const TRAP_TIPS = {
  'Not Given vs False': { en: 'Before choosing FALSE, find the sentence that says the opposite. If you cannot point to it, the answer is NOT GIVEN.', id: 'Sebelum memilih FALSE, temukan kalimat yang menyatakan kebalikannya. Jika tidak bisa menunjuknya, jawabannya NOT GIVEN.' },
  'Paraphrase': { en: 'Build a synonym habit: for each keyword, predict 2 synonyms before scanning (e.g. rural → countryside).', id: 'Biasakan mencari sinonim: untuk tiap kata kunci, tebak 2 sinonim sebelum scanning (misal: rural → countryside).' },
  'Distractor': { en: 'Options that reuse exact words from the text are often traps. Check that the meaning, not just the words, matches.', id: 'Pilihan yang memakai kata persis dari teks sering menjebak. Pastikan maknanya yang cocok, bukan hanya katanya.' },
  'Absolute word (all/always/only)': { en: 'Circle absolute words (all, only, always, never). The text often uses a softer word (many, some, usually).', id: 'Lingkari kata mutlak (all, only, always, never). Teks biasanya memakai kata yang lebih lunak (many, some, usually).' },
  'Certainty vs possibility': { en: 'Compare certainty levels: proved/shown vs may/might/suggested. Different strength = different answer.', id: 'Bandingkan tingkat kepastian: proved/shown vs may/might/suggested. Kekuatan klaim berbeda = jawaban berbeda.' },
  'Opposite meaning': { en: 'Watch for negatives and contrast words (rather than, instead of, not, despite).', id: 'Perhatikan kata negatif dan kontras (rather than, instead of, not, despite).' },
  'Detail vs main idea': { en: 'For headings, summarise the whole paragraph in 5 words first. Reject headings that fit only one sentence.', id: 'Untuk heading, ringkas seluruh paragraf dalam 5 kata dulu. Tolak heading yang hanya cocok dengan satu kalimat.' },
  'Word limit': { en: 'Count your words against the limit. Numbers count as one word; hyphenated words count as one.', id: 'Hitung jumlah kata sesuai batas. Angka dihitung satu kata; kata dengan tanda hubung dihitung satu.' },
  'Spelling': { en: 'Copy words exactly from the passage. Misspelled answers are marked wrong.', id: 'Salin kata persis dari teks. Ejaan yang salah dianggap salah.' },
  'Grammar fit': { en: 'Check the gap grammatically: noun or verb? singular or plural? Your answer must fit the sentence.', id: 'Periksa tata bahasa celah: kata benda atau kerja? tunggal atau jamak? Jawaban harus pas dengan kalimat.' },
  'Scanning for detail': { en: 'Scan for names, numbers and unusual words first, then read around them carefully.', id: 'Scan nama, angka, dan kata yang tidak biasa dulu, lalu baca sekitarnya dengan teliti.' },
  'Self-correction': { en: 'Speakers often change information ("sorry, no", "actually", "I mean"). Write the FINAL version only.', id: 'Pembicara sering meralat informasi ("sorry, no", "actually", "I mean"). Tulis versi TERAKHIR saja.' },
  'Numbers': { en: 'Practise numbers aloud: "double 5" = 55, "oh" = 0, "a quarter to seven" = 6.45. Check every digit.', id: 'Latih angka: "double 5" = 55, "oh" = 0, "a quarter to seven" = 6.45. Periksa setiap digit.' },
  'Time': { en: 'Spend about 20 minutes per passage. Skip a question after 90 seconds and return later.', id: 'Gunakan sekitar 20 menit per passage. Lewati soal setelah 90 detik dan kembali nanti.' }
};

// ---------- normalization ----------
function normOpts(opts) {
  return (opts || []).map((o, i) => {
    if (o && typeof o === 'object') {
      const value = String(o.value != null ? o.value : (o.label != null ? o.label : String.fromCharCode(65 + i)));
      return { value, text: String(o.text != null ? o.text : value) };
    }
    const s = String(o);
    const m = s.match(/^\s*([A-Z]|[ivxlc]{1,6})[\.\)]\s+(.+)$/);
    if (m) return { value: m[1], text: m[2] };
    return { value: s, text: s };
  });
}
function canonTF(c, defaults) {
  const s = String(c || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const map = { t: 'True', true: 'True', f: 'False', false: 'False', y: 'Yes', yes: 'Yes', n: 'No', no: 'No', ng: 'Not Given', 'not given': 'Not Given', 'notgiven': 'Not Given' };
  const v = map[s];
  if (v && defaults.includes(v)) return v;
  return c;
}
function resolveChoice(c, opts) {
  if (c == null) return c;
  const s = String(c).trim();
  let o = opts.find(o => o.value === s); if (o) return o.value;
  o = opts.find(o => o.value.toLowerCase() === s.toLowerCase()); if (o) return o.value;
  o = opts.find(o => o.text.toLowerCase() === s.toLowerCase()); if (o) return o.value;
  if (/^[A-Z]$/i.test(s)) { const idx = s.toUpperCase().charCodeAt(0) - 65; if (opts[idx]) return opts[idx].value; }
  return s;
}
const NORM_CACHE = new Map();
function normalizeSet(raw) {
  const key = raw.set_id + '|' + (raw._rev || 0);
  if (NORM_CACHE.has(key)) return NORM_CACHE.get(key);
  const set = clone(raw);
  const groups = {}; (set.groups || []).forEach(g => groups[g.id] = g);
  set.groupMap = groups;
  if (Array.isArray(set.transcript) && set.transcript.length) {
    const names = set.speakers || {};
    set.passage = { title: set.title, paragraphs: set.transcript.map((t, i) => typeof t === 'string' ? { label: String(i + 1), text: t } : { label: String(i + 1), text: String(t.text || ''), speaker: t.speaker ? String(names[t.speaker] || t.speaker) : '', voice: t.speaker || '', heading: t.heading || '' }) };
  }
  set.passage = set.passage || { title: set.title, paragraphs: [] };
  set.passage.paragraphs = (set.passage.paragraphs || []).map((p, i) => typeof p === 'string' ? { label: String.fromCharCode(65 + i), text: p } : { ...p, label: String(p.label || String.fromCharCode(65 + i)), text: String(p.text || '') });
  set.questions = (set.questions || []).map((q0, i) => {
    const g = q0.group ? (groups[q0.group] || {}) : {};
    const q = { ...g, ...q0 }; delete q.id; q.id = String(q0.id || ('q' + (i + 1)));
    q.group = q0.group || ('_auto_' + (q0.type || g.type));
    q.type = q0.type || g.type;
    q.num = i + 1;
    const meta = QTYPES[q.type] || { kind: 'text' };
    q.kind = meta.kind;
    if (q.kind === 'text' && Array.isArray(q.options) && q.options.length) q.kind = 'choice'; // e.g. summary with word box
    if (meta.defaults && !(q.options && q.options.length)) q.options = meta.defaults.slice();
    q.opts = normOpts(q.options);
    if (q.kind === 'choice') q.correct = resolveChoice(meta.defaults ? canonTF(q.correct, meta.defaults) : (Array.isArray(q.correct) ? q.correct[0] : q.correct), q.opts);
    else if (q.kind === 'multi') q.correct = (Array.isArray(q.correct) ? q.correct : String(q.correct || '').split(/[,;]/)).map(c => resolveChoice(String(c).trim(), q.opts)).filter(Boolean);
    else q.correctList = (Array.isArray(q.correct) ? q.correct : String(q.correct || '').split('|')).map(s => String(s).trim()).filter(Boolean);
    if (q.kind === 'multi') q.select = q.select || q.correct.length || 2;
    q.evidence = q.evidence ? (Array.isArray(q.evidence) ? q.evidence : [q.evidence]) : [];
    if (!q.max_words && q.word_limit) { const m = String(q.word_limit).toUpperCase().match(/(ONE|TWO|THREE|FOUR|FIVE|\d+)\s+WORD/); if (m) q.max_words = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 }[m[1]] || parseInt(m[1], 10); }
    q.wrong_option_notes = q.wrong_option_notes || {};
    return q;
  });
  NORM_CACHE.set(key, set);
  return set;
}
function builtinSets() { return CONTENT.sets; }
function allSetsRaw() { return [...CONTENT.sets.map(s => ({ ...s, builtin: true })), ...Object.values(S.sets || {})]; }
function getSetRaw(id) { const b = CONTENT.sets.find(s => s.set_id === id); if (b) return { ...b, builtin: true }; return (S.sets || {})[id] || (S.mocks || {})[id] || null; }
function getSet(id) { const r = getSetRaw(id); return r ? normalizeSet(r) : null; }
function setTypes(raw) { const n = normalizeSet(raw); return [...new Set(n.questions.map(q => q.type))]; }
function optText(q, v) { const o = q.opts.find(o => o.value === v); return o ? (o.value === o.text ? o.value : (q.kind === 'choice' && QTYPES[q.type] && QTYPES[q.type].compact ? o.value + '. ' + o.text : o.text)) : v; }
function answerText(q, a) {
  if (a == null || a === '' || (Array.isArray(a) && !a.length)) return '(no answer)';
  if (q.kind === 'multi') return a.map(v => optText(q, v)).join(', ');
  if (q.kind === 'choice') return optText(q, a);
  return String(a);
}
function correctText(q) { if (q.kind === 'multi') return q.correct.map(v => optText(q, v)).join(' + '); if (q.kind === 'choice') return optText(q, q.correct); return q.correctList.join(' / '); }

// ---------- answer checking ----------
function normText(s) {
  return String(s || '').toLowerCase().replace(/(\d),(\d)/g, '$1$2').replace(/[’‘`]/g, "'").replace(/[.,;:!?"()]/g, ' ').replace(/\s+/g, ' ').trim().replace(/(\d) (?=\d)/g, '$1');
}
function spellVariant(s) { return s.replace(/our\b/g, 'or').replace(/is(e|ed|es|ing|ation)\b/g, 'iz$1').replace(/tre\b/g, 'ter').replace(/-/g, ' '); }
function wordCount(s) { const n = normText(s); return n ? n.split(' ').length : 0; }
function editDist(a, b) {
  const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9;
  const d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
function checkAnswer(q, ans) {
  if (q.kind === 'multi') { const a = [...(ans || [])].sort(), c = [...q.correct].sort(); return a.length === c.length && a.every((v, i) => v === c[i]); }
  if (q.kind === 'choice') return ans != null && ans === q.correct;
  const n = normText(ans); if (!n) return false;
  if (q.max_words && wordCount(ans) > q.max_words) return false;
  return q.correctList.some(c => { const cn = normText(c); return cn === n || spellVariant(cn) === spellVariant(n); });
}
function textIssue(q, ans) {
  const n = normText(ans); if (!n) return null;
  if (q.max_words && wordCount(ans) > q.max_words) return 'word_limit';
  if (!/\d/.test(n) && q.correctList.some(c => { const d = editDist(normText(c), n); return d > 0 && d <= 2; })) return 'spelling';
  return null;
}
function isAnswered(q, a) { return !(a == null || a === '' || (Array.isArray(a) && a.length === 0)); }

// ---------- band estimate (approximate) ----------
function estimateBand(correct, total, skill = 'reading', testType = S.profile.testType) {
  if (!total) return null;
  const raw = Math.round(correct / total * 40);
  let table;
  if (skill === 'listening') table = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
  else if (testType === 'general') table = [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5]];
  else table = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
  for (const [min, b] of table) if (raw >= min) return { band: b, raw };
  return { band: raw > 0 ? 2 : 0, raw };
}

// ---------- validation for imports ----------
function stripFences(text) {
  let t = String(text || '').trim();
  const m = t.match(/```(?:json)?\s*([\s\S]*?)```/i); if (m) t = m[1].trim();
  return t;
}
function parseJSONFriendly(text) {
  const t = stripFences(text);
  if (!t) throw new Error('The box is empty. Paste your JSON first.');
  try { return JSON.parse(t); }
  catch (e) {
    const pm = String(e.message).match(/position (\d+)/);
    if (pm) { const pos = +pm[1]; const before = t.slice(0, pos); const line = before.split('\n').length; const col = pos - before.lastIndexOf('\n'); throw new Error(`JSON syntax error at line ${line}, column ${col}: ${e.message}. Check for a missing comma, quote or bracket near: "${t.slice(Math.max(0, pos - 30), pos + 20).replace(/\s+/g, ' ')}"`); }
    throw new Error('JSON syntax error: ' + e.message);
  }
}
function validateSet(obj) {
  const errors = [], warnings = [];
  const E = (p, m) => errors.push({ path: p, msg: m }), W = (p, m) => warnings.push({ path: p, msg: m });
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) { E('(root)', 'A set must be a JSON object { ... }.'); return { errors, warnings }; }
  const s = obj;
  if (!s.set_id || typeof s.set_id !== 'string') E('set_id', 'Missing. Use a unique id like "web-a-reading-001".');
  else if (!/^[a-zA-Z0-9_.-]+$/.test(s.set_id)) E('set_id', 'Use only letters, numbers, "-", "_" or "." (no spaces).');
  else if (/^builtin-/.test(s.set_id)) E('set_id', 'Ids starting with "builtin-" are reserved.');
  if (!s.title) E('title', 'Missing title.');
  if (!s.skill) W('skill', 'Missing. "reading" will be used.');
  else if (!SKILLS.includes(s.skill)) E('skill', 'Must be one of: ' + SKILLS.join(', ') + '.');
  else if (!['reading', 'listening'].includes(s.skill)) W('skill', 'Only Reading and Listening sets can be practised as question sets. The set will be saved for later.');
  if (s.difficulty && !DIFFS.includes(String(s.difficulty).toLowerCase())) W('difficulty', 'Should be easy, medium or hard. "medium" will be used.');
  if (s.time_limit_minutes != null && !(+s.time_limit_minutes > 0)) W('time_limit_minutes', 'Should be a positive number. 20 will be used.');
  if (s.source_url && !/^https?:\/\//i.test(s.source_url)) W('source_url', 'Should start with http:// or https://');
  if (s.answer_key_verified == null) W('answer_key_verified', 'Missing. It will be set to false (marked "please verify").');
  const labels = new Set();
  if (s.skill === 'listening') {
    if (!Array.isArray(s.transcript) || !s.transcript.length) { if (!s.audio_url) E('transcript', 'Listening sets need a "transcript" array [{"speaker":"A","text":"..."}] (used for text-to-speech and review), or at least an "audio_url".'); else W('transcript', 'No transcript: the transcript and evidence highlighting will not be available.'); }
    else s.transcript.forEach((t, i) => { if (!(typeof t === 'string' ? t : t && t.text)) E(`transcript[${i}].text`, 'Missing text.'); labels.add(String(i + 1)); });
    if (s.audio_url && !/^https?:\/\//i.test(s.audio_url)) W('audio_url', 'Should start with https://. You can also attach your own MP3 file on the set\'s start page.');
  } else if ((s.skill || 'reading') === 'reading') {
    if (!s.passage || typeof s.passage !== 'object') E('passage', 'Reading sets need a "passage" object with "paragraphs".');
    else if (!Array.isArray(s.passage.paragraphs) || !s.passage.paragraphs.length) E('passage.paragraphs', 'Must be a non-empty array of {"label":"A","text":"..."}.');
    else s.passage.paragraphs.forEach((p, i) => {
      const text = typeof p === 'string' ? p : p && p.text;
      const label = typeof p === 'string' ? String.fromCharCode(65 + i) : p && p.label;
      if (!text) E(`passage.paragraphs[${i}].text`, 'Missing paragraph text.');
      if (label) { if (labels.has(String(label))) E(`passage.paragraphs[${i}].label`, `Duplicate label "${label}".`); labels.add(String(label)); }
    });
  }
  const groups = {};
  if (s.groups != null) {
    if (!Array.isArray(s.groups)) E('groups', 'Must be an array.');
    else s.groups.forEach((g, i) => { if (!g || !g.id) E(`groups[${i}].id`, 'Each group needs an "id".'); else groups[g.id] = g; if (g && g.type && !QTYPES[g.type]) E(`groups[${i}].type`, `Unknown type "${g.type}".`); });
  }
  if (!Array.isArray(s.questions) || !s.questions.length) { E('questions', 'Must be a non-empty array.'); return { errors, warnings }; }
  const ids = new Set();
  s.questions.forEach((q0, i) => {
    const P = `questions[${i}]`;
    if (!q0 || typeof q0 !== 'object') { E(P, 'Each question must be an object.'); return; }
    if (q0.group && !groups[q0.group]) E(P + '.group', `Group "${q0.group}" is not defined in "groups".`);
    const q = { ...(q0.group ? groups[q0.group] || {} : {}), ...q0 };
    if (!q0.id) W(P + '.id', `Missing id. "q${i + 1}" will be used.`);
    else { if (ids.has(q0.id)) E(P + '.id', `Duplicate id "${q0.id}".`); ids.add(q0.id); }
    if (!q.type) { E(P + '.type', 'Missing type. Supported: ' + Object.keys(QTYPES).join(', ')); return; }
    const meta = QTYPES[q.type]; if (!meta) { E(P + '.type', `Unknown type "${q.type}". Supported: ` + Object.keys(QTYPES).join(', ')); return; }
    if (!q.statement && !q.question && !q.paragraph) E(P + '.statement', 'Missing question text ("statement").');
    if (q.correct == null || q.correct === '' || (Array.isArray(q.correct) && !q.correct.length)) { E(P + '.correct', 'Missing correct answer.'); return; }
    let kind = meta.kind; if (kind === 'text' && Array.isArray(q.options) && q.options.length) kind = 'choice';
    if (kind === 'choice' || kind === 'multi') {
      const opts = normOpts(q.options && q.options.length ? q.options : (meta.defaults || []));
      if (!opts.length) E(P + '.options', `"${q.type}" needs "options" (directly or in its group).`);
      else {
        const cs = kind === 'multi' ? (Array.isArray(q.correct) ? q.correct : String(q.correct).split(/[,;]/)) : [Array.isArray(q.correct) ? q.correct[0] : q.correct];
        cs.forEach(c => { const v = resolveChoice(meta.defaults ? canonTF(c, meta.defaults) : String(c).trim(), opts); if (!opts.some(o => o.value === v)) E(P + '.correct', `"${c}" is not one of the options (${opts.map(o => o.value).join(', ')}).`); });
        if (kind === 'multi' && cs.length < 2) W(P + '.correct', 'multiple_choice_multi usually has 2 or more correct answers.');
      }
    } else {
      const list = Array.isArray(q.correct) ? q.correct : String(q.correct).split('|');
      const mw = q.max_words || (q.word_limit ? (String(q.word_limit).toUpperCase().match(/(ONE|TWO|THREE|FOUR|FIVE|\d+)\s+WORD/) || [])[1] : null);
      const lim = mw ? ({ ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 }[mw] || parseInt(mw, 10)) : null;
      if (!q.word_limit && !q.max_words) W(P + '.word_limit', 'No word limit given (e.g. "NO MORE THAN TWO WORDS").');
      if (lim) list.forEach(a => { if (wordCount(a) > lim) W(P + '.correct', `"${a}" is longer than the word limit (${lim}).`); });
    }
    if (!q.explanation) W(P + '.explanation', 'No explanation. Feedback will only show the correct answer.');
    const evs = q.evidence ? (Array.isArray(q.evidence) ? q.evidence : [q.evidence]) : [];
    evs.forEach((ev, k) => {
      if (ev && ev.paragraph && labels.size && !labels.has(String(ev.paragraph))) W(P + '.evidence', `Paragraph "${ev.paragraph}" does not exist.`);
      else if (ev && ev.paragraph && ev.text && s.passage && Array.isArray(s.passage.paragraphs)) {
        const p = (s.passage.paragraphs || []).find((p, i) => String(typeof p === 'string' ? String.fromCharCode(65 + i) : p.label) === String(ev.paragraph));
        const pt = p && (typeof p === 'string' ? p : p.text);
        if (pt && !pt.toLowerCase().includes(String(ev.text).toLowerCase())) W(P + '.evidence.text', 'Evidence text was not found word-for-word in that paragraph, so it cannot be highlighted (the whole paragraph will flash instead).');
      }
    });
  });
  return { errors, warnings };
}
function cleanSet(s) {
  const out = clone(s);
  out.skill = out.skill || 'reading';
  out.difficulty = DIFFS.includes(String(out.difficulty || '').toLowerCase()) ? String(out.difficulty).toLowerCase() : 'medium';
  out.time_limit_minutes = +out.time_limit_minutes > 0 ? +out.time_limit_minutes : 20;
  out.answer_key_verified = out.answer_key_verified === true;
  out.source_label = out.source_label || 'Imported';
  out.source_url = out.source_url || '';
  out.questions = out.questions.map((q, i) => ({ ...q, id: q.id || ('q' + (i + 1)) }));
  out.importedAt = out.importedAt || Date.now();
  out._rev = (out._rev || 0) + 1;
  delete out.builtin;
  return out;
}

// ---------- template & AI prompt ----------
const TEMPLATE = {
  set_id: "web-a-reading-001",
  title: "Example: The History of Glass",
  source_label: "Web A",
  source_url: "https://example.com/practice-test-1",
  skill: "reading",
  test_type: "academic",
  difficulty: "medium",
  time_limit_minutes: 20,
  answer_key_verified: false,
  passage: {
    title: "The History of Glass",
    paragraphs: [
      { label: "A", text: "Glass was first made around 3,500 years ago. Early glassmakers produced small beads and bottles by shaping hot glass around a core of sand." },
      { label: "B", text: "Glassblowing, developed about 2,000 years ago, allowed workers to make larger objects quickly, and glass became affordable for ordinary households." }
    ]
  },
  groups: [
    { id: "g1", type: "true_false_not_given", instructions: "Do the following statements agree with the information given in the passage?" },
    { id: "g2", type: "matching_headings", instructions: "Choose the correct heading for each paragraph.",
      options: [{ value: "i", text: "Early methods" }, { value: "ii", text: "A cheaper material" }, { value: "iii", text: "Glass in modern buildings" }] },
    { id: "g3", type: "sentence_completion", instructions: "Complete the sentence. Choose NO MORE THAN TWO WORDS from the passage.", word_limit: "NO MORE THAN TWO WORDS", max_words: 2 }
  ],
  questions: [
    { id: "q1", group: "g1", type: "true_false_not_given", statement: "The first glass objects were small.", correct: "True",
      evidence: { paragraph: "A", text: "produced small beads and bottles" },
      explanation: "Paragraph A says early glassmakers produced small beads and bottles.",
      explanation_id: "Paragraf A menyebut pembuat kaca awal membuat manik-manik dan botol kecil.",
      trap_type: "Paraphrase", wrong_option_notes: { "False": "The text confirms it.", "Not Given": "It is stated in paragraph A." } },
    { id: "q2", group: "g2", type: "matching_headings", statement: "Paragraph B", paragraph: "B", correct: "ii",
      evidence: { paragraph: "B", text: "glass became affordable for ordinary households" },
      explanation: "Affordable = cheaper.", explanation_id: "Affordable = lebih murah.", trap_type: "Paraphrase" },
    { id: "q3", type: "multiple_choice", statement: "What did glassblowing make possible?",
      options: [{ value: "A", text: "coloured glass" }, { value: "B", text: "larger objects made quickly" }, { value: "C", text: "glass made without sand" }],
      correct: "B", evidence: { paragraph: "B", text: "allowed workers to make larger objects quickly" },
      explanation: "Paragraph B states this directly.", explanation_id: "Paragraf B menyatakannya secara langsung.", trap_type: "Distractor",
      wrong_option_notes: { "A": "Colour is not mentioned.", "C": "Sand is mentioned in paragraph A, not as something removed." } },
    { id: "q4", group: "g3", type: "sentence_completion", statement: "Early glass was shaped around a core of ______.", correct: ["sand"],
      evidence: { paragraph: "A", text: "around a core of sand" }, explanation: "Paragraph A: \"around a core of sand\".", explanation_id: "Paragraf A: \"around a core of sand\".", trap_type: "Scanning for detail" }
  ]
};
function aiPrompt() {
  return `You are helping me convert IELTS practice material into JSON for my personal study app.

I will paste the passage text and the questions (and the answer key if I have it) below. Convert them into ONE JSON object that follows the schema and example exactly. Output ONLY the JSON, with no comments or extra text.

RULES
1. Copy the passage and question wording exactly. Do not shorten or rewrite them. Label paragraphs A, B, C... (use the source's labels if it has them).
2. Every question needs: id ("q1", "q2"...), type, statement, correct, evidence, explanation (English), explanation_id (Bahasa Indonesia), trap_type.
3. Supported "type" values: ${Object.keys(QTYPES).join(', ')}.
4. Choice questions (multiple_choice, matching_*, summary with a word box) need "options" as [{"value":"A","text":"..."}]. "correct" must be one of the option values. For multiple_choice_multi, "correct" is an array like ["B","D"] and add "select": 2. TFNG/YNNG use "True"/"False"/"Not Given" or "Yes"/"No"/"Not Given".
5. Completion questions (sentence/summary/note/table/flow_chart/short_answer/diagram_label_completion): "correct" is an array of acceptable answers (e.g. ["tides","the tides"]), and include "word_limit" (e.g. "NO MORE THAN TWO WORDS") and "max_words" (number).
6. Questions that share instructions or an option list (e.g. a list of headings or people) should use a "groups" entry and "group": "g1" on each question.
7. "evidence": {"paragraph":"C","text":"..."} where text is copied WORD-FOR-WORD from that paragraph (a short phrase or sentence that proves the answer).
8. "wrong_option_notes": for choice questions, briefly explain why each wrong option is wrong, keyed by option value.
9. "trap_type": one of: Paraphrase, Distractor, Not Given vs False, Absolute word (all/always/only), Certainty vs possibility, Opposite meaning, Detail vs main idea, Word limit, Spelling, Grammar fit, Scanning for detail.
10. If I did NOT give you an official answer key and you worked out the answers yourself, set "answer_key_verified": false. Set it to true only if the answers come from the official key I pasted.
11. Fill in: set_id (lowercase, hyphens, unique, e.g. "web-a-reading-002"), title, source_label (e.g. "Web A"), source_url (if I give one), skill ("reading"), difficulty (easy/medium/hard), time_limit_minutes (20 per passage).
12. LISTENING SETS: use "skill": "listening", no "passage"; instead add "transcript": [{"speaker":"A","text":"..."}, ...] (one line per speaker turn, copied from the audioscript), optional "speakers": {"A":"Receptionist","B":"Caller"}, and "time_limit_minutes": 10. In "evidence", "paragraph" is the transcript LINE NUMBER as a string ("1" = first line). Extra trap types for listening: Self-correction, Numbers.

SCHEMA EXAMPLE
${JSON.stringify(TEMPLATE, null, 2)}

MY MATERIAL (source name / link, passage, questions, answer key):
[paste here]`;
}
