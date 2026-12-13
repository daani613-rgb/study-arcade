# SIE chapter sources

Source files for the SIE chapters in `games/`. Not linked from the site.

- `engine_site.html`: page template. `__DATA__` is replaced with the chapter data. All calc generators live here.
- `chN/`: chapter content (`chN.js`, `chN_words.js`), research ledgers with claim IDs, `LEDGERN.md` with decisions.
- `tools/build.js N`: builds `games/sie-chN.html`. `check.js N`: content checks. `gen.js N`: generator simulation. `play.py N`: Playwright run through every check and the exam.
- Chapters 1 to 10 were built before this folder existed; their data is embedded in their published pages.

Paths in the tools point to /home/claude/sie; copy this folder there to rebuild.
