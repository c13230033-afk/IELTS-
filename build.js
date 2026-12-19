const fs = require('fs'), path = require('path');
const src = p => fs.readFileSync(path.join(__dirname, 'src', p), 'utf8');
const sets = require('./src/content-sets.js');
const ch = require('./src/content-chapters.js');
const L = require('./src/content-listening.js'), Wr = require('./src/content-writing.js'), Sp = require('./src/content-speaking.js'), V = require('./src/content-vocab.js'), G = require('./src/content-grammar.js'), GD = require('./src/content-guide.js');
const override = {}; [...L.chapters, ...Wr.chapters, ...Sp.chapters, ...V.chapters, ...G.chapters].forEach(c => override[c.id] = c);
const chapters = ch.chapters.map(c => override[c.id] || c);
const content = { version: 3, modules: ch.modules, chapters, resources: ch.resources, sets: [...sets, ...L.sets],
  writing: { prompts: Wr.prompts, templates: Wr.templates, linking: Wr.linking, topicVocab: Wr.topicVocab },
  speaking: { part1: Sp.part1, part2: Sp.part2, phrases: Sp.phrases }, vocab: { decks: V.decks },
  grammar: { topics: G.topics }, placement: G.placement, guide: GD };
const json = JSON.stringify(content, null, 1).replace(/</g, '\\u003c');
const js = ['core.js', 'model.js', 'media.js', 'practice.js', 'skills.js', 'stage3.js', 'guide.js', 'pages1.js', 'pages2.js'].map(src).join('\n');
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#2f5bea">
<meta name="description" content="Interactive IELTS preparation: Reading practice with instant feedback, question library, results reports and daily missions.">
<title>IELTS Prep</title>
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="IELTS Prep">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232f5bea'/%3E%3Ctext x='32' y='42' font-size='26' font-family='Arial' font-weight='700' fill='white' text-anchor='middle'%3E7%2B%3C/text%3E%3C/svg%3E">
<style>
${src('styles.css')}
</style>
</head>
<body>
<noscript>This app needs JavaScript enabled.</noscript>
<!-- ===== CONTENT DATA (JSON) =====
     All built-in chapters, modules, resources and practice sets live here, separate from the code.
     To add content: edit this JSON (or the src/ files and rebuild), or use the Import page for question sets. -->
<script type="application/json" id="app-content">
${json}
</script>
<!-- ===== APP CODE ===== -->
<script>
${js}
</script>
<script>
// Offline + install support (only works when hosted on https, e.g. GitHub Pages / Netlify)
if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
</script>
</body>
</html>`;
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
const BUILD = Date.now().toString(36);
fs.writeFileSync(path.join(__dirname, 'dist', 'manifest.webmanifest'), JSON.stringify({
  name: 'IELTS Prep', short_name: 'IELTS Prep', id: './', start_url: './', scope: './', display: 'standalone',
  background_color: '#ffffff', theme_color: '#2f5bea', orientation: 'any', lang: 'en',
  description: 'Interactive IELTS preparation: Reading, Listening, Writing, Speaking, vocabulary, grammar, mock tests and a full study guide.',
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2));
fs.writeFileSync(path.join(__dirname, 'dist', 'sw.js'), `// IELTS Prep service worker: works offline after the first visit.
const CACHE = 'ielts-prep-${BUILD}';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // Supabase sync etc. go straight to the network
  if (req.mode === 'navigate') {
    // network first so updates appear right away; cached copy when offline
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })));
});
`);
fs.writeFileSync(path.join(__dirname, 'dist', '.nojekyll'), '');
console.log('built', (html.length / 1024).toFixed(1) + ' KB');
