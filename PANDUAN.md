# IELTS Prep: Panduan (Tahap 1 + 2 + 3)

## Isi tahap 1
- **Reading interaktif**: mode Latihan (feedback hijau/merah langsung, penjelasan EN/ID, kutipan bukti, label jebakan, highlight bukti otomatis di teks, tombol Try again) dan mode Ujian (timer, jawaban bisa diubah, Submit).
- Alat bantu: highlight teks 4 warna (pilih teks), catatan per set, bookmark, penanda ragu-ragu (?), panel nomor soal dengan status.
- Semua 15 tipe soal Reading didukung (TFNG, YNNG, MC satu/beberapa jawaban, Matching Headings/Information/Features/Sentence Endings, semua tipe isian, Short Answer, Diagram Label). Isian menerima variasi huruf besar/kecil, ejaan British/American, dan mengecek batas kata.
- **2 chapter lengkap**: Ch.3 True/False/Not Given dan Ch.6 Matching Headings (8 bagian: Objectives sampai Quiz). Chapter lain berstatus "Coming soon".
- **Library**: 3 set orisinal "Buatan sendiri" (11, 10, dan 13 soal). Ada filter, pencarian, sortir, serta status dan skor terbaik.
- **Import**: tombol Copy AI prompt, Copy template, validasi dengan pesan error per field, pratinjau yang bisa diedit, label "AI key, please verify", impor/ekspor massal.
- **Laporan hasil**: skor, estimasi band, waktu, grafik per tipe soal, pola kesalahan, jebakan terbanyak, perbandingan dengan latihan sebelumnya, saran yang bisa diklik, 4 tombol aksi.
- **Timer**: countdown/stopwatch, pause, peringatan 5 dan 1 menit, waktu per soal, timer fokus Pomodoro 25/5 (tercatat sebagai jam belajar).
- **Dashboard**: Daily Mission (bisa diedit), statistik hari ini, streak, Continue, rekomendasi, skill terlemah, grafik 7 hari, badge, hitung mundur ujian.
- Review Kesalahan, Bookmark, Progress, Resources (bisa ditambah/diubah/dihapus), Pengaturan, dark mode, ukuran font, toggle EN / ID / EN+ID.
- **Data**: tersimpan otomatis di browser. Ada ekspor/impor cadangan, dan sinkron cloud opsional lewat Supabase.

## Tambahan tahap 2
- **Listening**: pemutar audio (play/pause, mundur 10 detik, kecepatan 0.75x/1x/1.25x). Jika belum ada audio, percakapan dibacakan oleh suara browser. Kamu bisa melampirkan MP3 sendiri di halaman Start sebuah set Listening. Transkrip dengan kalimat jawaban yang di-highlight, plus mode **Dictation**. Tersedia 1 chapter dan 1 set Section 1.
- **Writing**: 3 tugas (Task 1 Academic dengan grafik, Task 1 GT surat, Task 2 esai). Editor dilengkapi penghitung kata, timer 20/40 menit, draf otomatis, riwayat versi, contoh band 6/7/8 dengan anotasi, checklist 4 kriteria, template, dan frasa penghubung. Tersedia 1 chapter.
- **Speaking**: Part 1 (5 topik), Part 2 (3 cue card dengan persiapan 1 menit lalu rekaman 2 menit otomatis), Part 3, contoh jawaban model, rekaman suara, penilaian diri, dan frasa berguna. Tersedia 1 chapter.
- **Vocabulary**: 48 kata dalam 4 topik, flashcard spaced repetition (Again/Hard/Good/Easy, maksimal 10 kartu baru per hari), dan My Word List. Tersedia 1 chapter.
- Daily Mission kini bisa memakai target flashcard, tulisan, rekaman, dan dikte.
- Rekaman suara dan MP3 hanya tersimpan di browser perangkat itu (IndexedDB). Keduanya tidak ikut file backup maupun sinkron cloud.

## Study Guide (panduan belajar IELTS lengkap)
Menu **Study Guide** berisi panduan belajar lengkap, bisa dibaca dalam bahasa Inggris, Indonesia, atau keduanya (tombol EN / ID di atas):
- **Mulai di sini:** apa itu IELTS, Academic vs General Training, format tes 2026 (berbasis komputer), cara penilaian band (tabel skor mentah ke band, kriteria Writing dan Speaking), cara menentukan level dan target.
- **Strategi per skill:** Listening, Reading, Writing Task 1 (laporan dan surat), Writing Task 2 (esai), Speaking.
- **Fondasi bahasa:** kosakata dan grammar, termasuk kesalahan umum pelajar Indonesia.
- **Rencana & hari ujian:** rutinitas harian, rencana belajar 4/8/12 minggu yang bisa dicentang (progres tersimpan), sumber latihan, persiapan minggu terakhir dan hari H.
Ada kolom pencarian, tanda "sudah dibaca", dan tombol "Practise this in the app" di tiap bagian.

**Supaya terasa seperti aplikasi di HP:** buka link Netlify/GitHub Pages-mu di Chrome (Android) atau Safari (iPhone), lalu pilih *Add to Home Screen* / *Tambahkan ke Layar Utama*. Ikonnya muncul seperti aplikasi biasa. Tidak perlu Claude Pro.

## Tambahan tahap 3
- **Mock Test** (menu Mock Test): Reading 60 menit (pilih maks. 3 passage), Listening (semua section yang dipilih, waktu 7,5 menit per section + 2 menit cek, sesuai format komputer), Writing 60 menit (Task 1 + Task 2, autosave).
- **Full mock test**: Listening → Reading → Writing → Speaking (perkiraan sendiri), lalu band keseluruhan dibulatkan seperti IELTS (.25 → .5, .75 → band berikutnya). Bisa dilanjutkan kapan saja dari halaman Mock Test.
- **Placement test** 10 soal (muncul di onboarding, atau di Settings > Retake placement test). Hasilnya menentukan level dan jalur belajar yang disarankan.
- **Grammar**: 6 topik (articles, subject-verb agreement, tenses, countable/uncountable, prepositions, word forms), masing-masing dengan penjelasan EN/ID, kesalahan umum pelajar Indonesia, dan 5 latihan interaktif. Ditambah chapter 7 "Common errors of Indonesian learners".
- **Progress**: kalender belajar (heatmap 26 minggu), grafik menit belajar dan akurasi 7/30 hari, tren band per skill, riwayat full mock.
- **Badge baru**: placement selesai, grammar sempurna, mock test pertama, full mock selesai, band naik.
- Catatan: makin banyak set Listening/Reading yang kamu impor, makin mirip mock test dengan ujian asli (40 soal). Saat ini set bawaan baru 3 Reading + 1 Listening, jadi mock-nya masih versi mini.

## Impor soal Listening dari buku
Gunakan Copy AI prompt seperti biasa, lalu lampirkan audioscript (transkrip) dari bagian belakang buku beserta soal dan kuncinya. AI akan membuat set dengan `"skill": "listening"` dan `transcript`. Setelah set disimpan, buka halaman Start set tersebut dan klik **Attach audio file** untuk melampirkan MP3 dari buku.

## Cara hosting gratis (supaya bisa dibuka dari HP dan laptop)
**Netlify Drop (paling mudah):**
1. Buka https://app.netlify.com/drop dan daftar gratis.
2. Seret **folder** `ielts-app` (yang berisi `index.html`) ke halaman itu.
3. Kamu langsung dapat link `https://nama-acak.netlify.app`. Nama bisa diganti di Site settings.
4. Untuk update: buka situsnya di Netlify, pilih Deploys, lalu seret folder baru.

**GitHub Pages:** buat repo, unggah `index.html`, lalu buka Settings, Pages, pilih branch `main`. Link jadi `https://username.github.io/nama-repo`.

Bisa juga dibuka langsung dengan klik dua kali `index.html` (offline).

> Data latihan tersimpan per browser per alamat. Kalau ganti link atau perangkat, gunakan **Settings, Export all progress** lalu Import, atau aktifkan Cloud sync.

## Sinkron antar perangkat (opsional, gratis)
Ikuti panduan di **Settings, Cloud sync** (sekitar 5 menit): buat proyek Supabase, jalankan SQL yang disediakan, tempel Project URL dan anon key, lalu buat akun dan sign in di setiap perangkat. Progres akan tersinkron otomatis. Aplikasi tetap berfungsi penuh tanpa fitur ini.

## Menambah soal (tanpa Claude Pro)
1. Buka **Library, Import questions**, lalu klik **Copy AI prompt**.
2. Tempel prompt itu di AI chat gratis (Claude, ChatGPT, Gemini), lalu tempel teks bacaan, soal, dan kunci jawaban dari website atau PDF.
3. Salin JSON hasilnya ke kotak **Paste JSON**, klik **Validate & preview**, periksa kunci jawaban, lalu **Save to Library**.
Jika AI yang menentukan jawabannya (bukan dari kunci resmi), set akan diberi label "please verify".

## Menambah chapter atau set bawaan (untuk developer)
Semua konten ada di blok JSON `<script type="application/json" id="app-content">` di dalam `index.html`, terpisah dari kode:
- `chapters[]`: ubah `"status": "soon"` menjadi `"available"`, lalu isi `sections` (objectives, content, strategy, examples, mistakes, summary) dengan blok `{"t":"p","en":"...","id":"..."}`, `{"t":"ul","items":[...]}`, `{"t":"table",...}`, `{"t":"tip",...}`, atau `{"t":"example",...}`. Tambahkan `quiz` (`q`, `options`, `correct` = indeks, `explanation`) dan `set` (id set latihan). Contohnya bisa ditiru dari `reading-ch3`.
- `sets[]`: set bawaan dengan format yang sama seperti Import.
Lebih mudah lagi: edit `src/content-chapters.js` / `src/content-sets.js` di folder `source`, lalu jalankan `node build.js` untuk membuat ulang `dist/index.html`. Konten tahap 2 ada di `content-listening.js`, `content-writing.js`, `content-speaking.js`, dan `content-vocab.js`.

## Selanjutnya
Ketiga tahap sudah selesai. Ide lanjutan (kalau mau): lebih banyak set bawaan, chapter Reading/Listening lain yang masih "coming soon", dan audio MP3 asli untuk Listening.
