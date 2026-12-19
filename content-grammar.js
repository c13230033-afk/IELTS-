// Stage 3: Grammar topics and exercises, plus the placement test. ORIGINAL content.
// Exercise kinds: choose {options, correct(index)}, fill {sentence with ___, answers[]}, correct {wrong, answers[]}
const topics = [
  { id: "articles", title: "Articles: a, an, the",
    explain: { en: "Use **a/an** for one thing mentioned for the first time (a book, an idea). Use **the** when the reader knows which one (the book I bought, the sun, the 1990s). Use **no article** for general plural or uncountable nouns (Cars pollute. Education matters.).", id: "Gunakan **a/an** untuk satu benda yang baru disebut. Gunakan **the** jika pembaca tahu benda yang mana. **Tanpa artikel** untuk kata benda jamak atau tak terhitung secara umum." },
    examples: ["She is **an** engineer.", "**The** government announced **a** new policy.", "**Ø** Technology has changed **Ø** education."],
    indo: [
      { en: "Bahasa Indonesia has no articles, so learners often drop them: \"She is engineer\" → \"She is **an** engineer\".", id: "Bahasa Indonesia tidak punya artikel, jadi sering terlupa: \"She is engineer\" → \"She is an engineer\"." },
      { en: "Adding \"the\" to general ideas: \"The education is important\" → \"Education is important\".", id: "Menambah \"the\" pada hal umum: \"The education is important\" → \"Education is important\"." }
    ],
    exercises: [
      { kind: "choose", q: "My brother works as ___ accountant.", options: ["a", "an", "the", "(no article)"], correct: 1, ex: { en: "\"Accountant\" starts with a vowel sound, so we use \"an\".", id: "\"Accountant\" diawali bunyi vokal, jadi pakai \"an\"." } },
      { kind: "choose", q: "___ unemployment is a serious problem in many countries.", options: ["A", "An", "The", "(no article)"], correct: 3, ex: { en: "Unemployment in general is uncountable: no article.", id: "Unemployment secara umum tak terhitung: tanpa artikel." } },
      { kind: "fill", q: "___ chart below shows changes in car ownership.", answers: ["the"], ex: { en: "We know which chart: the one below.", id: "Grafiknya sudah jelas yang mana (yang di bawah), jadi pakai \"the\"." } },
      { kind: "correct", wrong: "She is best student in the class.", answers: ["She is the best student in the class."], ex: { en: "Superlatives need \"the\": the best.", id: "Superlatif butuh \"the\": the best." } },
      { kind: "choose", q: "It takes about ___ hour to get there.", options: ["a", "an", "the"], correct: 1, ex: { en: "\"Hour\" begins with a vowel SOUND (the h is silent).", id: "\"Hour\" diawali bunyi vokal (huruf h tidak dibaca)." } }
    ] },
  { id: "sva", title: "Subject-verb agreement",
    explain: { en: "A singular subject takes a singular verb (**The number of cars has risen**). A plural subject takes a plural verb (**Many people have**). The verb agrees with the main noun, not the nearest noun.", id: "Subjek tunggal memakai kata kerja tunggal, subjek jamak memakai kata kerja jamak. Kata kerja mengikuti kata benda utama, bukan kata benda terdekat." },
    examples: ["The government **has** introduced new laws.", "The number of tourists **has** doubled.", "A number of students **have** complained."],
    indo: [
      { en: "Forgetting -s in the present simple: \"He work\" → \"He work**s**\". Indonesian verbs never change.", id: "Lupa -s pada present simple: \"He work\" → \"He works\". Kata kerja bahasa Indonesia tidak berubah." },
      { en: "Agreeing with the nearest noun: \"The quality of the products are\" → \"is\".", id: "Mengikuti kata benda terdekat: \"The quality of the products are\" → \"is\"." }
    ],
    exercises: [
      { kind: "choose", q: "The number of international students ___ increased.", options: ["have", "has"], correct: 1, ex: { en: "\"The number\" is singular.", id: "\"The number\" tunggal, jadi \"has\"." } },
      { kind: "choose", q: "Each of the participants ___ a certificate.", options: ["receive", "receives"], correct: 1, ex: { en: "\"Each\" is singular.", id: "\"Each\" tunggal." } },
      { kind: "fill", q: "My sister ___ (live) in Surabaya.", answers: ["lives"], ex: { en: "Third person singular present: lives.", id: "Orang ketiga tunggal present: lives." } },
      { kind: "correct", wrong: "The price of houses are increasing.", answers: ["The price of houses is increasing."], ex: { en: "The subject is \"the price\" (singular).", id: "Subjeknya \"the price\" (tunggal)." } },
      { kind: "correct", wrong: "Everybody want to be successful.", answers: ["Everybody wants to be successful."], ex: { en: "\"Everybody\" takes a singular verb.", id: "\"Everybody\" memakai kata kerja tunggal." } }
    ] },
  { id: "tenses", title: "Key tenses for IELTS",
    explain: { en: "**Past simple** for finished times (in 2010, last year). **Present perfect** for a period up to now (since 2010, recently, over the past decade). **Future forms** for predictions (is expected to, will).", id: "**Past simple** untuk waktu yang sudah selesai. **Present perfect** untuk periode sampai sekarang. **Bentuk future** untuk prediksi." },
    examples: ["In 2010, sales **rose** by 5%.", "Sales **have risen** steadily since 2015.", "Sales **are expected to** reach 1 million by 2030."],
    indo: [
      { en: "Using the present for the past because Indonesian uses time words instead: \"Yesterday I go\" → \"Yesterday I **went**\".", id: "Memakai present untuk masa lalu karena bahasa Indonesia memakai kata keterangan waktu: \"Yesterday I go\" → \"went\"." },
      { en: "Present perfect with a finished time: \"I have visited Bali in 2019\" → \"I **visited** Bali in 2019\".", id: "Present perfect dengan waktu yang sudah selesai: \"I have visited Bali in 2019\" → \"I visited\"." }
    ],
    exercises: [
      { kind: "choose", q: "In 2015, the company ___ 200 workers.", options: ["has employed", "employed", "employs"], correct: 1, ex: { en: "Finished time (in 2015): past simple.", id: "Waktu selesai (in 2015): past simple." } },
      { kind: "choose", q: "Since 2010, the population ___ by 20%.", options: ["grew", "has grown", "grows"], correct: 1, ex: { en: "\"Since\" + up to now: present perfect.", id: "\"Since\" sampai sekarang: present perfect." } },
      { kind: "fill", q: "Last weekend I ___ (go) to the beach with my family.", answers: ["went"], ex: { en: "Last weekend = finished past: went.", id: "Last weekend = masa lampau: went." } },
      { kind: "correct", wrong: "I have finished university in 2021.", answers: ["I finished university in 2021."], ex: { en: "A finished time (in 2021) needs the past simple.", id: "Waktu selesai (in 2021) memakai past simple." } },
      { kind: "choose", q: "By 2040, the figure ___ to double.", options: ["is predicted", "predicted", "has predicted"], correct: 0, ex: { en: "Predictions in Task 1: \"is predicted/expected to\".", id: "Prediksi di Task 1: \"is predicted/expected to\"." } }
    ] },
  { id: "countable", title: "Plurals & countable/uncountable",
    explain: { en: "Countable nouns need a plural -s after numbers and words like many/several (**three countries**). Uncountable nouns have no plural (**information, advice, equipment, research, furniture**) and use much/a lot of/a piece of.", id: "Kata benda terhitung butuh -s jamak setelah angka dan kata seperti many/several. Kata benda tak terhitung tidak punya bentuk jamak (information, advice, equipment, research)." },
    examples: ["**Many students** prefer online classes.", "She gave me some useful **advice**.", "**Much research** has been done."],
    indo: [
      { en: "No plural after numbers, because Indonesian says \"tiga negara\": \"three country\" → \"three countr**ies**\".", id: "Tidak memakai jamak setelah angka karena bahasa Indonesia berkata \"tiga negara\": \"three country\" → \"three countries\"." },
      { en: "Pluralising uncountable nouns: \"informations\", \"advices\" → \"information\", \"advice\".", id: "Menjamakkan kata tak terhitung: \"informations\" → \"information\"." }
    ],
    exercises: [
      { kind: "choose", q: "The teacher gave us some ___.", options: ["advices", "advice", "an advice"], correct: 1, ex: { en: "Advice is uncountable.", id: "Advice tak terhitung." } },
      { kind: "fill", q: "I have visited five ___ (city) in Java.", answers: ["cities"], ex: { en: "After a number, use the plural: cities.", id: "Setelah angka, gunakan jamak: cities." } },
      { kind: "correct", wrong: "We need more informations about the course.", answers: ["We need more information about the course."], ex: { en: "Information is uncountable.", id: "Information tak terhitung." } },
      { kind: "choose", q: "There are ___ people in the queue.", options: ["much", "many"], correct: 1, ex: { en: "People is countable plural: many.", id: "People terhitung jamak: many." } },
      { kind: "correct", wrong: "One of my friend lives in Bandung.", answers: ["One of my friends lives in Bandung."], ex: { en: "\"One of\" + plural noun.", id: "\"One of\" + kata benda jamak." } }
    ] },
  { id: "prepositions", title: "Prepositions in IELTS",
    explain: { en: "Learn prepositions as fixed phrases: **increase by** (amount), **increase to** (final figure), **in** 2010, **on** Monday, **at** 6 pm, **depend on**, **interested in**, **responsible for**.", id: "Pelajari preposisi sebagai frasa tetap: increase by (jumlah), increase to (angka akhir), in 2010, on Monday, at 6 pm, depend on, interested in." },
    examples: ["Sales rose **by** 10% **to** 500 units.", "The meeting is **on** Friday **at** 9 am.", "It depends **on** the situation."],
    indo: [
      { en: "Direct translation of \"di\": \"in Monday\" → \"on Monday\", \"in 6 pm\" → \"at 6 pm\".", id: "Menerjemahkan \"di\" langsung: \"in Monday\" → \"on Monday\"." },
      { en: "Adding prepositions after \"discuss\": \"discuss about\" → \"discuss\".", id: "Menambah preposisi setelah \"discuss\": \"discuss about\" → \"discuss\"." }
    ],
    exercises: [
      { kind: "choose", q: "Prices rose ___ 5%, from 100 to 105.", options: ["by", "to", "at"], correct: 0, ex: { en: "\"By\" shows the amount of change.", id: "\"By\" menunjukkan besar perubahan." } },
      { kind: "choose", q: "The class starts ___ Thursday.", options: ["in", "on", "at"], correct: 1, ex: { en: "Days take \"on\".", id: "Hari memakai \"on\"." } },
      { kind: "fill", q: "Our plans depend ___ the weather.", answers: ["on"], ex: { en: "The fixed phrase is \"depend on\".", id: "Frasa tetapnya \"depend on\"." } },
      { kind: "correct", wrong: "We discussed about the problem.", answers: ["We discussed the problem."], ex: { en: "\"Discuss\" takes a direct object, no \"about\".", id: "\"Discuss\" langsung diikuti objek, tanpa \"about\"." } },
      { kind: "choose", q: "She is very interested ___ marine biology.", options: ["on", "in", "about"], correct: 1, ex: { en: "interested in.", id: "interested in." } }
    ] },
  { id: "wordform", title: "Word forms",
    explain: { en: "Choose the right **part of speech**: noun (**development**), verb (**develop**), adjective (**developed**), adverb (**significantly**). After \"a/the\" use a noun; to describe a noun use an adjective; to describe a verb use an adverb.", id: "Pilih **jenis kata** yang tepat: noun, verb, adjective, adverb. Setelah a/the pakai noun; untuk menjelaskan noun pakai adjective; untuk menjelaskan verb pakai adverb." },
    examples: ["There was a **significant** increase.", "Sales increased **significantly**.", "Economic **growth** was slow."],
    indo: [
      { en: "Indonesian words often do not change form, so learners write \"increase significant\" → \"increase**d** significant**ly**\".", id: "Kata bahasa Indonesia sering tidak berubah bentuk, sehingga muncul \"increase significant\" → \"increased significantly\"." },
      { en: "\"More develop\" → \"more **developed**\" (adjective).", id: "\"More develop\" → \"more developed\"." }
    ],
    exercises: [
      { kind: "choose", q: "There was a ___ fall in sales in May.", options: ["sharp", "sharply"], correct: 0, ex: { en: "Describing the noun \"fall\": adjective.", id: "Menjelaskan kata benda \"fall\": adjective." } },
      { kind: "choose", q: "Sales fell ___ in May.", options: ["sharp", "sharply"], correct: 1, ex: { en: "Describing the verb \"fell\": adverb.", id: "Menjelaskan kata kerja \"fell\": adverb." } },
      { kind: "fill", q: "Education plays an important role in the ___ (develop) of a country.", answers: ["development"], ex: { en: "After \"the\": noun.", id: "Setelah \"the\": noun." } },
      { kind: "correct", wrong: "Indonesia is becoming more develop.", answers: ["Indonesia is becoming more developed."], ex: { en: "Adjective needed: developed.", id: "Perlu adjective: developed." } },
      { kind: "correct", wrong: "The number of visitors increased dramatic.", answers: ["The number of visitors increased dramatically."], ex: { en: "Describing the verb: adverb.", id: "Menjelaskan kata kerja: adverb." } }
    ] }
];
const chapter = {
  id: "grammar-ch7", module: "grammar", num: 7, status: "available",
  title: "Common errors of Indonesian learners",
  practice: { route: "#/grammar", label: "Practise grammar exercises" },
  sections: {
    objectives: [{ t: "ul", items: [
      { en: "Recognise the six grammar errors that cost Indonesian learners the most marks.", id: "Mengenali enam kesalahan grammar yang paling sering menurunkan nilai pelajar Indonesia." },
      { en: "Understand why they happen (interference from Bahasa Indonesia).", id: "Memahami penyebabnya (pengaruh Bahasa Indonesia)." },
      { en: "Build a personal checklist for proofreading.", id: "Membuat checklist pribadi untuk memeriksa tulisan." }
    ] }],
    content: [
      { t: "p", en: "Grammatical Range & Accuracy is 25% of your Writing and Speaking score. Band 7 needs \"frequent error-free sentences\". Most errors made by Indonesian learners come from features that **exist in English but not in Bahasa Indonesia**.", id: "Grammatical Range & Accuracy bernilai 25% di Writing dan Speaking. Band 7 membutuhkan banyak kalimat tanpa kesalahan. Kebanyakan kesalahan pelajar Indonesia berasal dari fitur yang **ada di bahasa Inggris tetapi tidak ada di Bahasa Indonesia**." },
      { t: "table", head: ["English feature", "Bahasa Indonesia", "Typical error"], rows: [
        ["Articles (a/an/the)", "No articles", "She is engineer."],
        ["Verb endings (-s, -ed)", "Verbs never change", "He work there. Yesterday I go."],
        ["Plural -s", "Reduplication or numbers only", "three country, many student"],
        ["Tenses", "Time words (sudah, akan)", "I have visited Bali in 2019."],
        ["Word forms", "Same word for many functions", "increase significant, more develop"],
        ["Prepositions", "\"di\" for in/on/at", "in Monday, discuss about"]
      ], caption: { en: "Why these errors happen", id: "Mengapa kesalahan ini terjadi." } }
    ],
    strategy: [
      { t: "ol", items: [
        { en: "After writing, proofread for ONE error type at a time (first -s, then articles, then tenses).", id: "Setelah menulis, periksa SATU jenis kesalahan sekaligus (dulu -s, lalu artikel, lalu tenses)." },
        { en: "Circle every noun: does it need a/an/the? Is it plural?", id: "Lingkari setiap kata benda: perlu a/an/the? Jamak atau tidak?" },
        { en: "Underline every verb: does it agree with its subject? Is the tense right for the time?", id: "Garis bawahi setiap kata kerja: sesuai subjek? Tenses sesuai waktu?" },
        { en: "Keep a list of your own repeated errors and check it before you submit.", id: "Simpan daftar kesalahan yang sering kamu ulangi dan cek sebelum submit." }
      ] }
    ],
    examples: [
      { t: "example", title: "Proofreading a sentence", text: "In 2019, the number of tourist who visit Bali increase significant.", statement: "Find and correct four errors.",
        answer: "In 2019, the number of tourists who visited Bali increased significantly.",
        steps: [
          { en: "\"tourist\" → \"tourists\" (plural after \"the number of\").", id: "\"tourist\" → \"tourists\" (jamak setelah \"the number of\")." },
          { en: "\"visit\" → \"visited\" (past: in 2019).", id: "\"visit\" → \"visited\" (lampau: in 2019)." },
          { en: "\"increase\" → \"increased\" (past).", id: "\"increase\" → \"increased\"." },
          { en: "\"significant\" → \"significantly\" (adverb describes the verb).", id: "\"significant\" → \"significantly\" (adverb menjelaskan kata kerja)." }
        ] }
    ],
    mistakes: [{ t: "ul", items: [
      { en: "**Only proofreading for meaning.** You read what you meant, not what you wrote. Check grammar separately.", id: "**Hanya memeriksa makna.** Kamu membaca yang kamu maksud, bukan yang kamu tulis. Periksa grammar secara terpisah." },
      { en: "**Avoiding complex sentences** to stay safe. Band 7 needs range AND accuracy.", id: "**Menghindari kalimat kompleks** agar aman. Band 7 butuh variasi DAN akurasi." }
    ] }],
    summary: [{ t: "ul", items: [
      { en: "Most errors come from features Bahasa Indonesia does not have.", id: "Kebanyakan kesalahan berasal dari fitur yang tidak ada di Bahasa Indonesia." },
      { en: "Proofread for one error type at a time.", id: "Periksa satu jenis kesalahan sekaligus." },
      { en: "Practise each topic in the Grammar exercises.", id: "Latih setiap topik di latihan Grammar." }
    ] }]
  },
  quiz: [
    { q: "Which sentence is correct?", options: ["She is teacher.", "She is a teacher.", "She is the teacher of English generally."], correct: 1, explanation: { en: "A job needs \"a/an\".", id: "Profesi butuh \"a/an\"." } },
    { q: "\"He ___ in a bank.\"", options: ["work", "works", "working"], correct: 1, explanation: { en: "Third person singular: works.", id: "Orang ketiga tunggal: works." } },
    { q: "Which is correct?", options: ["three country", "three countries", "three countrys"], correct: 1, explanation: { en: "Plural after a number: countries.", id: "Jamak setelah angka: countries." } },
    { q: "\"I ___ Bali in 2019.\"", options: ["have visited", "visited", "visit"], correct: 1, explanation: { en: "Finished time: past simple.", id: "Waktu selesai: past simple." } },
    { q: "\"Sales increased ___.\"", options: ["significant", "significantly", "significance"], correct: 1, explanation: { en: "Adverb to describe the verb.", id: "Adverb untuk menjelaskan kata kerja." } }
  ]
};

// Placement test: 10 mixed questions
const placement = [
  { skill: "Reading", text: "Many coastal towns depend on tourism, but rising sea levels are already damaging beaches that visitors once enjoyed.", q: "Statement: Some coastal towns have already lost tourists. (True / False / Not Given)", options: ["True", "False", "Not Given"], correct: 2, ex: "Beaches are damaged, but the text does not say tourists have been lost." },
  { skill: "Reading", text: "Although electric cars are more expensive to buy, they are usually cheaper to run because electricity costs less than petrol.", q: "According to the text, electric cars…", options: ["are cheaper to buy", "cost less to operate", "use petrol efficiently"], correct: 1, ex: "\"Cheaper to run\" = cost less to operate." },
  { skill: "Reading", text: "The museum, which opened in 1985, was the first in the region to offer free entry to children.", q: "Statement: Children have never had to pay at the museum. (True / False / Not Given)", options: ["True", "False", "Not Given"], correct: 2, ex: "It offered free entry, but we do not know if it was always free." },
  { skill: "Reading", text: "Researchers found that students who slept less than six hours performed worse in memory tests, although the effect disappeared after two nights of normal sleep.", q: "What did the researchers find?", options: ["Lack of sleep caused permanent memory loss", "The effect of short sleep was temporary", "Students needed more than six hours of tests"], correct: 1, ex: "The effect disappeared after two nights: temporary." },
  { skill: "Grammar", q: "The number of visitors ___ risen since 2010.", options: ["have", "has", "is"], correct: 1, ex: "\"The number\" is singular: has." },
  { skill: "Grammar", q: "In 2018, the company ___ a new factory.", options: ["has opened", "opened", "opens"], correct: 1, ex: "Finished time: past simple." },
  { skill: "Grammar", q: "If the government ___ more money, the problem would be solved.", options: ["invests", "invested", "will invest"], correct: 1, ex: "Second conditional: if + past, would + verb." },
  { skill: "Vocabulary", q: "A synonym of \"significant\" is…", options: ["minor", "considerable", "temporary"], correct: 1, ex: "Significant = considerable." },
  { skill: "Vocabulary", q: "Choose the natural collocation:", options: ["make a research", "do research", "take research"], correct: 1, ex: "We \"do\" or \"carry out\" research." },
  { skill: "Vocabulary", q: "\"Mitigate the effects\" means…", options: ["increase the effects", "reduce the effects", "study the effects"], correct: 1, ex: "Mitigate = make less severe." }
];

module.exports = { topics, chapters: [chapter], placement };
