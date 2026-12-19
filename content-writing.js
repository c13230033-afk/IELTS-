// Stage 2: Writing content. ORIGINAL prompts and sample answers written for this app.
const prompts = [
  {
    id: "w-t1-transport", task: 1, variant: "academic", minutes: 20, minWords: 150,
    title: "Task 1 Academic: Travel to work (bar chart)",
    prompt: "The chart below shows the percentage of households in one town that used different types of transport to travel to work in 2000 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
    chart: { type: "bar", title: "Main transport used to travel to work (% of households)", unit: "%", categories: ["Car", "Bus", "Bicycle", "Train", "Walking"],
      series: [ { name: "2000", values: [52, 20, 8, 12, 8] }, { name: "2020", values: [38, 18, 21, 15, 8] } ] },
    samples: [
      { band: 6, text: "The chart show the transport that people use for going to work in 2000 and 2020 in a town. There are five types, car, bus, bicycle, train and walking.\n\nIn 2000 the car is the highest with 52%. Bus is 20% and train is 12%. Bicycle and walking is 8% both, so they are the lowest. The car is very popular in that year because many people have a car.\n\nIn 2020 car is going down to 38% but it is still the highest. Bicycle is increase very much to 21% and now it is more than bus, bus is 18%. Train is 15% and walking is 8% the same like before.\n\nIn conclusion, the car is the most popular transport in both year but the bicycle increase a lot in 20 years and the car decrease.",
        notes: [
          { en: "**Task Achievement:** key figures are reported, but the overview only appears at the end and is basic. It speculates (\"because many people have a car\"), which is not in the chart.", id: "**Task Achievement:** angka utama dilaporkan, tetapi overview baru muncul di akhir dan masih sederhana. Ada spekulasi (\"because many people have a car\") yang tidak ada di grafik." },
          { en: "**Coherence & Cohesion:** clear paragraphs, but linking is repetitive (\"and\", \"so\").", id: "**Coherence & Cohesion:** paragraf jelas, tetapi kata penghubung berulang (\"and\", \"so\")." },
          { en: "**Lexical Resource:** limited (\"is going down\", \"increase very much\"); repeats \"is\" + number.", id: "**Lexical Resource:** terbatas (\"is going down\", \"increase very much\"); mengulang pola \"is\" + angka." },
          { en: "**Grammar:** frequent errors in tense and agreement (\"The chart show\", \"Bicycle is increase\", \"both year\").", id: "**Grammar:** banyak kesalahan tenses dan agreement (\"The chart show\", \"Bicycle is increase\", \"both year\")." }
        ] },
      { band: 7, text: "The bar chart shows how households in a town travelled to work in 2000 and 2020, using five types of transport.\n\nOverall, the car was the most popular way to get to work in both years, although fewer households used it in 2020. Cycling became much more popular, while walking did not change.\n\nIn 2000, 52% of households used a car to commute. The bus was the second most common choice at 20%, and 12% of households took the train. Bicycles and walking were the least popular options, with 8% each.\n\nBy 2020, the percentage of car users had decreased to 38%. On the other hand, cycling rose significantly to 21%, which made it more popular than both the bus and the train. The figure for the bus fell slightly to 18%, while the train increased to 15%. The proportion of people who walked to work stayed the same at 8%.",
        notes: [
          { en: "**Task Achievement:** clear overview near the start; all main features covered with accurate data.", id: "**Task Achievement:** overview jelas di awal; semua fitur utama dibahas dengan data akurat." },
          { en: "**Coherence & Cohesion:** logical grouping by year; good linkers (\"On the other hand\", \"while\").", id: "**Coherence & Cohesion:** pengelompokan per tahun logis; kata penghubung baik (\"On the other hand\", \"while\")." },
          { en: "**Lexical Resource:** some variety (\"commute\", \"proportion\", \"rose significantly\"), but a little repetitive.", id: "**Lexical Resource:** cukup bervariasi (\"commute\", \"proportion\", \"rose significantly\"), tetapi masih agak berulang." },
          { en: "**Grammar:** mostly accurate; uses past perfect (\"had decreased\") and relative clauses.", id: "**Grammar:** umumnya akurat; memakai past perfect (\"had decreased\") dan klausa relatif." }
        ] },
      { band: 8, text: "The bar chart compares the proportion of households in a town that used five different means of transport to commute to work in 2000 and 2020.\n\nOverall, the car remained the most common way of getting to work in both years, although its share fell considerably. The most striking change was the rise in cycling, while walking was the only method whose popularity stayed the same.\n\nIn 2000, just over half of households (52%) relied on the car, far more than any other option. Buses were the second most popular choice at 20%, followed by trains (12%), while cycling and walking each accounted for a mere 8%.\n\nTwenty years later, car use had dropped by 14 percentage points to 38%. In contrast, the proportion of cyclists more than doubled, from 8% to 21%, overtaking both the bus, which declined marginally to 18%, and the train, which rose modestly to 15%. Walking, meanwhile, remained unchanged at 8%.",
        notes: [
          { en: "**Task Achievement:** precise overview with the two key trends; comparisons are selected, not just listed.", id: "**Task Achievement:** overview tepat dengan dua tren utama; perbandingan dipilih secara cermat, bukan sekadar daftar angka." },
          { en: "**Coherence & Cohesion:** smooth progression; cohesive devices used naturally (\"meanwhile\", \"which declined…\").", id: "**Coherence & Cohesion:** alur mulus; kohesi alami (\"meanwhile\", \"which declined…\")." },
          { en: "**Lexical Resource:** precise and varied (\"just over half\", \"accounted for\", \"more than doubled\", \"overtaking\", \"marginally\").", id: "**Lexical Resource:** tepat dan bervariasi (\"just over half\", \"accounted for\", \"more than doubled\", \"overtaking\", \"marginally\")." },
          { en: "**Grammar:** wide range of complex structures with almost no errors.", id: "**Grammar:** variasi struktur kompleks yang luas, hampir tanpa kesalahan." }
        ] }
    ]
  },
  {
    id: "w-t2-university", task: 2, variant: "both", minutes: 40, minWords: 250,
    title: "Task 2: Should university be free?",
    prompt: "Some people believe that university education should be free for all students. Others think that students should pay for their own studies.\n\nDiscuss both views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nWrite at least 250 words.",
    samples: [
      { band: 6, text: "Nowadays education is very important for everyone. Some people think university should be free but other people think students must pay. In this essay I will discuss both view and give my opinion.\n\nFirstly, free university is good because many students come from poor family. If they must pay, they cannot study and they will not get a good job. For example in my country many smart students cannot go to university because the cost is very expensive. So the government should help them and the country will be more develop.\n\nSecondly, some people think students should pay. This is because university is not compulsory and the student get the benefit, they will get a high salary after graduate. Also the government have many other problem like hospital and road, so the money is limited. If students pay they will study more serious.\n\nIn my opinion, I think university should be free for students who are poor, but rich students can pay. This is more fair for everyone.\n\nIn conclusion, there are advantages for both side. Free university help poor students but paying university make students more serious. I believe the government should help poor students.",
        notes: [
          { en: "**Task Response:** both views and an opinion are present, but ideas are not developed fully and the opinion appears late.", id: "**Task Response:** kedua pandangan dan opini ada, tetapi ide kurang dikembangkan dan opini muncul terlambat." },
          { en: "**Coherence & Cohesion:** clear structure, but mechanical linking (\"Firstly\", \"Secondly\", \"Also\").", id: "**Coherence & Cohesion:** struktur jelas, tetapi penghubung terasa mekanis (\"Firstly\", \"Secondly\", \"Also\")." },
          { en: "**Lexical Resource:** adequate but simple; errors in word form (\"more develop\", \"more serious\").", id: "**Lexical Resource:** cukup tetapi sederhana; kesalahan bentuk kata (\"more develop\", \"more serious\")." },
          { en: "**Grammar:** frequent agreement errors (\"the student get\", \"the government have\", \"Free university help\").", id: "**Grammar:** sering salah agreement (\"the student get\", \"the government have\", \"Free university help\")." }
        ] },
      { band: 7, text: "Whether university education should be paid for by the state or by students themselves is a much-debated question. While there are reasonable arguments on both sides, I believe that university should be free, at least for students from low-income families.\n\nOn the one hand, those who support tuition fees argue that students are the main beneficiaries of higher education. Graduates usually earn higher salaries than people without a degree, so it seems fair that they should contribute to the cost. In addition, governments have limited budgets and must also pay for healthcare, transport and schools. If universities were completely free, taxpayers who never studied at university would be paying for others' advantages.\n\nOn the other hand, free university education brings important benefits to society as a whole. When talented young people can study regardless of their family's income, the country gains more doctors, engineers and teachers. For example, in many countries, students from poor backgrounds choose not to apply to university because they are afraid of debt, which means that their potential is wasted. Free education would remove this barrier and make society more equal.\n\nIn my view, the second argument is more convincing. However, I think a balanced system would work best: university should be free for students whose families cannot afford it, while wealthier students could pay reduced fees. This would protect equal opportunity without placing too heavy a burden on public money.\n\nIn conclusion, although students do benefit personally from a degree, the wider advantages to society justify making university free for those who need it most.",
        notes: [
          { en: "**Task Response:** clear position throughout; both views discussed with relevant support.", id: "**Task Response:** posisi jelas dari awal sampai akhir; kedua pandangan dibahas dengan dukungan yang relevan." },
          { en: "**Coherence & Cohesion:** logical paragraphing; each paragraph has one central idea.", id: "**Coherence & Cohesion:** paragraf logis; setiap paragraf punya satu ide pokok." },
          { en: "**Lexical Resource:** good range (\"beneficiaries\", \"regardless of\", \"burden on public money\").", id: "**Lexical Resource:** cukup luas (\"beneficiaries\", \"regardless of\", \"burden on public money\")." },
          { en: "**Grammar:** variety of complex sentences, including conditionals; only minor slips.", id: "**Grammar:** variasi kalimat kompleks, termasuk conditional; hanya ada sedikit kesalahan kecil." }
        ] },
      { band: 8, text: "The question of who should bear the cost of higher education divides opinion. Some argue that tuition should be free for every student, whereas others maintain that individuals should fund their own degrees. In my opinion, the case for free university is stronger, provided that the system is designed carefully.\n\nThose in favour of tuition fees make a persuasive point about fairness. A degree is, to a large extent, a private investment: graduates typically enjoy higher lifetime earnings and greater job security. It is therefore questionable whether a cleaner or a farmer, who may never set foot on a campus, should subsidise the future salaries of lawyers and bankers through their taxes. Fees also encourage students to choose their courses carefully, rather than enrolling simply because it costs nothing.\n\nNevertheless, this view overlooks the considerable public value of an educated population. Societies depend on graduates to staff hospitals, design infrastructure and teach the next generation, and these benefits extend far beyond the individual. Moreover, fees deter precisely the students who would gain most from higher education. Research in several countries suggests that young people from low-income households are far more debt-averse than their wealthier peers, so even a generous loan scheme may discourage them from applying. Free tuition, by contrast, sends a clear message that ability, not background, determines opportunity.\n\nOn balance, I believe university should be free at the point of use, funded through progressive taxation, so that those who later earn high salaries effectively repay the cost. This approach preserves both fairness and access.\n\nIn conclusion, although graduates undeniably benefit from their studies, the social returns of higher education and the need to widen participation justify abolishing tuition fees.",
        notes: [
          { en: "**Task Response:** fully developed position with nuanced, well-supported ideas; the opinion is qualified (\"provided that…\").", id: "**Task Response:** posisi berkembang penuh dengan ide bernuansa dan didukung baik; opini diberi syarat (\"provided that…\")." },
          { en: "**Coherence & Cohesion:** skilful paragraphing and referencing (\"this view\", \"precisely the students\").", id: "**Coherence & Cohesion:** pengaturan paragraf dan rujukan yang terampil (\"this view\", \"precisely the students\")." },
          { en: "**Lexical Resource:** sophisticated, precise vocabulary (\"bear the cost\", \"debt-averse\", \"widen participation\").", id: "**Lexical Resource:** kosakata canggih dan tepat (\"bear the cost\", \"debt-averse\", \"widen participation\")." },
          { en: "**Grammar:** wide range of structures used flexibly and accurately.", id: "**Grammar:** variasi struktur yang luas, digunakan dengan luwes dan akurat." }
        ] }
    ]
  },
  {
    id: "w-t1-gt-neighbour", task: 1, variant: "general", minutes: 20, minWords: 150,
    title: "Task 1 General Training: Letter to a neighbour",
    prompt: "You have recently moved into a new flat. Your neighbour is doing building work that is causing you problems.\n\nWrite a letter to your neighbour. In your letter:\n• introduce yourself\n• explain the problems the building work is causing\n• suggest a solution\n\nWrite at least 150 words. You do NOT need to write any addresses.\n\nBegin your letter as follows: Dear ...,",
    samples: [
      { band: 7, text: "Dear Mr Harris,\n\nMy name is Dewi, and I moved into Flat 4, next door to you, about two weeks ago. I hope you don't mind me writing to you about a small issue.\n\nI understand that you are renovating your kitchen, and I'm sure it will look wonderful when it is finished. However, the drilling usually starts at around seven in the morning and sometimes continues until late in the evening. As I work night shifts at the hospital three times a week, I need to sleep during the morning, and the noise has made this very difficult. In addition, a lot of dust has been coming through the gap under my front door.\n\nWould it be possible for the builders to start a little later, perhaps at ten o'clock, on Mondays, Wednesdays and Fridays? I would also be grateful if they could put a sheet over the shared corridor to reduce the dust.\n\nThank you for your understanding. Please feel free to knock on my door if you would like to discuss this.\n\nKind regards,\nDewi Lestari",
        notes: [
          { en: "**Task Achievement:** all three bullet points covered clearly; tone is polite and appropriate for a neighbour (semi-formal).", id: "**Task Achievement:** ketiga poin dibahas dengan jelas; nada sopan dan sesuai untuk tetangga (semi-formal)." },
          { en: "**Coherence & Cohesion:** one paragraph per bullet point; good linking (\"However\", \"As\", \"In addition\").", id: "**Coherence & Cohesion:** satu paragraf per poin; penghubung baik (\"However\", \"As\", \"In addition\")." },
          { en: "**Lexical Resource:** natural phrases for requests (\"Would it be possible…\", \"I would be grateful if…\").", id: "**Lexical Resource:** frasa permintaan yang alami (\"Would it be possible…\", \"I would be grateful if…\")." },
          { en: "**Grammar:** accurate, with a mix of simple and complex sentences.", id: "**Grammar:** akurat, campuran kalimat sederhana dan kompleks." }
        ] }
    ]
  }
];

const templates = [
  { title: "Task 1 Academic structure", items: [
    { en: "**Introduction (1-2 sentences):** paraphrase the question. \"The chart compares…\"", id: "**Pendahuluan:** parafrase soal." },
    { en: "**Overview (2 sentences):** the 2 most important trends or features. No numbers needed.", id: "**Overview:** 2 tren atau fitur terpenting, tanpa angka. Ini bagian paling penting untuk band 7+." },
    { en: "**Body 1:** details for one group (e.g. the first year, or the biggest categories), with numbers.", id: "**Body 1:** detail kelompok pertama dengan angka." },
    { en: "**Body 2:** details for the other group, with comparisons.", id: "**Body 2:** detail kelompok kedua dengan perbandingan." },
    { en: "No opinion, no reasons that are not shown in the chart.", id: "Jangan beri opini atau alasan yang tidak ada di grafik." }
  ] },
  { title: "Task 2 structure (discuss both views + opinion)", items: [
    { en: "**Introduction:** paraphrase the topic + your clear position.", id: "**Pendahuluan:** parafrase topik + posisi yang jelas." },
    { en: "**Body 1:** view A, reason, explanation, example.", id: "**Body 1:** pandangan A, alasan, penjelasan, contoh." },
    { en: "**Body 2:** view B, reason, explanation, example (+ why you agree more).", id: "**Body 2:** pandangan B, alasan, penjelasan, contoh (+ mengapa kamu lebih setuju)." },
    { en: "**Conclusion:** restate your opinion and summarise the main reasons.", id: "**Kesimpulan:** tegaskan opini dan rangkum alasan utama." }
  ] },
  { title: "Task 1 General Training letter", items: [
    { en: "**Formal** (unknown person): Dear Sir or Madam, … Yours faithfully. **Semi-formal** (known by name): Dear Mr Harris, … Kind regards. **Informal** (friend): Dear Sam, … Best wishes.", id: "Pilih nada sesuai penerima: formal, semi-formal, atau informal." },
    { en: "Opening sentence: the reason for writing.", id: "Kalimat pembuka: alasan menulis." },
    { en: "One paragraph for each bullet point.", id: "Satu paragraf untuk setiap poin." },
    { en: "Closing sentence + sign-off.", id: "Kalimat penutup + salam penutup." }
  ] }
];

const linking = [
  { cat: "Adding", words: ["In addition,", "Moreover,", "Furthermore,", "What is more,", "Not only… but also…"] },
  { cat: "Contrasting", words: ["However,", "On the other hand,", "In contrast,", "Whereas / While", "Nevertheless,", "Although…"] },
  { cat: "Cause & effect", words: ["As a result,", "Therefore,", "Consequently,", "This means that…", "due to / because of"] },
  { cat: "Examples", words: ["For example,", "For instance,", "such as", "A clear example of this is…", "This can be seen in…"] },
  { cat: "Opinion", words: ["In my view,", "I firmly believe that…", "From my perspective,", "It seems to me that…", "On balance,"] },
  { cat: "Describing trends (Task 1)", words: ["rose sharply / steadily", "fell slightly / considerably", "remained stable / unchanged", "peaked at", "more than doubled", "accounted for"] },
  { cat: "Concluding", words: ["In conclusion,", "To sum up,", "Overall,", "All things considered,"] }
];

const topicVocab = [
  { topic: "Education", words: ["tuition fees", "higher education", "academic performance", "vocational training", "lifelong learning", "equal opportunity"] },
  { topic: "Environment", words: ["carbon emissions", "renewable energy", "deforestation", "sustainable development", "biodiversity", "waste disposal"] },
  { topic: "Technology", words: ["artificial intelligence", "digital literacy", "automation", "online privacy", "screen time", "remote working"] },
  { topic: "Health", words: ["sedentary lifestyle", "balanced diet", "preventive healthcare", "obesity rates", "mental well-being", "life expectancy"] },
  { topic: "Society & Work", words: ["work-life balance", "cost of living", "urbanisation", "unemployment rate", "public services", "income inequality"] }
];

const chapter = {
  id: "writing-ch6", module: "writing", num: 6, status: "available",
  title: "Task 2: Question types & planning",
  practice: { route: "#/write/w-t2-university", label: "Write a Task 2 essay" },
  sections: {
    objectives: [{ t: "ul", items: [
      { en: "Recognise the main Task 2 question types.", id: "Mengenali tipe-tipe utama soal Task 2." },
      { en: "Plan an essay in 5 minutes.", id: "Membuat rencana esai dalam 5 menit." },
      { en: "Write a clear position and well-developed paragraphs.", id: "Menulis posisi yang jelas dan paragraf yang berkembang baik." },
      { en: "Understand the four marking criteria.", id: "Memahami empat kriteria penilaian." }
    ] }],
    content: [
      { t: "table", head: ["Question type", "Typical wording", "What you must do"], rows: [
        ["Opinion", "To what extent do you agree or disagree?", "Give a clear position and support it throughout."],
        ["Discuss both views", "Discuss both views and give your own opinion.", "Explain BOTH sides fairly, then give your opinion."],
        ["Advantages / disadvantages", "Do the advantages outweigh the disadvantages?", "Discuss both and say which is greater."],
        ["Problem / solution", "What are the causes? What can be done?", "Answer every part of the question."],
        ["Two-part question", "Why is this happening? Is it positive or negative?", "Answer both questions directly."]
      ], caption: { en: "Five common Task 2 question types", id: "Lima tipe soal Task 2 yang umum. Jawab SEMUA bagian pertanyaan." } },
      { t: "h", en: "The four criteria (each 25%)", id: "Empat kriteria (masing-masing 25%)" },
      { t: "ul", items: [
        { en: "**Task Response:** answer all parts, clear position, developed ideas.", id: "**Task Response:** jawab semua bagian, posisi jelas, ide dikembangkan." },
        { en: "**Coherence & Cohesion:** logical paragraphs, linking, referencing.", id: "**Coherence & Cohesion:** paragraf logis, kata penghubung, rujukan." },
        { en: "**Lexical Resource:** range and accuracy of vocabulary, collocations.", id: "**Lexical Resource:** variasi dan ketepatan kosakata, kolokasi." },
        { en: "**Grammatical Range & Accuracy:** variety of structures with few errors.", id: "**Grammatical Range & Accuracy:** variasi struktur dengan sedikit kesalahan." }
      ] }
    ],
    strategy: [
      { t: "ol", items: [
        { en: "Spend 5 minutes planning: underline the topic and the task words.", id: "Luangkan 5 menit untuk merencanakan: garis bawahi topik dan kata perintah." },
        { en: "Decide your position BEFORE writing.", id: "Tentukan posisimu SEBELUM menulis." },
        { en: "Plan 2 body paragraphs: one main idea each, with explanation and an example.", id: "Rencanakan 2 paragraf isi: masing-masing satu ide pokok, penjelasan, dan contoh." },
        { en: "Write for 30 minutes (about 270-300 words).", id: "Menulis selama 30 menit (sekitar 270-300 kata)." },
        { en: "Spend the last 5 minutes checking grammar, spelling and agreement.", id: "Gunakan 5 menit terakhir untuk memeriksa grammar, ejaan, dan agreement." }
      ] },
      { t: "tip", en: "Task 2 is worth twice as much as Task 1. Start with Task 2 if you tend to run out of time.", id: "Task 2 bernilai dua kali Task 1. Mulailah dari Task 2 jika kamu sering kehabisan waktu." }
    ],
    examples: [
      { t: "example", title: "Planning in 5 minutes",
        text: "Some people think that children should start school at a very early age. Others believe they should not go to school until they are older. Discuss both views and give your opinion.",
        statement: "Make a quick plan.", answer: "Position: start at 6-7, with play-based learning before that",
        steps: [
          { en: "Type: discuss both views + opinion.", id: "Tipe: bahas dua pandangan + opini." },
          { en: "Body 1 (early start): social skills, working parents. Example: preschool friendships.", id: "Body 1 (mulai dini): keterampilan sosial, orang tua bekerja. Contoh: pertemanan di prasekolah." },
          { en: "Body 2 (later start): play is how young children learn; pressure harms motivation. Example: countries with a later start still score well.", id: "Body 2 (mulai lebih lambat): anak kecil belajar lewat bermain; tekanan merusak motivasi. Contoh: negara yang mulai sekolah lebih lambat tetap berprestasi." },
          { en: "Opinion: formal school at 6-7, play-based activities before that.", id: "Opini: sekolah formal usia 6-7, aktivitas berbasis bermain sebelumnya." }
        ] }
    ],
    mistakes: [{ t: "ul", items: [
      { en: "**Not answering every part** of a two-part question.", id: "**Tidak menjawab semua bagian** dari soal dua bagian." },
      { en: "**Unclear opinion,** or changing your opinion in the conclusion.", id: "**Opini tidak jelas,** atau berubah di kesimpulan." },
      { en: "**Too many ideas, not enough development.** Two well-explained ideas beat five listed ideas.", id: "**Terlalu banyak ide, kurang pengembangan.** Dua ide yang dijelaskan baik lebih bagus daripada lima ide yang hanya didaftar." },
      { en: "**Memorised phrases that do not fit** (\"In this modern era of technology…\").", id: "**Frasa hafalan yang tidak cocok** (\"In this modern era of technology…\")." },
      { en: "**Common errors for Indonesian learners:** missing -s (\"the government have\" → \"has\"), missing articles, wrong tense.", id: "**Kesalahan umum orang Indonesia:** lupa -s (\"the government have\" → \"has\"), lupa artikel (a/the), tenses salah." }
    ] }],
    summary: [{ t: "ul", items: [
      { en: "Identify the question type and answer every part.", id: "Kenali tipe soal dan jawab semua bagian." },
      { en: "Plan for 5 minutes; state your position in the introduction.", id: "Rencanakan 5 menit; nyatakan posisi di pendahuluan." },
      { en: "One main idea per body paragraph, fully developed.", id: "Satu ide pokok per paragraf isi, dikembangkan penuh." },
      { en: "Write at least 250 words and check your grammar.", id: "Tulis minimal 250 kata dan periksa grammar." }
    ] }]
  },
  quiz: [
    { q: "\"To what extent do you agree or disagree?\" is which type?", options: ["Opinion", "Problem / solution", "Advantages / disadvantages"], correct: 0, explanation: { en: "It asks for your opinion and how strongly you hold it.", id: "Soal ini meminta opini dan seberapa kuat kamu setuju." } },
    { q: "How many minutes should you spend planning Task 2?", options: ["0", "About 5", "About 20"], correct: 1, explanation: { en: "About 5 minutes of planning leads to a clearer essay.", id: "Sekitar 5 menit perencanaan menghasilkan esai yang lebih jelas." } },
    { q: "What is the minimum length for Task 2?", options: ["150 words", "200 words", "250 words"], correct: 2, explanation: { en: "At least 250 words. Shorter essays lose marks in Task Response.", id: "Minimal 250 kata. Esai yang lebih pendek kehilangan nilai di Task Response." } },
    { q: "Which is the better body paragraph plan?", options: ["Five different ideas, one sentence each", "One main idea with explanation and an example", "Only examples, no explanation"], correct: 1, explanation: { en: "Development matters more than the number of ideas.", id: "Pengembangan ide lebih penting daripada jumlah ide." } },
    { q: "\"The government have many problems\". What is wrong?", options: ["Nothing", "Subject-verb agreement: has", "Spelling"], correct: 1, explanation: { en: "\"The government\" is usually treated as singular in IELTS writing: \"has\".", id: "\"The government\" biasanya dianggap tunggal: \"has\"." } }
  ]
};

module.exports = { prompts, templates, linking, topicVocab, chapters: [chapter] };
