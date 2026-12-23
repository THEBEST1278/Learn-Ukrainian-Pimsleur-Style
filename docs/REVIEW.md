# Checking the Ukrainian: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Ukraine actually say it this way?** The course teaches everyday standard Ukrainian. If
   people would say it differently, or if a phrase sounds like a translation from Russian, change it.
2. **The stress marks.** They come from a dictionary, and a wrong mark teaches a wrong word: please look at
   every one. Fix it in the file, then run `node tools/check_course.js`.
3. **ти and ви:** the friendly and the polite form each used where people would use it.
4. **The man's and woman's forms** (`{втоми́вся|втоми́лася}`): both right, and nothing missing.
5. **The English meaning** and the short notes the narrator reads.
6. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **The stress page** in [app/tones.js](../app/tones.js): the chart, the pairs that differ only in stress,
  the notes on sounds, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): the stories are the ones
  teachers tell; please flag any that are just wrong.
- **Songs** in [app/songs.js](../app/songs.js): a stress chant, Два пі́вники, Ще́дрик, Запові́т, О́тче наш.
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Where | Question |
|---|---|
| faith | Христо́с народи́вся! and Славі́мо Його́!: the Christmas greeting as people say it today? |
| food | Бу́дьмо! answered with Гей!: natural at a family table? |
| manners | Це вам. and Мені́ вже час.: the polite way to give flowers and to leave? |
| home | Мені́ роззу́тися?: natural as a guest's question? |
| telling-time | Пів на четве́рту, чверть на тре́тю, за чверть четве́рта: what people really say? |
| phone | Мо́жна Окса́ну? to ask for someone on the phone? |
| у / в, і / й | The switches between them (у ме́не, в ме́не, й наза́д): smooth everywhere? |
| stress | во́ду, зи́му, те́пло, за́раз, по́їзд, про́шу, до́сі: as marked in the course? |
| pivnyky (song) | Два пі́вники: words differ from region to region. Is this version well known? |
| zapovit (song) | Shevchenko's lines, with Вкраї́ні ми́лій: spelled as in current editions? |
| otche (song) | The Lord's Prayer: is this the wording your church uses? |
