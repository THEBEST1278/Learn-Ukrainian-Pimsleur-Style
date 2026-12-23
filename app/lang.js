// The language this app teaches. Everything the engine (app.js) needs to know about Ukrainian is here.
//
// Ukrainian is said almost exactly as it is written, so the guide in Latin letters is made here from the text.
// What the spelling doesn't show is which syllable is stressed: course texts carry a mark for it (за́мок).
(function () {
  const ACUTE = '́'; // the stress mark: за́мок. Course texts carry it (tools/stress.py puts it in).
  const VOWELS = 'аеєиіїоуюяАЕЄИІЇОУЮЯ';
  // г is a breathy h (ґ is g), и the i of bit, і the ee of see. The apostrophe keeps a consonant apart from the y after it.
  const MAP = {
    а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ye', ж: 'zh', з: 'z', и: 'y', і: 'i', ї: 'yi', й: 'y', к: 'k',
    л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
    ч: 'ch', ш: 'sh', щ: 'shch', ь: "'", ю: 'yu', я: 'ya', '’': '', "'": '',
  };
  const MARK = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', y: 'ý' };
  const plain = s => s.replace(/́/g, '');
  const lower = s => s.toLowerCase();
  // One word (letters only, with its stress mark) in Latin letters, with the stress as an accent.
  function word(w) {
    const syl = (lower(plain(w)).match(/[аеєиіїоуюя]/g) || []).length;
    let out = '';
    const chars = [...lower(w)];
    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if (c === ACUTE) continue;
      let r = MAP[c] ?? c;
      const prev = chars[i - 1] === ACUTE ? chars[i - 2] : chars[i - 1];
      if (c === 'г' && prev === 'з') r = 'gh'; // зго́ден zghóden, so that it is not read zh
      if (c === 'й' && prev === 'и' && !VOWELS.includes(chars[i + 1] || ' ')) r = ''; // до́брий dóbry
      if (chars[i + 1] === ACUTE && syl > 1) r = r.replace(/[aeiouy](?!.*[aeiouy])/, v => MARK[v]);
      out += r;
    }
    // keep a capital letter
    return /^[А-ЯЄІЇҐ]/.test(w) ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/uk.py reads this list too.
  const NAMES = ['андрій', 'олена', 'тарас', 'оксана', 'оксану', 'коваленко', 'україна', 'україні', 'україну', 'україни', 'київ', 'києва', 'києві', 'львів', 'львова', 'львові', 'одеса', 'одеси', 'одесі', 'карпати', 'карпатах', 'дніпро', 'америка', 'америки', 'лондон', 'лондона', 'лондоні', 'париж', 'парижа', 'бог', 'бога', 'богу', 'ісус', 'христос', 'христовим', 'біблія', 'різдво', 'різдвом', 'майдан', 'незалежності', 'вкраїні', 'шевченко'];
  const WORD = /[а-щьюяєіїґА-ЩЬЮЯЄІЇҐ\u0301]+(?:[’'-][а-щьюяєіїґА-ЩЬЮЯЄІЇҐ\u0301]+)*/g;

  const api = {
    code: 'uk',
    bcp47: 'uk-UA',
    name: 'Ukrainian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Ostap and Polina, until native
    // recordings replace them).
    speakers: { male: 'Andriy', female: 'Olena' },
    testPhrase: 'До́брий день!',
    // Anything that is not part of a word: Cyrillic letters, the stress mark, the apostrophe of сім’я́ and the hyphen are.
    notLetters: /[^а-щьюяєіїґА-ЩЬЮЯЄІЇҐ\u0301’-]/g,
    wordRe: /[а-щьюяєіїґА-ЩЬЮЯЄІЇҐ]/,
    // The transliteration has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    // Text without its stress marks (what a Ukrainian reads every day).
    stripPoints: plain,
    // Speech recognition: compare without stress marks, or punctuation.
    speechNorm: s => lower(plain(s)).replace(/[\s.,!?…'’"«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-ukrainian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false
    // per character, the stress mark going with its vowel).
    part(it, text) {
      const want = lower(it.th[0]);
      return [...text].map((c, i, all) => (c === ACUTE ? lower(all[i - 1] || '') === want : lower(c) === want));
    },

    // The Letters tab: the Cyrillic alphabet.
    letters: {
      tab: 'Letters',
      kinds: { same: 'letter', false: 'letter', new: 'letter', vowel: 'letter', soft: 'letter', sign: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Cyrillic letters.',
    },

    // The pronunciation guide: Latin letters, one unit per word, stress shown with an accent. Made here
    // from the stress-marked text, so there is nothing to look up.
    romanize(text) {
      // {man|woman} forms keep their marks: every word is transliterated on its own.
      return text.replace(WORD, word).replace(/[«»]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, letters and stress mark only,
    // with the capital lowered when it is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-’]+|[-’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(/[а-щьюяєіїґА-ЩЬЮЯЄІЇҐ]/));
      const before = text.slice(0, at).replace(/[\s"«»„“”'()—–-]+$/, '');
      const starts = !before || /[.!?…]$/.test(before);
      return starts && /^[А-ЯЄІЇҐ]/.test(w) && !NAMES.includes(lower(plain(w))) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word, for the Stress page: [{ ch, text, stressed }] (ch in Cyrillic, text in Latin).
    syllables(w) {
      // letters, each with its stress mark if it has one
      const letters = [];
      for (const c of w) c === ACUTE && letters.length ? (letters[letters.length - 1] += c) : letters.push(c);
      const out = [];
      let cur = '';
      for (const l of letters) {
        // й, ь and the apostrophe close the syllable before them (бува́й-те, сім’-я́)
        if (!cur && out.length && /[йьЙЬ’]/.test(l)) { out[out.length - 1] += l; continue; }
        cur += l;
        if (!VOWELS.includes(l[0])) continue;
        // of two or more consonants, a sonorant (украї́н-ська), or a voiced one before a voiceless one
        // (від-по-ві́дь), stays with the syllable before; otherwise a syllable ends with its vowel
        const m = out.length && cur.match(/^[бвгґджзклмнпрстфхцчшщ]’/i) || out.length && cur.match(/^([вйлмнр]ь?|[бгґджз]ь?(?=[кпстфхцчшщ]))(?=[бвгґджзйклмнпрстфхцчшщ])/i);
        if (m) { out[out.length - 1] += m[0]; cur = cur.slice(m[0].length); }
        out.push(cur); cur = '';
      }
      if (cur) out.length ? (out[out.length - 1] += cur) : out.push(cur); // the last consonants join the last
      const one = out.length < 2;
      return out.map(ch => ({ ch, text: word(ch.replace(/\u0301/g, '')).replace(/^'/, ''), stressed: one || ch.includes(ACUTE) }));
    },
    word,

    // Ukrainian changes for who is speaking and who is spoken to: я втомився / я втомилася (a man / a woman
    // says "I'm tired"), ти вільний? / ти вільна? (are you free, to a man / to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
