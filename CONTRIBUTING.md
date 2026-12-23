# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Ukrainian:** standard Ukrainian as people say it today. Both the friendly ти and the polite ви
  are taught; the English prompt says which one is wanted.
- **Spelling:** use the apostrophe ’ (U+2019) inside words (п’ять, сім’я́). Write numbers as words
  (три́дцять, not 30).
- **Stress marks:** every word of two syllables or more carries one, a combining acute after the stressed
  vowel (за́мок). Words of one syllable get none.
- **A man's and a woman's forms:** where they differ, write both, `{man's form|woman's form}`:
  `Я {втоми́вся|втоми́лася}.` `{>…|…}` is a form that depends on whom the line is said to.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the marked text.
- **Notes:** a note can have Ukrainian in it, in [square brackets]; the Ukrainian voice says it. Mark its
  stress too.
- **Check your work:** `node tools/check_course.js` catches duplicates, missing stress marks, mismatched
  forms and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
