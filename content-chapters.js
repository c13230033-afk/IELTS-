// Modules and chapters. Original teaching content written for this app.
// Block types: p, h, ul, ol, table, tip, example.
const soon = (id, module, num, title) => ({ id, module, num, title, status: "soon" });

const tfng = {
  id: "reading-ch3", module: "reading", num: 3, status: "available",
  title: "True / False / Not Given",
  set: "builtin-reading-tfng-01",
  sections: {
    objectives: [
      { t: "ul", items: [
        { en: "Understand exactly what True, False and Not Given mean in IELTS.", id: "Memahami arti tepat True, False, dan Not Given dalam IELTS." },
        { en: "Locate the part of the passage that matches each statement quickly.", id: "Menemukan bagian teks yang sesuai dengan setiap pernyataan dengan cepat." },
        { en: "Recognise paraphrases, synonyms and opposite meanings.", id: "Mengenali parafrase, sinonim, dan makna yang berlawanan." },
        { en: "Tell the difference between False and Not Given with confidence.", id: "Membedakan False dan Not Given dengan yakin." }
      ] }
    ],
    content: [
      { t: "p", en: "In this task you read a list of statements and decide whether each one agrees with the **information** in the passage. It tests careful reading: you must compare the meaning of the statement with the meaning of the text, not just look for the same words.",
        id: "Dalam tipe soal ini kamu membaca beberapa pernyataan dan menentukan apakah setiap pernyataan sesuai dengan **informasi** di teks. Yang diuji adalah membaca dengan teliti: bandingkan makna, bukan sekadar mencari kata yang sama." },
      { t: "table", head: ["Answer", "Meaning", "Ask yourself"], rows: [
        ["TRUE", "The passage says the same thing (often in different words).", "Does the text confirm this idea?"],
        ["FALSE", "The passage says the opposite, or something that makes the statement impossible.", "Does the text contradict this?"],
        ["NOT GIVEN", "The passage does not say whether it is true or not.", "Is there simply no information about this exact point?"]
      ], caption: { en: "The three possible answers", id: "Tiga kemungkinan jawaban. TRUE = sesuai teks, FALSE = bertentangan dengan teks, NOT GIVEN = tidak ada informasinya." } },
      { t: "h", en: "TRUE/FALSE/NOT GIVEN vs YES/NO/NOT GIVEN", id: "TFNG vs YNNG" },
      { t: "p", en: "TFNG questions check **facts** in the passage. YES/NO/NOT GIVEN questions check the **writer's opinions or claims**. The thinking process is the same, but in YNNG you ask \"Does the writer agree?\"",
        id: "TFNG menguji **fakta** di teks. YNNG menguji **pendapat atau klaim penulis**. Cara berpikirnya sama, tetapi di YNNG tanyakan \"Apakah penulis setuju?\"" },
      { t: "h", en: "Words that change meaning", id: "Kata yang mengubah makna" },
      { t: "p", en: "Small words often decide the answer. Watch for **qualifiers** (all, some, most, only, always, never, usually), **comparatives** (more, less, the first, the largest), **certainty** (proved, may, might, suggested) and **time** (before, after, since, now).",
        id: "Kata-kata kecil sering menentukan jawaban. Perhatikan **qualifier** (all, some, most, only, always, never), **perbandingan** (more, less, the first), **tingkat kepastian** (proved, may, might, suggested), dan **waktu** (before, after, since, now)." }
    ],
    strategy: [
      { t: "ol", items: [
        { en: "Read the statement and underline the keywords, especially names, numbers, dates and qualifiers.", id: "Baca pernyataan dan garis bawahi kata kunci, terutama nama, angka, tanggal, dan qualifier." },
        { en: "Predict synonyms the passage might use (e.g. city → urban, expect → imagine).", id: "Tebak sinonim yang mungkin dipakai teks (misal: city → urban, expect → imagine)." },
        { en: "Scan for the location. Names and numbers are easiest to find. Questions follow the order of the passage.", id: "Scan untuk menemukan lokasinya. Nama dan angka paling mudah dicari. Urutan soal mengikuti urutan teks." },
        { en: "Read two or three sentences around that point carefully, not just one phrase.", id: "Baca dengan teliti 2 sampai 3 kalimat di sekitar lokasi itu, bukan hanya satu frasa." },
        { en: "Compare meaning: same → TRUE, opposite → FALSE, no information about the key point → NOT GIVEN.", id: "Bandingkan makna: sama → TRUE, berlawanan → FALSE, tidak ada info tentang poin kuncinya → NOT GIVEN." },
        { en: "Never use your own knowledge. Only the passage counts.", id: "Jangan pakai pengetahuan pribadi. Hanya teks yang dihitung." },
        { en: "If you cannot decide after about 90 seconds, choose your best guess, mark it and move on.", id: "Jika setelah sekitar 90 detik belum yakin, pilih tebakan terbaik, tandai, dan lanjutkan." }
      ] },
      { t: "tip", en: "Answers are rarely all the same. If you have five TRUE answers in a row, re-check at least one of them.", id: "Jawaban jarang sama semua. Jika ada lima TRUE berturut-turut, cek ulang setidaknya satu." }
    ],
    examples: [
      { t: "example", title: "Example 1: Paraphrase → TRUE",
        text: "The library, which opened in 1962, was the first public building in the town to be heated by solar panels.",
        statement: "Solar energy was used to heat the library.",
        answer: "TRUE",
        steps: [
          { en: "Keywords: solar energy, heat, library.", id: "Kata kunci: solar energy, heat, library." },
          { en: "The text says \"heated by solar panels\". Solar panels produce solar energy, so the meaning is the same.", id: "Teks menyebut \"heated by solar panels\". Panel surya menghasilkan energi surya, jadi maknanya sama." },
          { en: "Different words, same meaning → TRUE.", id: "Kata berbeda, makna sama → TRUE." }
        ] },
      { t: "example", title: "Example 2: Qualifier → FALSE",
        text: "Some of the volunteers had previous experience of working with children, but most had none.",
        statement: "All the volunteers had worked with children before.",
        answer: "FALSE",
        steps: [
          { en: "The keyword is the qualifier \"All\".", id: "Kata kuncinya adalah qualifier \"All\"." },
          { en: "The text says only some had experience and most had none.", id: "Teks menyatakan hanya sebagian yang berpengalaman dan sebagian besar tidak." },
          { en: "\"All\" contradicts \"most had none\" → FALSE.", id: "\"All\" bertentangan dengan \"most had none\" → FALSE." }
        ] },
      { t: "example", title: "Example 3: Missing information → NOT GIVEN",
        text: "The new bridge was completed in 2015 and cost twice the original budget.",
        statement: "Local residents were unhappy about the cost of the bridge.",
        answer: "NOT GIVEN",
        steps: [
          { en: "The text gives facts about the cost, but nothing about residents' feelings.", id: "Teks memberi fakta soal biaya, tapi tidak menyebut perasaan warga." },
          { en: "It might seem logical that people were unhappy, but the passage does not say so.", id: "Mungkin terasa logis warga tidak senang, tapi teks tidak menyebutnya." },
          { en: "No information about the key point → NOT GIVEN.", id: "Tidak ada informasi tentang poin kuncinya → NOT GIVEN." }
        ] }
    ],
    mistakes: [
      { t: "ul", items: [
        { en: "**Matching words instead of meaning.** The same word in the text and the statement does not make it TRUE. Check the whole meaning.", id: "**Mencocokkan kata, bukan makna.** Kata yang sama di teks dan soal belum tentu TRUE. Periksa maknanya secara utuh." },
        { en: "**Choosing FALSE when information is missing.** FALSE needs the text to say the opposite. If the text is silent, it is NOT GIVEN.", id: "**Memilih FALSE padahal informasinya tidak ada.** FALSE berarti teks menyatakan kebalikannya. Jika teks diam saja, jawabannya NOT GIVEN." },
        { en: "**Using general knowledge.** Something can be true in real life and still be NOT GIVEN in the passage.", id: "**Memakai pengetahuan umum.** Sesuatu bisa benar di dunia nyata namun tetap NOT GIVEN di teks." },
        { en: "**Ignoring certainty words.** \"Proved\" vs \"suggested\" or \"may\" changes the answer.", id: "**Mengabaikan kata kepastian.** \"Proved\" vs \"suggested\" atau \"may\" mengubah jawaban." },
        { en: "**Assuming cause and effect.** Two things happening together does not mean the writer says one caused the other.", id: "**Mengira ada sebab-akibat.** Dua hal terjadi bersamaan tidak berarti penulis menyatakan yang satu menyebabkan yang lain." }
      ] }
    ],
    summary: [
      { t: "ul", items: [
        { en: "TRUE = same meaning, FALSE = opposite meaning, NOT GIVEN = no information.", id: "TRUE = makna sama, FALSE = makna berlawanan, NOT GIVEN = tidak ada informasi." },
        { en: "Underline qualifiers, numbers, comparatives and certainty words.", id: "Garis bawahi qualifier, angka, perbandingan, dan kata kepastian." },
        { en: "Questions follow the order of the passage.", id: "Urutan soal mengikuti urutan teks." },
        { en: "Ask: \"Does the text contradict this?\" before choosing FALSE.", id: "Tanyakan: \"Apakah teks membantah ini?\" sebelum memilih FALSE." }
      ] }
    ]
  },
  quiz: [
    { q: "If a statement contradicts the information in the passage, the answer is…", options: ["True", "False", "Not Given"], correct: 1,
      explanation: { en: "A contradiction means the text says the opposite, so the answer is False.", id: "Bertentangan berarti teks menyatakan kebalikannya, jadi jawabannya False." } },
    { q: "Text: \"Since it opened its doors in 1990, the museum has welcomed over two million visitors.\" Statement: \"The museum opened in 1990.\"", options: ["True", "False", "Not Given"], correct: 0,
      explanation: { en: "\"Opened its doors in 1990\" = opened in 1990.", id: "\"Opened its doors in 1990\" = dibuka tahun 1990. Jadi True." } },
    { q: "Text: \"The new bridge, completed in 2015, cost twice the original budget.\" Statement: \"The new bridge was popular with local people.\"", options: ["True", "False", "Not Given"], correct: 2,
      explanation: { en: "Popularity is never mentioned, so it is Not Given.", id: "Popularitas jembatan tidak disebut sama sekali, jadi Not Given." } },
    { q: "Which word in a statement is most likely to signal a FALSE answer and should be checked carefully?", options: ["always", "the", "river", "and"], correct: 0,
      explanation: { en: "Absolute qualifiers such as always, all, only and never often make a statement False.", id: "Qualifier mutlak seperti always, all, only, never sering membuat pernyataan menjadi False." } },
    { q: "In IELTS, TFNG questions usually appear in the same order as the information in the passage.", options: ["True", "False"], correct: 0,
      explanation: { en: "Yes. Use this: the answer to question 4 is usually after the answer to question 3.", id: "Ya. Manfaatkan ini: jawaban soal 4 biasanya ada setelah jawaban soal 3." } }
  ]
};

const headings = {
  id: "reading-ch6", module: "reading", num: 6, status: "available",
  title: "Matching Headings",
  set: "builtin-reading-headings-01",
  sections: {
    objectives: [
      { t: "ul", items: [
        { en: "Identify the main idea of a paragraph quickly.", id: "Menemukan ide pokok paragraf dengan cepat." },
        { en: "Distinguish a main idea from supporting details.", id: "Membedakan ide pokok dari detail pendukung." },
        { en: "Avoid word-matching traps in the heading list.", id: "Menghindari jebakan kata yang sama di daftar heading." },
        { en: "Use elimination to manage extra (distractor) headings.", id: "Memakai eliminasi untuk menghadapi heading pengecoh." }
      ] }
    ],
    content: [
      { t: "p", en: "You receive a list of headings (usually more headings than paragraphs) and must choose the heading that best summarises the **whole** paragraph. A good heading covers the main point, not one example or detail.",
        id: "Kamu diberi daftar heading (biasanya lebih banyak daripada jumlah paragraf) dan harus memilih heading yang paling tepat merangkum **seluruh** paragraf. Heading yang benar mencakup ide utama, bukan satu contoh atau detail." },
      { t: "table", head: ["Part of paragraph", "What it usually contains"], rows: [
        ["Topic sentence (often sentence 1 or 2)", "The main idea, which is what the heading should match"],
        ["Middle sentences", "Examples, data, explanation and supporting details"],
        ["Final sentence", "Conclusion, result or link to the next paragraph (sometimes the main idea)"]
      ], caption: { en: "Where to find the main idea", id: "Letak ide pokok: biasanya di kalimat pertama atau kedua, tetapi kadang di akhir paragraf." } },
      { t: "p", en: "Headings are often written as noun phrases (\"A destructive pattern of land use\") and use **different words** from the paragraph. Expect paraphrase.",
        id: "Heading sering berupa frasa benda dan memakai **kata yang berbeda** dari paragraf. Siapkan diri untuk parafrase." }
    ],
    strategy: [
      { t: "ol", items: [
        { en: "Read all the headings first and cross out the one used in the example.", id: "Baca semua heading lebih dulu dan coret heading yang dipakai di contoh." },
        { en: "Read the first two sentences and the last sentence of the paragraph.", id: "Baca dua kalimat pertama dan kalimat terakhir paragraf." },
        { en: "Summarise the paragraph in your own words (3 to 6 words).", id: "Ringkas paragraf dengan kata-katamu sendiri (3 sampai 6 kata)." },
        { en: "Choose the heading that matches your summary. If two seem possible, read the middle of the paragraph.", id: "Pilih heading yang cocok dengan ringkasanmu. Jika ada dua kemungkinan, baca bagian tengah paragraf." },
        { en: "Start with the paragraphs that feel easiest. Leave difficult ones until fewer headings remain.", id: "Mulai dari paragraf yang terasa paling mudah. Tinggalkan yang sulit sampai pilihan heading tersisa sedikit." },
        { en: "Be suspicious of a heading that repeats an exact word from the paragraph. It may only match a detail.", id: "Curigai heading yang mengulang kata persis dari paragraf. Bisa jadi hanya cocok dengan detail." }
      ] },
      { t: "tip", en: "Do Matching Headings first if it comes at the start of a passage. Understanding each paragraph's main idea helps with the other questions too.", id: "Kerjakan Matching Headings lebih dulu jika muncul di awal. Memahami ide pokok tiap paragraf membantu soal-soal lain." }
    ],
    examples: [
      { t: "example", title: "Example: main idea vs detail",
        text: "Many households now preserve food in more than one way. Freezing remains the most common method, but drying fruit and vegetables has become popular again, and some families have returned to traditional pickling in salt or vinegar.",
        statement: "Choose the best heading: (a) The popularity of freezing (b) Several approaches to keeping food (c) The history of pickling",
        answer: "(b) Several approaches to keeping food",
        steps: [
          { en: "Topic sentence: households preserve food \"in more than one way\".", id: "Kalimat topik: rumah tangga mengawetkan makanan \"in more than one way\" (lebih dari satu cara)." },
          { en: "Freezing, drying and pickling are three examples supporting that idea.", id: "Membekukan, mengeringkan, dan mengasinkan adalah tiga contoh pendukung ide itu." },
          { en: "(a) and (c) each describe only one detail. (b) covers the whole paragraph.", id: "(a) dan (c) hanya menggambarkan satu detail. (b) mencakup seluruh paragraf." }
        ] }
    ],
    mistakes: [
      { t: "ul", items: [
        { en: "**Matching a single word.** A heading containing \"scientists\" is not correct just because the paragraph mentions botanists.", id: "**Mencocokkan satu kata.** Heading berisi \"scientists\" belum tentu benar hanya karena paragraf menyebut botanists." },
        { en: "**Choosing a heading that fits only one sentence.** The heading must summarise the whole paragraph.", id: "**Memilih heading yang hanya cocok dengan satu kalimat.** Heading harus merangkum seluruh paragraf." },
        { en: "**Reading every word of every paragraph.** This wastes time. Focus on topic sentences first.", id: "**Membaca setiap kata di setiap paragraf.** Ini membuang waktu. Fokus pada kalimat topik dahulu." },
        { en: "**Forgetting the example.** The example heading cannot be used again.", id: "**Lupa contoh soal.** Heading yang dipakai di contoh tidak bisa dipakai lagi." }
      ] }
    ],
    summary: [
      { t: "ul", items: [
        { en: "A heading = the main idea of the whole paragraph.", id: "Heading = ide pokok seluruh paragraf." },
        { en: "Look at the first two sentences and the last sentence.", id: "Perhatikan dua kalimat pertama dan kalimat terakhir." },
        { en: "Summarise in your own words before reading the options.", id: "Ringkas dengan kata-kata sendiri sebelum melihat pilihan." },
        { en: "Distractor headings often repeat words from details.", id: "Heading pengecoh sering mengulang kata dari detail." }
      ] }
    ]
  },
  quiz: [
    { q: "What is the best first step for each paragraph in Matching Headings?", options: [
        "Find the heading that shares the most words with the paragraph",
        "Identify the paragraph's main idea, then compare it with the headings",
        "Read only the last word of each paragraph",
        "Choose headings in alphabetical order"], correct: 1,
      explanation: { en: "Identify the main idea first. Sharing words is a common trap.", id: "Temukan ide pokok dulu. Kata yang sama sering menjadi jebakan." } },
    { q: "A heading that repeats an exact word from the paragraph is…", options: ["always correct", "often a distractor that matches only a detail", "never correct", "the example answer"], correct: 1,
      explanation: { en: "Repeated words are often traps. They can still be correct, so check the whole meaning.", id: "Kata yang diulang sering menjadi jebakan, tapi bisa juga benar, jadi periksa makna keseluruhan." } },
    { q: "Why are there usually more headings than paragraphs?", options: ["The test has printing errors", "To include distractor headings", "Some paragraphs need two headings", "Extra headings are for the next passage"], correct: 1,
      explanation: { en: "Extra headings are distractors designed to test your understanding.", id: "Heading tambahan adalah pengecoh untuk menguji pemahamanmu." } },
    { q: "Where is the main idea of a paragraph most often found?", options: ["In the first one or two sentences", "In the middle of the paragraph", "In the numbers and dates", "In the longest sentence"], correct: 0,
      explanation: { en: "Topic sentences usually come first, though sometimes the main idea is at the end.", id: "Kalimat topik biasanya di awal, walaupun terkadang ide pokok ada di akhir." } },
    { q: "A paragraph describes freezing, drying and pickling food. Which heading fits best?", options: ["The history of refrigeration", "Several approaches to keeping food", "Why food goes bad", "One highly effective technique"], correct: 1,
      explanation: { en: "The paragraph covers several methods, so the heading must mention more than one approach.", id: "Paragraf membahas beberapa metode, jadi heading harus mencakup lebih dari satu cara." } }
  ]
};

module.exports = {
  modules: [
    { id: "reading", name: "Reading", icon: "book", desc: { en: "Passages, question types and strategy.", id: "Teks bacaan, tipe soal, dan strategi." } },
    { id: "listening", name: "Listening", icon: "headphones", desc: { en: "Sections 1-4, audio, transcripts, dictation.", id: "Section 1-4, audio, transkrip, dikte." } },
    { id: "writing", name: "Writing", icon: "pen", desc: { en: "Task 1 and Task 2 with model answers.", id: "Task 1 dan Task 2 dengan contoh jawaban." } },
    { id: "speaking", name: "Speaking", icon: "mic", desc: { en: "Parts 1, 2 and 3 with recording.", id: "Part 1, 2, dan 3 dengan rekaman suara." } },
    { id: "vocabulary", name: "Vocabulary", icon: "cards", desc: { en: "Topic words, collocations, flashcards.", id: "Kosakata topik, kolokasi, flashcard." } },
    { id: "grammar", name: "Grammar", icon: "spark", desc: { en: "Key grammar for band 7+.", id: "Tata bahasa penting untuk band 7+." } }
  ],
  chapters: [
    soon("reading-ch1", "reading", 1, "Reading format and scoring"),
    soon("reading-ch2", "reading", 2, "Skimming & Scanning"),
    tfng,
    soon("reading-ch4", "reading", 4, "Yes / No / Not Given"),
    soon("reading-ch5", "reading", 5, "Multiple Choice"),
    headings,
    soon("reading-ch7", "reading", 7, "Matching Information & Features"),
    soon("reading-ch8", "reading", 8, "Sentence, Summary & Table Completion"),
    soon("reading-ch9", "reading", 9, "Short Answer & Diagram Labelling"),
    soon("reading-ch10", "reading", 10, "Time management & Full Practice Test"),

    soon("listening-ch1", "listening", 1, "Listening format and scoring"),
    soon("listening-ch2", "listening", 2, "Section 1: Form & Note Completion"),
    soon("listening-ch3", "listening", 3, "Section 2: Maps & Plans"),
    soon("listening-ch4", "listening", 4, "Section 3: Multiple Choice in Discussions"),
    soon("listening-ch5", "listening", 5, "Section 4: Lecture Note Completion"),
    soon("listening-ch6", "listening", 6, "Numbers, Spelling & Self-correction traps"),
    soon("listening-ch7", "listening", 7, "Matching"),
    soon("listening-ch8", "listening", 8, "Time management & Full Practice Test"),

    soon("writing-ch1", "writing", 1, "Writing format and band descriptors"),
    soon("writing-ch2", "writing", 2, "Task 1 Academic: Line & Bar Graphs"),
    soon("writing-ch3", "writing", 3, "Task 1 Academic: Tables & Pie Charts"),
    soon("writing-ch4", "writing", 4, "Task 1 Academic: Processes & Maps"),
    soon("writing-ch5", "writing", 5, "Task 1 General Training: Letters"),
    soon("writing-ch6", "writing", 6, "Task 2: Question types & planning"),
    soon("writing-ch7", "writing", 7, "Task 2: Paragraph structure & cohesion"),
    soon("writing-ch8", "writing", 8, "Task 2: Lexical resource & grammar range"),
    soon("writing-ch9", "writing", 9, "Full practice & self-assessment"),

    soon("speaking-ch1", "speaking", 1, "Speaking format and criteria"),
    soon("speaking-ch2", "speaking", 2, "Part 1: Familiar topics"),
    soon("speaking-ch3", "speaking", 3, "Part 2: Cue card planning"),
    soon("speaking-ch4", "speaking", 4, "Part 3: Discussion"),
    soon("speaking-ch5", "speaking", 5, "Fluency & discourse markers"),
    soon("speaking-ch6", "speaking", 6, "Pronunciation for Indonesian speakers"),
    soon("speaking-ch7", "speaking", 7, "Full mock interview"),

    soon("vocabulary-ch1", "vocabulary", 1, "Topic vocabulary: Environment"),
    soon("vocabulary-ch2", "vocabulary", 2, "Topic vocabulary: Education"),
    soon("vocabulary-ch3", "vocabulary", 3, "Topic vocabulary: Technology"),
    soon("vocabulary-ch4", "vocabulary", 4, "Topic vocabulary: Health"),
    soon("vocabulary-ch5", "vocabulary", 5, "Collocations"),
    soon("vocabulary-ch6", "vocabulary", 6, "Paraphrasing techniques"),
    soon("vocabulary-ch7", "vocabulary", 7, "Academic Word List"),

    soon("grammar-ch1", "grammar", 1, "Tenses review"),
    soon("grammar-ch2", "grammar", 2, "Articles: a, an, the"),
    soon("grammar-ch3", "grammar", 3, "Subject-verb agreement"),
    soon("grammar-ch4", "grammar", 4, "Complex sentences & relative clauses"),
    soon("grammar-ch5", "grammar", 5, "Conditionals"),
    soon("grammar-ch6", "grammar", 6, "Passive voice"),
    soon("grammar-ch7", "grammar", 7, "Common errors of Indonesian learners")
  ],
  resources: [
    { title: "IELTS official site (ielts.org)", url: "https://ielts.org/", note: "Test format, scoring and official information." },
    { title: "British Council: Take IELTS", url: "https://takeielts.britishcouncil.org/", note: "Free practice tests and preparation materials." },
    { title: "IDP IELTS: Prepare", url: "https://ielts.idp.com/prepare", note: "Free sample questions, videos and tips." },
    { title: "Cambridge English: IELTS", url: "https://www.cambridgeenglish.org/exams-and-tests/ielts/", note: "Sample tests and information." }
  ]
};
