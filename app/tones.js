// Stress and tricky sounds of Ukrainian, for the Stress page (Letters › Stress), Listen › Hear the stress
// and Listen › Tricky sounds.
//
// Every Ukrainian word of two syllables or more has one stressed syllable, said louder and longer than the
// rest. Where it falls has no rule you can rely on, and it changes the word: за́мок is a castle, замо́к a lock.
// The other vowels keep their sound (молоко́ is mo-lo-KÓ, not ma-la-KÓ as in Russian). The course marks the
// stress on every word, as textbooks do; Ukrainians themselves write without the marks.
//
//   check(word)        the stress of a word: its syllables, which one is stressed, and how it is said
//   CHART              words of two, three and four syllables, by stressed syllable
//   CONTRASTS          words that differ only in stress, for the Stress page and the ear drill
//   CHANGES            sounds that a beginner would guess wrong, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// The stress marks were checked against a Ukrainian stress dictionary (ukrainian-word-stress). Have a native
// speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // The patterns are the stressed syllable, counted from the start. The ear drill asks which syllable
  // of the word it is (BY_SYLLABLE): the word is shown without its mark, one button per syllable.
  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Stress on the 1st', 2: 'Stress on the 2nd', 3: 'Stress on the 3rd', 4: 'Stress on the 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'first-syllable', 2: 'second-syllable', 3: 'third-syllable', 4: 'fourth-syllable' };
  const TONE_HOW = { 1: 'the first syllable is the strong one', 2: 'the second syllable is the strong one', 3: 'the third syllable is the strong one', 4: 'the fourth syllable is the strong one' };
  // A little drawing for each: a line with a peak at the stressed syllable.
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // How a word sounds: every vowel keeps its sound, and the stressed syllable is the strong one.
  const said = syls => syls.map(s => (s.stressed ? s.text.toUpperCase() : s.text)).join('-');

  // The stress of a word. Null for anything that is not one word.
  function check(word, rom) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^а-щьюяєіїґА-ЩЬЮЯЄІЇҐ\u0301’]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (n > 1 && k < 0) return null; // a long word without its mark: unknown
    if (k < 0) k = 0;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(k + 1);
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = said(syls);
    a.why = n < 2
      ? `One syllable: nothing to choose, it is the stressed one.`
      : `${n} syllables (${parts.map(s => s.ch).join('·')}): the stress is on the ${ORD[k + 1]}, ${parts[k].ch}. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables', '4 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'stress first' },
      { key: '2', label: '2nd', sub: 'stress second' },
      { key: '3', label: '3rd', sub: 'stress third' },
      { key: '4', label: '4th', sub: 'stress fourth' },
    ],
    rows: {
      '2 syllables': { 1: [W('ма́ма', null, "mum")], 2: [W('вода́', null, "water")], 3: [], 4: [] },
      '3 syllables': { 1: [W('я́блуко', null, "an apple")], 2: [W('маши́на', null, "a car")], 3: [W('молоко́', null, "milk")], 4: [] },
      '4 syllables': { 1: [W('ві́дповіді', null, "answers")], 2: [W('украї́нська', null, "Ukrainian (a she-word)")], 3: [W('парасо́лька', null, "an umbrella")], 4: [W('перекажу́', null, "I'll pass it on")] },
    },
  };

  // Words that differ only in stress. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'zamok', title: 'за́мок or замо́к', note: "A castle has the stress first: ZÁ-mok. A lock has it last: za-MÓK.", words: [W('за́мок', null, "a castle"), W('замо́к', null, "a lock")] },
    { key: 'muka', title: 'му́ка or мука́', note: "Torment is MÚ-ka; flour is mu-KÁ.", words: [W('му́ка', null, "torment"), W('мука́', null, "flour")] },
    { key: 'plachu', title: 'пла́чу or плачу́', note: "I cry: PLÁ-chu. I pay: pla-CHÚ.", words: [W('пла́чу', null, "I cry"), W('плачу́', null, "I pay")] },
    { key: 'doroha', title: 'доро́га or дорога́', note: "A road: do-RÓ-ha. Dear: do-ro-HÁ.", words: [W('доро́га', null, "a road"), W('дорога́', null, "dear, expensive (a she-word)")] },
    { key: 'braty', title: 'бра́ти or брати́', note: "To take: BRÁ-ty. Brothers: bra-TÝ.", words: [W('бра́ти', null, "to take"), W('брати́', null, "brothers")] },
    { key: 'orhan', title: 'о́рган or орга́н', note: "Of the body: ÓR-han. The instrument: or-HÁN.", words: [W('о́рган', null, "an organ of the body"), W('орга́н', null, "an organ (the instrument)")] },
    { key: 'atlas', title: 'а́тлас or атла́с', note: "A book of maps: ÁT-las. Satin, the cloth: at-LÁS.", words: [W('а́тлас', null, "an atlas"), W('атла́с', null, "satin")] },
    { key: 'ruky', title: 'ру́ки or руки́', note: "Hands: RÚ-ky. Of a hand: ru-KÝ. The stress moves when the ending changes.", words: [W('ру́ки', null, "hands"), W('руки́', null, "of a hand")] },
    { key: 'vyna', title: 'ви́на or вина́', note: "Wines: VÝ-na. Guilt: vy-NÁ.", words: [W('ви́на', null, "wines"), W('вина́', null, "guilt, fault")] },
    { key: 'obid', title: 'о́бід or обі́д', note: "A rim: Ó-bid. Lunch: o-BÍD.", words: [W('о́бід', null, "a rim (of a wheel)"), W('обі́д', null, "lunch")] },
    { key: 'sestry', title: 'се́стри or сестри́', note: "Sisters: SÉS-try. Of a sister: ses-TRÝ.", words: [W('се́стри', null, "sisters"), W('сестри́', null, "of a sister")] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Stress page, one card each.
  const CHANGES = [
    { key: 'hg', title: "г is a breathy h, ґ is g", note: "г is not g: it is an h with the voice on, as in behind: гарно is HÁR-no. The rare ґ, with a hook, is the g of go.",
      words: [W('га́рно', null, "nicely"), W('годи́на', null, "an hour"), W('ґа́нок', null, "a porch"), W('бог', null, "a god")] },
    { key: 'yi', title: "и and і", note: "и is short and low, the i of bit. і is the ee of see. They make different words: кит is a whale, кіт a cat.",
      words: [W('кит', null, "a whale"), W('кіт', null, "a cat"), W('дим', null, "smoke"), W('дім', null, "a house")] },
    { key: 'full', title: "Every o stays o", note: "Unlike Russian, Ukrainian does not swallow its vowels: молоко́ is mo-lo-KÓ, хо́лодно KHÓ-lod-no. An unstressed е and и do lean towards each other a little.",
      words: [W('молоко́', null, "milk"), W('хо́лодно', null, "cold"), W('до́бре', null, "good, well"), W('вода́', null, "water")] },
    { key: 'v', title: "в is v, or w", note: "Before a vowel в is v. At the end of a word, or before a consonant, the lips only round: Київ is KÝ-yiw, Львів Lviw, був buw.",
      words: [W('Ки́їв', null, "Kyiv"), W('Львів', null, "Lviv"), W('був', null, "was (a man)"), W('вчо́ра', null, "yesterday")] },
    { key: 'voiced', title: "Consonants keep their voice", note: "At the end of a word, b d z zh stay b d z zh: хліб is khlib, not khlip, and дуб is dub. Russian and German speakers have to learn this; English speakers already can.",
      words: [W('хліб', null, "bread"), W('дуб', null, "an oak"), W('сад', null, "a garden"), W('ніж', null, "a knife; than")] },
    { key: 'soft', title: "Soft consonants and ь", note: "A consonant before і, ї, є, ю, я or ь is soft: said with the middle of the tongue raised, as if a tiny y followed. Compare син, a son, and синь, blue.",
      words: [W('син', null, "a son"), W('синь', null, "blueness"), W('день', null, "a day"), W('сіль', null, "salt")] },
    { key: 'apo', title: "The apostrophe", note: "It keeps the consonant hard and the y clear: сім’я́ is sim-YÁ, п’ять p-yat. Think of two words said together.",
      words: [W('сім’я́', null, "a family"), W('п’ять', null, "five"), W('ім’я́', null, "a name"), W('м’я́со', null, "meat")] },
    { key: 'ji', title: "The letter ї", note: "ї is always yi, two sounds in one letter: Ukraine is u-kra-YÍ-na, with four syllables.",
      words: [W('Украї́на', null, "Ukraine"), W('ї́жа', null, "food"), W('її́', null, "her"), W('ї́ду', null, "I go, I travel")] },
    { key: 'dz', title: "дз and дж", note: "Two letters, one sound: дз is the ds of beds, дж the j of jam.",
      words: [W('дзвін', null, "a bell"), W('дзе́ркало', null, "a mirror"), W('джерело́', null, "a spring, a source"), W('бджола́', null, "a bee")] },
    { key: 'tsia', title: "-ться is said -tsia", note: "The ending -ться is said as one long soft ts: подо́бається is po-DÓ-ba-yet-tsia.",
      words: [W('подо́бається', null, "is pleasing (I like it)"), W('запі́знюється', null, "is late"), W('хвилю́ється', null, "is worried")] },
    { key: 'uv', title: "у or в, і or й", note: "Little words change to keep the sound smooth: у before a consonant, в after a vowel. So you will hear both у ме́не and в ме́не, both Украї́на and Вкраї́на.",
      words: [W('у', null, "in, by"), W('в', null, "in, by"), W('учо́ра', null, "yesterday"), W('вчо́ра', null, "yesterday")] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'kyt', kind: 'yi', title: 'кит or кіт', words: [W('кит', null, "a whale"), W('кіт', null, "a cat")] },
    { key: 'dym', kind: 'yi', title: 'дим or дім', words: [W('дим', null, "smoke"), W('дім', null, "a house")] },
    { key: 'lys', kind: 'yi', title: 'лис or ліс', words: [W('лис', null, "a fox"), W('ліс', null, "a forest")] },
    { key: 'byk', kind: 'yi', title: 'бик or бік', words: [W('бик', null, "a bull"), W('бік', null, "a side")] },
    { key: 'hraty', kind: 'hg', title: 'гра́ти or ґра́ти', words: [W('гра́ти', null, "to play"), W('ґра́ти', null, "bars (on a window)")] },
    { key: 'holod', kind: 'hkh', title: 'го́лод or хо́лод', words: [W('го́лод', null, "hunger"), W('хо́лод', null, "cold")] },
    { key: 'hid', kind: 'hkh', title: 'гід or хід', words: [W('гід', null, "a guide"), W('хід', null, "a move, a passage")] },
    { key: 'ryst', kind: 'soft', title: 'рис or рись', words: [W('рис', null, "rice"), W('рись', null, "a lynx")] },
    { key: 'syn', kind: 'soft', title: 'син or синь', words: [W('син', null, "a son"), W('синь', null, "blueness")] },
    { key: 'stan', kind: 'soft', title: 'стан or стань', words: [W('стан', null, "a state"), W('стань', null, "stand!")] },
    { key: 'zhyty', kind: 'zh', title: 'жи́ти or ши́ти', words: [W('жи́ти', null, "to live"), W('ши́ти', null, "to sew")] },
    { key: 'zhar', kind: 'zh', title: 'жар or шар', words: [W('жар', null, "heat, embers"), W('шар', null, "a layer")] },
    { key: 'tsil', kind: 'ts', title: 'ціль or сіль', words: [W('ціль', null, "an aim"), W('сіль', null, "salt")] },
  ];
  const KINDS = { yi: 'и or і', hg: 'г or ґ', hkh: 'г or х', soft: 'Hard or soft', zh: 'ж or ш', ts: 'ц or с' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
