// Stage 2: Speaking content. ORIGINAL questions and model answers written for this app.
const part1 = [
  { topic: "Hometown", questions: ["Where is your hometown?", "What do you like most about it?", "Has your hometown changed much in recent years?", "Would you like to live there in the future?"],
    model: { q: "What do you like most about it?", a: "I'd say it's the **food scene**, to be honest. My hometown is famous for its street food, so in the evenings the main square is **packed with** little stalls selling grilled satay and fried noodles. It's **lively** without being too crowded, and everything is **reasonably priced**." } },
  { topic: "Work or study", questions: ["Do you work or are you a student?", "Why did you choose that subject or job?", "What is the most difficult part of it?", "What would you like to do in the future?"],
    model: { q: "Why did you choose that subject?", a: "Well, I chose accounting mainly because I've always been **good with numbers**, and I knew it would give me **solid career prospects**. My parents also **encouraged** me, since there's a **steady demand** for accountants in Indonesia." } },
  { topic: "Food", questions: ["What is your favourite food?", "Do you prefer eating at home or eating out?", "Is there any food you didn't like as a child but like now?", "Do people in your country often cook at home?"],
    model: { q: "Do you prefer eating at home or eating out?", a: "It **depends on** the situation. On weekdays I **tend to** eat at home because it's **healthier** and **saves money**. But at weekends I love eating out with friends. It's more about **catching up** than the food itself." } },
  { topic: "Free time", questions: ["What do you usually do in your free time?", "Do you prefer spending free time alone or with others?", "Did you have more free time as a child?", "Is there a hobby you would like to try?"],
    model: { q: "Is there a hobby you would like to try?", a: "Actually, I've **always wanted to** try rock climbing. A friend of mine **took it up** last year and she says it's great for **building confidence**. There's an indoor climbing wall near my office, so I might **give it a go** next month." } },
  { topic: "Weather", questions: ["What's the weather like where you live?", "Do you prefer hot or cold weather?", "Does the weather affect your mood?", "What do people do when it rains a lot?"],
    model: { q: "Does the weather affect your mood?", a: "Definitely. During the **rainy season** the sky can be grey for days, and I **feel a bit low** and less **motivated**. When it's sunny, I'm much more **energetic** and I'm more likely to go outside and exercise." } }
];

const part2 = [
  { id: "cue-place", title: "Describe a place you like to visit to relax.",
    bullets: ["where it is", "how often you go there", "what you do there", "and explain why it helps you relax."],
    model: "I'd like to talk about a small **botanical garden** on the edge of my city. It's about twenty minutes from my flat by motorbike, so it's **easy to get to**, and I try to go there **at least twice a month**, usually on Sunday mornings.\n\nThe garden isn't very big, but it's **beautifully kept**. There's a **winding path** that goes past a pond full of fish, and there are lots of **shady benches** under huge old trees. When I'm there, I usually just walk slowly around the path, sit by the pond and read a book, or sometimes I sketch the plants, even though I'm **not much of an artist**.\n\nThe reason it helps me relax is mainly the **peace and quiet**. My job is quite **hectic**, and my phone never stops buzzing, so it's a real **escape** to be somewhere green with no traffic noise. I also find that being **surrounded by nature** helps me **put things into perspective**. When I'm worried about something at work, an hour in the garden makes the problem seem much smaller. So I'd say it's become a kind of **ritual** that **recharges my batteries** for the week ahead.",
    part3: [ "Why do some people find it hard to relax nowadays?", "Should cities create more green spaces? Why?", "Do you think people relaxed differently in the past?" ],
    part3model: { q: "Should cities create more green spaces? Why?", a: "Yes, I think they should, for a couple of reasons. Firstly, there's **growing evidence** that access to parks **improves mental health**, especially for people living in small apartments. Secondly, trees help to **lower temperatures**, which matters a lot in hot cities like Jakarta. **The main obstacle** is the cost of land, but I'd argue the **long-term benefits** outweigh it." } },
  { id: "cue-skill", title: "Describe a skill you learned that you are proud of.",
    bullets: ["what the skill is", "when and how you learned it", "how difficult it was", "and explain why you are proud of it."],
    model: "The skill I'm most proud of is **swimming**, which might sound simple, but I only learned it when I was twenty-two.\n\nGrowing up, I **was terrified of** deep water, so I always **made excuses** when my friends went to the pool. Then, about three years ago, I decided I was **fed up with** missing out, so I signed up for adult lessons at a local sports centre. The lessons were twice a week for three months.\n\nHonestly, it was **much harder than I expected**. The first few weeks were **really discouraging**, because I couldn't even put my face in the water without panicking. My instructor was incredibly **patient**, though. She **broke everything down into** tiny steps, like breathing out under water, and **gradually** I started to trust myself.\n\nI'm proud of it because I **faced a fear** that had held me back for years. Now I swim every weekend, and last year I even swam in the sea in Bali, which I could never have imagined before. It taught me that it's **never too late** to learn something new, and that **persistence** matters more than **natural talent**.",
    part3: [ "What skills do young people need to learn today?", "Is it better to learn skills from a teacher or online?", "Why do some adults stop learning new things?" ],
    part3model: { q: "Is it better to learn skills from a teacher or online?", a: "I think it **depends on the skill**. For practical things like swimming or driving, a teacher is **essential** because they can **spot mistakes** and keep you safe. However, for skills like coding or languages, online courses can be just as **effective**, and they're far more **flexible** and **affordable**." } },
  { id: "cue-help", title: "Describe a time you helped someone.",
    bullets: ["who you helped", "what the situation was", "how you helped", "and explain how you felt about it."],
    model: "I'd like to describe a time I helped an elderly neighbour, Mrs Siti, **set up** a video call with her grandchildren.\n\nIt happened during a long holiday last year. Her family had **moved abroad** for work, and she told me she **missed them terribly**, but she **had no idea how to** use the smartphone her son had given her.\n\nSo I spent a few afternoons with her. First I **installed** the app and created an account, and then I wrote **step-by-step instructions** on a piece of paper in large letters, because her eyesight isn't great. We practised calling me from her living room until she **felt confident**. On the third day, she called her grandchildren on her own for the first time.\n\nI felt **genuinely moved**, to be honest. She was **beaming** when she saw their faces on the screen, and she kept thanking me for weeks afterwards. It made me realise that something that seems **trivial** to my generation can **make a huge difference** to someone else's life. Since then, I've **made a point of** checking on her regularly.",
    part3: [ "Why do some people prefer not to ask for help?", "Should schools teach children to volunteer?", "How has technology changed the way people help each other?" ],
    part3model: { q: "How has technology changed the way people help each other?", a: "It's made helping others **far more accessible**. For example, **crowdfunding platforms** allow people to donate to strangers on the other side of the world within seconds. **On the downside**, I think we sometimes help in a more **superficial** way, by clicking 'like' rather than actually **spending time** with people who need support." } }
];

const phrases = [
  { cat: "Buying time", items: ["That's an interesting question…", "Let me think about that for a moment.", "I've never really thought about it, but…", "Well, I suppose…"] },
  { cat: "Giving an opinion", items: ["Personally, I think…", "In my view,…", "I'd say that…", "I'm convinced that…", "I'm not entirely sure, but…"] },
  { cat: "Giving examples", items: ["For instance,…", "Take my brother, for example. He…", "A good example of this is…", "Like when…"] },
  { cat: "Contrasting", items: ["On the other hand,…", "Having said that,…", "Then again,…", "Although…"] },
  { cat: "Clarifying", items: ["What I mean is…", "To put it another way,…", "Sorry, could you repeat the question?", "Do you mean…?"] },
  { cat: "Speculating (Part 3)", items: ["It's likely that…", "I'd imagine that…", "In the future, we might see…", "It's hard to say, but probably…"] }
];

const chapter = {
  id: "speaking-ch3", module: "speaking", num: 3, status: "available",
  title: "Part 2: Cue card planning",
  practice: { route: "#/speaking?tab=part2", label: "Practise a cue card" },
  sections: {
    objectives: [{ t: "ul", items: [
      { en: "Understand the Part 2 format: 1 minute to prepare, up to 2 minutes to speak.", id: "Memahami format Part 2: 1 menit persiapan, bicara hingga 2 menit." },
      { en: "Make useful notes in 60 seconds.", id: "Membuat catatan yang berguna dalam 60 detik." },
      { en: "Speak for the full 2 minutes with a clear structure.", id: "Berbicara selama 2 menit penuh dengan struktur yang jelas." },
      { en: "Use past tenses and descriptive vocabulary accurately.", id: "Memakai past tense dan kosakata deskriptif dengan tepat." }
    ] }],
    content: [
      { t: "p", en: "In Part 2 the examiner gives you a **cue card** with a topic and 3-4 bullet points. You have **1 minute** to make notes, then you speak for **1-2 minutes** without interruption. The examiner may then ask one or two short follow-up questions.", id: "Di Part 2 penguji memberi **cue card** berisi topik dan 3-4 poin. Kamu punya **1 menit** untuk mencatat, lalu berbicara **1-2 menit** tanpa disela." },
      { t: "table", head: ["Criterion", "What it means in Part 2"], rows: [
        ["Fluency & Coherence", "Keep talking for 2 minutes; organise ideas; use linking words."],
        ["Lexical Resource", "Use descriptive and less common words, idioms used naturally."],
        ["Grammatical Range & Accuracy", "Narrative tenses (past simple, past continuous, past perfect), complex sentences."],
        ["Pronunciation", "Clear sounds, word stress, natural rhythm and intonation."]
      ], caption: { en: "The four speaking criteria", id: "Empat kriteria speaking, masing-masing 25%." } }
    ],
    strategy: [
      { t: "ol", items: [
        { en: "In 60 seconds, write keywords, not sentences: one line per bullet point.", id: "Dalam 60 detik, tulis kata kunci, bukan kalimat: satu baris per poin." },
        { en: "Add 2-3 strong words or phrases you want to use (e.g. \"hectic\", \"recharge my batteries\").", id: "Tambahkan 2-3 kata atau frasa kuat yang ingin dipakai (misal \"hectic\", \"recharge my batteries\")." },
        { en: "Follow the bullet points in order. They are your structure.", id: "Ikuti urutan poin. Itu struktur jawabanmu." },
        { en: "Spend the most time on the last bullet (\"explain why…\"). This is where you show range.", id: "Habiskan waktu terbanyak di poin terakhir (\"explain why…\"). Di sinilah kamu menunjukkan kemampuan." },
        { en: "If you finish early, add a personal story, a comparison, or how you feel now.", id: "Jika selesai terlalu cepat, tambahkan cerita pribadi, perbandingan, atau perasaanmu sekarang." }
      ] },
      { t: "tip", en: "It is fine to choose a story that is not 100% true. The examiner tests your English, not your life.", id: "Tidak masalah memilih cerita yang tidak 100% nyata. Penguji menilai bahasa Inggrismu, bukan kisah hidupmu." }
    ],
    examples: [
      { t: "example", title: "Example: 60-second notes",
        text: "Describe a place you like to visit to relax. You should say: where it is, how often you go there, what you do there, and explain why it helps you relax.",
        statement: "What do good notes look like?",
        answer: "botanical garden, edge of city, 20 min · twice a month, Sun · walk, pond, read, sketch · job hectic, phone, escape, nature → perspective, recharge",
        steps: [
          { en: "One short line for each bullet point.", id: "Satu baris pendek untuk tiap poin." },
          { en: "The last bullet has the most notes.", id: "Poin terakhir punya catatan terbanyak." },
          { en: "Target vocabulary is written down: \"hectic\", \"escape\", \"recharge\".", id: "Kosakata target ikut ditulis: \"hectic\", \"escape\", \"recharge\"." }
        ] }
    ],
    mistakes: [{ t: "ul", items: [
      { en: "**Stopping after 45 seconds.** Short answers lose marks for fluency.", id: "**Berhenti setelah 45 detik.** Jawaban pendek mengurangi nilai fluency." },
      { en: "**Writing full sentences in the notes** and then reading them aloud.", id: "**Menulis kalimat lengkap di catatan** lalu membacanya." },
      { en: "**Mixing tenses** when telling a past story (\"Yesterday I go…\"). Indonesian has no tense marking, so practise this.", id: "**Mencampur tenses** saat bercerita masa lalu (\"Yesterday I go…\"). Bahasa Indonesia tidak punya penanda waktu, jadi latih bagian ini." },
      { en: "**Memorised answers** that do not fit the card. Examiners notice and mark them down.", id: "**Jawaban hafalan** yang tidak sesuai kartu. Penguji akan menyadarinya dan menurunkan nilai." }
    ] }],
    summary: [{ t: "ul", items: [
      { en: "Keywords only, one line per bullet.", id: "Kata kunci saja, satu baris per poin." },
      { en: "Follow the bullets; expand the last one.", id: "Ikuti poin; kembangkan poin terakhir." },
      { en: "Aim for the full 2 minutes.", id: "Targetkan 2 menit penuh." },
      { en: "Record yourself and check tenses.", id: "Rekam dirimu dan periksa tenses." }
    ] }]
  },
  quiz: [
    { q: "How long do you have to prepare in Part 2?", options: ["30 seconds", "1 minute", "2 minutes"], correct: 1, explanation: { en: "You have exactly 1 minute to make notes.", id: "Kamu punya tepat 1 menit untuk mencatat." } },
    { q: "How long should you aim to speak?", options: ["About 30 seconds", "Up to 2 minutes", "5 minutes"], correct: 1, explanation: { en: "Aim for close to 2 minutes; the examiner will stop you.", id: "Targetkan hampir 2 menit; penguji akan menghentikanmu." } },
    { q: "What should your notes contain?", options: ["Full sentences", "Keywords for each bullet point", "Nothing, notes are not allowed"], correct: 1, explanation: { en: "Keywords are quicker to write and help you speak naturally.", id: "Kata kunci lebih cepat ditulis dan membantu berbicara alami." } },
    { q: "\"Last year I visit my grandmother.\" What is the error?", options: ["visit → visited", "Last year → In last year", "No error"], correct: 0, explanation: { en: "A finished past event needs the past simple: \"visited\".", id: "Peristiwa masa lalu memakai past simple: \"visited\"." } },
    { q: "Which bullet point usually deserves the most time?", options: ["The first", "The last (\"explain why…\")", "They are all equal"], correct: 1, explanation: { en: "The \"explain\" bullet lets you show reasons, feelings and range.", id: "Poin \"explain\" memberi ruang untuk alasan, perasaan, dan variasi bahasa." } }
  ]
};

module.exports = { part1, part2, phrases, chapters: [chapter] };
