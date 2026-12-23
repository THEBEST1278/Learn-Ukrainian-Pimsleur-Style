// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Ukrainian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['До́брого ра́нку, ма́мо!', 'Good morning, mum!'], ['Його́ зва́ти Тара́с.', 'His name is Taras.'], ['Дя́кую, до́бре. А у вас?', 'Thank you, fine. And you?'], ['На добра́ніч, ді́ти!', 'Good night, children!']),
  S('getting-by', ['Я не розмовля́ю украї́нською.', "I don't speak Ukrainian."], ['Ви розумі́єте?', 'Do you understand?'], ['Що означа́є це сло́во?', 'What does this word mean?'], ['Я не зна́ю, де він.', "I don't know where he is."]),
  S('numbers', ['Мені́ два́дцять рокі́в.', "I'm twenty years old."], ['Три і чоти́ри бу́де сім.', 'Three and four makes seven.'], ['Сто оди́н.', 'A hundred and one.'], ['Скі́льки? П’ять чи шість?', 'How many? Five or six?']),
  S('money', ['Це ко́штує п’ятдеся́т гри́вень.', 'It costs fifty hryvnias.'], ['Це ду́же де́шево!', "It's very cheap!"], ['Мо́жна готі́вкою?', 'Can I pay in cash?'], ['У ме́не нема́є ка́ртки.', "I don't have a card."]),
  S('want-have-can', ['Я не хо́чу ка́ви.', "I don't want coffee."], ['У вас є чай?', 'Do you have tea?'], ['Мені́ потрі́бна вода́.', 'I need water.'], ['Мо́жна тут сі́сти?', 'Can I sit here?']),
  S('question-words', ['Де живе́ твоя́ ма́ма?', 'Where does your mum live?'], ['Хто там?', 'Who is there?'], ['Чому́ ти тут?', 'Why are you here?'], ['Зві́дки це?', 'Where is this from?']),
  S('cafe', ['Дві ка́ви з молоко́м, будь ла́ска.', 'Two coffees with milk, please.'], ['Чай із собо́ю, будь ла́ска.', 'A tea to take away, please.'], ['Оди́н борщ, будь ла́ска.', 'One borscht, please.'], ['Де меню́?', 'Where is the menu?']),
  S('food', ['Я не їм ри́бу.', "I don't eat fish."], ['Цей хліб ду́же смачни́й!', 'This bread is very tasty!'], ['Ку́рка з карто́плею.', 'Chicken with potato.'], ['Я люблю́ борщ зі смета́ною.', 'I love borscht with sour cream.']),
  S('market', ['Є ме́нший ро́змір?', 'Is there a smaller size?'], ['Мо́жна подиви́тися?', 'Can I have a look?'], ['Магази́н зачи́нений.', 'The shop is closed.'], ['Я візьму́ два.', "I'll take two."]),
  S('directions', ['Банк право́руч.', 'The bank is on the right.'], ['Ліво́руч, по́тім пря́мо.', 'Left, then straight on.'], ['Це ду́же дале́ко.', "It's very far."], ['Парк бли́зько.', 'The park is near.']),
  S('transport', ['Я ї́ду авто́бусом.', "I'm going by bus."], ['Два квитки́ до Ки́єва.', 'Two tickets to Kyiv.'], ['Де таксі́?', 'Where is the taxi?'], ['По́тяг о п’я́тій.', 'The train is at five.']),
  S('airport', ['Де мій па́спорт?', 'Where is my passport?'], ['Я тут на ти́ждень.', "I'm here for a week."], ['Ось моя́ валі́за.', "Here's my suitcase."], ['Я не по робо́ті.', "I'm not here for work."]),
  S('hotel', ['Но́мер мале́нький.', 'The room is small.'], ['О котрі́й сніда́нок?', 'At what time is breakfast?'], ['Де мій ключ?', 'Where is my key?'], ['На дві но́чі, будь ла́ска.', 'For two nights, please.']),
  S('about-you', ['Я живу́ в Ки́єві.', 'I live in Kyiv.'], ['Ви студе́нт?', 'Are you a student?'], ['Мій та́то з Украї́ни.', 'My dad is from Ukraine.'], ['Я працю́ю вдо́ма.', 'I work at home.']),
  S('family', ['У мого́ бра́та два сини́.', 'My brother has two sons.'], ['Моя́ сестра́ вчи́телька.', 'My sister is a teacher.'], ['Це моя́ бабу́ся.', 'This is my grandmother.'], ['У ме́не нема́є діте́й.', "I don't have children."]),
  S('free-time', ['Я люблю́ пла́вати.', 'I like swimming.'], ['Я не люблю́ футбо́л.', "I don't like football."], ['Ході́мо в парк!', "Let's go to the park!"], ['У неді́лю я відпочива́ю.', 'On Sunday I rest.']),
  S('days', ['Сього́дні субо́та.', 'Today is Saturday.'], ['Вчо́ра була́ п’я́тниця.', 'Yesterday was Friday.'], ['Я приї́ду насту́пного ти́жня.', "I'll come next week."], ['Вра́нці я працю́ю.', 'In the morning I work.']),
  S('telling-time', ['Пів на шо́сту.', "It's half past five."], ['Я прийду́ че́рез де́сять хвили́н.', "I'll come in ten minutes."], ['Дру́га годи́на.', "It's two o'clock."], ['Поба́чимось о сьо́мій!', 'See you at seven!']),
  S('weather', ['Сього́дні хо́лодно.', "It's cold today."], ['Вчо́ра був дощ.', 'It rained yesterday.'], ['Влі́тку тут жа́рко.', "It's hot here in summer."], ['За́втра бу́де те́пло.', 'It will be warm tomorrow.']),
  S('feelings', ['Сього́дні мені́ ве́село.', "I'm having fun today."], ['Ма́ма хвилю́ється.', 'Mum is worried.'], ['Чому́ тобі́ су́мно?', 'Why are you sad?'], ['Я тебе́ люблю́, ма́мо.', 'I love you, mum.']),
  S('health', ['У сестри́ температу́ра.', 'My sister has a fever.'], ['Де ліка́рня?', 'Where is the hospital?'], ['У ме́не боли́ть зуб.', 'I have a toothache.'], ['Ці лі́ки до́брі?', 'Is this medicine good?']),
  S('phone', ['Напиши́ мені́!', 'Write to me!'], ['Я зателефону́ю за́втра.', "I'll call tomorrow."], ['Де мій телефо́н?', 'Where is my phone?'], ['Я розмовля́ю з ма́мою.', "I'm talking to mum."]),
  S('city', ['Музе́й відчи́нений?', 'Is the museum open?'], ['Парк ду́же га́рний.', 'The park is very beautiful.'], ['Два квитки́ в теа́тр.', 'Two tickets to the theatre.'], ['Це стара́ це́рква.', 'This is an old church.']),
  S('faith', ['Я молю́ся за ма́му.', 'I pray for mum.'], ['Сього́дні Різдво́!', 'Today is Christmas!'], ['Бог є любо́в.', 'God is love.'], ['Ми́ру вам!', 'Peace to you!']),
  S('manners', ['Про́шу, сіда́йте.', 'Please, sit down.'], ['Дя́кую за все!', 'Thank you for everything!'], ['Віта́ння ва́шій ма́мі!', 'Greetings to your mum!'], ['Ви́бачте, мені́ час.', 'Sorry, I have to go.']),
  S('reactions', ['Ого́, як га́рно!', 'Wow, how beautiful!'], ['Так, я ду́маю, що так.', 'Yes, I think so.'], ['Спра́вді? Не мо́же бу́ти!', "Really? It can't be!"], ['Молоде́ць, це чудо́во!', "Well done, that's great!"]),
  S('home', ['Ма́ма на ку́хні.', 'Mum is in the kitchen.'], ['На́ша кварти́ра мале́нька.', 'Our flat is small.'], ['Борщ гото́вий!', 'The borscht is ready!'], ['Де спа́льня?', 'Where is the bedroom?']),
  S('problems', ['Де мій гамане́ць?', 'Where is my wallet?'], ['Телефо́н не працю́є.', "The phone doesn't work."], ['Ви́кличте полі́цію!', 'Call the police!'], ['Нема́є води́.', "There's no water."]),
  S('opinions', ['Ду́маю, це до́бре.', "I think it's good."], ['Ні, це не так.', "No, that's not so."], ['Ця кни́га ду́же ціка́ва.', 'This book is very interesting.'], ['Ви впе́внені?', 'Are you sure?']),
  S('work', ['За́втра в ме́не нара́да.', 'I have a meeting tomorrow.'], ['Сестра́ працю́є в ба́нку.', 'My sister works in a bank.'], ['Сього́дні я не працю́ю.', "I'm not working today."], ['Мій нача́льник до́брий.', 'My boss is kind.']),
  S('describing', ['Бі́лий буди́нок ду́же га́рний.', 'The white house is very beautiful.'], ['Це не ва́жко.', "It's not difficult."], ['Кімна́та чи́ста.', 'The room is clean.'], ['Моя́ су́мка си́ня.', 'My bag is blue.']),
  S('past', ['Вчо́ра ми були́ в теа́трі.', 'We were at the theatre yesterday.'], ['Ма́ма готува́ла борщ.', 'Mum was cooking borscht.'], ['Він купи́в квитки́.', 'He bought the tickets.'], ['Вона́ забу́ла ключ.', 'She forgot the key.']),
  S('future', ['За́втра я бу́ду вдо́ма.', "Tomorrow I'll be at home."], ['Я напишу́ тобі́ за́втра.', "I'll write to you tomorrow."], ['Бу́де сніг.', "It's going to snow."], ['Ми бу́демо танцюва́ти!', "We're going to dance!"]),
  S('doing-now', ['Я п’ю ка́ву.', "I'm drinking coffee."], ['Ді́ти гра́ють у па́рку.', 'The children are playing in the park.'], ['Та́то спить.', 'Dad is sleeping.'], ['Я ду́маю про те́бе.', "I'm thinking about you."]),
  S('comparing', ['Чай кра́щий, ніж ка́ва.', 'Tea is better than coffee.'], ['Оде́са ме́нша за Ки́їв.', 'Odesa is smaller than Kyiv.'], ['Це найдеше́вший квито́к.', 'This is the cheapest ticket.'], ['Сього́дні теплі́ше, ніж учо́ра.', "It's warmer today than yesterday."]),
  S('connectors', ['Я йду додо́му, бо вже пі́зно.', "I'm going home because it's late."], ['Якщо́ бу́де дощ, я не прийду́.', "If it rains, I won't come."], ['Він до́сі спить.', "He's still sleeping."], ['Я хо́чу, але́ не мо́жу.', "I want to, but I can't."]),
  S('story', ['Одного́ дня хло́пець пішо́в на база́р.', 'One day a boy went to the market.'], ['Ра́птом пішо́в сніг.', 'Suddenly it started to snow.'], ['Наре́шті все було́ до́бре.', 'In the end everything was fine.'], ['Пі́сля цьо́го вони́ жили́ ра́зом.', 'After that they lived together.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
