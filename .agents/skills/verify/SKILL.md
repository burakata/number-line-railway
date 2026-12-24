---
name: verify
description: Use before committing a change to the game, before saying that a change works, after putting the game online, or when Burak asks whether the site shows the new version.
---

# See the game work

The tests check the rules, mostly with the flat scene. This plays the game as a child sees it: a first visit in the 3D scene, on a computer, a phone and a small phone held sideways. It starts today's train, gives a right and a wrong answer, leaves, comes back and expects the train to be waiting.

| When | Command |
| --- | --- |
| Any change to what the game shows or does | `npm run verify` |
| The change touches a way to play | Name it too: `npm run verify -- mine clear`. Names: `express`, `race`, `last`, `practice`, `check`, `clear`, `mine`, `dig`, `yard` |
| After putting the game online | `npm run verify -- --live`, with the commit that went online checked out. It first compares every file, then plays there |

1. Run the command. A page error, a request to another site, a missing explanation or a lost place fails it. If it stops halfway, the picture `where it stopped` shows where.
2. Look at `.verify/1280x800.png`, `.verify/390x844.png` and `.verify/568x320.png`. The command cannot judge these: anything cut off, covered or too small to read, an empty scene, a picture that does not fit the question. Each moment is also there by itself, at full size.
3. If the change is somewhere the command does not go (results, cabinet, grown-ups' page, players, the short games), go there with a small script outside the project that uses `open()` from `tests/browser/open.js`. The second time the same place is needed, add it to `scripts/verify.js`.
4. Fix what is wrong and run it again. Never loosen a check to make it pass.
5. Report what you saw and on which screens, and what was not tried.

It uses an empty browser, so nobody's progress is touched. It does not replace `npm test` and `npm run test:browser` before a pull request. It says nothing about sound, speed, Safari, Firefox or a real phone.
