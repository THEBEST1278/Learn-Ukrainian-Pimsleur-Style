// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Ukrainian builds words from a root with pieces before and after it: хід, going, gives ви́хід, an exit (going
// out), and вхід, an entrance (going in). Once you know the root, many long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Ukrainian or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters with their stress marks.
// The stories are the ones teachers tell; for some, scholars know an older, more complicated history.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "дя́кую": { en: "thank you", parts: [["danken", null, "from German danken, to thank"]], note: "Polish dziękuję is the same word. English thank is its cousin." },
  "ла́ска": { en: "kindness, grace", parts: [["ла́ска", null, "tenderness, kindness"]], note: "ласка́вий is kind; ласка́во про́симо, we ask you kindly, is welcome." },
  "ви́бачте": { en: "excuse me", parts: [["ви-", null, "out, away"], ["ба́чити", null, "to see"]], note: "Look past my fault." },
  "приві́т": { en: "hi", parts: [["при-", null, "towards"], ["віт", null, "a word, a message (old)"]], note: "A word sent to someone. The same віт is in ві́дповідь, an answer, and віта́ння, a greeting." },
  "поба́чення": { en: "a meeting", parts: [["по-", null, "for a while"], ["ба́чити", null, "to see"]], note: "До поба́чення: until we see each other, like au revoir." },
  "добра́ніч": { en: "good night", parts: [["до́бра", null, "good"], ["ніч", null, "a night"]], note: "Two words grown together." },
  "одина́дцять": { en: "eleven", parts: [["оди́н", null, "one"], ["на", null, "on"], ["дцять", null, "ten (worn down from десять)"]], note: "One on ten. All the teens are built this way." },
  "два́дцять": { en: "twenty", parts: [["два", null, "two"], ["дцять", null, "ten (from десять)"]], note: "Two tens." },
  "три́дцять": { en: "thirty", parts: [["три", null, "three"], ["дцять", null, "ten (from десять)"]], note: "Three tens." },
  "п’ятдеся́т": { en: "fifty", parts: [["п’ять", null, "five"], ["де́сять", null, "ten"]], note: "Five tens." },
  "ти́сяча": { en: "a thousand", parts: [["ти́сяча", null, "a fat hundred, in the oldest Slavic"]], note: "English thousand is built from the same two pieces." },
  "гри́вня": { en: "the hryvnia, Ukraine's money", parts: [["гри́ва", null, "a mane; the back of the neck"]], note: "A neck ring of silver, then a weight of silver, then money: in Kyiv a thousand years ago." },
  "понеді́лок": { en: "Monday", parts: [["по", null, "after"], ["неді́ля", null, "Sunday"]], note: "The day after Sunday." },
  "вівто́рок": { en: "Tuesday", parts: [["второй", "vtoróy", "second (the old word)"]], note: "The second day." },
  "середа́": { en: "Wednesday", parts: [["сере́дина", null, "the middle"]], note: "The middle of the week." },
  "четве́р": { en: "Thursday", parts: [["четве́ртий", null, "fourth"]], note: "The fourth day." },
  "п’я́тниця": { en: "Friday", parts: [["п’ять", null, "five"]], note: "The fifth day." },
  "субо́та": { en: "Saturday", parts: [["shabbat", "shabbát", "from Hebrew, the Sabbath"]], note: "It came through Greek." },
  "неді́ля": { en: "Sunday", parts: [["не", null, "not"], ["ді́яти", null, "to act, to do"]], note: "The day of not doing. In Russian the same word came to mean a week." },
  "сього́дні": { en: "today", parts: [["сього́", null, "of this (old)"], ["дні", null, "day"]], note: "This day." },
  "сі́чень": { en: "January", parts: [["сі́кти", null, "to cut"]], note: "The month of cutting wood." },
  "лю́тий": { en: "February; fierce", parts: [["лю́тий", null, "fierce, cruel"]], note: "The fierce month." },
  "сніда́нок": { en: "breakfast", parts: [["ї́сти", null, "to eat"]], note: "From an old word for eating together. Polish śniadanie is the same." },
  "обі́д": { en: "lunch", parts: [["об-", null, "around"], ["ї́сти", null, "to eat"]], note: "An eating around: a proper meal, with soup." },
  "вече́ря": { en: "dinner", parts: [["ве́чір", null, "the evening"]], note: "The evening meal." },
  "борщ": { en: "borscht", parts: [["борщ", null, "hogweed, a wild plant"]], note: "The first borscht was made from it, long before beetroot." },
  "варе́ники": { en: "dumplings", parts: [["вари́ти", null, "to boil"]], note: "Boiled things. варе́ння, jam, is from the same root." },
  "хліб": { en: "bread", parts: [["hlaifs", "khlaifs", "from an old Germanic word"]], note: "English loaf is the same word." },
  "цу́кром": { en: "sugar", parts: [["sharkara", "shárkara", "Sanskrit: grit"]], note: "Through Arabic and German. English sugar made the same journey." },
  "сто́лик": { en: "a little table", parts: [["стіл", null, "a table"], ["-ик", null, "small"]], note: "столи́ця, a capital, is where the throne stands." },
  "раху́нок": { en: "a bill", parts: [["рахува́ти", null, "to count"]], note: "What has been counted." },
  "вокза́л": { en: "a railway station", parts: [["Vauxhall", "Vóksholl", "a pleasure garden in London"]], note: "Concerts were given at the first station in the Russian Empire, and the name stuck." },
  "по́тяг": { en: "a train", parts: [["тягти́", null, "to pull"]], note: "A pull. по́їзд, a going, is the other word." },
  "зупи́нка": { en: "a stop", parts: [["зупини́ти", null, "to stop"]], note: "On every bus-stop sign." },
  "ви́хід": { en: "an exit", parts: [["ви-", null, "out"], ["хід", null, "going"]], note: "The going out. вхід is the going in." },
  "ліво́руч": { en: "on the left", parts: [["лі́вий", null, "left"], ["рука́", null, "a hand"]], note: "At the left hand." },
  "право́руч": { en: "on the right", parts: [["пра́вий", null, "right"], ["рука́", null, "a hand"]], note: "At the right hand." },
  "ліка́рня": { en: "a hospital", parts: [["лі́кар", null, "a doctor"], ["-ня", null, "a place"]], note: "The doctor's place. кав’я́рня, a café, is the coffee place." },
  "апте́ка": { en: "a pharmacy", parts: [["apotheke", "apothéke", "Greek: a storeroom"]], note: "Spanish bodega and French boutique are the same word." },
  "дружи́на": { en: "a wife", parts: [["друг", null, "a friend"]], note: "Once a band of friends, a prince's warriors; now a wife." },
  "чолові́к": { en: "a man; a husband", parts: [["чоло́", null, "the forehead"], ["вік", null, "an age"]], note: "The old story: a forehead that lasts an age. Scholars prefer a servant grown strong." },
  "роди́на": { en: "a family", parts: [["рід", null, "a kin, a clan"]], note: "наро́д, the people, and народи́вся, was born, share the root." },
  "сім’я́": { en: "a family", parts: [["сім’я́", null, "the people of one home"]], note: "It only looks like сім, seven, and я, I. Children are told that seven times me is a family." },
  "батьки́": { en: "parents", parts: [["ба́тько", null, "a father"]], note: "Fathers, meaning both." },
  "бабу́ся": { en: "a grandmother", parts: [["ба́ба", null, "a woman, a grandmother"], ["-уся́", null, "dear, little"]], note: "Dear little grandma. Мату́ся is dear little mum." },
  "подару́нок": { en: "a present", parts: [["дар", null, "a gift"]], note: "подарува́ти is to give as a present." },
  "буди́нок": { en: "a building, a house", parts: [["будува́ти", null, "to build"]], note: "From German Bude, a hut. English booth is a cousin." },
  "парасо́льку": { en: "an umbrella", parts: [["para", "pára", "Italian: keep off"], ["sole", "sóle", "Italian: the sun"]], note: "A sunshade that learned to work in the rain. English parasol is the same." },
  "Украї́ни": { en: "Ukraine", parts: [["у", null, "in, at"], ["край", null, "a land; an edge"]], note: "A land, a country of one's own, or a borderland: people argue. The name is first written in 1187." },
  "Ки́єві": { en: "Kyiv", parts: [["Кий", null, "Kyi, the eldest of three brothers in the old story"]], note: "Kyi, Shchek, Khoryv and their sister Lybid founded the city." },
  "Льво́ві": { en: "Lviv", parts: [["Лев", null, "Lev, a prince's son: the lion"]], note: "Prince Danylo named it after his son in the 13th century. Stone lions sit all over the city." },
  "це́рква": { en: "a church", parts: [["kyriakon", "kyriakón", "Greek: the Lord's house"]], note: "English church is the same word." },
  "Різдво́": { en: "Christmas", parts: [["роди́ти", null, "to give birth"]], note: "The birth." },
  "Христо́с": { en: "Christ", parts: [["Christos", "Khristós", "Greek: the anointed one"]] },
  "Бі́блія": { en: "the Bible", parts: [["biblia", "biblía", "Greek: the books"]] },
  "здоро́в’я": { en: "health", parts: [["здоро́вий", null, "healthy"]], note: "Бу́дьте здоро́ві, be healthy, after a sneeze." },
  "бу́дьмо": { en: "cheers!", parts: [["будь", null, "be"], ["-мо", null, "we"]], note: "Let us be!" },
  "обов’язко́во": { en: "definitely", parts: [["в’яза́ти", null, "to tie"]], note: "Tied down. обо́в’язок is a duty." },
  "швидка́": { en: "an ambulance; fast", parts: [["шви́дко", null, "quickly"]], note: "The fast one, short for швидка́ допомо́га, fast help." },
  "зателефону́йте": { en: "call! (by phone)", parts: [["tele", "téle", "Greek: far"], ["phone", "phoné", "Greek: a voice"]], note: "A far voice." },
  "вихідни́й": { en: "a day off", parts: [["ви́хід", null, "a way out"]], note: "A day out of work." },
  "подо́бається": { en: "is pleasing", parts: [["доба́", null, "a time, a day"]], note: "From an old word for what is fitting." },
};

// Families of words that share a root: once you know it, you can guess the word.
window.ROOTS = [
  { root: "хід", en: "going (on foot)", note: "Pieces at the front say which way: ви-, out; в-, in; при-, arriving.", words: [["ви́хід", null, "an exit"], ["вхід", null, "an entrance"], ["пішохі́д", null, "a pedestrian: a foot-goer"], ["ході́мо", null, "let's go"], ["прихо́дьте", null, "come!"], ["захо́дьте", null, "come in!"]] },
  { root: "вод", en: "water", words: [["вода́", null, "water"], ["водоспа́д", null, "a waterfall"], ["водяни́й", null, "of water; the water spirit of the tales"]] },
  { root: "мов", en: "speech", words: [["мо́ва", null, "a language"], ["розмо́ва", null, "a conversation"], ["розмовля́ти", null, "to talk"], ["домо́вилися", null, "agreed!"]] },
  { root: "пис", en: "writing", words: [["писа́ти", null, "to write"], ["письмо́", null, "handwriting"], ["письме́нник", null, "a writer"], ["напиши́", null, "write!"]] },
  { root: "бач", en: "seeing", words: [["ба́чити", null, "to see"], ["поба́чення", null, "a meeting, a date"], ["поба́чимось", null, "see you!"], ["передба́чити", null, "to foresee"]] },
  { root: "роб", en: "work, doing", words: [["роби́ти", null, "to do, to make"], ["робо́та", null, "work"], ["робітни́к", null, "a workman"], ["заробля́ти", null, "to earn"]] },
  { root: "люб", en: "love, liking", words: [["люби́ти", null, "to love, to like"], ["любо́в", null, "love"], ["улю́блений", null, "favourite"], ["люб’я́зний", null, "kind, polite"]] },
  { root: "вч", en: "learning, teaching", words: [["вчи́ти", null, "to teach, to learn"], ["вчи́тель", null, "a teacher"], ["у́чень", null, "a pupil"], ["навча́ння", null, "studies"]] },
  { root: "лік", en: "healing", words: [["лі́кар", null, "a doctor"], ["ліка́рня", null, "a hospital"], ["лі́ки", null, "medicine"], ["лікува́ти", null, "to treat, to cure"]] },
  { root: "род", en: "birth, kin", words: [["роди́на", null, "a family"], ["наро́д", null, "a people"], ["наро́дження", null, "birth"], ["приро́да", null, "nature"], ["Різдво́", null, "Christmas: the birth"]] },
  { root: "рук", en: "a hand", words: [["рука́", null, "a hand"], ["рушни́к", null, "a towel: a hand cloth"], ["ліво́руч", null, "on the left"], ["право́руч", null, "on the right"]] },
  { root: "добр", en: "good", words: [["до́бре", null, "well, fine"], ["до́брий", null, "good, kind"], ["доброта́", null, "kindness"], ["добра́ніч", null, "good night"]] },
];

// The guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
