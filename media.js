/* ===================== MEDIA: IndexedDB, text-to-speech, audio player, recorder, dictation ===================== */
const IDB = {
  _p: null,
  open() {
    if (this._p) return this._p;
    this._p = new Promise((res, rej) => {
      try {
        if (!window.indexedDB) return rej(new Error('IndexedDB is not available in this browser'));
        const r = indexedDB.open('ielts_prep_db', 1);
        r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('recordings')) d.createObjectStore('recordings', { keyPath: 'id' }); if (!d.objectStoreNames.contains('files')) d.createObjectStore('files', { keyPath: 'id' }); };
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error || new Error('IndexedDB error'));
      } catch (e) { rej(e); }
    });
    this._p.catch(() => { this._p = null; });
    return this._p;
  },
  async tx(store, mode, fn) { const d = await this.open(); return new Promise((res, rej) => { const t = d.transaction(store, mode); const r = fn(t.objectStore(store)); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('aborted')); }); },
  async put(store, obj) { try { await this.tx(store, 'readwrite', s => s.put(obj)); return true; } catch (e) { toast('Could not save in this browser: ' + e.message, 'bad'); return false; } },
  async get(store, id) { try { return await this.tx(store, 'readonly', s => s.get(id)); } catch (e) { return null; } },
  async all(store) { try { return (await this.tx(store, 'readonly', s => s.getAll())) || []; } catch (e) { return []; } },
  async del(store, id) { try { await this.tx(store, 'readwrite', s => s.delete(id)); } catch (e) {} }
};

// ---------- text-to-speech ----------
const TTS = {
  ok: typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
  voices: [],
  init() { if (!this.ok) return; const load = () => { const v = speechSynthesis.getVoices(); if (v && v.length) this.voices = v; }; load(); try { speechSynthesis.addEventListener('voiceschanged', load); } catch (e) { speechSynthesis.onvoiceschanged = load; } },
  english() { const en = this.voices.filter(v => /^en([-_]|$)/i.test(v.lang)); const pref = [...en.filter(v => /GB|AU|IE|NZ/i.test(v.lang)), ...en.filter(v => /US/i.test(v.lang)), ...en]; return [...new Set(pref)]; },
  speak(text, { rate = 1, voice = 0, onend } = {}) {
    if (!this.ok) { if (onend) setTimeout(onend, 0); return; }
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB';
    const vs = this.english(); if (vs.length) u.voice = vs[voice % vs.length];
    u.pitch = vs.length > 1 ? 1 : [1, 0.8, 1.2][voice % 3];
    u.rate = rate; let done = false; const fin = () => { if (!done) { done = true; if (onend) onend(); } };
    u.onend = fin; u.onerror = fin; speechSynthesis.speak(u);
  },
  stop() { if (this.ok) try { speechSynthesis.cancel(); } catch (e) {} }
};

// ---------- audio player (own MP3 > audio_url > text-to-speech) ----------
function AudioPlayer(host, set) {
  const lines = set.passage.paragraphs;
  const voiceOf = {}; lines.forEach(l => { const k = l.voice || l.speaker || ''; if (!(k in voiceOf)) voiceOf[k] = Object.keys(voiceOf).length; });
  const st = { mode: 'tts', rate: 1, playing: false, idx: 0, gen: 0, url: null, own: false, destroyed: false };
  let audio = null;
  host.innerHTML = `<div class="card player" style="padding:14px"><div class="muted" style="padding:6px">Loading audio…</div></div>`;
  (async () => {
    const own = await IDB.get('files', 'audio:' + set.set_id);
    if (st.destroyed) return;
    if (own && own.blob) { st.mode = 'audio'; st.own = true; st.url = URL.createObjectURL(own.blob); st.ownName = own.name; }
    else if (set.audio_url) { st.mode = 'audio'; st.url = set.audio_url; }
    paint();
  })();
  function srcLabel() { return st.mode === 'audio' ? (st.own ? `Your audio file${st.ownName ? ': ' + esc(st.ownName) : ''}` : 'Audio from the set') : (TTS.ok ? 'Browser voice (text-to-speech). Upload the real MP3 on the set\'s start page if you have it.' : 'No audio available: this browser has no text-to-speech. Attach an MP3 on the set\'s start page.'); }
  function paint() {
    if (st.destroyed) return;
    const total = st.mode === 'audio' ? (audio && isFinite(audio.duration) ? audio.duration : 0) : lines.length;
    const pos = st.mode === 'audio' ? (audio ? audio.currentTime : 0) : st.idx;
    host.innerHTML = `<div class="card player" style="padding:14px">
      <div class="row" style="gap:8px;flex-wrap:nowrap">
        <button class="btn primary icon" id="pl-play" aria-label="${st.playing ? 'Pause' : 'Play'}">${icon(st.playing ? 'pause' : 'play')}</button>
        <button class="btn icon" id="pl-back" aria-label="Back 10 seconds" title="Back 10 s">${icon('reset')}</button>
        <input type="range" id="pl-seek" min="0" max="${Math.max(1, Math.round(total))}" value="${Math.round(pos)}" step="1" aria-label="Audio position" style="flex:1;min-width:60px;accent-color:var(--primary)">
        <span class="muted" id="pl-time" style="font-size:.8rem;min-width:62px;text-align:right">${timeLabel()}</span>
      </div>
      <div class="row between" style="margin-top:8px"><div class="seg" role="group" aria-label="Speed">${[0.75, 1, 1.25].map(r => `<button data-rate="${r}" aria-pressed="${st.rate === r}">${r}x</button>`).join('')}</div>
      <span class="muted" style="font-size:.75rem;flex:1;min-width:160px;text-align:right">${srcLabel()}</span></div></div>`;
    $('#pl-play', host).onclick = () => st.playing ? pause() : play();
    $('#pl-back', host).onclick = back;
    $('#pl-seek', host).oninput = (e) => seek(+e.target.value);
    $$('[data-rate]', host).forEach(b => b.onclick = () => { st.rate = +b.dataset.rate; if (audio) audio.playbackRate = st.rate; else if (st.playing) { pause(); play(); } paint(); });
  }
  function timeLabel() {
    if (st.mode === 'audio') return audio && isFinite(audio.duration) ? fmtClock(audio.currentTime) + ' / ' + fmtClock(audio.duration) : '0:00';
    return `line ${Math.min(st.idx + 1, lines.length)}/${lines.length}`;
  }
  function updatePos() { const s = $('#pl-seek', host), t = $('#pl-time', host); if (s) { if (st.mode === 'audio' && audio) { s.max = Math.max(1, Math.round(audio.duration || 1)); s.value = Math.round(audio.currentTime); } else s.value = st.idx; } if (t) t.textContent = timeLabel(); }
  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio(st.url); audio.preload = 'metadata'; audio.playbackRate = st.rate;
    audio.ontimeupdate = updatePos; audio.onloadedmetadata = () => paint();
    audio.onended = () => { st.playing = false; paint(); };
    audio.onerror = () => { toast('Could not load the audio file. Using the browser voice instead.', 'warn'); st.mode = 'tts'; audio = null; st.playing = false; paint(); };
    return audio;
  }
  function speakFrom(i) {
    if (i >= lines.length) { st.playing = false; st.idx = 0; paint(); return; }
    st.idx = i; updatePos(); const g = ++st.gen; const l = lines[i];
    TTS.speak(l.text, { rate: st.rate, voice: voiceOf[l.voice || l.speaker || ''] || 0, onend: () => { if (g !== st.gen || !st.playing) return; setTimeout(() => { if (g === st.gen && st.playing) speakFrom(i + 1); }, 350); } });
  }
  function play() {
    if (st.mode === 'audio') { ensureAudio().play().then(() => { st.playing = true; paint(); }).catch(e => toast('Playback failed: ' + e.message, 'bad')); return; }
    if (!TTS.ok) { toast('Text-to-speech is not supported in this browser', 'bad'); return; }
    st.playing = true; paint(); TTS.stop(); speakFrom(st.idx);
  }
  function pause() { st.playing = false; st.gen++; if (audio) audio.pause(); TTS.stop(); paint(); }
  function back() {
    if (st.mode === 'audio') { const a = ensureAudio(); a.currentTime = Math.max(0, a.currentTime - 10); updatePos(); return; }
    const was = st.playing; st.gen++; TTS.stop(); st.idx = Math.max(0, st.idx - (was ? 1 : 1)); updatePos(); if (was) { st.playing = true; speakFrom(st.idx); }
  }
  function seek(v) {
    if (st.mode === 'audio') { const a = ensureAudio(); a.currentTime = v; return; }
    const was = st.playing; st.gen++; TTS.stop(); st.idx = Math.max(0, Math.min(lines.length - 1, v)); updatePos(); if (was) { st.playing = true; speakFrom(st.idx); }
  }
  return { destroy() { st.destroyed = true; st.gen++; TTS.stop(); if (audio) { audio.pause(); audio.src = ''; } if (st.url && st.own) URL.revokeObjectURL(st.url); }, pause };
}

// own audio upload box (used on the start page of listening sets)
async function ownAudioBox(el, setId) {
  const cur = await IDB.get('files', 'audio:' + setId);
  el.innerHTML = `<h3>Audio</h3><p class="muted" style="font-size:.88rem">${cur ? `Using your file: <b>${esc(cur.name || 'audio')}</b> (${(cur.blob.size / 1048576).toFixed(1)} MB). Stored in this browser only.` : TE('No audio file attached. The browser voice will read the script. If you have the real recording (e.g. MP3 from your book), attach it here.', 'Belum ada file audio. Suara browser akan membacakan skrip. Jika kamu punya rekaman asli (misal MP3 dari buku), lampirkan di sini.')}</p>
    <div class="row"><label class="btn sm">${icon('upload')}${cur ? 'Replace' : 'Attach'} audio file<input type="file" accept="audio/*" hidden id="own-audio"></label>${cur ? `<button class="btn sm ghost danger" id="rm-audio">${icon('trash')}Remove</button>` : ''}</div>`;
  $('#own-audio', el).onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 150 * 1048576) { toast('File is too large (max 150 MB)', 'bad'); return; }
    if (await IDB.put('files', { id: 'audio:' + setId, name: f.name, blob: f, at: Date.now() })) toast('Audio attached', 'ok');
    ownAudioBox(el, setId);
  };
  const rm = $('#rm-audio', el); if (rm) rm.onclick = async () => { await IDB.del('files', 'audio:' + setId); toast('Audio removed'); ownAudioBox(el, setId); };
}

// ---------- recorder ----------
const Rec = {
  supported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); },
  async start() {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
    this.mr = new MediaRecorder(this.stream, mime ? { mimeType: mime } : undefined);
    this.chunks = []; this.mr.ondataavailable = e => { if (e.data && e.data.size) this.chunks.push(e.data); };
    this.t0 = Date.now(); this.mr.start(250);
  },
  stop() {
    return new Promise(res => {
      if (!this.mr || this.mr.state === 'inactive') return res(null);
      this.mr.onstop = () => { const blob = new Blob(this.chunks, { type: this.mr.mimeType || 'audio/webm' }); try { this.stream.getTracks().forEach(t => t.stop()); } catch (e) {} res({ blob, durationSec: Math.round((Date.now() - this.t0) / 1000) }); };
      this.mr.stop();
    });
  },
  cancel() { try { if (this.mr && this.mr.state !== 'inactive') { this.mr.onstop = null; this.mr.stop(); } if (this.stream) this.stream.getTracks().forEach(t => t.stop()); } catch (e) {} }
};
async function saveRecording(r, meta) {
  const rec = { id: uid('rec'), at: Date.now(), blob: r.blob, mime: r.blob.type, durationSec: r.durationSec, ...meta };
  if (!(await IDB.put('recordings', rec))) return null;
  const lg = logDay(); lg.rec = (lg.rec || 0) + 1; addStudy(r.durationSec); save(); return rec;
}
// A small record/stop widget. opts: {meta, maxSec, onSaved}
function RecorderWidget(el, opts) {
  const st = { rec: false, t: 0, iv: null, last: null, url: null };
  const paint = () => {
    el.innerHTML = !Rec.supported() ? `<p class="muted" style="font-size:.85rem">Recording is not supported in this browser.</p>` :
      `<div class="row">${st.rec ? `<button class="btn danger" data-stop>${icon('pause')}Stop (${fmtClock(st.t)}${opts.maxSec ? ' / ' + fmtClock(opts.maxSec) : ''})</button><span class="pill bad" aria-live="polite">● Recording</span>` : `<button class="btn" data-rec>${icon('mic')}${st.last ? 'Record again' : 'Record answer'}</button>`}
      ${st.url ? `<audio controls src="${st.url}" style="max-width:100%;height:40px"></audio>` : ''}</div>`;
    const r = $('[data-rec]', el), s = $('[data-stop]', el);
    if (r) r.onclick = start; if (s) s.onclick = stop;
  };
  async function start() {
    try { await Rec.start(); } catch (e) { toast('Microphone not available: ' + e.message, 'bad'); return; }
    st.rec = true; st.t = 0; paint();
    st.iv = setInterval(() => { st.t++; const b = $('[data-stop]', el); if (b) b.innerHTML = `${icon('pause')}Stop (${fmtClock(st.t)}${opts.maxSec ? ' / ' + fmtClock(opts.maxSec) : ''})`; if (opts.maxSec && st.t >= opts.maxSec) stop(); }, 1000);
  }
  async function stop() {
    clearInterval(st.iv); if (!st.rec) return; st.rec = false;
    const r = await Rec.stop(); if (!r) { paint(); return; }
    const rec = await saveRecording(r, opts.meta || {});
    if (st.url) URL.revokeObjectURL(st.url); st.url = URL.createObjectURL(r.blob); st.last = rec;
    paint(); if (rec) { toast('Recording saved', 'ok'); if (opts.onSaved) opts.onSaved(rec); }
  }
  paint();
  return { start, stop, recording: () => st.rec, destroy() { clearInterval(st.iv); if (st.rec) Rec.cancel(); if (st.url) URL.revokeObjectURL(st.url); } };
}

// ---------- dictation ----------
function wordsOf(s) { return normText(s).replace(/'/g, '').split(' ').filter(Boolean); }
function diffWords(expected, typed) {
  const E = wordsOf(expected), Tt = wordsOf(typed), m = E.length, n = Tt.length;
  const L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = E[i] === Tt[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ops = []; let i = 0, j = 0;
  while (i < m && j < n) { if (E[i] === Tt[j]) { ops.push({ t: 'ok', w: E[i] }); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { ops.push({ t: 'miss', w: E[i] }); i++; } else { ops.push({ t: 'extra', w: Tt[j] }); j++; } }
  while (i < m) ops.push({ t: 'miss', w: E[i++] }); while (j < n) ops.push({ t: 'extra', w: Tt[j++] });
  return { ops, correct: ops.filter(o => o.t === 'ok').length, total: m };
}
const dictState = { src: 'listening', order: null, i: 0, score: { c: 0, t: 0 } };
function dictationSentences(src) {
  if (src === 'vocab') return CONTENT.vocab.decks.flatMap(d => d.words.map(w => w.example));
  return allSetsRaw().filter(s => s.skill === 'listening').flatMap(s => normalizeSet(s).passage.paragraphs.map(p => p.text)).filter(t => { const n = t.split(/\s+/).length; return n >= 5 && n <= 24 && !/[A-Z]-[A-Z]-/.test(t); });
}
function dictationPage(view) {
  setTitle('Dictation');
  if (!dictState.order || dictState.order.src !== dictState.src) { const list = dictationSentences(dictState.src); dictState.order = { src: dictState.src, list: list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]) }; dictState.i = 0; }
  const list = dictState.order.list; const sent = list[dictState.i % Math.max(1, list.length)];
  view.innerHTML = `<div class="stack" style="max-width:760px;margin:0 auto">
    <a href="#/module/listening" class="btn ghost sm" style="align-self:flex-start">${icon('back')}Listening</a>
    <h1>Dictation</h1><p class="muted">${TE('Listen to a sentence, type exactly what you hear, then check. Great for spelling, numbers and connected speech.', 'Dengarkan satu kalimat, ketik persis yang kamu dengar, lalu cek. Bagus untuk melatih ejaan, angka, dan ucapan yang tersambung.')}</p>
    <div class="row between"><div class="seg" role="group" aria-label="Sentence source"><button data-src="listening" aria-pressed="${dictState.src === 'listening'}">Listening scripts</button><button data-src="vocab" aria-pressed="${dictState.src === 'vocab'}">Vocabulary sentences</button></div>
      <span class="muted">Sentence ${dictState.i % Math.max(1, list.length) + 1}/${list.length} · score ${dictState.score.t ? pct(dictState.score.c, dictState.score.t) + '%' : '–'}</span></div>
    ${!TTS.ok ? `<div class="notice bad">Text-to-speech is not supported in this browser, so dictation cannot play sentences. Try Chrome, Edge or Safari.</div>` : ''}
    ${list.length ? `<div class="card"><div class="row"><button class="btn primary" id="d-play">${icon('play')}Play</button><button class="btn" id="d-slow">${icon('play')}Play slowly</button></div>
      <label class="field" style="margin-top:14px">Type what you hear<textarea class="input" id="d-in" style="font-family:var(--font-ui);font-size:1.05rem;min-height:90px" autocapitalize="off" spellcheck="false"></textarea></label>
      <div class="row" style="margin-top:10px"><button class="btn primary" id="d-check">${icon('check')}Check</button><button class="btn" id="d-next">Next${icon('next')}</button></div>
      <div id="d-out" aria-live="polite" style="margin-top:12px"></div></div>` : `<div class="card empty">No sentences available.</div>`}</div>`;
  $$('[data-src]', view).forEach(b => b.onclick = () => { dictState.src = b.dataset.src; dictationPage(view); });
  if (!list.length) return;
  $('#d-play', view).onclick = () => { TTS.stop(); TTS.speak(sent, { rate: 0.95 }); setTimeout(() => $('#d-in', view).focus(), 50); };
  $('#d-slow', view).onclick = () => { TTS.stop(); TTS.speak(sent, { rate: 0.7 }); };
  $('#d-check', view).onclick = () => {
    const typed = $('#d-in', view).value; if (!typed.trim()) { toast('Type the sentence first'); return; }
    const d = diffWords(sent, typed); dictState.score.c += d.correct; dictState.score.t += d.total;
    const lg = logDay(); lg.dict = (lg.dict || 0) + 1; save();
    const p = pct(d.correct, d.total);
    $('#d-out', view).innerHTML = `<div class="fb ${p === 100 ? 'ok' : p >= 70 ? 'neutral' : 'bad'}"><h4>${p === 100 ? icon('check', 'width="18" height="18"') + ' Perfect!' : `${d.correct}/${d.total} words correct (${p}%)`}</h4>
      <p style="line-height:2">${d.ops.map(o => o.t === 'ok' ? `<span style="color:var(--ok);font-weight:600">${esc(o.w)}</span>` : o.t === 'miss' ? `<span style="color:var(--bad);font-weight:700;text-decoration:underline" title="Missed or misspelled">${esc(o.w)}</span>` : `<span style="color:var(--muted);text-decoration:line-through" title="Extra or wrong word">${esc(o.w)}</span>`).join(' ')}</p>
      <p class="muted" style="font-size:.8rem;margin:0"><span style="color:var(--ok)">green</span> = correct · <span style="color:var(--bad);text-decoration:underline">red underlined</span> = missed/misspelled · <s>struck through</s> = extra or wrong word you typed</p>
      <div class="quote" style="margin-top:8px">${esc(sent)}</div></div>`;
  };
  $('#d-in', view).onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#d-check', view).click(); } };
  $('#d-next', view).onclick = () => { dictState.i++; TTS.stop(); dictationPage(view); };
  return () => TTS.stop();
}
