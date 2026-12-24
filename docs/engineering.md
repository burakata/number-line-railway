# Engineering and verification

Record actual working commands when a stack is selected. Mark unused rows inapplicable.

| Task | Command and directory | Expected result |
| --- | --- | --- |
| Install | `npm install` | Only needed to change the 3D scene |
| Build the 3D scene | `npm run build` after editing `src/scene3d/` | Writes `src/scene3d-bundle.js`. Do not edit that file by hand |
| Record the story voices | After changing words in `src/story.js`: see the top of `scripts/record-voices.mjs` | New files in `src/voices`; delete the old one. `npm test` fails until they match |
| Run locally | Open `index.html`, or `npm start` | Game at http://localhost:4180 |
| Unit tests | `npm test` | All pass. Every topic and stage is sampled and equations are recalculated independently |
| Browser tests | `npm run test:browser` | All pass in about 3 minutes. One file for each topic. `open.js` opens the game and answers for them, and `game.test.js` runs them all, five pages at a time. One topic alone: `node tests/browser/game.test.js mine`. The 3D test runs after the others: without a graphics card it slows every page of the same browser. Plays the real game from the file in the Chrome or Edge on this computer. Any page error or outside request fails them |
| See it work | `npm run verify`. A way to play that changed: `npm run verify -- mine`. After putting it online: `npm run verify -- --live`, which first compares every file with this folder | Under a minute. Plays a first visit in the 3D scene on three screens and leaves pictures in `.verify/`, which somebody has to look at. How: [verify](../.agents/skills/verify/SKILL.md) |
| Type checks and lint | None set up | |
| On every pull request | `.github/workflows` | Checks: `npm test`, the browser tests, built files match their source. Security: CodeQL and `npm audit`, also every Monday. These must be green before a merge |
| Code review | CodeRabbit, settings in `.coderabbit.yaml` | Comments in Turkish. A repository with under 10 stars may need the comment `@coderabbitai review` |
| Trial play by IronBee | `.github/workflows/ironbee.yml`, secret `IRONBEE_API_KEY` | Once per pull request, at most 12 minutes, to stay inside 100 free credits a month. Again: Actions, IronBee, Run workflow, choose the branch. Not required for a merge |
| End-to-end check | Manual or scripted play. Add `?debug` to expose `window.__run()` and `window.__coal()`, `?flat` for the 2D scene | `__scene.setDetail(0..3)` forces a detail level, `__scene.detail` reports it. Look at levels 0 to 3 after changing shaders |
| Gem mine | Rules in `src/gems.js`, stones in `src/scene3d/gem.js`, cave, rocks and cart in `src/scene3d/mine.js` | Rebuild after changing the last two. `window.__coal()` also returns the cart game |
| Folder to upload | `npm run site` | Writes `site/` with only the files the game needs. Run it again after every change. Do not upload the project folder |
| Put online | `npm run site`, then `netlify deploy --no-build --dir site --site 5eba37b7-9052-4194-8806-69fccb5fbb0d` | Only when Burak asks. Each time costs 15 of the 300 free credits a month, and when they run out every project of the account stops. The tool adds a `netlify.toml` with this computer's folder path, so this makes a private draft only. Then publish the same files with `netlify api createSiteDeploy` (file list with SHA-1, without that file) and delete the draft. Then `npm run verify -- --live` |
| Front page pictures | Screenshots of the game in `src/img`. Take them again if the scene changes | |
| Reset progress | Engine shed, Clear all progress | Only of the player who is driving |
| Tips | Written next to each question in `src/questions.js` | A tip may be shown before the answer, so it must not give it away. `npm test` checks that and that its sums are true |
| Pictures for a screen reader | `HEAR` in `src/game/draw.js`, next to the drawings | It says what there is to see and never the answer. `npm test` works every answer out from the words alone. A question with a new kind of picture needs both |
| The game itself | `src/game/`, 23 plain scripts that `index.html` loads in order: `shared` (page, scene, `state`), `progress`, `pictures`, `sound`, `draw`, `yard-art`, `modes`, `front`, `tale`, `home`, `board`, `run`, `bonus`, `cabinet`, `results`, `grown-ups`, `show-me`, `yard`, `dialogs`, `players`, `copies`, `input`, `start` | Each part adds its functions to `Game`. It takes names from earlier parts at its top and calls later ones as `Game.name()`. `state.save`, `state.run` and `state.bonus` are the only things that change hands. The Goods Yard keeps the sum on its page to itself (`Game.visit()`). Never name a variable `state` in a part that uses it. `npm test` checks that every name is there |
| Styles | `src/base.css` (shared, first), `front`, `play` (with the coal run and the cart), `mine`, `results` (with the engine shed), `grown-ups`, `explain` (after a mistake, Show me), `map`, `players`, `yard` | A phone rule stands in the file of the screen it belongs to. Between equally strong rules the later file wins, so keep the order in `index.html` |
| Players and copies | `src/save.js`: who plays, what is kept, checking and comparing a file. `src/game/players.js` and `copies.js` are its pages, `src/players.css` their look | The first player's progress stays under the old name `number-line-v1`, so an older version still opens it. Something new in `state.save`, a new best score or a new train must be added to `save.js`, or a copy would leave it out. `npm test` fails until it is. Two windows with the same player: `store()` compares with what this window last read or wrote. A choice (sound, train, year, topics) goes into the newer save, a window with nothing in play takes the newer one up (`freshen`, `catchUp`), and play on both sides is never written over: the game says so and offers a copy. Change `state.save` only right before `store()`, or a change waits unsaved and looks like play |
| The Goods Yard | Rules, sentences and levels in `src/yard.js`, the page in `src/game/yard.js`, its pictures in `src/game/yard-art.js`, its look in `src/yard.css` | `npm test` reads every sentence again and checks its numbers, so a new sentence needs a line in `tests/yard.test.js`. A new level is known to `save.js` by itself. `npm run verify -- yard` plays one sum. In the page `?debug` gives `window.__yard()` |
| The map | `src/map.js` and `src/map.css`. `look()` in `src/game/home.js` gives it the child's progress each time it draws | A new station needs a sign and an example question there. `npm test` checks that every station has both |
| After a mistake | `src/explain.js`: `explain(question)` gives words and one picture for Years 3 and 4, `LESSONS` holds the examples of Show me by the kind of question, `lesson(n, question)` chooses one, `DRAW` the pictures | It uses only the numbers of the question and never guesses what the child did wrong. A new topic needs an explanation that is true for every question of it, and two examples for each kind of question it asks. The first of all is the one on the map. `npm test` checks each kind |

## Proportionate review

| Risk | Examples | Evidence |
| --- | --- | --- |
| Small | Copy, spacing, isolated defect | Focused test or visual check and normal CI |
| Workflow | Multi-step behaviour, shared state, new feature | Regression tests, journey trial and independent review |
| High | Permissions, identity, deletion, sensitive data, payments, model actions | Workflow checks plus security review, negative cases and recovery plan |

Classify by consequences. A one-line permission edit can be high risk. Use one review pass and recheck affected fixes. Reopen review if new evidence warrants it.

## Implementation

- Measures for code, not hard rules: the simplest design that solves the problem; one place for a rule that is truly shared; nothing for a need that is only imagined; one job for each file and function, with the rules of the game apart from the page and the storage; small parts put together, no class hierarchies. When two of them pull apart, choose what is easier to read and change. A little repetition is better than a wrong shared part.
- Reproduce failures before fixing. Test behaviour at the narrowest useful boundary. Keep critical end-to-end journeys covered.
- Use server-side authorisation where applicable. Scope data by user and workspace. Validate untrusted inputs and external outputs. Protect against duplicate submission and stale overwrites.
- Separate development fixtures from real accounts. Keep configuration values out of version control. Add stack-specific ignores before creating secrets or generated files.
- For AI work, define allowed inputs, permitted actions, approval gates, cost ceilings and behaviour on failure. Track latency and quality on representative cases.
- Verify setup from a clean copy when practical. Keep dependencies and build steps minimal. Never claim an unrun check passed.

## Change report

Summarise customer impact, scope, checks, review findings addressed or deferred, known gaps and how to reverse the change. Link evidence and relevant decisions.
