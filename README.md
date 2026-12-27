# Learn Ukrainian by Ear

*Украї́нська на слух*

A free, audio-first course in **Ukrainian** (everyday standard speech, with both the friendly ти and the
polite ви) for English speakers. It works like Pimsleur and Anki combined: **you learn by listening and
speaking, with no reading required at the start**. And because a Ukrainian word's stress can fall on any
syllable and is never written in ordinary books, **every word in the course carries its stress mark, and
the stress is trained from the first week**.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear and Learn Russian by Ear: the same method and engine, adapted for Ukrainian. The
stress tools come from the Russian course; the sounds, the letters and all the content are Ukrainian.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Ukrainian alphabet, a few minutes a day.
4. **A few minutes, when you can: Listen › Hear the stress and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation: stress, г and и, and the apostrophe

Every Ukrainian word of two syllables or more has one stressed syllable, and where it falls is part of the
word: за́мок is a castle, замо́к a lock. The rest is kind to learners: Ukrainian is said almost exactly as
it is written, and the unstressed vowels keep their sound (молоко́ is *mo-lo-KO*, not *ma-la-KO* as in
Russian). The course treats the stress as part of every word:

- **Stress marks everywhere.** All Ukrainian text in the course has an accent on the stressed vowel, as in
  textbooks. The voices read the marks too, so the recordings put the stress where the text shows it.
- **A pronunciation guide in Latin letters that shows the stress:** *dóbry den'*, *dyákuyu*,
  *bud' láska*. г is written h, ґ g, и y (the i of bit), і i, ї yi, х kh, щ shch, and ь as '.
- **Letters › Stress:** where the stress falls, each place with a colour and a drawing; a chart of words of
  two, three and four syllables; eleven pairs spelled the same that differ only in stress (за́мок / замо́к,
  му́ка / мука́, пла́чу / плачу́, доро́га / дорога́…); and the habits of Ukrainian sounds: г and ґ, и and і,
  в that turns into w, soft consonants, the apostrophe, ї, дз and дж, -ться.
- **Listen › Hear the stress:** a word plays and you see it without its mark; which syllable is stressed?
  Scores are kept per position, so the one you miss comes up more.
- **Listen › Tricky sounds:** pairs one sound apart: и or і (кит / кіт), г or х (го́лод / хо́лод), г or ґ,
  hard or soft (син / синь), ж or ш, ц or с.
- **Tap any word** in the follow-along text: the word card shows its syllables with the stressed one drawn
  high, how it is said, and what it means.

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Ukrainian → English, trains the ear) and *How do you say…?* (English →
  Ukrainian, trains the mouth). Due cards come back just before you'd forget them.
- **A man's and a woman's forms.** Ukrainian past tenses and many adjectives change for who speaks: я
  втоми́вся, I'm tired, for a man; я втоми́лася for a woman. The learner picks the voice they answer with,
  Andriy's or Olena's, and learns that voice's forms. In the conversations each speaker uses their own.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Andriy and
  Olena ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up
  from its end, saying the line before you hear it, lines coming back at growing intervals, and the
  conversation again at the end.
- **Letters** teaches the Ukrainian alphabet ([app/letters.js](app/letters.js)): the seven letters close to
  English, the false friends (В is v, Н is n, Р is r, С is s), the new shapes, the hissing sounds, the
  y-vowels є ї ю я, and the soft sign and the apostrophe, 34 cards, each with a key word. **Read** shows
  phrases you already know by ear, in Cyrillic, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: the stress and the tricky sounds
  (above), and new sentences made only of words you know.
- **Word families** (Words › Families): words that share a root. хід, going: ви́хід an exit, вхід an
  entrance, пішохі́д a pedestrian. Tapping a word also shows its story: неді́ля, Sunday, is the day of not
  doing.
- **Songs:** a stress chant (за́мок і замо́к), the children's song Два пі́вники, Ще́дрик (the Carol of the
  Bells, folk words set by Mykola Leontovych, 1916), the opening of Taras Shevchenko's Запові́т (1845), and
  the opening of the Lord's Prayer.
- **Follow along:** while Ukrainian plays, the text and its pronunciation guide are shown with the word being
  spoken lit up. Tap a word to hear it on its own and see what it means.

### Stress marks

The marks were put in with the dictionary of
[ukrainian-word-stress](https://github.com/lang-uk/ukrainian-word-stress), and every word the dictionary
gives two stresses for was decided by hand in its sentence. The pronunciation guide and the syllables on the
Stress page are made from the marked text by `app/lang.js`, so there is nothing else to keep in step.

### The voices

The computer voices are Microsoft's Ukrainian neural voices, Ostap (called Andriy here) and Polina
(Olena), made with [edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). They read
the stress marks, so they stress words where the course does. They are clear and natural, but they are
not people. Recordings by native speakers are better still, and the app is built for them: see below.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html); the
steps are in [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **The engine** works for Ukrainian: stress in colour, stress and sound drills, computer voices (Andriy
  and Olena), man's and woman's forms, follow-along Ukrainian and pronunciation guide, native speaker audio,
  sync between devices.
- **A1, Units 1 to 31, and A2, Units 32 to 37:** from hello, the café, transport, family and health to
  faith, manners, work, the past, plans, comparing, and telling a story.
- **Letters:** 33 letters and the apostrophe in 6 groups, the Stress page, Sounds and Read, a printable
  alphabet chart. **Listen:** Hear the stress, 13 sound pairs, 148 new sentences in 37 sets. 12 word
  families and about 70 word stories; five songs; a meaning for every word the voices say.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Ukrainian the engine needs: codes, voices, pronunciation guide, syllables
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Ukrainian alphabet, for the Letters tab
app/tones.js            the stress chart, stress pairs, sound changes and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions and the stress tools (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
tools/uk.py             the word rules the tools share
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`, in Ukrainian, with a stress mark (a combining acute, U+0301) on every word
of two syllables or more:

```js
I('want-tea', 'tea, please', 'Чай, будь ла́ска.'),
I('tired', "I'm tired", 'Я {втоми́вся|втоми́лася}.'),   // a man's form | a woman's form
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: missing stress marks, duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
