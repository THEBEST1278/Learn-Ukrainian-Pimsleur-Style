// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Ukrainian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["відчи́нено", null, "Open"],
    ["сього́дні зачи́нено", null, "Closed today"],
    ["ви́хід", null, "Exit"],
    ["туале́т", null, "Toilet"],
    ["апте́ка", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Olena introduces herself", kind: "An introduction", lines: [
    ["до́брий день! мене́ зва́ти Оле́на.", null, "Hello! My name is Olena."],
    ["я живу́ в Ки́єві.", null, "I live in Kyiv."],
    ["мені́ три́дцять, і я вчи́телька.", null, "I'm thirty, and I'm a teacher."],
    ["я одру́жена, і в ме́не дво́є діте́й.", null, "I'm married and I have two children."],
    ["я люблю́ му́зику.", null, "I like music."],
  ], questions: [
    ["How old is Olena?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["приві́т! ви́бач, я запі́знююся.", null, "Hi! Sorry, I'm late."],
    ["йде си́льний дощ.", null, "It's raining a lot."],
    ["я в авто́бусі.", null, "I'm on the bus."],
    ["я бу́ду в кафе́ че́рез де́сять хвили́н.", null, "I'll be at the café in ten minutes."],
    ["я ду́же голо́дний! поба́чимось!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["піди́ на база́р, будь ла́ска.", null, "Please go to the market."],
    ["нам потрі́бні хліб, молоко́ та я́йця.", null, "We need bread, milk and eggs."],
    ["і кілогра́м помідо́рів.", null, "And a kilo of tomatoes."],
    ["не купу́й ри́бу: це за́надто до́рого.", null, "Don't buy fish: it's too expensive."],
    ["дя́кую! поба́чимось уве́чері.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Lviv", kind: "A message", lines: [
    ["приві́т! я за́раз у Льво́ві.", null, "Hi! I'm in Lviv now."],
    ["я тут упе́рше, і тут ду́же га́рно.", null, "This is my first time here, and it's very beautiful."],
    ["вчо́ра я ходи́ла в музе́й.", null, "Yesterday I went to the museum."],
    ["ї́жа ду́же смачна́, і це де́шево.", null, "The food is very good, and it's cheap."],
    ["за́втра бу́де дощ, тому́ я залишу́ся в готе́лі.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["я суму́ю за тобо́ю!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["приві́т, со́нечко! як ти сього́дні?", null, "Hello, my dear! How are you today?"],
    ["ма́ма ка́же, що в те́бе температу́ра.", null, "Your mum says you have a fever."],
    ["пий чай і бага́то спи.", null, "Drink tea and sleep a lot."],
    ["не йди́ за́втра на робо́ту.", null, "Don't go to work tomorrow."],
    ["я молю́ся за те́бе.", null, "I'm praying for you."],
    ["оду́жуй! хай тебе́ Бог благослови́ть!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["одного́ дня Окса́на пішла́ на база́р.", null, "One day Oksana went to the market."],
    ["ра́птом вона́ сказа́ла: \"де мій гамане́ць?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["вона́ ду́же хвилюва́лася.", null, "She was very worried."],
    ["чолові́к сказа́в: \"це ваш гамане́ць?\"", null, "A man said: “Is this your wallet?”"],
    ["\"так! дя́кую!\" сказа́ла Окса́на.", null, "“Yes! Thank you!” said Oksana."],
    ["наре́шті вона́ була́ щасли́ва. \"сла́ва Бо́гу!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Oksana go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
