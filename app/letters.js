// The Ukrainian alphabet, for the Letters tab: 33 letters and the apostrophe. Seven look and sound much like
// English, six look like English letters but are other sounds (the false friends: В is v, Н is n, Р is r, С is
// s), and the rest are new shapes. Four are not in Russian: Ґ Є І Ї. Ukrainian is said almost exactly as it is
// written, so once you know the letters you can read any word; only the stress has to be learned.
//
// Each item is one letter.
//   th      – the letter, capital and small, shown big on screen
//   name    – the letter's name, said by the voice (how Ukrainian children learn the alphabet)
//   rom     – the name in Latin letters (from app/lang.js)
//   kind    – 'same', 'false', 'new', 'vowel', 'soft' or 'sign'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'same', title: 'Letters 1 · Just like English',
        items: [
          S('same', 'А а', 'а', 'a', "А is a, as in father, stressed or not", ex('ма́ма', "mum")),
          S('same', 'Е е', 'е', 'e', "Е is e, as in met. It never has a y in front of it", ex('день', "a day")),
          S('same', 'І і', 'і', 'i', "І is i, the ee of see. It makes the consonant before it soft", ex('ні', "no")),
          S('same', 'К к', 'ка', 'k', "К is k, without the puff of air English puts after it", ex('ка́ва', "coffee")),
          S('same', 'М м', 'ем', 'm', "М is m. The small one is a small capital, not an n", ex('мі́сто', "a city")),
          S('same', 'О о', 'о', 'o', "О is o, as in more. It stays o, even when it is not stressed", ex('молоко́', "milk")),
          S('same', 'Т т', 'те', 't', "Т is t, with the tongue against the teeth", ex('там', "there")),
        ],
      },
      {
        key: 'false', title: 'Letters 2 · False friends',
        items: [
          S('false', 'В в', 'ве', 'v', "В looks like B but is v. At the end of a word or before a consonant it is closer to w", ex('вода́', "water")),
          S('false', 'Н н', 'ен', 'n', "Н looks like H but is n", ex('ніч', "a night")),
          S('false', 'Р р', 'ер', 'r', "Р looks like P but is r, a quick tap or a roll of the tongue tip", ex('ри́ба', "a fish")),
          S('false', 'С с', 'ес', 's', "С looks like C but is always s, never k", ex('сон', "a dream, sleep")),
          S('false', 'У у', 'у', 'u', "У looks like y but is u, as in rule, with rounded lips", ex('учо́ра', "yesterday")),
          S('false', 'Х х', 'ха', 'kh', "Х looks like X but is kh, like the ch of Scottish loch", ex('хліб', "bread")),
        ],
      },
      {
        key: 'new1', title: 'Letters 3 · New shapes',
        items: [
          S('new', 'Б б', 'бе', 'b', "Б is b. The small one looks like a 6", ex('брат', "a brother")),
          S('new', 'Г г', 'ге', 'h', "Г is h, but with the voice on: a soft, breathy h, like the one in behind", ex('га́рно', "beautifully, nicely")),
          S('new', 'Ґ ґ', 'ґе', 'g', "Ґ, with a little hook, is g, as in go. It is in only a few words, and it was banned from Ukrainian books from 1933 to 1990", ex('ґа́нок', "a porch")),
          S('new', 'Д д', 'де', 'd', "Д is d, with the tongue against the teeth", ex('дім', "a house")),
          S('new', 'З з', 'зе', 'z', "З is z. It looks like a 3", ex('зима́', "winter")),
          S('new', 'И и', 'и', 'y', "И is y in the guide: the i of bit. It looks like a backwards N", ex('сир', "cheese")),
          S('new', 'Л л', 'ел', 'l', "Л is l", ex('лі́то', "summer")),
          S('new', 'П п', 'пе', 'p', "П is p. It looks like the Greek letter pi", ex('парк', "a park")),
          S('new', 'Ф ф', 'еф', 'f', "Ф is f", ex('фо́то', "a photo")),
        ],
      },
      {
        key: 'new2', title: 'Letters 4 · Hissing sounds and й',
        items: [
          S('new', 'Ж ж', 'же', 'zh', "Ж is zh, like the s in pleasure", ex('жі́нка', "a woman")),
          S('new', 'Ш ш', 'ша', 'sh', "Ш is sh", ex('шко́ла', "a school")),
          S('new', 'Щ щ', 'ща', 'shch', "Щ is shch, as in fresh cheese said quickly", ex('борщ', "borscht")),
          S('new', 'Ч ч', 'че', 'ch', "Ч is ch, as in church", ex('чай', "tea")),
          S('new', 'Ц ц', 'це', 'ts', "Ц is ts, as in cats", ex('це́рква', "a church")),
          S('new', 'Й й', 'йот', 'y', "Й is the y of boy and of yes", ex('мій', "my")),
        ],
      },
      {
        key: 'vowels', title: 'Letters 5 · The y-vowels',
        items: [
          S('soft', 'Є є', 'є', 'ye', "Є is ye, as in yes. After a consonant it makes that consonant soft", ex('є', "there is")),
          S('soft', 'Ї ї', 'ї', 'yi', "Ї is yi, as in yeast. No other alphabet has it, and Ukrainians are proud of it", ex('ї́жа', "food")),
          S('soft', 'Ю ю', 'ю', 'yu', "Ю is yu, as in you", ex('ю́шка', "a fish soup")),
          S('soft', 'Я я', 'я', 'ya', "Я is ya, as in yard. After a consonant it makes it soft", ex('я́блуко', "an apple")),
        ],
      },
      {
        key: 'signs', title: 'Letters 6 · The sign and the apostrophe',
        items: [
          S('sign', 'Ь ь', 'м’яки́й знак', 'soft', "Ь, the soft sign, has no sound. It makes the consonant before it soft: the tongue rises, as if a tiny y followed", ex('сіль', "salt")),
          S('sign', '’', 'апостро́ф', 'a break', "The apostrophe is not a letter, but it matters: it keeps a consonant hard and apart from the y-vowel after it: p, then yat", ex('п’ять', "five")),
        ],
      },
    ],
  };

  // The names and the examples in Latin letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
