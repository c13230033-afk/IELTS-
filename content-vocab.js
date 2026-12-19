// Stage 2: Vocabulary decks. Original definitions and example sentences.
const W = (id, word, pos, meaning, def, example, colloc, para) => ({ id, word, pos, meaning, def, example, colloc, para });
const decks = [
  { id: "environment", name: "Environment", words: [
    W("env1", "emissions", "n", "emisi, gas buang", "gases released into the air, especially carbon dioxide", "The city introduced electric buses to cut carbon emissions.", "reduce / cut emissions; carbon emissions", "pollution, greenhouse gases"),
    W("env2", "renewable energy", "n", "energi terbarukan", "energy from sources that do not run out, such as sun or wind", "Indonesia has huge potential for renewable energy, especially geothermal power.", "invest in / switch to renewable energy", "clean energy, green energy"),
    W("env3", "deforestation", "n", "penggundulan hutan", "the cutting down of large areas of forest", "Deforestation is a major cause of habitat loss in Borneo.", "rapid / large-scale deforestation", "forest clearance, logging"),
    W("env4", "biodiversity", "n", "keanekaragaman hayati", "the variety of plants and animals in an area", "Coral reefs support an extraordinary level of biodiversity.", "protect / threaten biodiversity", "variety of species"),
    W("env5", "sustainable", "adj", "berkelanjutan", "able to continue without harming the environment", "Many shoppers now prefer brands with sustainable packaging.", "sustainable development / growth", "eco-friendly, environmentally friendly"),
    W("env6", "pollutant", "n", "zat pencemar", "a substance that makes air, water or land dirty", "Factories must remove pollutants before releasing water into rivers.", "harmful / industrial pollutants", "contaminant"),
    W("env7", "endangered", "adj", "terancam punah", "at risk of disappearing completely", "The Javan rhino is one of the most endangered mammals on Earth.", "endangered species", "under threat, at risk of extinction"),
    W("env8", "conservation", "n", "pelestarian, konservasi", "the protection of nature and natural resources", "Local communities play a key role in forest conservation.", "conservation efforts / projects", "preservation, protection"),
    W("env9", "fossil fuels", "n", "bahan bakar fosil", "fuels such as coal, oil and gas formed from ancient remains", "Burning fossil fuels releases large amounts of carbon dioxide.", "rely on / phase out fossil fuels", "coal, oil and gas"),
    W("env10", "carbon footprint", "n", "jejak karbon", "the amount of carbon dioxide a person or activity produces", "Flying less is one of the best ways to reduce your carbon footprint.", "reduce / shrink your carbon footprint", "environmental impact"),
    W("env11", "landfill", "n", "tempat pembuangan sampah akhir", "a place where waste is buried in the ground", "Most plastic waste still ends up in landfill.", "send to / end up in landfill", "rubbish dump"),
    W("env12", "mitigate", "v", "mengurangi dampak", "to make something bad less severe", "Planting mangroves can help mitigate the effects of rising sea levels.", "mitigate the impact / effects / risk", "reduce, lessen, alleviate")
  ] },
  { id: "education", name: "Education", words: [
    W("edu1", "curriculum", "n", "kurikulum", "the subjects taught in a school or course", "Coding has been added to the national curriculum.", "school / national curriculum", "syllabus, course content"),
    W("edu2", "tuition fees", "n", "biaya kuliah", "money paid to study at a college or university", "Rising tuition fees discourage some students from applying.", "pay / raise / abolish tuition fees", "course fees"),
    W("edu3", "vocational", "adj", "kejuruan", "relating to skills for a particular job", "Vocational courses prepare students for careers such as nursing or engineering.", "vocational training / qualifications", "job-related, practical"),
    W("edu4", "literacy", "n", "kemampuan baca tulis", "the ability to read and write", "Adult literacy rates have improved significantly.", "literacy rate; digital literacy", "reading skills"),
    W("edu5", "rote learning", "n", "belajar hafalan", "learning by repeating, without understanding", "Critics argue that rote learning does not encourage creativity.", "rely on rote learning", "memorisation"),
    W("edu6", "extracurricular", "adj", "ekstrakurikuler", "activities outside normal lessons", "Extracurricular activities help students develop teamwork.", "extracurricular activities", "after-school activities"),
    W("edu7", "academic performance", "n", "prestasi akademik", "how well a student does in their studies", "Sleep has a direct effect on academic performance.", "improve / boost academic performance", "grades, results"),
    W("edu8", "compulsory", "adj", "wajib", "required by law or rules", "Education is compulsory until the age of sixteen in many countries.", "compulsory education / subject", "mandatory, obligatory"),
    W("edu9", "scholarship", "n", "beasiswa", "money given to pay for someone's studies", "She won a full scholarship to study in Australia.", "award / win / apply for a scholarship", "grant, funding"),
    W("edu10", "lifelong learning", "n", "belajar sepanjang hayat", "continuing to learn throughout life", "Online courses make lifelong learning easier than ever.", "promote / encourage lifelong learning", "continuous education"),
    W("edu11", "critical thinking", "n", "berpikir kritis", "the ability to analyse and judge information carefully", "Debating classes develop students' critical thinking.", "develop / foster critical thinking", "analytical skills"),
    W("edu12", "drop out", "v", "putus sekolah", "to leave school or a course before finishing", "Financial pressure causes some students to drop out of university.", "drop out of school / college", "leave early, quit")
  ] },
  { id: "technology", name: "Technology", words: [
    W("tec1", "automation", "n", "otomatisasi", "the use of machines to do work done by people", "Automation has replaced many factory jobs.", "increased / workplace automation", "mechanisation"),
    W("tec2", "artificial intelligence", "n", "kecerdasan buatan", "computer systems that can perform tasks needing human intelligence", "Artificial intelligence is changing how doctors diagnose disease.", "develop / use artificial intelligence", "AI, machine learning"),
    W("tec3", "cutting-edge", "adj", "paling mutakhir", "the newest and most advanced", "The hospital uses cutting-edge imaging technology.", "cutting-edge technology / research", "state-of-the-art, advanced"),
    W("tec4", "obsolete", "adj", "usang, ketinggalan zaman", "no longer used because something newer exists", "Fax machines have become almost obsolete.", "become / render obsolete", "outdated, out of date"),
    W("tec5", "privacy", "n", "privasi", "the right to keep personal information secret", "Many users worry about their online privacy.", "protect / invade privacy; data privacy", "confidentiality"),
    W("tec6", "addictive", "adj", "membuat kecanduan", "making people want to use it more and more", "Social media apps are designed to be addictive.", "highly addictive", "habit-forming"),
    W("tec7", "breakthrough", "n", "terobosan", "an important new discovery or development", "Scientists announced a breakthrough in battery technology.", "major / scientific breakthrough", "advance, discovery"),
    W("tec8", "remote working", "n", "bekerja jarak jauh", "working from home or another place using the internet", "Remote working saves employees hours of commuting.", "shift to / embrace remote working", "working from home, telecommuting"),
    W("tec9", "user-friendly", "adj", "mudah digunakan", "easy for people to use", "The new banking app is far more user-friendly.", "user-friendly design / interface", "easy to use, intuitive"),
    W("tec10", "digital divide", "n", "kesenjangan digital", "the gap between people with and without access to technology", "Cheap internet can help close the digital divide in rural areas.", "bridge / close the digital divide", "technology gap"),
    W("tec11", "innovation", "n", "inovasi", "a new idea, method or product", "Government funding can encourage innovation.", "drive / encourage innovation", "invention, new development"),
    W("tec12", "screen time", "n", "waktu di depan layar", "time spent using phones, computers or TVs", "Parents are advised to limit young children's screen time.", "limit / reduce screen time", "time spent online")
  ] },
  { id: "health", name: "Health", words: [
    W("hea1", "sedentary", "adj", "kurang gerak", "involving a lot of sitting and little exercise", "Office workers often have a sedentary lifestyle.", "sedentary lifestyle / job", "inactive"),
    W("hea2", "obesity", "n", "obesitas", "the condition of being very overweight", "Childhood obesity rates have risen sharply.", "tackle / combat obesity; obesity rates", "being overweight"),
    W("hea3", "life expectancy", "n", "angka harapan hidup", "the average number of years a person is expected to live", "Life expectancy has increased thanks to better healthcare.", "increase / raise life expectancy", "lifespan"),
    W("hea4", "balanced diet", "n", "pola makan seimbang", "eating the right amounts of different types of food", "A balanced diet includes plenty of fruit and vegetables.", "eat / maintain a balanced diet", "healthy eating"),
    W("hea5", "well-being", "n", "kesejahteraan, kesehatan (fisik dan mental)", "the state of being healthy and happy", "Regular exercise improves both physical and mental well-being.", "mental / emotional well-being", "welfare, health and happiness"),
    W("hea6", "preventive", "adj", "pencegahan", "intended to stop something bad happening", "Preventive healthcare is cheaper than treating illness.", "preventive measures / healthcare", "preventative, protective"),
    W("hea7", "chronic", "adj", "kronis", "lasting a long time", "Diabetes is a chronic condition that needs careful management.", "chronic disease / pain / illness", "long-term, persistent"),
    W("hea8", "outbreak", "n", "wabah", "a sudden start of a disease", "Health officials acted quickly to contain the outbreak.", "contain / prevent an outbreak", "epidemic, spread"),
    W("hea9", "nutritious", "adj", "bergizi", "containing substances the body needs", "School canteens should serve nutritious meals.", "nutritious food / meals", "healthy, wholesome"),
    W("hea10", "stress-related", "adj", "berkaitan dengan stres", "caused by stress", "Stress-related illnesses are common among young professionals.", "stress-related illness / problems", "caused by stress"),
    W("hea11", "access to healthcare", "n", "akses layanan kesehatan", "the ability to get medical treatment", "Many rural areas still lack access to healthcare.", "improve / widen access to healthcare", "medical services"),
    W("hea12", "recover", "v", "pulih", "to become healthy again after an illness or injury", "It took him three months to fully recover from the operation.", "fully recover; recover from an illness", "get better, recuperate")
  ] }
];

const chapter = {
  id: "vocabulary-ch1", module: "vocabulary", num: 1, status: "available",
  title: "Topic vocabulary: Environment",
  practice: { route: "#/vocab?deck=environment", label: "Study the Environment flashcards" },
  sections: {
    objectives: [{ t: "ul", items: [
      { en: "Learn 12 high-frequency environment words for IELTS.", id: "Mempelajari 12 kata lingkungan yang sering muncul di IELTS." },
      { en: "Use them in natural collocations.", id: "Memakainya dalam kolokasi yang alami." },
      { en: "Paraphrase common environment phrases.", id: "Memparafrasekan frasa lingkungan yang umum." },
      { en: "Review them with spaced repetition.", id: "Mengulangnya dengan spaced repetition." }
    ] }],
    content: [
      { t: "p", en: "The environment appears in every part of IELTS: Reading passages about forests and climate, Listening lectures about recycling, Writing Task 2 essays and Speaking Part 3. Knowing the **collocations** (words that go together) matters more than knowing single words.", id: "Topik lingkungan muncul di semua bagian IELTS. Menguasai **kolokasi** (kata yang biasa berpasangan) lebih penting daripada sekadar tahu arti satu kata." },
      { t: "table", head: ["Verb", "+ Noun", "Example"], rows: [
        ["reduce / cut", "emissions", "We must cut carbon emissions by half."],
        ["switch to", "renewable energy", "Many firms are switching to renewable energy."],
        ["protect / threaten", "biodiversity", "Mining threatens biodiversity."],
        ["mitigate", "the effects / the impact", "Trees mitigate the effects of heat."],
        ["phase out", "fossil fuels", "The plan is to phase out coal by 2050."]
      ], caption: { en: "Useful verb + noun collocations", id: "Kolokasi kata kerja + kata benda yang berguna." } }
    ],
    strategy: [
      { t: "ol", items: [
        { en: "Learn words in phrases, not alone: \"reduce your carbon footprint\".", id: "Pelajari kata dalam frasa, bukan sendiri-sendiri: \"reduce your carbon footprint\"." },
        { en: "For every word, learn one paraphrase. Reading and Listening test paraphrase constantly.", id: "Untuk setiap kata, pelajari satu parafrase. Reading dan Listening selalu menguji parafrase." },
        { en: "Review flashcards daily. Spaced repetition shows each card just before you forget it.", id: "Ulangi flashcard setiap hari. Spaced repetition menampilkan kartu tepat sebelum kamu lupa." },
        { en: "Use 3 new words in your next Writing or Speaking practice.", id: "Pakai 3 kata baru di latihan Writing atau Speaking berikutnya." }
      ] },
      { t: "tip", en: "Press **Good** if you remembered with some effort, **Easy** only if it was instant. Honest grading makes the schedule work.", id: "Tekan **Good** jika ingat dengan sedikit usaha, **Easy** hanya jika langsung ingat. Penilaian yang jujur membuat jadwalnya efektif." }
    ],
    examples: [
      { t: "example", title: "Paraphrase in action",
        text: "Passage: \"Clearing forests for farmland has destroyed the homes of countless species.\"",
        statement: "Question: Deforestation has led to habitat loss. (TRUE / FALSE / NOT GIVEN)",
        answer: "TRUE",
        steps: [
          { en: "\"Clearing forests\" = deforestation.", id: "\"Clearing forests\" = deforestation." },
          { en: "\"Destroyed the homes of species\" = habitat loss.", id: "\"Destroyed the homes of species\" = habitat loss (hilangnya habitat)." },
          { en: "Knowing the paraphrase makes this question easy.", id: "Mengenali parafrase membuat soal ini mudah." }
        ] }
    ],
    mistakes: [{ t: "ul", items: [
      { en: "**\"Environments\" for the natural world.** Use \"the environment\" (singular, with \"the\").", id: "**\"Environments\" untuk alam.** Gunakan \"the environment\" (tunggal, dengan \"the\")." },
      { en: "**\"Make pollution\".** The natural collocation is \"cause pollution\".", id: "**\"Make pollution\".** Kolokasi yang benar \"cause pollution\"." },
      { en: "**\"Global warming\" vs \"climate change\".** Climate change is the broader term.", id: "**\"Global warming\" vs \"climate change\".** Climate change adalah istilah yang lebih luas." },
      { en: "**Using \"rubbish\" and \"garbage\" in the same essay.** Choose British or American English and stay consistent.", id: "**Mencampur \"rubbish\" dan \"garbage\".** Pilih British atau American English dan konsisten." }
    ] }],
    summary: [{ t: "ul", items: [
      { en: "Learn collocations and paraphrases, not single words.", id: "Pelajari kolokasi dan parafrase, bukan kata tunggal." },
      { en: "Review flashcards a little every day.", id: "Ulangi flashcard sedikit setiap hari." },
      { en: "Use new words actively in writing and speaking.", id: "Gunakan kata baru secara aktif dalam menulis dan berbicara." }
    ] }]
  },
  quiz: [
    { q: "Choose the natural collocation:", options: ["make emissions", "cut emissions", "do emissions"], correct: 1, explanation: { en: "We \"cut\" or \"reduce\" emissions.", id: "Yang benar \"cut\" atau \"reduce\" emissions." } },
    { q: "\"Endangered species\" is closest in meaning to…", options: ["dangerous animals", "species at risk of extinction", "new species"], correct: 1, explanation: { en: "Endangered = at risk of disappearing.", id: "Endangered = terancam punah." } },
    { q: "Which word means \"to make the effects less severe\"?", options: ["mitigate", "pollute", "conserve"], correct: 0, explanation: { en: "Mitigate = reduce the severity of something.", id: "Mitigate = mengurangi dampak." } },
    { q: "Which is correct?", options: ["We must protect environments.", "We must protect the environment.", "We must protect environment."], correct: 1, explanation: { en: "\"The environment\" (singular, with \"the\") means the natural world.", id: "\"The environment\" (tunggal, dengan \"the\") berarti alam." } },
    { q: "A paraphrase of \"renewable energy\" is…", options: ["fossil fuels", "clean energy", "nuclear waste"], correct: 1, explanation: { en: "Renewable/clean/green energy are used as near-synonyms.", id: "Renewable/clean/green energy dipakai sebagai sinonim dekat." } }
  ]
};

module.exports = { decks, chapters: [chapter] };
