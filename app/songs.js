// Songs for the Song tab. Only words that are free to use: a stress chant written for this app, a folk song
// for children, Shchedryk (folk words, set to music by Leontovych in 1916), the opening of Shevchenko's
// Testament (1845), and the opening of the Lord's Prayer. (A modern song needs its writer's permission; one
// without it can still be "words only", with sections: [], teaching its vocabulary while the lyrics are read
// at the source.)
//   sections: lines of th (Ukrainian), en (meaning), gloss: [English, Ukrainian] pairs in English order, so
//             the meaning lights up word by word. rom (the guide in Latin letters) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: "stress",
    title: "За́мок і замо́к",
    titleEn: "The stress chant",
    artist: "A stress chant · written for this app",
    source: '',
    video: '',
    about: "Words that are spelled the same but stressed in different places, then little sentences that use them. Exaggerate it: make the stressed syllable long and loud.",
    sections: [
      { name: "Chant", lines: [
        { th: "За́мок, замо́к", en: "a castle, a lock", gloss: [["a castle", "За́мок"], ["a lock", "замо́к"]] },
        { th: "У за́мку замо́к", en: "in the castle, a lock", gloss: [["in the castle", "У за́мку"], ["a lock", "замо́к"]] },
        { th: "Му́ка, мука́", en: "torment, flour", gloss: [["torment", "Му́ка"], ["flour", "мука́"]] },
        { th: "Без муки́ — му́ка!", en: "without flour, what torment!", gloss: [["without flour", "Без муки́"], ["torment", "му́ка"]] },
        { th: "Пла́чу, плачу́", en: "I'm crying, I'm paying", gloss: [["I'm crying", "Пла́чу"], ["I'm paying", "плачу́"]] },
        { th: "Я пла́чу, коли́ плачу́", en: "I cry when I pay", gloss: [["I cry", "Я пла́чу"], ["when", "коли́"], ["I pay", "плачу́"]] },
      ] },
    ],
    words: [
      { id: "song-castle", en: "a castle", th: "За́мок." },
      { id: "song-lock", en: "a lock", th: "Замо́к." },
      { id: "song-flour", en: "flour", th: "Мука́." },
    ],
    more: [
      { id: "song-pay", en: "I'm paying", th: "Я плачу́." },
    ],
  },
  {
    id: "pivnyky",
    title: "Два пі́вники",
    titleEn: "Two Little Roosters",
    artist: "A children's song · traditional",
    source: '',
    video: '',
    about: "Every Ukrainian child knows this farm where the animals do all the work: roosters thresh the peas, hens carry them to the mill, and a little goat plays the fiddle.",
    sections: [
      { name: "Verse 1", lines: [
        { th: "Два пі́вники, два пі́вники горо́х молоти́ли", en: "two little roosters were threshing the peas", gloss: [["two", "Два"], ["little roosters", "пі́вники"], ["were threshing", "молоти́ли"], ["the peas", "горо́х"]] },
        { th: "Дві ку́рочки-чуба́рочки до млина́ носи́ли", en: "two crested hens were carrying them to the mill", gloss: [["two", "Дві"], ["crested hens", "ку́рочки-чуба́рочки"], ["were carrying", "носи́ли"], ["to the mill", "до млина́"]] },
      ] },
      { name: "Verse 2", lines: [
        { th: "Цап ме́ле, цап ме́ле, коза́ засипа́є", en: "the billy goat grinds, the nanny goat pours", gloss: [["the billy goat", "Цап"], ["grinds", "ме́ле"], ["the nanny goat", "коза́"], ["pours", "засипа́є"]] },
        { th: "А мале́ньке козеня́тко на скри́почку гра́є", en: "and the little kid plays the fiddle", gloss: [["and", "А"], ["the little", "мале́ньке"], ["kid", "козеня́тко"], ["plays", "гра́є"], ["the fiddle", "на скри́почку"]] },
      ] },
    ],
    words: [
      { id: "song-peas", en: "peas", th: "Горо́х." },
      { id: "song-goat", en: "a goat", th: "Коза́." },
    ],
    more: [
      { id: "song-plays", en: "he plays, she plays", th: "Гра́є." },
    ],
  },
  {
    id: "shchedryk",
    title: "Ще́дрик",
    titleEn: "Shchedryk (the Carol of the Bells)",
    artist: "Folk words · music by Mykola Leontovych, 1916",
    source: '',
    video: '',
    about: "The whole world knows it as the Carol of the Bells. In Ukrainian there are no bells: a swallow flies in at New Year and calls the master of the house to come and see his new lambs. The name comes from ще́дрий, generous.",
    sections: [
      { name: "Carol", lines: [
        { th: "Ще́дрик, ще́дрик, щедрі́вочка", en: "a New Year carol, a little carol", gloss: [["a New Year carol", "Ще́дрик"], ["a little carol", "щедрі́вочка"]] },
        { th: "Прилеті́ла ла́стівочка", en: "a little swallow flew in", gloss: [["a little swallow", "ла́стівочка"], ["flew in", "Прилеті́ла"]] },
        { th: "Ста́ла собі́ щебета́ти", en: "she began to chirp", gloss: [["she began", "Ста́ла собі́"], ["to chirp", "щебета́ти"]] },
        { th: "Госпо́даря виклика́ти", en: "to call the master out", gloss: [["to call", "виклика́ти"], ["the master", "Госпо́даря"]] },
      ] },
    ],
    words: [
      { id: "song-carol", en: "a New Year carol", th: "Ще́дрик." },
      { id: "song-swallow", en: "a little swallow", th: "Ла́стівочка." },
    ],
    more: [
      { id: "song-master", en: "the master of the house", th: "Госпо́дар." },
    ],
  },
  {
    id: "zapovit",
    title: "Запові́т",
    titleEn: "My Testament",
    artist: "Taras Shevchenko, 1845",
    source: '',
    video: '',
    about: "The most famous poem in Ukrainian. Shevchenko, born a serf, wrote it when he was very ill, at Christmas 1845. People stand up when it is sung. He is buried above the Dnipro, as he asked. Вкраї́на is the poet’s form of Украї́на.",
    sections: [
      { name: "The opening", lines: [
        { th: "Як умру́, то похова́йте", en: "when I die, then bury", gloss: [["when", "Як"], ["I die", "умру́"], ["then", "то"], ["bury", "похова́йте"]] },
        { th: "Мене́ на моги́лі", en: "me on a grave mound", gloss: [["me", "Мене́"], ["on a grave mound", "на моги́лі"]] },
        { th: "Се́ред сте́пу широ́кого", en: "in the middle of the wide steppe", gloss: [["in the middle", "Се́ред"], ["of the wide", "широ́кого"], ["steppe", "сте́пу"]] },
        { th: "На Вкраї́ні ми́лій", en: "in dear Ukraine", gloss: [["in dear", "ми́лій"], ["Ukraine", "На Вкраї́ні"]] },
      ] },
    ],
    words: [
      { id: "song-steppe", en: "the steppe", th: "Степ." },
      { id: "song-wide", en: "wide", th: "Широ́кий." },
    ],
    more: [
      { id: "song-dear", en: "dear, beloved", th: "Ми́лий." },
    ],
  },
  {
    id: "otche",
    title: "О́тче наш",
    titleEn: "The Lord's Prayer",
    artist: "The traditional Ukrainian text",
    source: '',
    video: '',
    about: "Our Father, as it is prayed in Ukrainian churches and homes. The words are old and solemn: неха́й is the church word for хай, let. Say it slowly, one breath to a line.",
    sections: [
      { name: "The opening", lines: [
        { th: "О́тче наш, що єси́ на небеса́х", en: "our Father, who are in heaven", gloss: [["our", "наш"], ["Father", "О́тче"], ["who are", "що єси́"], ["in heaven", "на небеса́х"]] },
        { th: "Неха́й святи́ться ім’я́ Твоє́", en: "may your name be holy", gloss: [["may", "Неха́й"], ["your", "Твоє́"], ["name", "ім’я́"], ["be holy", "святи́ться"]] },
        { th: "Неха́й при́йде Ца́рство Твоє́", en: "may your kingdom come", gloss: [["may", "Неха́й"], ["your", "Твоє́"], ["kingdom", "Ца́рство"], ["come", "при́йде"]] },
        { th: "Неха́й бу́де во́ля Твоя́", en: "may your will be done", gloss: [["may", "Неха́й"], ["your", "Твоя́"], ["will", "во́ля"], ["be done", "бу́де"]] },
        { th: "Як на не́бі, так і на землі́", en: "on earth as it is in heaven", gloss: [["on earth", "на землі́"], ["as", "Як"], ["in heaven", "на не́бі"]] },
      ] },
    ],
    words: [
      { id: "song-sky", en: "the sky; heaven", th: "Не́бо." },
      { id: "song-earth", en: "the earth, land", th: "Земля́." },
    ],
    more: [
      { id: "song-will", en: "will; freedom", th: "Во́ля." },
    ],
  },
];

// The transliteration comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
