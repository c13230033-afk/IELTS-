// Built-in practice sets. All passages and questions are ORIGINAL, written for this app.
// Same schema as imported sets (see template in the Import page).
module.exports = [
{
  set_id: "builtin-reading-tfng-01",
  title: "The Return of the Urban Beekeeper",
  source_label: "Buatan sendiri",
  source_url: "",
  skill: "reading",
  test_type: "both",
  difficulty: "medium",
  time_limit_minutes: 20,
  answer_key_verified: true,
  chapter: "reading-ch3",
  tags: ["environment", "animals"],
  passage: {
    title: "The Return of the Urban Beekeeper",
    paragraphs: [
      { label: "A", text: "For most of the twentieth century, keeping bees was regarded as a rural pursuit, something done by farmers and enthusiasts with large gardens. Over the past two decades, however, hives have appeared on the rooftops of hotels, office blocks and even railway stations in cities across Europe, North America and Asia. In some city centres, the number of registered hives has more than tripled since 2005, although local authorities admit that many colonies are never registered at all." },
      { label: "B", text: "Supporters of urban beekeeping often claim that cities offer bees a surprisingly rich diet. Parks, private gardens, roadside verges and balcony planters contain a far wider variety of flowering plants than the vast single-crop fields that dominate much of the modern countryside. A study carried out in three northern European cities found that honey collected from urban hives contained pollen from an average of 40 plant species, compared with fewer than 15 in honey from nearby farmland. The researchers suggested that this diversity may help colonies resist disease, though they stressed that further work was needed to confirm the link." },
      { label: "C", text: "Not everyone is convinced that the trend is beneficial. Ecologists point out that honeybees are only one of hundreds of bee species, and that most wild bees live alone rather than in colonies. These solitary bees often visit the same flowers as honeybees, and when hives are packed closely together, competition for nectar can become intense. In one city where rooftop hives had multiplied rapidly, surveys recorded a noticeable fall in the number of wild bees visiting public parks over a five-year period." },
      { label: "D", text: "The financial side of the hobby is also frequently misunderstood. Newcomers tend to imagine that selling honey will quickly cover their costs, but equipment, protective clothing and treatments for parasites can be expensive, and a colony may produce little or no surplus honey in its first year. Experienced keepers advise beginners to treat the first two seasons as a period of learning rather than a source of income." },
      { label: "E", text: "Some companies have embraced rooftop hives as part of their environmental image. A number of hotels now serve honey from their own roofs at breakfast, and several banks have invited staff to help inspect hives during lunch breaks. Critics argue that such projects are mainly a form of marketing, since a handful of hives does little to address the wider decline of pollinators caused by pesticide use and habitat loss." },
      { label: "F", text: "Many specialists now recommend a more balanced approach. Rather than simply adding more hives, they encourage city councils and residents to plant a wider range of native flowers, leave areas of grass uncut, and provide nesting sites for wild bees. In this view, the most valuable contribution city dwellers can make is not to keep bees themselves but to make urban spaces more welcoming to all pollinating insects." }
    ]
  },
  groups: [
    { id: "g1", type: "true_false_not_given", instructions: "Do the following statements agree with the information given in the passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this." }
  ],
  questions: [
    { id: "q1", group: "g1", type: "true_false_not_given",
      statement: "In the past, beekeeping was mainly associated with the countryside.",
      correct: "True",
      evidence: { paragraph: "A", text: "keeping bees was regarded as a rural pursuit" },
      explanation: "\"Regarded as a rural pursuit\" means people saw it as a countryside activity. \"Mainly associated with the countryside\" is a paraphrase of the same idea.",
      explanation_id: "\"Regarded as a rural pursuit\" artinya dianggap sebagai kegiatan pedesaan. \"Mainly associated with the countryside\" adalah parafrase dari ide yang sama, jadi TRUE.",
      trap_type: "Paraphrase",
      wrong_option_notes: {
        "False": "Nothing in the text contradicts this. The text actually confirms it with \"rural pursuit\".",
        "Not Given": "The information is given, but with different words (rural = countryside). Always look for synonyms before choosing Not Given."
      }
    },
    { id: "q2", group: "g1", type: "true_false_not_given",
      statement: "All hives in city centres are now officially registered.",
      correct: "False",
      evidence: { paragraph: "A", text: "many colonies are never registered at all" },
      explanation: "The text says many colonies are never registered, which directly contradicts \"all hives ... are registered\".",
      explanation_id: "Teks menyatakan banyak koloni tidak pernah didaftarkan. Ini bertentangan langsung dengan kata \"All\" (semua) di pernyataan, jadi FALSE.",
      trap_type: "Absolute word (all/always/only)",
      wrong_option_notes: {
        "True": "The word \"All\" is the trap. The passage mentions registered hives, but also says many are never registered.",
        "Not Given": "The passage does discuss registration, and what it says is the opposite of the statement. That makes it False, not Not Given."
      }
    },
    { id: "q3", group: "g1", type: "true_false_not_given",
      statement: "Honey from city hives was found to contain pollen from more types of plant than honey from farmland.",
      correct: "True",
      evidence: { paragraph: "B", text: "honey collected from urban hives contained pollen from an average of 40 plant species, compared with fewer than 15 in honey from nearby farmland" },
      explanation: "40 species (urban) is more than fewer than 15 (farmland). \"City hives\" = \"urban hives\", \"types of plant\" = \"plant species\".",
      explanation_id: "40 spesies (kota) lebih banyak daripada kurang dari 15 (lahan pertanian). \"City\" = \"urban\", \"types of plant\" = \"plant species\". Jadi TRUE.",
      trap_type: "Paraphrase",
      wrong_option_notes: {
        "False": "Check the numbers carefully: 40 is greater than 15, so the statement agrees with the text.",
        "Not Given": "The comparison is stated clearly with numbers in paragraph B."
      }
    },
    { id: "q4", group: "g1", type: "true_false_not_given",
      statement: "The researchers proved that a varied diet protects bee colonies from disease.",
      correct: "False",
      evidence: { paragraph: "B", text: "this diversity may help colonies resist disease, though they stressed that further work was needed to confirm the link" },
      explanation: "The researchers only suggested a possible link (\"may help\") and said it still needed to be confirmed. So they did NOT prove it. This contradicts \"proved\".",
      explanation_id: "Peneliti hanya menduga (\"may help\") dan menegaskan masih perlu penelitian lanjutan untuk memastikannya. Jadi mereka TIDAK membuktikan. Ini bertentangan dengan kata \"proved\", jadi FALSE.",
      trap_type: "Certainty vs possibility",
      wrong_option_notes: {
        "True": "The topic matches, but the strength of the claim does not. \"May help\" + \"further work needed\" is not proof.",
        "Not Given": "The text tells us directly that the link was not confirmed, so the statement is contradicted (False), not missing."
      }
    },
    { id: "q5", group: "g1", type: "true_false_not_given",
      statement: "Honey produced in cities tastes better than honey produced in the countryside.",
      correct: "Not Given",
      evidence: { paragraph: "B", text: "honey collected from urban hives contained pollen from an average of 40 plant species" },
      explanation: "The passage compares the pollen in the honey, but never mentions taste. There is no information about which honey tastes better.",
      explanation_id: "Teks membandingkan kandungan serbuk sari, tetapi sama sekali tidak menyebut rasa. Tidak ada informasi tentang madu mana yang lebih enak, jadi NOT GIVEN.",
      trap_type: "Not Given vs False",
      wrong_option_notes: {
        "True": "You may assume that more plant variety means better taste, but the writer never says this. Do not use your own logic or knowledge.",
        "False": "Nothing says city honey tastes worse or the same. The text is silent about taste, so it is Not Given."
      }
    },
    { id: "q6", group: "g1", type: "true_false_not_given",
      statement: "Most wild bee species live together in large colonies.",
      correct: "False",
      evidence: { paragraph: "C", text: "most wild bees live alone rather than in colonies" },
      explanation: "The text says most wild bees live alone, which is the opposite of living in large colonies.",
      explanation_id: "Teks menyatakan sebagian besar lebah liar hidup sendiri (alone), kebalikan dari hidup dalam koloni besar. Jadi FALSE.",
      trap_type: "Opposite meaning",
      wrong_option_notes: {
        "True": "Honeybees live in colonies, but the statement is about wild bees, which mostly live alone.",
        "Not Given": "The text clearly states how most wild bees live, and it contradicts the statement."
      }
    },
    { id: "q7", group: "g1", type: "true_false_not_given",
      statement: "The fall in wild bee numbers in one city was caused entirely by honeybees.",
      correct: "Not Given",
      evidence: { paragraph: "C", text: "surveys recorded a noticeable fall in the number of wild bees visiting public parks over a five-year period" },
      explanation: "The passage reports that wild bees fell in a city where hives multiplied, but it never states the cause, and certainly not that honeybees were the only cause.",
      explanation_id: "Teks hanya melaporkan bahwa jumlah lebah liar turun di kota yang sarangnya bertambah, tetapi tidak pernah menyebut penyebabnya, apalagi bahwa lebah madu adalah satu-satunya penyebab. Jadi NOT GIVEN.",
      trap_type: "Not Given vs False",
      wrong_option_notes: {
        "True": "Two things happening at the same time does not mean one caused the other. The writer does not make this claim.",
        "False": "The text does not say honeybees were NOT the cause either. Because there is no information on the cause, choose Not Given."
      }
    },
    { id: "q8", group: "g1", type: "true_false_not_given",
      statement: "New beekeepers often expect honey sales to pay for their costs quickly.",
      correct: "True",
      evidence: { paragraph: "D", text: "Newcomers tend to imagine that selling honey will quickly cover their costs" },
      explanation: "\"Newcomers tend to imagine\" = \"new beekeepers often expect\"; \"cover their costs\" = \"pay for their costs\".",
      explanation_id: "\"Newcomers tend to imagine\" = \"new beekeepers often expect\"; \"cover their costs\" = \"pay for their costs\". Maknanya sama, jadi TRUE.",
      trap_type: "Paraphrase",
      wrong_option_notes: {
        "False": "The statement describes what beginners expect, not what actually happens. The text confirms this expectation.",
        "Not Given": "The idea is in paragraph D, expressed with synonyms."
      }
    },
    { id: "q9", group: "g1", type: "true_false_not_given",
      statement: "Experienced beekeepers advise beginners to expect an income from their first season.",
      correct: "False",
      evidence: { paragraph: "D", text: "Experienced keepers advise beginners to treat the first two seasons as a period of learning rather than a source of income" },
      explanation: "Experienced keepers say the first two seasons are for learning, NOT a source of income. This contradicts the statement.",
      explanation_id: "Peternak berpengalaman menyarankan dua musim pertama sebagai masa belajar, BUKAN sumber penghasilan. Ini bertentangan dengan pernyataan, jadi FALSE.",
      trap_type: "Opposite meaning",
      wrong_option_notes: {
        "True": "The words \"income\" and \"beginners\" appear in the text, but the meaning is the opposite: \"rather than a source of income\".",
        "Not Given": "The advice is stated clearly and it contradicts the statement."
      }
    },
    { id: "q10", group: "g1", type: "true_false_not_given",
      statement: "Several banks pay their staff extra for helping to look after the hives.",
      correct: "Not Given",
      evidence: { paragraph: "E", text: "several banks have invited staff to help inspect hives during lunch breaks" },
      explanation: "The text says banks invited staff to help, but says nothing about extra pay.",
      explanation_id: "Teks hanya menyebut bank mengajak staf membantu memeriksa sarang, tetapi tidak menyebut bayaran tambahan sama sekali. Jadi NOT GIVEN.",
      trap_type: "Not Given vs False",
      wrong_option_notes: {
        "True": "Staff help with the hives, but payment is never mentioned.",
        "False": "The text does not say staff are NOT paid. It simply gives no information about pay."
      }
    },
    { id: "q11", group: "g1", type: "true_false_not_given",
      statement: "Many specialists think planting native flowers is more useful than increasing the number of hives.",
      correct: "True",
      evidence: { paragraph: "F", text: "Rather than simply adding more hives, they encourage city councils and residents to plant a wider range of native flowers" },
      explanation: "\"Rather than simply adding more hives\" shows specialists prefer planting native flowers over adding hives.",
      explanation_id: "\"Rather than simply adding more hives\" menunjukkan para ahli lebih menyarankan menanam bunga asli daripada menambah sarang. Jadi TRUE.",
      trap_type: "Paraphrase",
      wrong_option_notes: {
        "False": "The specialists' recommendation matches the statement.",
        "Not Given": "The preference is expressed by \"rather than\" in paragraph F."
      }
    }
  ]
},
{
  set_id: "builtin-reading-headings-01",
  title: "Guardians of the Coast: Mangrove Forests",
  source_label: "Buatan sendiri",
  source_url: "",
  skill: "reading",
  test_type: "both",
  difficulty: "medium",
  time_limit_minutes: 20,
  answer_key_verified: true,
  chapter: "reading-ch6",
  tags: ["environment", "nature", "Indonesia"],
  passage: {
    title: "Guardians of the Coast: Mangrove Forests",
    paragraphs: [
      { label: "A", text: "Along the tropical coastlines of Southeast Asia, Africa and Latin America, mangrove forests occupy the narrow zone where land meets sea. These trees are among the few plants able to survive in salty water, and their tangled roots, which rise above the mud like stilts, make the forests instantly recognisable. Indonesia alone contains around a fifth of the world's mangroves, more than any other country." },
      { label: "B", text: "How these trees cope with salt has long fascinated botanists. Some species block most of the salt at their roots, filtering seawater before it can travel upwards. Others absorb salt and then push it out through special glands on their leaves, where it can sometimes be seen as small white crystals. A third group stores salt in older leaves, which are then dropped, removing the salt from the tree altogether." },
      { label: "C", text: "The roots also serve as a nursery for marine life. Young fish, crabs and shrimps shelter among them, protected from larger predators that cannot pass through the narrow gaps. Fishing communities have long understood this connection: when mangroves are cleared, catches in nearby waters often fall within a few years, even in areas some distance from the original forest." },
      { label: "D", text: "Perhaps the most valuable service mangroves provide is protection from the sea itself. Dense belts of trees reduce the height and force of waves, and studies of past storms have shown that villages behind wide mangrove forests suffered considerably less damage than those along unprotected shores. Engineers estimate that building concrete sea walls to provide equivalent protection would cost many times more than conserving the existing forests." },
      { label: "E", text: "Mangroves are also remarkably effective at storing carbon. Because their roots trap fallen leaves and sediment in waterlogged mud, where decay is extremely slow, carbon can remain locked away for thousands of years. Per hectare, mangrove soils may hold several times as much carbon as the soils of tropical rainforests, which means that destroying them releases far more greenhouse gas than their small area might suggest." },
      { label: "F", text: "Despite these benefits, large areas of mangrove have disappeared since the 1980s. The main cause has been their conversion into ponds for farming shrimp and fish, followed by the expansion of rice fields, oil palm plantations and coastal construction. Because shrimp ponds often become polluted and unproductive after a few years, farmers frequently abandon them and clear new areas of forest, repeating the cycle." },
      { label: "G", text: "In recent years, replanting projects have multiplied, but their results have been mixed. Early schemes often planted a single fast-growing species in rows on mudflats where mangroves had never naturally grown, and most of the young trees died. More successful projects have focused instead on restoring the natural flow of tides to abandoned ponds, allowing seeds carried by the water to settle and grow on their own. This approach is slower to show results but tends to produce healthier and more varied forests." }
    ]
  },
  groups: [
    { id: "g1", type: "matching_headings",
      instructions: "The passage has seven paragraphs, A-G. Choose the correct heading for paragraphs B-G from the list of headings below. Example: Paragraph A = i.",
      options: [
        { value: "i", text: "An unusual plant in an unusual place" },
        { value: "ii", text: "The economic value of the fishing industry" },
        { value: "iii", text: "Three ways of dealing with salt" },
        { value: "iv", text: "A natural defence that is cheaper than the alternative" },
        { value: "v", text: "Why trees grow faster near the sea" },
        { value: "vi", text: "A safe place for young sea creatures" },
        { value: "vii", text: "A destructive pattern of land use" },
        { value: "viii", text: "Hidden storage beneath the surface" },
        { value: "ix", text: "Government laws to protect the coast" },
        { value: "x", text: "Why letting nature lead works better" },
        { value: "xi", text: "The first scientists to study mangroves" }
      ]
    },
    { id: "g2", type: "sentence_completion",
      instructions: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
      word_limit: "NO MORE THAN TWO WORDS", max_words: 2 },
    { id: "g3", type: "multiple_choice", instructions: "Choose the correct letter, A, B, C or D." }
  ],
  questions: [
    { id: "q1", group: "g1", type: "matching_headings", statement: "Paragraph B", paragraph: "B", correct: "iii",
      evidence: { paragraph: "B", text: "Some species block most of the salt at their roots" },
      explanation: "Paragraph B describes three methods: blocking salt at the roots, pushing it out through leaf glands, and storing it in old leaves that drop. Heading iii summarises the whole paragraph.",
      explanation_id: "Paragraf B menjelaskan tiga cara: menahan garam di akar, mengeluarkannya lewat kelenjar daun, dan menyimpannya di daun tua yang gugur. Heading iii merangkum seluruh paragraf.",
      trap_type: "Detail vs main idea",
      wrong_option_notes: { "xi": "\"Long fascinated botanists\" mentions scientists, but the paragraph is about HOW trees handle salt, not about the first scientists. This is a word-matching trap.", "v": "Growth speed is never discussed in paragraph B." }
    },
    { id: "q2", group: "g1", type: "matching_headings", statement: "Paragraph C", paragraph: "C", correct: "vi",
      evidence: { paragraph: "C", text: "The roots also serve as a nursery for marine life" },
      explanation: "\"Nursery for marine life\" and young fish, crabs and shrimps sheltering from predators = a safe place for young sea creatures.",
      explanation_id: "\"Nursery for marine life\" (tempat pembesaran biota laut) dan ikan, kepiting, udang muda yang berlindung dari predator = tempat aman bagi makhluk laut muda.",
      trap_type: "Detail vs main idea",
      wrong_option_notes: { "ii": "Fishing catches are mentioned only as supporting detail. The paragraph never discusses the economic value of the fishing industry as its main idea." }
    },
    { id: "q3", group: "g1", type: "matching_headings", statement: "Paragraph D", paragraph: "D", correct: "iv",
      evidence: { paragraph: "D", text: "building concrete sea walls to provide equivalent protection would cost many times more than conserving the existing forests" },
      explanation: "The paragraph is about protection from waves (a natural defence) and ends by saying sea walls would cost much more (cheaper than the alternative).",
      explanation_id: "Paragraf membahas perlindungan dari ombak (pertahanan alami) dan diakhiri dengan pernyataan bahwa tembok laut jauh lebih mahal (lebih murah daripada alternatifnya).",
      trap_type: "Paraphrase",
      wrong_option_notes: { "ix": "The paragraph mentions engineers and sea walls, not government laws." }
    },
    { id: "q4", group: "g1", type: "matching_headings", statement: "Paragraph E", paragraph: "E", correct: "viii",
      evidence: { paragraph: "E", text: "carbon can remain locked away for thousands of years" },
      explanation: "Carbon is stored in the mud under the forest for thousands of years: hidden storage beneath the surface.",
      explanation_id: "Karbon tersimpan di lumpur di bawah hutan selama ribuan tahun: penyimpanan tersembunyi di bawah permukaan.",
      trap_type: "Paraphrase",
      wrong_option_notes: {}
    },
    { id: "q5", group: "g1", type: "matching_headings", statement: "Paragraph F", paragraph: "F", correct: "vii",
      evidence: { paragraph: "F", text: "farmers frequently abandon them and clear new areas of forest, repeating the cycle" },
      explanation: "Forests are cleared for ponds, the ponds are abandoned, and more forest is cleared: a repeated (pattern) destructive land use.",
      explanation_id: "Hutan ditebang untuk tambak, tambak ditinggalkan, lalu hutan baru ditebang lagi: pola penggunaan lahan yang merusak dan berulang.",
      trap_type: "Paraphrase",
      wrong_option_notes: { "ii": "Shrimp farming is an industry, but the paragraph focuses on how it destroys forests, not on its economic value." }
    },
    { id: "q6", group: "g1", type: "matching_headings", statement: "Paragraph G", paragraph: "G", correct: "x",
      evidence: { paragraph: "G", text: "allowing seeds carried by the water to settle and grow on their own" },
      explanation: "Planting by hand failed; letting tides bring seeds naturally worked better. That is letting nature lead.",
      explanation_id: "Penanaman manual gagal; membiarkan pasang surut membawa benih secara alami lebih berhasil. Itulah \"letting nature lead\".",
      trap_type: "Paraphrase",
      wrong_option_notes: { "v": "\"Fast-growing species\" is mentioned, but as part of the failed approach. The heading about growing faster is a word-matching trap." }
    },
    { id: "q7", group: "g2", type: "sentence_completion",
      statement: "Some mangrove species push salt out through glands on their ______.",
      correct: ["leaves"],
      evidence: { paragraph: "B", text: "push it out through special glands on their leaves" },
      explanation: "Paragraph B: \"push it out through special glands on their leaves\".",
      explanation_id: "Paragraf B: \"push it out through special glands on their leaves\". Jawaban: leaves.",
      trap_type: "Scanning for detail"
    },
    { id: "q8", group: "g2", type: "sentence_completion",
      statement: "During storms, villages behind wide mangrove forests suffered less ______.",
      correct: ["damage"],
      evidence: { paragraph: "D", text: "villages behind wide mangrove forests suffered considerably less damage" },
      explanation: "Paragraph D says these villages \"suffered considerably less damage\". Only one word fits grammatically after \"less\".",
      explanation_id: "Paragraf D: \"suffered considerably less damage\". Jawaban: damage. Kata \"considerably\" tidak perlu karena sudah ada \"less\" di kalimat soal.",
      trap_type: "Grammar fit"
    },
    { id: "q9", group: "g2", type: "sentence_completion",
      statement: "Successful projects restore the natural flow of ______ to abandoned ponds.",
      correct: ["tides", "the tides", "tide"],
      evidence: { paragraph: "G", text: "restoring the natural flow of tides to abandoned ponds" },
      explanation: "Paragraph G: \"restoring the natural flow of tides to abandoned ponds\".",
      explanation_id: "Paragraf G: \"restoring the natural flow of tides\". Jawaban: tides.",
      trap_type: "Scanning for detail"
    },
    { id: "q10", group: "g3", type: "multiple_choice",
      statement: "According to the writer, why did many early replanting schemes fail?",
      options: [
        { value: "A", text: "The trees were planted in places that did not suit them." },
        { value: "B", text: "There was not enough money to continue the work." },
        { value: "C", text: "Local farmers destroyed the young trees." },
        { value: "D", text: "The seeds were washed away by the tides." }
      ],
      correct: "A",
      evidence: { paragraph: "G", text: "planted a single fast-growing species in rows on mudflats where mangroves had never naturally grown, and most of the young trees died" },
      explanation: "The trees were planted \"on mudflats where mangroves had never naturally grown\", i.e. in unsuitable places, and most died.",
      explanation_id: "Pohon ditanam \"on mudflats where mangroves had never naturally grown\" (di tempat yang tidak cocok), sehingga sebagian besar mati.",
      trap_type: "Distractor",
      wrong_option_notes: {
        "B": "Money is not mentioned in paragraph G.",
        "C": "Farmers appear in paragraph F (clearing forest for ponds), not as a reason replanting failed.",
        "D": "Seeds and tides are mentioned, but as part of the SUCCESSFUL method. This option reuses words from the text with the wrong meaning."
      }
    }
  ]
},
{
  set_id: "builtin-reading-mixed-01",
  title: "Phantom Traffic Jams",
  source_label: "Buatan sendiri",
  source_url: "",
  skill: "reading",
  test_type: "both",
  difficulty: "hard",
  time_limit_minutes: 20,
  answer_key_verified: true,
  tags: ["technology", "transport"],
  passage: {
    title: "Phantom Traffic Jams",
    paragraphs: [
      { label: "A", text: "Most drivers have experienced it: traffic on a motorway slows to a crawl, then stops completely, and then, several minutes later, starts moving freely again. There is no accident, no roadworks and no narrowing of the road to explain the delay. Traffic engineers call this a 'phantom jam', and for many years its causes were poorly understood." },
      { label: "B", text: "One of the first researchers to study the problem systematically was traffic engineer Dr Helena Marsh. Using footage from cameras mounted on bridges, she observed that phantom jams usually begin with a single driver braking slightly more than necessary. The driver behind, reacting a fraction of a second later, brakes a little harder, and the effect grows as it passes backwards along the line of cars. Marsh described this as a 'wave' that travels against the direction of traffic, often for many kilometres." },
      { label: "C", text: "Later, the physicist Professor Kenji Arata reproduced the phenomenon under controlled conditions. He asked 35 volunteer drivers to circle a closed oval track while trying to keep an equal distance from the car in front. Within a few minutes, small variations in speed had grown into a full stop-and-go wave, even though no driver had done anything unusual. Arata concluded that jams of this kind are a natural feature of dense traffic, not the fault of individual bad drivers." },
      { label: "D", text: "The economist Dr Lucia Fernandes approached the issue from a different angle. She calculated the cost of phantom jams in terms of lost working hours and wasted fuel, and argued that even small reductions in stop-and-go traffic would bring large economic benefits. Fernandes also pointed out that stop-and-go driving increases emissions, because engines burn fuel least efficiently when accelerating from low speeds." },
      { label: "E", text: "Several solutions have been proposed. Variable speed limits, displayed on electronic signs above the road, can slow drivers down before they reach a developing wave, smoothing the flow of traffic. Some researchers believe that the greatest improvement will come from adaptive cruise control, which adjusts a car's speed automatically to maintain a safe gap. In trials, even a small proportion of vehicles fitted with such systems reduced the size of waves noticeably." },
      { label: "F", text: "Individual drivers can also help. Experts recommend leaving a larger gap to the vehicle in front and avoiding sudden braking and acceleration. A driver who moves steadily, even slowly, absorbs the wave instead of passing it on. As Marsh put it, 'the best way to get home sooner is sometimes to drive as if you were in no hurry at all.'" }
    ]
  },
  groups: [
    { id: "g1", type: "multiple_choice", instructions: "Questions 1-2. Choose the correct letter, A, B, C or D." },
    { id: "g2", type: "multiple_choice_multi", instructions: "Question 3. Choose TWO letters, A-E.", select: 2 },
    { id: "g3", type: "matching_information", instructions: "Questions 4-6. Which paragraph contains the following information? Choose the correct letter, A-F.",
      options: ["A", "B", "C", "D", "E", "F"] },
    { id: "g4", type: "matching_features", instructions: "Questions 7-9. Match each statement with the correct person, A, B or C. You may use any letter more than once.",
      options: [ { value: "A", text: "Helena Marsh" }, { value: "B", text: "Kenji Arata" }, { value: "C", text: "Lucia Fernandes" } ] },
    { id: "g5", type: "summary_completion", instructions: "Questions 10-12. Complete the summary using the list of words, A-H, below.",
      context: "Electronic signs can display (10) ______ that slow drivers down before they reach a wave. Cars with adaptive cruise control keep a safe (11) ______ automatically. Individual drivers are advised to move (12) ______, which absorbs the wave rather than passing it on.",
      options: [
        { value: "A", text: "gap" }, { value: "B", text: "warnings" }, { value: "C", text: "speed limits" }, { value: "D", text: "steadily" },
        { value: "E", text: "quickly" }, { value: "F", text: "lane" }, { value: "G", text: "fuel" }, { value: "H", text: "cameras" }
      ] },
    { id: "g6", type: "short_answer", instructions: "Question 13. Answer the question below. Choose NO MORE THAN THREE WORDS from the passage.",
      word_limit: "NO MORE THAN THREE WORDS", max_words: 3 }
  ],
  questions: [
    { id: "q1", group: "g1", type: "multiple_choice",
      statement: "What is the main feature of a phantom jam, according to paragraph A?",
      options: [
        { value: "A", text: "It is caused by a road accident." },
        { value: "B", text: "It happens without any obvious cause." },
        { value: "C", text: "It only occurs on narrow roads." },
        { value: "D", text: "It usually lasts for several hours." }
      ],
      correct: "B",
      evidence: { paragraph: "A", text: "There is no accident, no roadworks and no narrowing of the road to explain the delay" },
      explanation: "No accident, no roadworks, no narrowing = no obvious cause.",
      explanation_id: "Tidak ada kecelakaan, perbaikan jalan, atau penyempitan jalan = tidak ada penyebab yang jelas.",
      trap_type: "Distractor",
      wrong_option_notes: {
        "A": "The text says the opposite: \"There is no accident\".",
        "C": "\"No narrowing of the road\" means narrow roads are NOT the reason.",
        "D": "The jam clears after \"several minutes\", not hours."
      }
    },
    { id: "q2", group: "g1", type: "multiple_choice",
      statement: "What did Professor Arata's experiment show?",
      options: [
        { value: "A", text: "Drivers who had been trained caused fewer jams." },
        { value: "B", text: "Jams can form even when drivers behave normally." },
        { value: "C", text: "Oval tracks produce more jams than straight roads." },
        { value: "D", text: "Most drivers keep too small a distance from other cars." }
      ],
      correct: "B",
      evidence: { paragraph: "C", text: "even though no driver had done anything unusual" },
      explanation: "A wave formed \"even though no driver had done anything unusual\", so jams form even with normal behaviour.",
      explanation_id: "Gelombang macet terbentuk \"even though no driver had done anything unusual\", artinya macet tetap terjadi walau pengemudi berperilaku normal.",
      trap_type: "Paraphrase",
      wrong_option_notes: {
        "A": "Training is not mentioned.",
        "C": "The oval track was only the setting of the experiment. No comparison with straight roads is made.",
        "D": "Drivers were asked to keep an equal distance. The text does not say most drivers keep too small a gap."
      }
    },
    { id: "q3", group: "g2", type: "multiple_choice_multi", select: 2,
      statement: "Which TWO solutions to phantom jams does the writer mention?",
      options: [
        { value: "A", text: "building wider motorways" },
        { value: "B", text: "variable speed limits" },
        { value: "C", text: "banning lorries at busy times" },
        { value: "D", text: "adaptive cruise control" },
        { value: "E", text: "charging drivers to use roads" }
      ],
      correct: ["B", "D"],
      evidence: { paragraph: "E", text: "Variable speed limits, displayed on electronic signs above the road" },
      explanation: "Paragraph E names two solutions: variable speed limits and adaptive cruise control.",
      explanation_id: "Paragraf E menyebut dua solusi: batas kecepatan variabel (variable speed limits) dan adaptive cruise control.",
      trap_type: "Distractor",
      wrong_option_notes: {
        "A": "Wider roads are never suggested.",
        "C": "Lorries are not mentioned.",
        "E": "Road charging is not mentioned."
      }
    },
    { id: "q4", group: "g3", type: "matching_information",
      statement: "a description of how a small action becomes larger as it moves through traffic",
      correct: "B",
      evidence: { paragraph: "B", text: "the effect grows as it passes backwards along the line of cars" },
      explanation: "Paragraph B: one driver brakes slightly, the next brakes harder, and \"the effect grows\" as it passes backwards.",
      explanation_id: "Paragraf B: satu pengemudi mengerem sedikit, berikutnya lebih keras, dan \"the effect grows\" saat merambat ke belakang.",
      trap_type: "Paraphrase",
      wrong_option_notes: { "C": "Paragraph C also mentions small variations growing, but it describes an experiment's result, not how the action spreads from driver to driver. B gives the description." }
    },
    { id: "q5", group: "g3", type: "matching_information",
      statement: "a reference to the environmental impact of stop-and-go driving",
      correct: "D",
      evidence: { paragraph: "D", text: "stop-and-go driving increases emissions" },
      explanation: "\"Increases emissions\" is an environmental impact.",
      explanation_id: "\"Increases emissions\" (meningkatkan emisi) adalah dampak lingkungan.",
      trap_type: "Paraphrase",
      wrong_option_notes: { "E": "Paragraph E is about solutions and does not mention emissions." }
    },
    { id: "q6", group: "g3", type: "matching_information",
      statement: "a quotation from one of the researchers",
      correct: "F",
      evidence: { paragraph: "F", text: "As Marsh put it, 'the best way to get home sooner is sometimes to drive as if you were in no hurry at all.'" },
      explanation: "Paragraph F quotes Marsh directly.",
      explanation_id: "Paragraf F mengutip langsung ucapan Marsh.",
      trap_type: "Scanning for detail",
      wrong_option_notes: { "B": "Paragraph B puts 'wave' in quotation marks, but that is one word Marsh used to describe the effect, not a quotation of what she said." , "A": "'phantom jam' is a term, not a quotation from a researcher." }
    },
    { id: "q7", group: "g4", type: "matching_features",
      statement: "Phantom jams are not caused by careless individuals.",
      correct: "B",
      evidence: { paragraph: "C", text: "not the fault of individual bad drivers" },
      explanation: "Arata concluded jams are \"not the fault of individual bad drivers\".",
      explanation_id: "Arata menyimpulkan bahwa macet \"not the fault of individual bad drivers\" (bukan kesalahan pengemudi yang buruk).",
      trap_type: "Paraphrase",
      wrong_option_notes: { "A": "Marsh found that jams start with one driver braking too much, which is closer to the opposite view." }
    },
    { id: "q8", group: "g4", type: "matching_features",
      statement: "Reducing stop-and-go traffic would save money.",
      correct: "C",
      evidence: { paragraph: "D", text: "even small reductions in stop-and-go traffic would bring large economic benefits" },
      explanation: "Fernandes, the economist, argued reductions \"would bring large economic benefits\".",
      explanation_id: "Fernandes (ekonom) berpendapat pengurangan macet \"would bring large economic benefits\" (menghemat uang).",
      trap_type: "Paraphrase",
      wrong_option_notes: {}
    },
    { id: "q9", group: "g4", type: "matching_features",
      statement: "The disturbance moves in the opposite direction to the traffic.",
      correct: "A",
      evidence: { paragraph: "B", text: "a 'wave' that travels against the direction of traffic" },
      explanation: "Marsh described a wave that \"travels against the direction of traffic\".",
      explanation_id: "Marsh menggambarkan gelombang yang \"travels against the direction of traffic\" (berlawanan arah dengan lalu lintas).",
      trap_type: "Paraphrase",
      wrong_option_notes: { "B": "Arata created the wave on a track, but the description of its direction comes from Marsh." }
    },
    { id: "q10", group: "g5", type: "summary_completion",
      statement: "Electronic signs can display (10) ______ that slow drivers down before they reach a wave.",
      correct: "C",
      evidence: { paragraph: "E", text: "Variable speed limits, displayed on electronic signs above the road" },
      explanation: "The text says variable speed limits are displayed on electronic signs.",
      explanation_id: "Teks menyebut variable speed limits ditampilkan di papan elektronik. Jawaban: C (speed limits).",
      trap_type: "Distractor",
      wrong_option_notes: { "B": "\"Warnings\" sounds logical for a sign, but the text specifically says speed limits.", "H": "Cameras are in paragraph B and are not displayed on signs." }
    },
    { id: "q11", group: "g5", type: "summary_completion",
      statement: "Cars with adaptive cruise control keep a safe (11) ______ automatically.",
      correct: "A",
      evidence: { paragraph: "E", text: "adjusts a car's speed automatically to maintain a safe gap" },
      explanation: "\"Maintain a safe gap\" = keep a safe gap.",
      explanation_id: "\"Maintain a safe gap\" = menjaga jarak aman. Jawaban: A (gap).",
      trap_type: "Paraphrase",
      wrong_option_notes: { "F": "Lanes are not mentioned." }
    },
    { id: "q12", group: "g5", type: "summary_completion",
      statement: "Individual drivers are advised to move (12) ______, which absorbs the wave.",
      correct: "D",
      evidence: { paragraph: "F", text: "A driver who moves steadily, even slowly, absorbs the wave" },
      explanation: "\"A driver who moves steadily ... absorbs the wave\".",
      explanation_id: "\"A driver who moves steadily ... absorbs the wave\". Jawaban: D (steadily).",
      trap_type: "Opposite meaning",
      wrong_option_notes: { "E": "The text recommends the opposite: \"even slowly\" and avoiding sudden acceleration." }
    },
    { id: "q13", group: "g6", type: "short_answer",
      statement: "What did Dr Marsh use to observe how phantom jams begin?",
      correct: ["cameras", "bridge cameras", "cameras on bridges", "camera footage", "footage from cameras", "footage"],
      evidence: { paragraph: "B", text: "Using footage from cameras mounted on bridges" },
      explanation: "Paragraph B: \"Using footage from cameras mounted on bridges\". Answers such as \"cameras\" or \"footage from cameras\" are within three words.",
      explanation_id: "Paragraf B: \"Using footage from cameras mounted on bridges\". Jawaban seperti \"cameras\" atau \"footage from cameras\" (maks. tiga kata) diterima.",
      trap_type: "Word limit"
    }
  ]
}
];
