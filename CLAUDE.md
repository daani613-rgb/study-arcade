# Study Arcade: how to add a game

- One game = one self-contained HTML file in `games/<name>.html` (full document: doctype, head, viewport meta, and the `.lib-back` link to `../`).
- Then add one entry at the TOP of the `GAMES` array in `index.html`: file, title, subject, topic, age ("Age 9" / "Age 13"), icon, c (color), added (YYYY-MM-DD), key (the game's localStorage key), kind ("stars" or "xp"), total.
- Content comes only from the worksheet/test/notes the user sends. If an answer key exists, every answer must match it.
- Commit and push to `main`; GitHub Pages publishes automatically.

## Before building: learner first (required for every game)
1. Write a short learner profile: age, language (what they read, what they hear), what they already know, what they like, how they will play (alone or with a parent, phone or computer).
2. Pick the approach from the profile, not from the content. Examples:
   - Age 3 to 4: play first, every tap does something, nothing is "wrong", everything is spoken and captioned, real objects to count ("give me 3"), very large targets, a parent gate for settings and exits.
   - Age 9: pictures and concrete examples before rules.
   - Age 13: humor, challenge, their own world.
   - Adult exam in English (e.g. SIE): the English term is the thing to learn. Show the term large with a 🔊 pronunciation, a Hebrew gloss, and the exam's own wording; drill term to meaning both ways; drill confusable pairs; move from Hebrew to English gradually; practice before the final exam.
3. Explain every non-trivial idea step by step: a tiny concrete example first, then the rule, and say why.
4. Review with adversarial agents before publishing: facts (if any), a test-wiseness attacker (if there is an exam), an age-specific learner or child-development reviewer, and a design and accessibility auditor (screenshots at phone, small phone and tablet sizes; contrast, focus, keyboard, reduced motion).
5. Design and accessibility are part of the requirement: a cohesive professional look, readable at every size, WCAG AA contrast, visible focus, keyboard operable, respects reduced motion.

## Growing games (one perek, added to over time)
- `games/yoma6.html` (Yoma Perek 6): add each new mishnah as one object in the `MISHNAYOS` array (format explained in the comment above it). Stations, worksheet practice and the Whole Perek Review build themselves. Then update `total` for its entry in `index.html` to (number of sections + number of mishnayos + 1 if more than one mishnah).
- "Which word is missing" wrong choices (`alts`) must not fit the sentence grammatically; prefer other blank words from the sheet.

## SIE chapters (one hub)
- All SIE chapters live behind ONE card on the home page: `games/sie.html` (the SIE hub). Do not add SIE chapters to the `GAMES` array as separate cards.
- New chapter: build `games/sie-chN.html` (its back link goes to `sie.html`), then add one row to `SECTIONS` in `games/sie.html` (in outline order; move the `next` placeholder forward), and in `index.html` update the hub entry: add `["sie-chN",lessons]` to `parts`, update `total`, the count in `topic`, and `added`.

## Bo Perek 11 (games/bo11.html), built 2026-12-14
- For a 9-year-old starting from zero: "Start here" story so far, then per station: story cards (worksheet drawings, cropped from Rabbi Morris's sheets), pesukim cards, games, story checks; typed worksheet practice per sheet; mixed Whole Perek Review. 52 blanks (18/18/16), all checked against the three answer keys.
- Source files and crops are outside the repo (/home/claude/bo11 in the build session); data lives in the UNITS array.
- Reviewed by a Chumash-teacher adversary and a rule-breaker/design adversary; fixes applied (vowel in מוֹפְתַי, wrong choices that fit, answer-length giveaways, capitalized/two-word giveaways, dark-mode contrast, focus). Not changed: the shared template puts <title> inside <body>; the fixed "All games" button can cover content while scrolling (padding added at the bottom only).

## Yoma 6 Test Quest (games/yoma6test.html), built 2026-12-15
- Source: content in /home/claude/yoma6t/content.js, built into the shmos10 engine by /home/claude/yoma6t/build.py (outside the repo in the build session). 25 test questions match Rabbi Morris's short key; all key bonuses included.
- Against rote memorizing: answer options are shuffled on every showing (stations and final test); "Think! A new case" transfer questions; a "Tell it in your own words" card per station; bonus wrong answers rebalanced so the right one is not clearly the longest.
- Diagrams are drawn SVG (DIA functions); colors read from CSS variables at render time (var() does not work in SVG attributes). Real photos were not added: image search returned nothing and commons.wikimedia.org could not be fetched from the build session.
- Q3 follows Mishnah 6:1 (owner's rule: when the teacher's key and the Mishnah disagree, the Mishnah wins): dies before the goral = buy one goat to match (C); after = two goats and a new goral. The teacher's key said D.
- Photos: four Unsplash photos are hotlinked with credit (PHOTO in content.js); two Wikimedia Commons photos of the Israel Museum model are stored in games/img/ with credit (public domain; CC BY-SA 3.0). Missing photos hide themselves.

## Forces & Motion Quest (games/forces.html), built 2026-12-15
- For the 9th-grade daughter's Physical Science test, all in English. Source: four note sheets (Forces; Newton's Laws; Friction, Gravity & Air Resistance; Mass vs Weight & Free Fall). Content in /home/claude/forces/content_main.js, built into the yoma6test engine by /home/claude/forces/build.py (outside the repo).
- 8 stations, then a final test of 42: the 33 note questions in a new order every time, 3 F = m × a problems with fresh random numbers, and 6 random Think questions.
- Air resistance: her sheet says "mass and shape"; the game teaches SIZE and shape (standard answer, and mass would contradict free fall) and tells her to confirm with the teacher. No question tests that blank.
- Reviewed by a physics-teacher adversary (no errors; wording aligned to her notes) and a test-wise/design adversary (fixed: fixed-order test, self-revealing sort items, silly or "gravity" distractors that were always wrong, self-justifying answers, order activity giveaway, small SVG text, triangle ×, option-letter contrast, dark-mode focus box, All games button covering content). Not changed: in station games a wrong answer can be retried until right.

## Bo Perek 12 (games/bo12.html), growing game, started 2026-12-20
- Built on the bo11 engine by /home/claude/bo12/build.py from /home/claude/bo12/img.js (IMG) and /home/claude/bo12/data.js (UNITS), outside the repo. First sheet: Shemos 12:5-8, the Korban Pesach (12 blanks, all match Rabbi Morris's key).
- 2026-12-23: added sheets 12:14-17 (with Rashi), 12:18-23 and 12:24-28 (56 blanks, all match the key) with the sheets' drawings cropped; total 18. The build pieces outside the repo can be lost: the IMG block and UNITS can always be rebuilt from games/bo12.html itself (replace from `const IMG=` to `/* ===== engine ===== */`). Reviewed by a rebbe adversary: fixed Erev Pesach for "the first day" (Rashi), "evening of the 14th" = Seder night, Rashi on משכו, multi-word answer giveaways.
- New sheet from Perek 12: add one unit to UNITS in data.js (same shape as "12-5"), add its pictures to img.js, rebuild, and update `total` in index.html (stations + worksheet units + 1 for Whole Perek).
- IMG values can be a data URL or {src, credit}; imgTag shows the credit and hides a picture that fails to load. Pictures: the sheet's two drawings (cropped), a drawn doorway with doorposts and lintel labeled, a drawn matzah and maror, Unsplash lamb and romaine photos.
- Reviewed by a Chumash rebbe adversary (Hebrew and key all match; fixed alts that fit, e.g. "perfect" as a verb; added Rashi: checked for a mum four days; mezuzah means doorpost) and a rule-breaker/design adversary (fixed silly or echoing check options, caption crops, small SVG text, maror drawing, bottom padding). Not changed: typed practice does not accept "14th" for "fourteenth"; the blood is drawn outside, as on the sheet (Rashi 12:13 says inside).
- 2026-12-27: added sheet 12:1-4 with Rashi (4 stations, 19 blanks, all match the key); it comes before 12:5-8. Total 23.

## Basar B'Chalav Quest (games/basar.html), built 2026-12-20
- For a 14-year-old, all in English, from her handwritten notes pages 9 to 12 (hot knife and 60×, sharp foods, Chazal's fences, waiting). Content in /home/claude/basar/content_main.js, built into the yoma6test engine by /home/claude/basar/build.py (outside the repo).
- 6 stations, then a final test of 51: the 45 note questions in a new order every time, plus 6 drawn from FX, new kitchen cases that appear ONLY in the final test (so she can't memorize them from the stations).
- Reviewed by a halacha-teacher adversary (all note answers match; fixed: a Think question that misquoted the notes, an arguable nat bar nat option, the vase case, residue sort item, kasher Hebrew הַכְשָׁרָה, "clean" knife, nat bar nat b'dieved; added questions for untested note items) and a test-wise/design adversary (fixed: lone "No" always right, glosses revealing Q9, silly distractors, answer echoes, sort items naming their bin, dark-mode diagram labels, "All games" button made static so it never covers answers).

## Yoma Perek 7 (games/yoma7.html), growing game, started 2026-12-21
- Built on the bo12 engine (story cards with pictures, for learning from zero) by /home/claude/yoma7/build.py from /home/claude/yoma7/img.js and /home/claude/yoma7/data.js, outside the repo. First sheet: Mishnah 7:1 Part 1 (6 blanks, all match Rabbi Morris's key). Every phrase needs a `g` (section label) or learn() crashes.
- New sheet from Perek 7: add one unit to UNITS in data.js, rebuild, and update `total` in index.html (stations + worksheet units + 1).
- Pictures: drawn chain (chazzan, rosh hakneses, sgan, Kohen Gadol), drawn linen clothes vs his own white robe, Unsplash photo of a Torah reading.
- Reviewed by a rebbe adversary: Hebrew and key all match. Fixed: why he reads standing (Gemara 69b: the reading was in the Ezras Nashim where sitting is allowed; he stood anyway, for honor), weak check options. The sheet says וְאִם לֹא (standard text: לָאו); kept the sheet.

## Navi Test Prep: Shmuel Beis 8 to 10 (games/navi-sb810.html), built 2026-12-21
- For the 13-year-old daughter, all in English, from 19 photos of her class notes (perek 8 with meforshim, officers matching, perek 9 with Malbim/Metzudas/Radak, perek 10 with Rashi). Content in /home/claude/navi/content_main.js, built into the yoma6test engine by /home/claude/navi/build.py (outside the repo).
- 7 stations (one is the officers matching), then a final test of 54: 48 note questions shuffled + 6 from FX (final-only).
- Reviewed by a Navi-teacher adversary: all answers and names match the notes and pesukim. Not in her notes, flagged "check with your teacher": לא ירבה לו נשים (her test list line is unclear), Rashi on 8:1-2, and her unanswered question "why ben Yehonasan ben Shaul".

## Bo Test Quest (games/botest.html), built 2026-12-27
- For a 9-year-old from zero, for Rabbi Morris's test on Shemos 11 to 12:28. Source in the repo: `botest-src/` (content.js = cards and stations, test.js = the test, engine.js, dia.js = drawings, style.css). Rebuild: `python3 botest-src/build.py`. Checks: `node check.js` (taught before asked, why_not, key, answer lengths), `python3 words.py` (every uncommon word is on an earlier card; needs `pip install wordfreq`), `python3 playtest.py <html> <out folder>` (full play, 3 sizes, light and dark, wrong and random answers, reload, double taps, review days).
- 9 stations (Start here + 8 notches), then the test in 6 parts of up to 10: 24 questions, 29 bonuses and up to 7 of 10 new cases. Engine: one try, an explanation for each wrong answer, misses come back, stars on first tries only, review after 1, 3 and 7 days, saved place. New stations: keep card main text to 30 words.
- Q17 (where was the blood) is NOT asked: the key says lintel and doorposts, but Rashi 12:13 says inside, so "on the inside" is also true (owner approved 2026-12-27). A card teaches both and says to ask the teacher. Q17's bonus is asked.
- Q5(d) is wrong by the key, but Rashi 12:29 gives that reason too: the feedback says so. Q20: burned, and Rashi says not on Yom Tov but the next day. Q13's bonus has no answer in the key; the answer is from the 12:3 sheet.
- Chanan is an invented boy; his cards are labelled "Our story".
- Not verified with the learner yet.

## Bo Test Practice (games/botest-practice.html), built 2026-12-27
- The owner asked for the Bo test "like the previous games, not like the updated skill", so it is built in the yoma6test engine (story cards, B bonus and TH think questions, the real test with options shuffled). games/botest.html (built the same day with the newer skill) was left in place.
- Source: Shmos 11-12:28 worksheets and test, short key. Content in /home/claude/botq/content.js, built by /home/claude/botq/build.py (outside the repo); pictures are the Bo 11 and Bo 12 worksheet crops copied from those games' IMG.
- 9 stations (Start here + 8) and the 25-question test; total 10. All 25 answers and every key bonus match the key (rebbe reviewer, no errors).
- Fixed after review: longest-answer giveaways, silly distractors, the sort and "fast" bonus moved after TQ18/19, שֶׂה לַבָּיִת fill-in, mezuzos nikud, bigger diagram text. Not changed: Q17 follows the key (lintel and doorposts) although Rashi 12:13 says the blood was on the inside; the game never says outside.

## Yoma 7:3 Quest (games/yoma73.html), built 2026-12-28
- The owner asked for this sheet in the classic engine (skill study-test-game-classic), so it is a separate game and not a unit in games/yoma7.html. Source: Rabbi Morris's 7:3 fill-in-the-blanks sheet and key. No test was sent, so the last part is called "The Final Quiz": all 7 blanks plus 7 more phrases from the sheet.
- 6 stations and the quiz; total 7. The content (DIA, TEST, LEVELS) can be edited inside the HTML file, before the engine comment. The engine's fixed "25" question count is replaced with TEST.length here.
- Rebbe reviewer: all 7 blanks match the key. The game follows the mishnah's plain wording for when the korbanos are offered; the reviewer reported (from web summaries only) that Gemara Yoma 70 and Bartenura order them differently. A card says the Gemara discusses the order. Open question for Rabbi Morris.
- Fixed after the test-wise/design review: distractors that gave the answer away, question order leaks, small diagram text, focus box. The guessing test was not run again after the fixes. Not verified with the learner yet.

## Yoma 7 Test Quest (games/yoma7test.html), built 2026-12-30
- Source: Rabbi Morris's Yoma 7 Practice Test (25 questions) and short key. Classic engine (skill study-test-game-classic). 9 stations and the 25-question practice test; total 10. All 19 key bonuses are included. The content (DIA, TEST, LEVELS) can be edited inside the HTML file, before the engine comment.
- Q14 follows Mishnah 7:3 (third tevila), not the key (fifth), by the owner's rule that the Mishnah wins. The feedback says what the key says and to ask Rabbi Morris.
- Q10 and Q11 keep the key's answer but also accept a second true answer (`alt`): the Gemara ends the last bracha with shomea tefillah, and Mishnah 7:2 also gives "at the same time". The feedback tells the child to pick the key's answer on paper.
- Q13 (Rebbe Eliezer, 5th) follows the key and the Gemara; the plain Mishnah lists his sheep with the two rams.
- Reviewed by a rebbe adversary, a guesser/designer and a 9-year-old learner persona; fixes applied. Mishnah commentaries were checked mostly from memory and web summaries. The guessing test was not run again after the fixes. Not verified with the real learner yet.

## Bo 12:33 Quest (games/bo12-33.html), built 2026-12-30
- Source: Rabbi Morris's fill-in-the-blanks sheet on Shemos 12:33 to 36 with Rashi, and its key. Classic engine (skill study-test-game-classic), a separate game like Yoma 7:3, not a unit in games/bo12.html. No test was sent, so it ends with "The Final Quiz": all 19 blanks plus 3 more phrases from the sheet. 6 stations and the quiz; total 7. The content (DIA, TEST, LEVELS) can be edited inside the HTML file, before the engine comment.
- The sheet translates mish'arosam as "their kneading bowls"; Rashi says it means the leftovers of the matzah and maror. A card teaches both and says to use the sheet's words on the sheet.
- Rashi says only that the clothes were more important than the silver and gold. Gold over silver appears only in a Think question that says "if we use his rule".
- Reviewed by a rebbe adversary (all 19 blanks match; Rashi mostly checked from memory), a guesser/designer and a 9-year-old learner persona; fixes applied. Not changed: the final quiz uses the same choices as the stations. The guessing test was not run again after the fixes. Not verified with the real learner yet.
