// Stage 2: Listening content. ORIGINAL script and questions written for this app.
const set = {
  set_id: "builtin-listening-s1-01",
  title: "Section 1: Booking an Evening Course",
  source_label: "Buatan sendiri",
  source_url: "",
  skill: "listening",
  test_type: "both",
  difficulty: "easy",
  time_limit_minutes: 10,
  answer_key_verified: true,
  chapter: "listening-ch2",
  tags: ["section 1", "form completion", "everyday"],
  audio_url: "",
  speakers: { R: "Receptionist", M: "Maya" },
  transcript: [
    { speaker: "R", text: "Good morning, Riverside Community Centre. How can I help you?" },
    { speaker: "M", text: "Hi, I'd like to sign up for one of your evening courses. I saw a leaflet about a photography class." },
    { speaker: "R", text: "Of course. We actually run two photography courses: one for beginners, and one called Creative Photography for people who already have some experience." },
    { speaker: "M", text: "I've never really used a proper camera, so the one for beginners, please." },
    { speaker: "R", text: "Lovely. Can I take your name?" },
    { speaker: "M", text: "Yes, it's Maya Kowalczyk. That's K-O-W-A-L-C-Z-Y-K." },
    { speaker: "R", text: "Thank you. And is there a phone number we can reach you on?" },
    { speaker: "M", text: "Sure, it's 07946 318 552." },
    { speaker: "R", text: "Great. The beginners' course starts on Tuesday the fourteenth of March. Oh, sorry, no, I'm looking at last year's timetable. It's Thursday the sixteenth of March." },
    { speaker: "M", text: "Thursday is fine for me. What time does it start?" },
    { speaker: "R", text: "Classes begin at a quarter to seven and finish at half past eight." },
    { speaker: "M", text: "And how much does the course cost?" },
    { speaker: "R", text: "The full price is ninety-five pounds for eight weeks. But do you live in the borough?" },
    { speaker: "M", text: "Yes, I do. In Elm Park." },
    { speaker: "R", text: "Then you get the residents' discount, so it's seventy-six pounds." },
    { speaker: "M", text: "That's great. Do I need to bring my own camera?" },
    { speaker: "R", text: "Not at first. We lend cameras to everyone for the first three weeks. After that you can use your phone if you like, but most people prefer to buy a cheap second-hand camera." },
    { speaker: "M", text: "OK. Is there anything else I should bring?" },
    { speaker: "R", text: "Just a notebook, really. Oh, and the class is in Room twelve on the first floor, not in the main hall as it says on the leaflet." },
    { speaker: "M", text: "Room twelve, first floor. Thanks. And how do I pay?" },
    { speaker: "R", text: "You can pay online with a card, or in cash at reception before your first class. I'm afraid we don't accept cheques any more." },
    { speaker: "M", text: "I'll pay online, then. Thank you so much." }
  ],
  groups: [
    { id: "g1", type: "note_completion",
      instructions: "Questions 1-7. Complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
      word_limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER", max_words: 3,
      context: "**Riverside Community Centre: Course booking**\nCourse: Photography for (1) ______\nName: Maya (2) ______\nPhone: (3) ______\nStart date: Thursday (4) ______ March\nTime: from (5) ______ to 8.30 pm\nCost with discount: £(6) ______\nRoom: (7) ______, first floor" },
    { id: "g2", type: "multiple_choice", instructions: "Questions 8-9. Choose the correct letter, A, B or C." }
  ],
  questions: [
    { id: "q1", group: "g1", type: "note_completion", statement: "Course: Photography for ______", correct: ["beginners", "beginner"],
      evidence: { paragraph: "4", text: "so the one for beginners, please" },
      explanation: "Two courses are mentioned. Maya chooses the one for beginners, not Creative Photography.",
      explanation_id: "Ada dua kursus. Maya memilih kursus untuk pemula (beginners), bukan Creative Photography.", trap_type: "Distractor" },
    { id: "q2", group: "g1", type: "note_completion", statement: "Name: Maya ______", correct: ["Kowalczyk"],
      evidence: { paragraph: "6", text: "That's K-O-W-A-L-C-Z-Y-K" },
      explanation: "Names are spelled letter by letter. Write exactly K-O-W-A-L-C-Z-Y-K.",
      explanation_id: "Nama dieja huruf per huruf. Tulis persis K-O-W-A-L-C-Z-Y-K. Salah satu huruf saja = salah.", trap_type: "Spelling" },
    { id: "q3", group: "g1", type: "note_completion", statement: "Phone: ______", correct: ["07946 318 552", "07946318552"],
      evidence: { paragraph: "8", text: "it's 07946 318 552" },
      explanation: "The number is 07946 318 552. Spaces do not matter, but every digit must be correct.",
      explanation_id: "Nomornya 07946 318 552. Spasi tidak masalah, tetapi setiap angka harus benar.", trap_type: "Numbers" },
    { id: "q4", group: "g1", type: "note_completion", statement: "Start date: Thursday ______ March", correct: ["16th", "16", "sixteenth", "the 16th", "the sixteenth"],
      evidence: { paragraph: "9", text: "It's Thursday the sixteenth of March" },
      explanation: "The receptionist first says the 14th, then corrects herself: \"sorry, no... It's Thursday the sixteenth\". The second answer is the right one.",
      explanation_id: "Resepsionis awalnya menyebut tanggal 14, lalu meralat: \"sorry, no... It's Thursday the sixteenth\". Jawaban yang benar adalah yang sesudah ralat.", trap_type: "Self-correction",
      wrong_option_notes: {} },
    { id: "q5", group: "g1", type: "note_completion", statement: "Time: from ______ to 8.30 pm", correct: ["6.45", "6:45", "6.45 pm", "6.45pm", "6:45 pm", "6:45pm", "quarter to seven", "18.45", "18:45"],
      evidence: { paragraph: "11", text: "Classes begin at a quarter to seven" },
      explanation: "\"A quarter to seven\" = 6.45. \"Half past eight\" is the finishing time, which is already given.",
      explanation_id: "\"A quarter to seven\" = 6.45 (jam tujuh kurang seperempat). \"Half past eight\" adalah jam selesai yang sudah tertulis.", trap_type: "Numbers" },
    { id: "q6", group: "g1", type: "note_completion", statement: "Cost with discount: £______", correct: ["76", "seventy-six", "seventy six"],
      evidence: { paragraph: "15", text: "so it's seventy-six pounds" },
      explanation: "£95 is the full price. With the residents' discount it is £76.",
      explanation_id: "£95 adalah harga penuh. Dengan diskon warga, harganya £76. Angka pertama yang kamu dengar sering menjadi jebakan.", trap_type: "Distractor" },
    { id: "q7", group: "g1", type: "note_completion", statement: "Room: ______, first floor", correct: ["12", "room 12", "twelve", "room twelve"],
      evidence: { paragraph: "19", text: "the class is in Room twelve on the first floor, not in the main hall" },
      explanation: "Room 12. The leaflet said the main hall, but the receptionist corrects this.",
      explanation_id: "Room 12. Di brosur tertulis main hall, tetapi resepsionis meralatnya.", trap_type: "Self-correction" },
    { id: "q8", group: "g2", type: "multiple_choice", statement: "What does the receptionist say about cameras?",
      options: [ { value: "A", text: "Students must buy a camera before the course starts." }, { value: "B", text: "The centre lends cameras at the start of the course." }, { value: "C", text: "Students are not allowed to use phones." } ],
      correct: "B", evidence: { paragraph: "17", text: "We lend cameras to everyone for the first three weeks" },
      explanation: "\"We lend cameras to everyone for the first three weeks.\"", explanation_id: "Pusat kursus meminjamkan kamera untuk tiga minggu pertama.", trap_type: "Distractor",
      wrong_option_notes: { A: "Buying a camera is mentioned, but only as something most people do LATER, and it is not required.", C: "The opposite: \"you can use your phone if you like\"." } },
    { id: "q9", group: "g2", type: "multiple_choice", statement: "How will Maya pay for the course?",
      options: [ { value: "A", text: "by cheque" }, { value: "B", text: "in cash at reception" }, { value: "C", text: "online with a card" } ],
      correct: "C", evidence: { paragraph: "22", text: "I'll pay online, then" },
      explanation: "Two methods are possible, but Maya says \"I'll pay online, then\".", explanation_id: "Ada dua cara bayar, tetapi Maya berkata \"I'll pay online, then\".", trap_type: "Distractor",
      wrong_option_notes: { A: "Cheques are no longer accepted.", B: "Cash is possible, but it is not what Maya chooses." } }
  ]
};

const chapter = {
  id: "listening-ch2", module: "listening", num: 2, status: "available",
  title: "Section 1: Form & Note Completion",
  set: "builtin-listening-s1-01",
  sections: {
    objectives: [{ t: "ul", items: [
      { en: "Know what to expect in Listening Section 1.", id: "Mengetahui isi Listening Section 1." },
      { en: "Predict the type of answer before you listen (name, number, date, noun).", id: "Menebak jenis jawaban sebelum mendengar (nama, angka, tanggal, kata benda)." },
      { en: "Catch spelling, numbers and self-corrections accurately.", id: "Menangkap ejaan, angka, dan ralat (self-correction) dengan tepat." },
      { en: "Follow word limits and write answers correctly.", id: "Mengikuti batas kata dan menulis jawaban dengan benar." }
    ] }],
    content: [
      { t: "p", en: "Section 1 is a **conversation between two people in an everyday situation**: booking a course, renting a room, reporting a lost item. It is usually the easiest section, so it is where you should collect sure marks.", id: "Section 1 adalah **percakapan dua orang dalam situasi sehari-hari**: mendaftar kursus, menyewa kamar, melaporkan barang hilang. Biasanya paling mudah, jadi di sinilah kamu harus mengumpulkan nilai pasti." },
      { t: "table", head: ["Answer type", "What to listen for"], rows: [
        ["Names", "Spelled letter by letter (\"That's K-O-W...\"). Know the English alphabet: A/E/I, G/J, B/V."],
        ["Numbers", "Phone numbers (\"double 5\" = 55, \"oh\" = 0), prices, times (\"quarter to seven\" = 6.45)."],
        ["Dates", "\"the sixteenth of March\" → 16 March or 16th March. Both are fine."],
        ["Nouns", "Things like \"notebook\", \"Room 12\". Singular or plural must be correct."]
      ], caption: { en: "Typical Section 1 answers", id: "Jenis jawaban umum di Section 1." } },
      { t: "h", en: "Word limits", id: "Batas kata" },
      { t: "p", en: "\"NO MORE THAN TWO WORDS AND/OR A NUMBER\" means you may write up to two words, or a number, or two words and a number. Going over the limit makes the answer wrong.", id: "\"NO MORE THAN TWO WORDS AND/OR A NUMBER\" berarti maksimal dua kata, atau satu angka, atau dua kata dan satu angka. Melebihi batas = salah." }
    ],
    strategy: [
      { t: "ol", items: [
        { en: "Use the time before the recording to read ahead. Underline the words before and after each gap.", id: "Gunakan waktu sebelum rekaman untuk membaca soal. Garis bawahi kata sebelum dan sesudah tiap celah." },
        { en: "Predict the answer type: a name? a number? a day? a plural noun?", id: "Tebak jenis jawaban: nama? angka? hari? kata benda jamak?" },
        { en: "Listen for signposts like \"And the phone number?\" They tell you the next answer is coming.", id: "Dengarkan penanda seperti \"And the phone number?\" yang menandakan jawaban berikutnya akan muncul." },
        { en: "Never write the first thing you hear. Wait for corrections: \"sorry, no\", \"actually\", \"I mean\".", id: "Jangan langsung menulis yang pertama terdengar. Tunggu ralat: \"sorry, no\", \"actually\", \"I mean\"." },
        { en: "If you miss an answer, move on immediately. Do not lose the next one.", id: "Jika satu jawaban terlewat, langsung lanjut. Jangan sampai kehilangan soal berikutnya." },
        { en: "At the end, check spelling, plurals and the word limit.", id: "Di akhir, periksa ejaan, bentuk jamak, dan batas kata." }
      ] },
      { t: "tip", en: "In the real test you hear the recording ONCE. In this app you can replay, but try to answer on the first listen first.", id: "Di ujian asli rekaman hanya diputar SEKALI. Di aplikasi ini kamu bisa memutar ulang, tetapi coba jawab di putaran pertama dulu." }
    ],
    examples: [
      { t: "example", title: "Example: Self-correction",
        text: "\"The tour leaves at ten fifteen... no, wait, they've changed it. It's ten forty-five now.\"",
        statement: "Departure time: ______", answer: "10.45",
        steps: [
          { en: "You hear 10.15 first, so do not write immediately.", id: "Kamu mendengar 10.15 dulu, jadi jangan langsung menulis." },
          { en: "\"No, wait, they've changed it\" signals a correction.", id: "\"No, wait, they've changed it\" adalah tanda ralat." },
          { en: "The final information is 10.45.", id: "Informasi akhirnya adalah 10.45." }
        ] },
      { t: "example", title: "Example: Numbers spoken aloud",
        text: "\"My number is oh-seven-seven, double four, nine-oh-one.\"",
        statement: "Phone: ______", answer: "077 44 901",
        steps: [
          { en: "\"Oh\" = 0 and \"double four\" = 44.", id: "\"Oh\" = 0 dan \"double four\" = 44." },
          { en: "Write the digits in order: 07744901.", id: "Tulis angkanya berurutan: 07744901." }
        ] }
    ],
    mistakes: [{ t: "ul", items: [
      { en: "**Writing the first number you hear.** Prices and dates often change (full price vs discount).", id: "**Menulis angka pertama yang didengar.** Harga dan tanggal sering berubah (harga penuh vs diskon)." },
      { en: "**Confusing letters.** A/E/I, G/J and B/V sound similar to Indonesian speakers. Practise the English alphabet.", id: "**Tertukar huruf.** A/E/I, G/J, dan B/V terdengar mirip bagi penutur Indonesia. Latih alfabet bahasa Inggris." },
      { en: "**Forgetting plurals.** \"notebooks\" and \"notebook\" are different answers.", id: "**Lupa bentuk jamak.** \"notebooks\" dan \"notebook\" berbeda." },
      { en: "**Writing too many words.** Check the word limit.", id: "**Menulis terlalu banyak kata.** Periksa batas kata." }
    ] }],
    summary: [{ t: "ul", items: [
      { en: "Read ahead and predict the answer type.", id: "Baca soal lebih dulu dan tebak jenis jawaban." },
      { en: "Wait for corrections before writing.", id: "Tunggu ralat sebelum menulis." },
      { en: "Spelling and numbers must be exact.", id: "Ejaan dan angka harus tepat." },
      { en: "Respect the word limit.", id: "Patuhi batas kata." }
    ] }]
  },
  quiz: [
    { q: "You hear: \"It costs thirty pounds... sorry, thirteen.\" What do you write?", options: ["30", "13", "30 or 13"], correct: 1, explanation: { en: "The speaker corrects herself. The final answer is 13.", id: "Pembicara meralat. Jawaban akhirnya 13." } },
    { q: "\"Double three\" means…", options: ["3", "6", "33", "9"], correct: 2, explanation: { en: "\"Double\" means the digit is repeated: 33.", id: "\"Double\" berarti angkanya diulang: 33." } },
    { q: "Word limit: ONE WORD ONLY. Which answer is acceptable?", options: ["a notebook", "notebook", "small notebook"], correct: 1, explanation: { en: "Only one word is allowed. \"a notebook\" is two words.", id: "Hanya satu kata. \"a notebook\" terhitung dua kata." } },
    { q: "What should you do if you miss an answer?", options: ["Stop and try to remember it", "Move on to the next question at once", "Ask for the recording again"], correct: 1, explanation: { en: "Move on, or you may miss the next answers too.", id: "Langsung lanjut, kalau tidak kamu bisa kehilangan jawaban berikutnya." } },
    { q: "\"A quarter to seven\" is…", options: ["7.15", "6.45", "7.45", "6.15"], correct: 1, explanation: { en: "A quarter (15 minutes) before seven = 6.45.", id: "Seperempat jam (15 menit) sebelum jam tujuh = 6.45." } }
  ]
};

module.exports = { sets: [set], chapters: [chapter] };
