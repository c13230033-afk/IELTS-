// IELTS Study Guide: original content written for this app. Facts checked against official IELTS pages (Dec 2026).
const p = (en, id) => ({ t: 'p', en, id });
const h = (en, id) => ({ t: 'h', en, id });
const ul = (items) => ({ t: 'ul', items: items.map(([en, id]) => ({ en, id })) });
const ol = (items) => ({ t: 'ol', items: items.map(([en, id]) => ({ en, id })) });
const tip = (en, id) => ({ t: 'tip', en, id });
const table = (head, rows) => ({ t: 'table', head, rows });

const groups = [
  { id: 'start', en: 'Start here', id_: 'Mulai di sini' },
  { id: 'skills', en: 'Skill strategies', id_: 'Strategi per skill' },
  { id: 'language', en: 'Language foundations', id_: 'Fondasi bahasa' },
  { id: 'plan', en: 'Planning & exam day', id_: 'Rencana & hari ujian' }
];

const sections = [
  // ===================== START HERE =====================
  { id: 'about', group: 'start', mins: 6, title: 'What IELTS is and which test to take', practice: [['#/placement', 'Take the placement test']], blocks: [
    p('IELTS (International English Language Testing System) measures how well you can use English to study, work or live in an English-speaking environment. You receive a band score from 0 to 9 for each of the four skills and an overall band.',
      'IELTS (International English Language Testing System) mengukur kemampuanmu memakai bahasa Inggris untuk kuliah, bekerja, atau tinggal di lingkungan berbahasa Inggris. Kamu mendapat band 0 sampai 9 untuk tiap skill dan satu band keseluruhan (overall).'),
    h('Academic or General Training?', 'Academic atau General Training?'),
    table(['', 'Academic', 'General Training'], [
      ['Used for', 'University (S1/S2/S3), scholarships, professional registration (e.g. doctors, nurses)', 'Work, migration, secondary school, vocational training'],
      ['Listening & Speaking', 'Same test', 'Same test'],
      ['Reading', '3 long academic passages', 'Several shorter everyday and work texts, then one longer text'],
      ['Writing Task 1', 'Describe a chart, table, map or process', 'Write a letter (formal, semi-formal or informal)'],
      ['Writing Task 2', 'Essay', 'Essay (topics are a little more general)']
    ]),
    tip('Always check the exact requirement of your university, scholarship or visa: which version (Academic or GT), the overall band, and the minimum band for each skill (e.g. "6.5 overall, no band below 6.0").',
      'Selalu cek syarat persis dari kampus, beasiswa, atau visa tujuanmu: versi apa (Academic atau GT), band overall, dan band minimal per skill (misalnya "6.5 overall, tidak ada skill di bawah 6.0").'),
    h('How the test is delivered (2026)', 'Cara tes dilaksanakan (2026)'),
    ul([
      ['Since mid-2026 IELTS is delivered on computer at test centres. Paper-based tests are being phased out; in some locations you can choose to handwrite only the Writing section.', 'Sejak pertengahan 2026 IELTS dikerjakan di komputer di test centre. Tes berbasis kertas dihentikan bertahap; di beberapa lokasi kamu bisa memilih menulis tangan khusus untuk bagian Writing.'],
      ['Speaking is always a live, face-to-face conversation with an examiner (or by video call at some centres). It can be on the same day or up to 7 days before or after the other parts.', 'Speaking selalu berupa percakapan langsung dengan examiner (atau lewat video call di beberapa centre). Jadwalnya bisa di hari yang sama atau sampai 7 hari sebelum atau sesudah bagian lain.'],
      ['Results usually arrive in 1 to 5 days. Most institutions accept a result for 2 years.', 'Hasil biasanya keluar dalam 1 sampai 5 hari. Kebanyakan institusi menerima hasil selama 2 tahun.'],
      ['Some centres offer One Skill Retake: you can retake one skill within 60 days instead of the whole test. Check if your centre and your institution accept it.', 'Beberapa centre menyediakan One Skill Retake: kamu bisa mengulang satu skill saja dalam 60 hari tanpa mengulang semua. Cek apakah centre dan institusimu menerimanya.']
    ]),
    tip('In Indonesia you can register through the official British Council or IDP websites. Fees and dates change, so check them there (links are on the Resources page).', 'Di Indonesia kamu bisa mendaftar lewat situs resmi British Council atau IDP. Biaya dan jadwal bisa berubah, jadi cek langsung di sana (link ada di halaman Resources).')
  ] },
  { id: 'format', group: 'start', mins: 5, title: 'Test format at a glance', blocks: [
    p('The whole test takes about 2 hours 45 minutes. Listening, Reading and Writing are taken in one sitting with no breaks between them.', 'Seluruh tes memakan waktu sekitar 2 jam 45 menit. Listening, Reading, dan Writing dikerjakan dalam satu sesi tanpa jeda di antaranya.'),
    table(['Section', 'Time', 'What you do'], [
      ['**Listening**', '~30 min (+2 min to check on computer)', '4 parts, 40 questions. Part 1: everyday conversation (e.g. booking). Part 2: everyday monologue (e.g. a tour guide). Part 3: academic conversation (students and a tutor). Part 4: academic lecture. The recording is played **once**.'],
      ['**Reading**', '60 min', '40 questions. Academic: 3 long passages. GT: short everyday texts, work texts, then one long text. No extra time to transfer answers.'],
      ['**Writing**', '60 min', 'Task 1 (min. 150 words, ~20 min) and Task 2 (min. 250 words, ~40 min). Task 2 counts twice as much as Task 1.'],
      ['**Speaking**', '11 to 14 min', 'Part 1: questions about you (4–5 min). Part 2: 1 minute to prepare, then speak alone for 1–2 minutes on a cue card. Part 3: a deeper discussion linked to Part 2 (4–5 min).']
    ]),
    h('Question types you will meet', 'Tipe soal yang akan kamu temui'),
    ul([
      ['Listening: form/note/table completion, multiple choice, matching, map or plan labelling, sentence completion.', 'Listening: melengkapi form/catatan/tabel, pilihan ganda, matching, melabeli peta atau denah, melengkapi kalimat.'],
      ['Reading: True/False/Not Given, Yes/No/Not Given, matching headings, matching information, matching features, sentence/summary completion, multiple choice, short answers, diagram labelling.', 'Reading: True/False/Not Given, Yes/No/Not Given, matching headings, matching information, matching features, melengkapi kalimat/ringkasan, pilihan ganda, jawaban singkat, melabeli diagram.']
    ]),
    tip('All these types are in this app. Use Library filters to practise one type at a time.', 'Semua tipe ini ada di aplikasi ini. Pakai filter di Library untuk latihan satu tipe sekaligus.')
  ] },
  { id: 'scoring', group: 'start', mins: 8, title: 'How band scores work', blocks: [
    p('Each skill gets a band from 0 to 9, in half bands (5.5, 6.0, 6.5...). The overall band is the average of the four skills, rounded to the nearest half band. An average ending in .25 rounds up to .5, and one ending in .75 rounds up to the next whole band.', 'Tiap skill mendapat band 0 sampai 9, dengan kelipatan setengah (5.5, 6.0, 6.5...). Band overall adalah rata-rata empat skill, dibulatkan ke setengah band terdekat. Rata-rata yang berakhiran .25 dibulatkan ke .5, dan yang berakhiran .75 dibulatkan ke band bulat berikutnya.'),
    table(['Listening', 'Reading', 'Writing', 'Speaking', 'Average', 'Overall'], [
      ['6.5', '6.5', '5.5', '6.0', '6.125', '**6.0**'],
      ['6.5', '7.0', '6.0', '6.5', '6.5', '**6.5**'],
      ['7.0', '6.5', '6.0', '6.5', '6.5', '**6.5**'],
      ['7.0', '7.0', '6.0', '7.0', '6.75', '**7.0**']
    ]),
    h('Listening and Reading: raw score to band (approximate)', 'Listening dan Reading: skor mentah ke band (perkiraan)'),
    p('Each correct answer is 1 mark out of 40. The exact conversion changes slightly from test to test, so treat these numbers as a guide.', 'Tiap jawaban benar bernilai 1 dari 40. Konversi persisnya sedikit berbeda di tiap tes, jadi anggap angka ini sebagai panduan.'),
    table(['Band', 'Listening', 'Academic Reading', 'GT Reading'], [
      ['5.0', '16–17', '15–18', '23–26'], ['5.5', '18–22', '19–22', '27–29'], ['6.0', '23–25', '23–26', '30–31'],
      ['6.5', '26–29', '27–29', '32–33'], ['7.0', '30–31', '30–32', '34–35'], ['7.5', '32–34', '33–34', '36'],
      ['8.0', '35–36', '35–36', '37–38'], ['8.5', '37–38', '37–38', '39'], ['9.0', '39–40', '39–40', '40']
    ]),
    h('Writing: four criteria, 25% each', 'Writing: empat kriteria, masing-masing 25%'),
    ul([
      ['**Task Achievement (T1) / Task Response (T2):** did you answer every part of the question, with a clear overview (T1) or a clear position developed with reasons and examples (T2)?', '**Task Achievement (T1) / Task Response (T2):** apakah kamu menjawab semua bagian soal, dengan overview yang jelas (T1) atau posisi yang jelas dan dikembangkan dengan alasan serta contoh (T2)?'],
      ['**Coherence and Cohesion:** logical paragraphs, one main idea per paragraph, linking words used naturally (not in every sentence).', '**Coherence and Cohesion:** paragraf logis, satu ide utama per paragraf, kata penghubung dipakai secara alami (tidak di setiap kalimat).'],
      ['**Lexical Resource:** a range of precise vocabulary, good collocations, correct spelling and word forms.', '**Lexical Resource:** kosakata yang beragam dan tepat, kolokasi yang benar, ejaan dan bentuk kata yang benar.'],
      ['**Grammatical Range and Accuracy:** a mix of simple and complex sentences, and most sentences free of errors.', '**Grammatical Range and Accuracy:** campuran kalimat sederhana dan kompleks, dan sebagian besar kalimat bebas kesalahan.']
    ]),
    h('Speaking: four criteria, 25% each', 'Speaking: empat kriteria, masing-masing 25%'),
    ul([
      ['**Fluency and Coherence:** speaking at length without long pauses, ideas connected logically.', '**Fluency and Coherence:** berbicara panjang tanpa jeda lama, ide terhubung dengan logis.'],
      ['**Lexical Resource:** enough vocabulary to discuss topics, including less common words and idiomatic phrases used correctly.', '**Lexical Resource:** kosakata cukup untuk membahas topik, termasuk kata yang kurang umum dan ungkapan idiomatik yang dipakai dengan benar.'],
      ['**Grammatical Range and Accuracy:** varied structures (conditionals, relative clauses, different tenses) with few errors.', '**Grammatical Range and Accuracy:** struktur beragam (conditional, relative clause, berbagai tense) dengan sedikit kesalahan.'],
      ['**Pronunciation:** easy to understand, with clear word stress, sentence stress and intonation. Your accent itself is not a problem.', '**Pronunciation:** mudah dipahami, dengan penekanan kata, penekanan kalimat, dan intonasi yang jelas. Aksenmu sendiri tidak masalah.']
    ]),
    tip('Rough guide to what bands mean: 5 = modest user (gets the overall meaning, many mistakes); 6 = competent user (effective, with some errors); 7 = good user (handles complex language well, occasional errors); 8 = very good user (rare errors).', 'Panduan kasar arti band: 5 = pengguna terbatas (paham makna umum, banyak kesalahan); 6 = pengguna kompeten (efektif, ada beberapa kesalahan); 7 = pengguna baik (mampu bahasa kompleks, sesekali salah); 8 = pengguna sangat baik (jarang salah).')
  ] },
  { id: 'diagnose', group: 'start', mins: 5, title: 'Find your level and set a target', practice: [['#/placement', 'Placement test'], ['#/mock', 'Mock Test'], ['#/settings', 'Set target & exam date']], blocks: [
    ol([
      ['**Take the placement test** in this app (5 minutes) for a quick level check.', '**Kerjakan placement test** di aplikasi ini (5 menit) untuk cek level cepat.'],
      ['**Do one timed Reading and one Listening set in Exam mode.** Note your raw score and estimated band.', '**Kerjakan satu set Reading dan satu set Listening dalam mode Ujian.** Catat skor mentah dan estimasi band.'],
      ['**Write one Task 2 essay in 40 minutes** and record one Speaking Part 2 answer. Compare them with the samples and checklists.', '**Tulis satu esai Task 2 dalam 40 menit** dan rekam satu jawaban Speaking Part 2. Bandingkan dengan contoh dan checklist.'],
      ['**Find the gap:** target band minus current band for each skill. Spend most of your time on the skill with the biggest gap, but practise all four every week.', '**Temukan selisihnya:** band target dikurangi band sekarang untuk tiap skill. Habiskan sebagian besar waktu di skill dengan selisih terbesar, tetapi latih keempatnya setiap minggu.'],
      ['**Set your target band and exam date** in Settings so the dashboard can count down and suggest tasks.', '**Atur target band dan tanggal ujian** di Settings agar dashboard bisa menghitung mundur dan memberi saran.']
    ]),
    h('How long does it take to improve?', 'Berapa lama untuk naik band?'),
    p('It depends on your starting level and how much you study. As a rough guide, many learners need around 2 to 3 months of regular, focused study (1–2 hours a day) to move up half a band, and more time at higher levels. Steady daily practice beats occasional long sessions.', 'Tergantung level awal dan seberapa banyak kamu belajar. Sebagai gambaran kasar, banyak pelajar butuh sekitar 2 sampai 3 bulan belajar rutin dan fokus (1–2 jam sehari) untuk naik setengah band, dan lebih lama di level tinggi. Latihan harian yang konsisten lebih efektif daripada sesi panjang yang jarang.'),
    tip('Be realistic: if your exam is in 4 weeks and you are at 5.5, aim to secure 6.0 with good technique rather than jump to 7.5.', 'Realistis saja: jika ujianmu 4 minggu lagi dan kamu di 5.5, fokus amankan 6.0 dengan teknik yang baik, bukan langsung lompat ke 7.5.')
  ] },

  // ===================== SKILLS =====================
  { id: 'listening', group: 'skills', mins: 10, title: 'Listening: strategies', practice: [['#/library?skill=listening', 'Listening sets'], ['#/dictation', 'Dictation'], ['#/chapter/listening-ch2', 'Chapter: Section 1']], blocks: [
    h('Before each part', 'Sebelum tiap bagian'),
    ul([
      ['Use the reading time to read the questions. Underline key words and **predict the answer type**: a number, a name, a date, a noun, a plural?', 'Pakai waktu baca untuk membaca soal. Garis bawahi kata kunci dan **tebak jenis jawabannya**: angka, nama, tanggal, kata benda, bentuk jamak?'],
      ['Check the word limit, e.g. "NO MORE THAN TWO WORDS AND/OR A NUMBER". Going over the limit makes the answer wrong.', 'Cek batas kata, misalnya "NO MORE THAN TWO WORDS AND/OR A NUMBER". Melewati batas membuat jawaban salah.'],
      ['For multiple choice, think of synonyms for each option. The audio rarely uses the same words as the options.', 'Untuk pilihan ganda, pikirkan sinonim tiap opsi. Audio jarang memakai kata yang sama persis dengan opsinya.']
    ]),
    h('While listening', 'Saat mendengarkan'),
    ul([
      ['Answers come **in order**. If you miss one, let it go and move to the next question; do not lose the next three.', 'Jawaban muncul **berurutan**. Jika terlewat satu, lepaskan dan lanjut ke soal berikutnya; jangan sampai kehilangan tiga soal berikutnya.'],
      ['Watch for **distractors and self-corrections**: "The meeting is on Tuesday... oh no, sorry, it was moved to Thursday." The final information is the answer.', 'Waspadai **pengecoh dan koreksi diri**: "The meeting is on Tuesday... oh no, sorry, it was moved to Thursday." Informasi terakhir adalah jawabannya.'],
      ['Listen for **signpost words** that announce the next point: "first of all", "moving on to", "the main reason is", "however".', 'Dengarkan **kata penanda** yang mengumumkan poin berikutnya: "first of all", "moving on to", "the main reason is", "however".'],
      ['Names are often spelled out letter by letter. Practise the English alphabet, especially A/E/I, G/J, and double letters ("double S").', 'Nama sering dieja huruf demi huruf. Latih alfabet Inggris, terutama A/E/I, G/J, dan huruf ganda ("double S").'],
      ['Numbers: 13 vs 30, 15 vs 50 (listen for the stress: thir-TEEN vs THIR-ty). Phone numbers may use "oh" for 0 and "double 5".', 'Angka: 13 vs 30, 15 vs 50 (dengarkan penekanan: thir-TEEN vs THIR-ty). Nomor telepon bisa memakai "oh" untuk 0 dan "double 5".']
    ]),
    h('Spelling and grammar count', 'Ejaan dan grammar dihitung'),
    p('A misspelled answer is wrong. Check plurals (if the audio says "bags", "bag" is wrong), and make sure the word fits the sentence grammatically. British and American spellings are both accepted.', 'Jawaban yang salah eja dianggap salah. Cek bentuk jamak (jika audio bilang "bags", "bag" salah), dan pastikan kata cocok secara grammar di kalimat. Ejaan British dan American sama-sama diterima.'),
    h('On computer', 'Di komputer'),
    p('You type answers while you listen, and you get about 2 minutes at the end to check. There is no 10-minute transfer time as in the old paper test, so write final answers immediately.', 'Kamu mengetik jawaban sambil mendengarkan, dan mendapat sekitar 2 menit di akhir untuk mengecek. Tidak ada waktu transfer 10 menit seperti tes kertas lama, jadi tulis jawaban final saat itu juga.'),
    h('How to practise', 'Cara berlatih'),
    ol([
      ['Do a set in Exam mode (no pausing).', 'Kerjakan satu set di mode Ujian (tanpa pause).'],
      ['Check answers, then listen again with the transcript and find where each answer was.', 'Cek jawaban, lalu dengarkan lagi dengan transkrip dan temukan letak tiap jawaban.'],
      ['Do dictation on the hardest lines: write every word you hear.', 'Lakukan dikte pada kalimat tersulit: tulis setiap kata yang kamu dengar.'],
      ['Shadow: repeat the speaker sentence by sentence. This trains your ear and your speaking.', 'Shadowing: tirukan pembicara kalimat demi kalimat. Ini melatih telinga dan speaking-mu.'],
      ['Listen to varied accents (British, Australian, North American) daily: podcasts, news, lectures, 15–20 minutes.', 'Dengarkan berbagai aksen (British, Australia, Amerika Utara) setiap hari: podcast, berita, kuliah, 15–20 menit.']
    ])
  ] },
  { id: 'reading', group: 'skills', mins: 12, title: 'Reading: strategies', practice: [['#/library?skill=reading', 'Reading sets'], ['#/chapter/reading-ch3', 'Chapter: True/False/Not Given'], ['#/chapter/reading-ch6', 'Chapter: Matching Headings']], blocks: [
    h('Time management', 'Manajemen waktu'),
    ul([
      ['Academic: about 20 minutes per passage. Passage 3 is usually the hardest, so do not spend 30 minutes on Passage 1.', 'Academic: sekitar 20 menit per passage. Passage 3 biasanya paling sulit, jadi jangan habiskan 30 menit di Passage 1.'],
      ['Never leave a blank: there is no penalty for a wrong answer. Guess, flag it, and come back if you have time.', 'Jangan biarkan kosong: tidak ada pengurangan nilai untuk jawaban salah. Tebak, tandai, dan kembali jika ada waktu.'],
      ['Answers go straight in on the computer; there is no extra transfer time.', 'Di komputer jawaban langsung diisi; tidak ada waktu transfer tambahan.']
    ]),
    h('Skimming and scanning', 'Skimming dan scanning'),
    ul([
      ['**Skim** (2–3 minutes): read the title, the first sentence of each paragraph and the last paragraph to understand the topic and the structure.', '**Skimming** (2–3 menit): baca judul, kalimat pertama tiap paragraf, dan paragraf terakhir untuk memahami topik dan struktur.'],
      ['**Scan**: look quickly for names, numbers, dates and capital letters that appear in the question, then read around them carefully.', '**Scanning**: cari cepat nama, angka, tanggal, dan huruf kapital yang ada di soal, lalu baca teliti di sekitarnya.'],
      ['Most questions are **paraphrased**: the passage says "the number of visitors fell sharply", the question says "there was a significant decrease in tourism".', 'Sebagian besar soal **diparafrase**: teks bilang "the number of visitors fell sharply", soal bilang "there was a significant decrease in tourism".']
    ]),
    h('True / False / Not Given (and Yes / No / Not Given)', 'True / False / Not Given (dan Yes / No / Not Given)'),
    ul([
      ['**True / Yes:** the passage says the same thing in different words.', '**True / Yes:** teks menyatakan hal yang sama dengan kata berbeda.'],
      ['**False / No:** the passage says the **opposite**, or something that cannot also be true.', '**False / No:** teks menyatakan **kebalikannya**, atau sesuatu yang tidak mungkin sama-sama benar.'],
      ['**Not Given:** the passage does not tell us. Do not use your own knowledge.', '**Not Given:** teks tidak memberi tahu. Jangan pakai pengetahuan sendiri.'],
      ['Watch qualifiers: all/some/most, always/often, only, the first. "Some scientists believe" is not "scientists have proved".', 'Perhatikan kata pembatas: all/some/most, always/often, only, the first. "Some scientists believe" tidak sama dengan "scientists have proved".'],
      ['Yes/No/Not Given is about the **writer\'s opinion**; True/False/Not Given is about **facts**.', 'Yes/No/Not Given tentang **pendapat penulis**; True/False/Not Given tentang **fakta**.']
    ]),
    h('Matching headings', 'Matching headings'),
    ul([
      ['Do this question type first: it gives you a map of the whole passage.', 'Kerjakan tipe soal ini lebih dulu: ia memberimu peta seluruh passage.'],
      ['Summarise each paragraph in 5 words before looking at the list. Choose the heading for the **main idea**, not a detail mentioned once.', 'Ringkas tiap paragraf dalam 5 kata sebelum melihat daftar. Pilih heading untuk **ide utama**, bukan detail yang disebut sekali.'],
      ['Cross out headings you have used, and be careful with headings that share a word with the paragraph: that is often a trap.', 'Coret heading yang sudah dipakai, dan hati-hati dengan heading yang punya kata sama dengan paragraf: itu sering jebakan.']
    ]),
    h('Completion questions', 'Soal melengkapi (completion)'),
    ul([
      ['Copy words **exactly** from the passage; do not change their form.', 'Salin kata **persis** dari teks; jangan ubah bentuknya.'],
      ['Respect the word limit and check that the sentence is grammatical with your answer.', 'Patuhi batas kata dan pastikan kalimat tetap benar secara grammar dengan jawabanmu.'],
      ['For summaries with a word box, decide first what part of speech each gap needs (noun, adjective, verb).', 'Untuk ringkasan dengan kotak kata, tentukan dulu jenis kata yang dibutuhkan tiap celah (noun, adjective, verb).']
    ]),
    h('General Training Reading', 'Reading General Training'),
    p('Sections 1 and 2 are short practical texts (notices, adverts, workplace policies). They are easier, so aim to finish them in about 30–35 minutes and leave enough time for the long text in Section 3. GT needs more correct answers for the same band.', 'Bagian 1 dan 2 berisi teks praktis pendek (pengumuman, iklan, kebijakan kantor). Lebih mudah, jadi usahakan selesai sekitar 30–35 menit dan sisakan waktu untuk teks panjang di bagian 3. GT butuh lebih banyak jawaban benar untuk band yang sama.'),
    tip('Build reading speed outside practice tests: read one article a day from a quality English source (science, education, environment) and write a one-sentence summary.', 'Bangun kecepatan membaca di luar latihan soal: baca satu artikel sehari dari sumber berbahasa Inggris yang berkualitas (sains, pendidikan, lingkungan) lalu tulis ringkasan satu kalimat.')
  ] },
  { id: 'writing1', group: 'skills', mins: 10, title: 'Writing Task 1: report (Academic) and letter (GT)', practice: [['#/writing', 'Writing tasks with samples']], blocks: [
    h('Academic: a four-paragraph report', 'Academic: laporan empat paragraf'),
    ol([
      ['**Introduction (1 sentence):** paraphrase the task. "The bar chart compares how people in four cities travelled to work in 2010 and 2020."', '**Introduction (1 kalimat):** parafrasekan soal. "The bar chart compares how people in four cities travelled to work in 2010 and 2020."'],
      ['**Overview (2 sentences):** the main trends or the biggest differences, **with no numbers**. Without an overview, Task Achievement is usually limited to band 5.', '**Overview (2 kalimat):** tren utama atau perbedaan terbesar, **tanpa angka**. Tanpa overview, Task Achievement biasanya terbatas di band 5.'],
      ['**Body 1 and Body 2:** group the data logically (e.g. increases vs decreases, or city A and B vs C and D) and support with key numbers.', '**Body 1 dan Body 2:** kelompokkan data secara logis (misalnya naik vs turun, atau kota A dan B vs C dan D) dan dukung dengan angka penting.']
    ]),
    ul([
      ['Do not describe every number. Select and compare.', 'Jangan jelaskan setiap angka. Pilih dan bandingkan.'],
      ['Do not give opinions or reasons that are not in the chart.', 'Jangan beri opini atau alasan yang tidak ada di grafik.'],
      ['Write 160–190 words in about 20 minutes.', 'Tulis 160–190 kata dalam sekitar 20 menit.']
    ]),
    table(['Purpose', 'Useful language'], [
      ['Trend', 'rose steadily, increased sharply, fell slightly, declined gradually, fluctuated, levelled off, peaked at'],
      ['Comparison', 'twice as many as, slightly higher than, by far the largest, in contrast, whereas'],
      ['Approximation', 'just over a quarter, nearly half, roughly 40%, the vast majority'],
      ['Process / map', 'is first collected, is then heated, finally; was replaced by, was converted into, to the north of']
    ]),
    h('General Training: a letter', 'General Training: surat'),
    ul([
      ['Cover **all three bullet points** in the task, each in its own paragraph.', 'Bahas **ketiga poin** di soal, masing-masing di paragrafnya sendiri.'],
      ['State the purpose in the first lines: "I am writing to complain about..." / "I am writing to ask whether..."', 'Sebutkan tujuan di baris awal: "I am writing to complain about..." / "I am writing to ask whether..."'],
      ['Choose the right tone. Formal (a manager or company you do not know): "Dear Sir or Madam" ... "Yours faithfully". Semi-formal (a neighbour, a teacher you know): "Dear Mr Lee" ... "Yours sincerely". Informal (a friend): "Dear Sam" ... "Best wishes".', 'Pilih nada yang tepat. Formal (manajer atau perusahaan yang tidak kamu kenal): "Dear Sir or Madam" ... "Yours faithfully". Semi-formal (tetangga, guru yang kamu kenal): "Dear Mr Lee" ... "Yours sincerely". Informal (teman): "Dear Sam" ... "Best wishes".']
    ])
  ] },
  { id: 'writing2', group: 'skills', mins: 12, title: 'Writing Task 2: the essay', practice: [['#/writing', 'Writing tasks with samples'], ['#/chapter/writing-ch6', 'Chapter: Task 2 planning'], ['#/mock-writing', 'Writing mock (60 min)']], blocks: [
    h('Recognise the question type', 'Kenali tipe soal'),
    table(['Type', 'Typical wording', 'What to do'], [
      ['Opinion', 'To what extent do you agree or disagree?', 'Give a clear position in the introduction and keep it to the end.'],
      ['Discussion', 'Discuss both views and give your own opinion.', 'One paragraph for each view, and your opinion in the intro and conclusion.'],
      ['Advantages / disadvantages', 'Do the advantages outweigh the disadvantages?', 'Discuss both sides and say clearly which is stronger.'],
      ['Problem / solution (or cause / solution)', 'What are the problems? How can they be solved?', 'One paragraph for problems/causes, one for solutions linked to them.'],
      ['Two-part question', 'Why is this happening? Is it a positive development?', 'Answer **both** questions, one body paragraph each.']
    ]),
    h('Plan for 5 minutes, write for 30, check for 5', 'Rencanakan 5 menit, tulis 30 menit, cek 5 menit'),
    ol([
      ['**Introduction (2 sentences):** paraphrase the topic + your answer/position.', '**Introduction (2 kalimat):** parafrase topik + jawaban/posisimu.'],
      ['**Body 1 and Body 2:** topic sentence → explanation → specific example → link back to the question.', '**Body 1 dan Body 2:** topic sentence → penjelasan → contoh spesifik → kaitkan kembali ke soal.'],
      ['**Conclusion (1–2 sentences):** restate your position. No new ideas.', '**Conclusion (1–2 kalimat):** tegaskan kembali posisimu. Tanpa ide baru.']
    ]),
    ul([
      ['Aim for 260–300 words. Longer is not better if it brings more mistakes.', 'Target 260–300 kata. Lebih panjang belum tentu lebih baik jika membawa lebih banyak kesalahan.'],
      ['Develop **two ideas well** rather than listing five ideas without explanation.', 'Kembangkan **dua ide dengan baik** daripada mendaftar lima ide tanpa penjelasan.'],
      ['Use examples that sound realistic ("in many Indonesian cities, ..."), not invented statistics.', 'Pakai contoh yang realistis ("in many Indonesian cities, ..."), bukan statistik karangan.'],
      ['Avoid memorised templates and very informal language (gonna, a lot of stuff, etc.). Examiners notice memorised chunks.', 'Hindari template hafalan dan bahasa sangat informal (gonna, a lot of stuff, dll.). Examiner menyadari kalimat hafalan.']
    ]),
    tip('Spend the last 5 minutes checking your own common errors: articles (a/the), plurals, subject-verb agreement, tense consistency, and spelling.', 'Pakai 5 menit terakhir untuk mengecek kesalahan yang sering kamu buat: article (a/the), bentuk jamak, subject-verb agreement, konsistensi tense, dan ejaan.')
  ] },
  { id: 'speaking', group: 'skills', mins: 10, title: 'Speaking: strategies', practice: [['#/speaking', 'Speaking practice + recorder'], ['#/chapter/speaking-ch3', 'Chapter: Part 2 planning']], blocks: [
    h('Part 1 (4–5 minutes): you and your life', 'Part 1 (4–5 menit): kamu dan kehidupanmu'),
    ul([
      ['Answer in 2–3 sentences: **answer + reason + example/detail**. "Yes, I do. I usually cook on weekends because it helps me relax, and last Sunday I tried making rendang for the first time."', 'Jawab dalam 2–3 kalimat: **jawaban + alasan + contoh/detail**. "Yes, I do. I usually cook on weekends because it helps me relax, and last Sunday I tried making rendang for the first time."'],
      ['One-word answers ("Yes.") lower your fluency score; very long speeches waste time.', 'Jawaban satu kata ("Yes.") menurunkan skor fluency; jawaban terlalu panjang membuang waktu.']
    ]),
    h('Part 2 (3–4 minutes): the long turn', 'Part 2 (3–4 menit): monolog'),
    ul([
      ['You get 1 minute to make notes. Write **key words only**, one line per bullet point, plus a few good words you want to use.', 'Kamu mendapat 1 menit untuk membuat catatan. Tulis **kata kunci saja**, satu baris per poin, ditambah beberapa kata bagus yang ingin kamu pakai.'],
      ['Speak until the examiner stops you (up to 2 minutes). Tell it like a story: background → what happened → how you felt → why it matters.', 'Bicaralah sampai examiner menghentikanmu (hingga 2 menit). Ceritakan seperti kisah: latar → apa yang terjadi → perasaanmu → mengapa itu penting.'],
      ['If you run out of ideas, add details: who, where, when, sounds, colours, comparisons with today.', 'Jika kehabisan ide, tambahkan detail: siapa, di mana, kapan, suara, warna, perbandingan dengan sekarang.']
    ]),
    h('Part 3 (4–5 minutes): discussion', 'Part 3 (4–5 menit): diskusi'),
    ul([
      ['Questions are more abstract: society, the future, comparisons. Give an opinion, explain it, and consider another side.', 'Pertanyaan lebih abstrak: masyarakat, masa depan, perbandingan. Beri pendapat, jelaskan, dan pertimbangkan sisi lain.'],
      ['Useful frames: "It depends on...", "On the one hand..., but on the other...", "I would say that... mainly because...", "In the future, I expect...".', 'Kalimat bantu: "It depends on...", "On the one hand..., but on the other...", "I would say that... mainly because...", "In the future, I expect...".'],
      ['It is fine to buy thinking time naturally: "That\'s an interesting question. Let me think..."', 'Boleh mengulur waktu berpikir secara alami: "That\'s an interesting question. Let me think..."']
    ]),
    h('Common mistakes', 'Kesalahan umum'),
    ul([
      ['Memorised answers: examiners can tell, and they may change the topic.', 'Jawaban hafalan: examiner bisa tahu, dan mungkin mengganti topik.'],
      ['Speaking too fast to sound fluent. Clear and steady is better.', 'Bicara terlalu cepat agar terdengar lancar. Jelas dan stabil lebih baik.'],
      ['Mixing tenses when telling a past story, and forgetting he/she (Indonesian "dia" covers both).', 'Mencampur tense saat bercerita masa lalu, dan tertukar he/she (bahasa Indonesia "dia" mencakup keduanya).'],
      ['Final sounds disappearing: "work" vs "worked", "book" vs "books". Pronounce endings clearly.', 'Bunyi akhir yang hilang: "work" vs "worked", "book" vs "books". Ucapkan akhiran dengan jelas.']
    ]),
    tip('Record yourself 3 times a week, listen back, and score yourself with the checklist in the Speaking page. You will hear your own errors much more clearly.', 'Rekam dirimu 3 kali seminggu, dengarkan kembali, dan nilai dengan checklist di halaman Speaking. Kamu akan mendengar kesalahanmu jauh lebih jelas.')
  ] },

  // ===================== LANGUAGE =====================
  { id: 'vocab', group: 'language', mins: 7, title: 'Building vocabulary that scores', practice: [['#/vocab', 'Flashcards (spaced repetition)'], ['#/vocab?tab=my', 'My Word List']], blocks: [
    ul([
      ['Learn words in **collocations**, not alone: "make a decision", "heavy traffic", "a significant increase", "raise awareness".', 'Pelajari kata dalam **kolokasi**, bukan sendirian: "make a decision", "heavy traffic", "a significant increase", "raise awareness".'],
      ['Learn **word families**: economy, economic, economical, economically. Wrong word form is a common error.', 'Pelajari **keluarga kata**: economy, economic, economical, economically. Bentuk kata yang salah adalah kesalahan umum.'],
      ['Study by **topic**: environment, education, technology, health, work, cities, crime, media, globalisation, family.', 'Belajar per **topik**: lingkungan, pendidikan, teknologi, kesehatan, pekerjaan, kota, kriminalitas, media, globalisasi, keluarga.'],
      ['Use **spaced repetition**: 10 new words a day and review the due cards. In 3 months that is about 900 words you actually remember.', 'Pakai **spaced repetition**: 10 kata baru sehari dan ulangi kartu yang jatuh tempo. Dalam 3 bulan itu sekitar 900 kata yang benar-benar kamu ingat.'],
      ['Collect words from your own reading and listening practice into My Word List, with an example sentence.', 'Kumpulkan kata dari latihan reading dan listening-mu ke My Word List, lengkap dengan contoh kalimat.'],
      ['Precision beats "big words". Use a less common word only when you are sure of its meaning and collocation.', 'Ketepatan lebih penting daripada "kata sulit". Pakai kata yang kurang umum hanya jika kamu yakin arti dan kolokasinya.']
    ]),
    tip('Paraphrasing is the key skill in all four sections. Practise rewriting one sentence in three ways every day.', 'Parafrase adalah kunci di keempat bagian. Latih menulis ulang satu kalimat dengan tiga cara setiap hari.')
  ] },
  { id: 'grammar', group: 'language', mins: 7, title: 'Grammar for a higher band', practice: [['#/grammar', 'Grammar exercises'], ['#/chapter/grammar-ch7', 'Chapter: Common errors of Indonesian learners']], blocks: [
    p('For band 7 you need a mix of complex structures and **most sentences error-free**. Accuracy matters more than fancy grammar.', 'Untuk band 7 kamu butuh campuran struktur kompleks dan **sebagian besar kalimat bebas kesalahan**. Ketepatan lebih penting daripada grammar yang rumit.'),
    h('Structures worth mastering', 'Struktur yang perlu dikuasai'),
    ul([
      ['Relative clauses: "Students **who** work part-time often..."', 'Relative clause: "Students **who** work part-time often..."'],
      ['Conditionals: "**If** governments invested more in public transport, fewer people **would** drive."', 'Conditional: "**If** governments invested more in public transport, fewer people **would** drive."'],
      ['Concession: "**Although** online learning is flexible, it requires discipline." (never "although ... but")', 'Konsesi: "**Although** online learning is flexible, it requires discipline." (jangan "although ... but")'],
      ['Passive for reports and processes: "The water **is filtered** and then **stored**."', 'Pasif untuk laporan dan proses: "The water **is filtered** and then **stored**."'],
      ['Present perfect for change up to now: "Prices **have risen** since 2015."', 'Present perfect untuk perubahan sampai sekarang: "Prices **have risen** since 2015."']
    ]),
    h('Top errors of Indonesian learners', 'Kesalahan terbanyak pelajar Indonesia'),
    ul([
      ['Missing articles: "Government should → **The** government should".', 'Article hilang: "Government should" → "**The** government should".'],
      ['Missing plural -s: "many student → many student**s**".', 'Akhiran jamak -s hilang: "many student" → "many student**s**".'],
      ['Subject-verb agreement: "He go → He go**es**"; "The number of cars are → **is**".', 'Subject-verb agreement: "He go" → "He go**es**"; "The number of cars are" → "**is**".'],
      ['Tense: Indonesian uses time words; English changes the verb: "Yesterday I go → **went**".', 'Tense: bahasa Indonesia pakai keterangan waktu; bahasa Inggris mengubah kata kerja: "Yesterday I go" → "**went**".'],
      ['Uncountable nouns: "informations, advices, equipments" → information, advice, equipment.', 'Kata benda tak terhitung: "informations, advices, equipments" → information, advice, equipment.']
    ])
  ] },

  // ===================== PLAN & EXAM DAY =====================
  { id: 'routine', group: 'plan', mins: 5, title: 'A daily study routine', practice: [['#/', 'Daily Mission on the dashboard']], blocks: [
    table(['If you have...', 'Suggested routine'], [
      ['**60 minutes**', '10 min flashcards → 25 min one skill (rotate daily) → 15 min review mistakes → 10 min listening for fun or shadowing'],
      ['**2 hours**', '15 min flashcards → 40 min main skill → 30 min second skill → 20 min grammar or writing feedback → 15 min review mistakes'],
      ['**Weekend (3 hours)**', 'One mock test section under exam conditions + a full review of every wrong answer']
    ]),
    ul([
      ['Use the Focus timer (25 minutes study, 5 minutes break) to stay concentrated.', 'Pakai Focus timer (25 menit belajar, 5 menit istirahat) agar tetap fokus.'],
      ['Review mistakes is the most valuable part: understand **why** you were wrong (trap type), not just the right answer.', 'Review kesalahan adalah bagian paling berharga: pahami **mengapa** kamu salah (tipe jebakan), bukan hanya jawaban benarnya.'],
      ['Keep a streak: a short session every day is better than a long session once a week.', 'Jaga streak: sesi singkat setiap hari lebih baik daripada sesi panjang seminggu sekali.']
    ])
  ] },
  { id: 'plans', group: 'plan', mins: 4, title: 'Study plans: 4, 8 or 12 weeks', planner: true, blocks: [
    p('Choose a plan that matches the time until your exam. Tick each task when you finish it; your progress is saved. Each week links to the right part of the app.', 'Pilih rencana sesuai waktu sampai ujianmu. Centang tiap tugas setelah selesai; progresmu tersimpan. Tiap minggu terhubung ke bagian aplikasi yang tepat.')
  ] },
  { id: 'resources', group: 'plan', mins: 4, title: 'Where to find good practice material', practice: [['#/resources', 'Resources page'], ['#/import', 'Import questions']], blocks: [
    ul([
      ['**Official free practice tests** on the IELTS, British Council and IDP websites. These are the closest to the real exam.', '**Tes latihan gratis resmi** di situs IELTS, British Council, dan IDP. Ini yang paling mirip ujian asli.'],
      ['**Official Cambridge IELTS practice books** (the numbered series with answer keys and audio). Import their tests here with the Copy AI prompt on the Import page and tick "verified" after checking the answers.', '**Buku latihan resmi Cambridge IELTS** (seri bernomor dengan kunci jawaban dan audio). Impor tesnya ke sini dengan Copy AI prompt di halaman Import, lalu centang "verified" setelah mengecek jawabannya.'],
      ['**Free videos and webinars** from the official test providers explain each question type.', '**Video dan webinar gratis** dari penyelenggara resmi menjelaskan tiap tipe soal.'],
      ['**General English:** quality news, science magazines, TED talks and podcasts build the reading and listening base that tests require.', '**Bahasa Inggris umum:** berita berkualitas, majalah sains, TED talks, dan podcast membangun dasar reading dan listening yang dibutuhkan tes.']
    ]),
    tip('Be careful with unofficial "predicted questions" and very easy practice tests online. They can give you a false sense of your level.', 'Hati-hati dengan "prediksi soal" tidak resmi dan tes latihan online yang terlalu mudah. Itu bisa membuatmu salah menilai levelmu.')
  ] },
  { id: 'examday', group: 'plan', mins: 6, title: 'The week before and exam day', practice: [['#/mock', 'Full mock test']], blocks: [
    h('The last week', 'Minggu terakhir'),
    ul([
      ['Do one full mock test early in the week under real timing, then only light review. Do not try to learn many new things.', 'Kerjakan satu full mock test di awal minggu dengan waktu asli, lalu hanya review ringan. Jangan mencoba belajar banyak hal baru.'],
      ['Reread your own list of common mistakes and your Task 2 planning steps.', 'Baca ulang daftar kesalahan umummu dan langkah perencanaan Task 2.'],
      ['Check the test centre location, arrival time and the ID you registered with (usually your passport). Sleep well.', 'Cek lokasi test centre, jam kedatangan, dan identitas yang dipakai saat mendaftar (biasanya paspor). Tidur cukup.']
    ]),
    h('On the day', 'Saat hari H'),
    ul([
      ['Arrive early. Personal items (phone, watch, bag) go into a locker. Only water in a clear bottle is usually allowed.', 'Datang lebih awal. Barang pribadi (HP, jam, tas) masuk loker. Biasanya hanya air dalam botol bening yang boleh dibawa.'],
      ['Listening: use the reading time well and never stop to think about a missed answer.', 'Listening: manfaatkan waktu baca dan jangan berhenti memikirkan jawaban yang terlewat.'],
      ['Reading: watch the on-screen timer. At 20 and 40 minutes you should be moving to the next passage.', 'Reading: perhatikan timer di layar. Pada menit 20 dan 40 kamu seharusnya pindah ke passage berikutnya.'],
      ['Writing: start with Task 2 if you prefer, since it is worth more. Leave 3–5 minutes to check each task. The computer shows a word count.', 'Writing: boleh mulai dari Task 2 karena nilainya lebih besar. Sisakan 3–5 menit untuk mengecek tiap tugas. Komputer menampilkan jumlah kata.'],
      ['Speaking: treat the examiner like a friendly teacher. You can ask them to repeat a question in Part 1.', 'Speaking: anggap examiner seperti guru yang ramah. Di Part 1 kamu boleh meminta pertanyaan diulang.']
    ]),
    h('After the test', 'Setelah tes'),
    ul([
      ['If a score is much lower than expected, you can request a remark (Enquiry on Results) within the deadline; there is a fee, refunded if your band goes up.', 'Jika skor jauh lebih rendah dari perkiraan, kamu bisa meminta penilaian ulang (Enquiry on Results) sebelum batas waktu; ada biaya yang dikembalikan jika band naik.'],
      ['If only one skill is below the requirement, check whether One Skill Retake is available and accepted.', 'Jika hanya satu skill di bawah syarat, cek apakah One Skill Retake tersedia dan diterima.']
    ])
  ] }
];

// Study plans. Each task: [en, id, route?]
const T_ = (en, id, r) => ({ en, id, r });
const plans = {
  4: { en: '4-week intensive plan (2–3 hours a day)', id: 'Rencana intensif 4 minggu (2–3 jam sehari)', weeks: [
    { en: 'Week 1: diagnose and learn the format', id: 'Minggu 1: diagnosis dan pahami format', tasks: [
      T_('Read the guide: format, scoring, your level', 'Baca panduan: format, skor, levelmu', '#/guide/format'), T_('Take the placement test', 'Kerjakan placement test', '#/placement'),
      T_('One Reading set in Exam mode and review every mistake', 'Satu set Reading mode Ujian dan review semua kesalahan', '#/library?skill=reading'), T_('One Listening set + dictation of hard lines', 'Satu set Listening + dikte kalimat sulit', '#/library?skill=listening'),
      T_('Write one Task 2 essay in 40 minutes', 'Tulis satu esai Task 2 dalam 40 menit', '#/writing'), T_('Record Speaking Part 1 and Part 2', 'Rekam Speaking Part 1 dan Part 2', '#/speaking'), T_('Flashcards every day (10 new words)', 'Flashcard setiap hari (10 kata baru)', '#/vocab')] },
    { en: 'Week 2: question-type strategies', id: 'Minggu 2: strategi tipe soal', tasks: [
      T_('Chapter: True/False/Not Given', 'Chapter: True/False/Not Given', '#/chapter/reading-ch3'), T_('Chapter: Matching Headings', 'Chapter: Matching Headings', '#/chapter/reading-ch6'),
      T_('Two Task 1 reports (or letters for GT)', 'Dua laporan Task 1 (atau surat untuk GT)', '#/writing'), T_('Grammar: articles, tenses, agreement', 'Grammar: article, tense, agreement', '#/grammar'),
      T_('Speaking Part 2: three cue cards recorded', 'Speaking Part 2: rekam tiga cue card', '#/speaking'), T_('Review Mistakes page: redo all wrong answers', 'Halaman Review Mistakes: kerjakan ulang semua yang salah', '#/review')] },
    { en: 'Week 3: timed practice', id: 'Minggu 3: latihan dengan waktu', tasks: [
      T_('Reading mock (60 minutes)', 'Reading mock (60 menit)', '#/mock'), T_('Listening mock', 'Listening mock', '#/mock'), T_('Writing mock (60 minutes)', 'Writing mock (60 menit)', '#/mock-writing'),
      T_('Speaking Part 3: practise 10 questions aloud', 'Speaking Part 3: latih 10 pertanyaan dengan suara', '#/speaking'), T_('Topic vocabulary: two decks', 'Kosakata topik: dua dek', '#/vocab')] },
    { en: 'Week 4: full mock and polish', id: 'Minggu 4: full mock dan pemolesan', tasks: [
      T_('Full mock test early in the week', 'Full mock test di awal minggu', '#/mock'), T_('Fix the two weakest question types', 'Perbaiki dua tipe soal terlemah', '#/progress'),
      T_('Reread your own mistake list', 'Baca ulang daftar kesalahanmu', '#/review'), T_('Read: the week before and exam day', 'Baca: minggu terakhir dan hari ujian', '#/guide/examday')] }
  ] },
  8: { en: '8-week balanced plan (1–2 hours a day)', id: 'Rencana seimbang 8 minggu (1–2 jam sehari)', weeks: [
    { en: 'Week 1: diagnose', id: 'Minggu 1: diagnosis', tasks: [T_('Placement test + read format and scoring', 'Placement test + baca format dan skor', '#/placement'), T_('One Reading and one Listening set in Exam mode', 'Satu set Reading dan Listening mode Ujian', '#/library'), T_('One Task 2 essay and one Part 2 recording', 'Satu esai Task 2 dan satu rekaman Part 2', '#/writing'), T_('Start flashcards (daily)', 'Mulai flashcard (harian)', '#/vocab')] },
    { en: 'Week 2: Reading foundations', id: 'Minggu 2: dasar Reading', tasks: [T_('Guide: Reading strategies', 'Panduan: strategi Reading', '#/guide/reading'), T_('Chapter: True/False/Not Given', 'Chapter: True/False/Not Given', '#/chapter/reading-ch3'), T_('Two Reading sets in Practice mode', 'Dua set Reading mode Latihan', '#/library?skill=reading'), T_('Grammar: articles and agreement', 'Grammar: article dan agreement', '#/grammar')] },
    { en: 'Week 3: Listening foundations', id: 'Minggu 3: dasar Listening', tasks: [T_('Guide: Listening strategies', 'Panduan: strategi Listening', '#/guide/listening'), T_('Chapter: Section 1 form completion', 'Chapter: Section 1 form completion', '#/chapter/listening-ch2'), T_('Dictation 15 minutes, 4 times', 'Dikte 15 menit, 4 kali', '#/dictation'), T_('Listen to an English podcast daily', 'Dengar podcast bahasa Inggris setiap hari', '')] },
    { en: 'Week 4: Writing Task 1', id: 'Minggu 4: Writing Task 1', tasks: [T_('Guide: Writing Task 1', 'Panduan: Writing Task 1', '#/guide/writing1'), T_('Two Task 1 answers, compared with samples', 'Dua jawaban Task 1, bandingkan dengan contoh', '#/writing'), T_('Grammar: tenses', 'Grammar: tense', '#/grammar/tenses')] },
    { en: 'Week 5: Writing Task 2', id: 'Minggu 5: Writing Task 2', tasks: [T_('Guide + chapter: Task 2 planning', 'Panduan + chapter: perencanaan Task 2', '#/chapter/writing-ch6'), T_('Two Task 2 essays (40 min each)', 'Dua esai Task 2 (40 menit masing-masing)', '#/writing'), T_('Topic vocabulary deck', 'Dek kosakata topik', '#/vocab')] },
    { en: 'Week 6: Speaking', id: 'Minggu 6: Speaking', tasks: [T_('Guide: Speaking strategies', 'Panduan: strategi Speaking', '#/guide/speaking'), T_('Part 1: all topics recorded', 'Part 1: rekam semua topik', '#/speaking'), T_('Part 2 + Part 3: three cue cards', 'Part 2 + Part 3: tiga cue card', '#/speaking'), T_('Shadowing 10 minutes a day', 'Shadowing 10 menit sehari', '')] },
    { en: 'Week 7: mock tests', id: 'Minggu 7: mock test', tasks: [T_('Reading mock (60 min)', 'Reading mock (60 menit)', '#/mock'), T_('Listening mock', 'Listening mock', '#/mock'), T_('Writing mock (60 min)', 'Writing mock (60 menit)', '#/mock-writing'), T_('Review all mistakes', 'Review semua kesalahan', '#/review')] },
    { en: 'Week 8: full mock and exam prep', id: 'Minggu 8: full mock dan persiapan ujian', tasks: [T_('Full mock test', 'Full mock test', '#/mock'), T_('Fix the weakest area', 'Perbaiki area terlemah', '#/progress'), T_('Read: exam day', 'Baca: hari ujian', '#/guide/examday')] }
  ] },
  12: { en: '12-week steady plan (about 1 hour a day)', id: 'Rencana bertahap 12 minggu (sekitar 1 jam sehari)', weeks: [
    { en: 'Weeks 1–2: foundations', id: 'Minggu 1–2: fondasi', tasks: [T_('Placement test + read the whole Start here section', 'Placement test + baca seluruh bagian Mulai di sini', '#/placement'), T_('Grammar: all six topics', 'Grammar: keenam topik', '#/grammar'), T_('Flashcards daily: first deck', 'Flashcard harian: dek pertama', '#/vocab'), T_('One easy Reading and Listening set each week', 'Satu set Reading dan Listening mudah setiap minggu', '#/library')] },
    { en: 'Weeks 3–4: Reading', id: 'Minggu 3–4: Reading', tasks: [T_('Guide: Reading strategies', 'Panduan: strategi Reading', '#/guide/reading'), T_('Chapters: TFNG and Matching Headings', 'Chapter: TFNG dan Matching Headings', '#/chapter/reading-ch3'), T_('Three Reading sets, review every trap', 'Tiga set Reading, review setiap jebakan', '#/library?skill=reading'), T_('Read one article a day', 'Baca satu artikel sehari', '')] },
    { en: 'Weeks 5–6: Listening', id: 'Minggu 5–6: Listening', tasks: [T_('Guide: Listening strategies', 'Panduan: strategi Listening', '#/guide/listening'), T_('Listening sets + dictation', 'Set Listening + dikte', '#/dictation'), T_('Podcast or news 15 minutes a day', 'Podcast atau berita 15 menit sehari', '')] },
    { en: 'Weeks 7–8: Writing', id: 'Minggu 7–8: Writing', tasks: [T_('Guides: Task 1 and Task 2', 'Panduan: Task 1 dan Task 2', '#/guide/writing2'), T_('Two Task 1 and three Task 2 answers', 'Dua jawaban Task 1 dan tiga Task 2', '#/writing'), T_('Rewrite one old essay after feedback', 'Tulis ulang satu esai lama setelah feedback', '#/writing')] },
    { en: 'Weeks 9–10: Speaking', id: 'Minggu 9–10: Speaking', tasks: [T_('Guide: Speaking strategies', 'Panduan: strategi Speaking', '#/guide/speaking'), T_('Record Part 1, 2 and 3 three times a week', 'Rekam Part 1, 2, dan 3 tiga kali seminggu', '#/speaking'), T_('Useful phrases: use five in every recording', 'Frasa berguna: pakai lima di setiap rekaman', '#/speaking?tab=phrases')] },
    { en: 'Weeks 11–12: mocks and exam prep', id: 'Minggu 11–12: mock dan persiapan ujian', tasks: [T_('Reading, Listening and Writing mocks', 'Mock Reading, Listening, dan Writing', '#/mock'), T_('Full mock test', 'Full mock test', '#/mock'), T_('Review all mistakes and weak types', 'Review semua kesalahan dan tipe lemah', '#/review'), T_('Read: exam day', 'Baca: hari ujian', '#/guide/examday')] }
  ] }
};

module.exports = { groups, sections, plans };
