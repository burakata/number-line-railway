# Number Line Railway | Goods Yard and the live game

**Third review · 24 December 2026** · [Play](https://number-line-railway.netlify.app/) · [Version reviewed, e21bd74](https://github.com/burakata/number-line-railway/tree/e21bd7453b209f3cb7841d0f09b0f472a6eb2354) · [Responses to the first two reviews](inceleme-yanitlari.md)

**Keep the exchange. Fix what the game counts as evidence of learning.** In 19 + 31 I could put the tens away first, see four pallets and ten crates, then turn those crates into a fifth pallet. I could also finish a visit by copying the totals and earn a harder sum. The game knows I can move the load. Whether I can do the same sum on paper is still an open question.

I would start with the first two findings. They affect which sums a child receives, even when the arithmetic and mileage are correct. The proposals below are for review. The game has not changed.

| Order | What I reproduced on the live site | First check for a fix |
| --- | --- | --- |
| 1 | [Repeating one hint lowered the level](#1-repeating-a-hint-can-make-the-next-sum-easier) | Asking to see the same instruction again has no extra cost. |
| 2 | [An easy sum counted towards a harder level](#2-a-sum-from-another-level-counts-towards-promotion) | The child keeps the miles. Evidence stays with the level practised. |
| 3 | [The game praised a streak I had broken](#3-the-praise-overstates-the-streak) | Feedback describes the help and mistakes the game actually records. |
| 4 | [Undo cleared the number but kept its approval](#4-undo-clears-the-number-but-keeps-its-approval) | A later wrong submission requires a fresh answer. |
| 5 | [Restoring a copy left the visit counter running](#5-the-visit-counter-survives-replacing-the-save) | The five dots and the summary refer to the same visit as the save. |
| 6 | [A parent can miss a whole visit](#6-a-parent-can-miss-a-whole-visit) | Explain which activities the report covers. |

## My first two visits

I started on the live Year 3 map with a fresh test player each time. I used the on-screen controls with a mouse at two small browser sizes. The sums below came from the game. In both visits I used the written total for the final entry, including after a deliberately wrong attempt.

| Sum | 320 × 568, portrait | 568 × 320, landscape |
| --- | --- | --- |
| 1 | 82 − 42 = 40 | 44 + 21 = 65 |
| 2 | 54 + 32 = 86 | 96 − 92 = 4 |
| 3 | 39 − 22 = 17. Promoted. | 40 + 19. Entered 60, then 59. |
| 4 | 19 + 31. Tried the wrong column, exchanged ten crates, entered 40, then 50. | 34 − 22 = 12. Promoted. |
| 5 | 63 + 19 = 82 | 39 + 16 = 55 |
| Result | 50 miles | 50 miles |

**What worked especially well**

- **The wrong move taught the rule.** When I tried to place crates in the tens, the game told me where crates belong. It left the load intact. Moving the pallets first was allowed. Keep that freedom.
- **The best feedback came after I entered 40.** The game contrasted four pallets with the five in the yard. I could see precisely what my answer meant. Before the exchange, the first hint drew my attention to the ten crates. Only the next hint told me to exchange them.
- **The journey continued without a timer.** Five dots made the visit easy to follow. The fifth sum offered a clear choice between another five and the map. Both players earned 50 miles despite taking different paths. Keep the ten miles per sum and the absence of a time limit.
- **The harder subtraction has a reason to exist.** In 605 − 517 the yard had no pallets to open. Opening a wagon first gave the middle zero a physical meaning. I would use this case to ask a child where the seven crates can come from.

## My assessment across the three builds

These are personal product judgements out of ten. The first two columns come from the [first review](ilk-oyun-incelemesi-2026-12-23.md) and [second review](oyun-incelemesi-2026-12-24.md). The live column includes the fixes made after the second visit as well as Goods Yard. A higher score here says nothing about measured attainment.

| Area | First | Second | Live | Why I kept or changed it |
| --- | ---: | ---: | ---: | --- |
| Visual design and atmosphere | 9 | 9 | 9 | The little goods train is legible even on the narrow board. |
| Originality | 9 | 9 | 9 | Choosing a rock and deciding how to unpack a wagon give the player two distinct kinds of choice. |
| Enjoyment | 8 | 8 | 8 | The first exchange is satisfying. I have no evidence yet that players want another five. |
| Maths practice | 8 | 9 | 9 | Daily practice resumed reliably. The yard adds a way to work without a clock. |
| Teaching maths | 5 | 7 | **8** | I could make a new ten myself. Show me also stayed with fraction addition. Copying the total remains possible. |
| Long-term play | 6 | 7 | 7 | The six levels give direction, but repeated hints can send the player back too early. |
| Mobile experience | 7 | 7 | **8** | The tested small-screen buttons worked without the badge. This is a viewport assessment only. |
| Technical foundations | 8 | 8 | 8 | The saved miles survived the window checks. The level and visit still need the checks below. |

## Findings and retests

Level numbers below are the zero-based values stored by the game. Levels 0, 1 and 2 respectively mean no exchange, addition with an exchange and subtraction with an exchange.

### 1. Repeating a hint can make the next sum easier

[Goods Yard · Seviye](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L99) · [Hint counter and classification](../src/yard.js#L191-L220) · [Keyboard input](../src/game/yard.js#L275) · [Existing test](../tests/yard.test.js#L264)

**Reproduce.** Start with a fictional level 5 save and no hard sums recorded. Press Hint four times without moving anything. Complete the sum correctly. Do the same on the next sum.

| Live sum | What happened | Saved result |
| --- | --- | --- |
| 605 − 517 = 88 | The first hint identified the shortage. The next three repeated the same instruction to open a wagon. | One hard sum, 10 miles |
| 844 + 78 = 922 | The instruction to move the crates repeated. No number was entered incorrectly. | Level 5 fell to 4, 20 miles |

I reproduced the drop at level 2 with 56 − 28 and 80 − 53. I simulated holding **H** by sending four key-down events before one key-up per sum. Both sums received the same pallet instruction repeatedly. The saved level dropped to 1.

**Why it matters.** The third and fourth presses reveal nothing new. A child rereading one instruction can receive the same adjustment as one who struggled at several distinct steps. Each press after the first increments `shown`. Three counted events make the sum hard. The current unit test explicitly expects repeated requests to count.

**Recommendation and retest.** Count a full instruction once until the load changes. Ignore key repeats for H. Compare two presses with four on the same board. Both should have the same effect. Then use full help on three different steps in each of two sums and check that genuine difficulty can still lower the level. Keep the mileage identical.

### 2. A sum from another level counts towards promotion

[Second review · old window](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L19) · [What counts as active play](../src/game/shared.js#L48) · [Updates from another window](../src/game/players.js#L91) · [Finish a sum](../src/game/yard.js#L214-L220)

1. Start one fictional player on level 0 with two clean sums already recorded. Open Goods Yard in two windows before completing either sum.
2. In A, finish 44 + 12. The save advances to level 1 with zero clean sums there.
3. Leave B on 21 + 25. Its task is still level 0 while its current save has reached level 1. Finish it without help.

**Observed.** The save now held 20 miles and one clean sum at level 1. Neither sum required an exchange. No choice between windows appeared. I saw no loss of miles. The problem was credit towards the next level.

The window can pick up a new save while its yard is open. On completion the game applies the result to the current saved level. **Retest** with a slow second window in both directions. Let the player finish and earn the usual ten miles, but only adjust difficulty when the task belongs to the level being assessed. Check that a new sum uses the current level and different players still work independently.

### 3. The praise overstates the streak

[Goods Yard · Seviye](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L99) · [Decision 20](decisions/active.md) · [Progress rule](../src/yard.js#L56-L62) · [Test of intermittent help](../tests/yard.test.js#L249) · [Message](../src/game/yard.js#L219)

I saw **“Three in a row with no help!”** twice in circumstances that did not fit the words.

- In the landscape visit, a wrong attempt on sum 3 left the clean count at two. The next correct sum triggered promotion. Only the last sum had been clean since the mistake.
- In a separate portrait visit I pressed Hint once on **every** sum. The game gave me a clue on 93 − 21, 31 + 38 and 87 − 22. All three counted as clean.

The tests intentionally preserve credit through a little help. The decision and the message describe a stricter rule. My preference is to keep low-pressure exploration and say **“Harder sums come next.”** If a literal uninterrupted streak is essential, agree that rule first. Test both sequences above alongside three genuinely unaided sums. A refused move and Undo should remain safe ways to experiment.

### 4. Undo clears the number but keeps its approval

[Goods Yard · Yanlış cevap](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L101) · [Answer state](../src/yard.js#L200-L213) · [Undo](../src/game/yard.js#L192-L196) · [End of a move](../src/game/yard.js#L171-L175)

**390 × 844.** On 85 − 62 I entered **23** before moving anything. The game accepted it and asked me to make the yard show it. I moved two crates to the train, pressed Undo and saw an empty answer box. I submitted **24**. The game said the train still needed six pallets and two crates. I loaded them. The answer box filled itself with **23**, the game said yes and awarded ten miles.

The player had genuinely found 23 earlier. The inconsistency is that the display forgets the accepted answer while the rules keep it, even after a different submission. Keep an accepted early answer visible if it still counts. If a player replaces it and submits a wrong number, require confirmation of the corrected number. **Retest** both paths, including an early correct answer left untouched. No path should pay twice.

### 5. The visit counter survives replacing the save

[Goods Yard · Ziyaret and Mil](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L98-L100) · [Players and copies](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L82) · [Resume](../src/game/yard.js#L26-L30) · [Put a copy back](../src/game/copies.js#L70-L77)

I ran this with a fictional starting balance of 80 miles. I explicitly chose to use the older file. Replacing those miles was intentional.

| Action in the same browser tab | Saved miles | What I saw |
| --- | ---: | --- |
| Finish 83 − 52, return to the map and save a copy | 90 | One clean sum on level 0 |
| Finish 63 + 13, 94 − 53 and 46 + 37 | 120 | Four sums completed, now level 1 |
| Use the file instead of the current save | 90 | Level 0 and its one clean sum returned correctly |
| Open the yard and finish 98 − 76 | 100 | The fifth dot and “That was 5 sums and 50 miles.” |

Only two sums survived in that balance. The game retained a count from the discarded visit. Across the uninterrupted tab session I did play five sums. The confusing part is that three of them belong to the save I chose to replace. In a second run with two players, replacing Engine after two sums also reopened on the third dot even though the file held one sum. Bell retained its own 140 miles and daily position. The comparison screen correctly warned about replacement.

**Retest.** Clear the in-memory visit when a replacement is applied to its owner. Start a fresh visit, preserve the level and miles from the file, and leave a different player's visit alone. Merely visiting the map or cancelling a restore should keep the original sum. Include a restore during an unfinished sum.

### 6. A parent can miss a whole visit

[Goods Yard · Bilerek yok](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L102) · [Weekly summary](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L73) · [Report heading](../src/game/grown-ups.js#L15-L16) · [Last played](../src/save.js#L179-L184)

I gave Engine a starting balance but no practice history. After its only activity, a Goods Yard sum worth ten miles, Grown-ups said **“Nothing to show yet”** and invited me to play for a day or two. Later the copy comparison showed **“Last played: Not known”** on both sides despite the different balances. This is a wording gap under decision 20. The yard deliberately earns no station or topic credit.

**Smallest change.** Explain the scope in the empty state, for example **“Goods Yard earns miles. Play Today’s train or Practice to see topics here.”** Label the date “Last recorded practice” if it only tracks those answers. Keep the yard outside the mastery calculation. Test a yard-only player, a player with practice history and a completely new player.

## What I would test with a child

The [open questions about Goods Yard](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L107) concern copying, readability and visit length. The following are proposed observations. No child took part in this review.

| Question | Smallest experiment | What to watch |
| --- | --- | --- |
| Does the written total teach regrouping? | Keep the first worked example. On the next exchange pause before filling the total. Ask “How many pallets will there be?” Offer the usual hint and keep all ten miles. | Can the player predict five pallets in 19 + 31 and explain why zero crates remain? The next day ask for 28 + 32 on paper. |
| Does the train make the next move obvious? | In 605 − 517 ask where the missing crates will come from. Let the player choose the first move before offering help. | Can they explain why opening a wagon changes the number of pallets but preserves the value? |
| Is the smallest layout readable? | On a real small phone ask the player to point to the four tens, the boxed ten ones and then the small carry. Keep the colour and dashed outline. | Can they read the two columns separately before exchanging? I could operate the controls at 320 × 568. The tiny T and O headings gave less help than the full words above the piles. |
| Is five the right length? | Offer a natural exit after sum three and again after sum five. Keep the map available throughout. | Does the player choose another exchange, another five or a different game? Ask why. Count moves as well as sums. |

For enjoyment I would try a single optional delivery after the fifth sum. Let the player tap the loaded train to send it to a station, with an immediate route back to the map. First find out whether the exchange itself already makes them want another go. I would keep timers, penalties and extra currencies out of this trial.

## Checks against the two earlier reviews

| Response row | What I checked in the live game | Result and limits |
| --- | --- | --- |
| [Second review 1, old window](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L19) and [first review 2, daily train](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L40) | Answered the first daily question incorrectly, left at question two, changed sound in another window and reopened the first. | The saved daily record and waiting question matched. Two different players also kept separate daily and yard progress. The same-player yard case is finding 2. |
| [Second review 2, overlay](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L20) and [first review 5, keypad](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L43) | Used browser pointer input for Goods Yard, Fast games, Practice and Show me at 568 × 320. Played five yard sums at 320 × 568. | No badge intercepted the tested controls. The short landscape layout swaps the train for the keypad when writing. |
| [Second review 3, Show me](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L21) and [first review 1, tips](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L39) | Missed one question in each of the twelve Year 3 and 4 stations. Checked the tip, picture description, worked example and all three steps. Selected Carry on, then Next question. | All twelve stayed in the same kind of task, kept one mistake and continued to question two. In a separate addition, 4/6 + 1/6 kept the denominator 6. Show me taught 2/7 + 3/7. |
| [Second review 4, successful days](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L22) | Created fictional first attempts for 7 × 8 with the site's memory functions. Day one had one wrong answer. Day two had nine quick correct answers. Day three added one quick correct answer. | After day two the weekly report showed 9/10 and recommended more practice. The topic said Getting there. After day three it showed 10/11, Newly going well and Going well. This isolates the day rule. |
| [Second review 5, descriptions](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L23) and [first review 4, mine clocks](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L42) | Inspected the three clock faces on the rocks and their SVG descriptions. Opened the lesson after a wrong clock answer. | Three distinct faces with separate hand positions. The descriptions distinguished the clocks. A real screen reader remains untested. |
| [Goods Yard availability](https://github.com/burakata/number-line-railway/blob/cab6d37fe0fd5564b89e94c51c14355f1f2d248b/docs/inceleme-yanitlari.md?plain=1#L97) | Switched through all six years on the live map. | Only Years 2, 3 and 4 offered the yard. The map preserved the current sum on an ordinary round trip. |

### The twelve Practice samples

Each arrow links the question I missed to the worked example the game offered. The numbers are a sample of the question generator. They are useful for checking whether the method carries over.

| Year 3 | Year 4 |
| --- | --- |
| 3 × 6 → 8 × 7 | 12 × 9 → 9 × 7 |
| 12 ÷ 4 → 32 ÷ 8 | 11 × 8 → 12 × 6 |
| 10 + □ = 100 → 40 + □ = 100 | 45 ÷ 9 → 56 ÷ 7 |
| 578 − 6 → 268 − 5 | Round 187 to the nearest ten → round 347 |
| Read 12:15 → read 4:35 | Find −5 on the number line → find −4 |
| 1/10 of 20 → 1/5 of 30 | Write 2/10 as a decimal → write 6/10 |

## Evidence and limits

- **Version.** The project's live check matched the deployed game files against the checkout. Only notes changed between the tagged game and [the review base](https://github.com/burakata/number-line-railway/tree/cab6d37). The check excludes Netlify's own HTML lines as usual.
- **Live 3D.** I reviewed the capture sequences at 1280 × 800, 390 × 844 and 568 × 320. Each included the map, a right answer, a mistake, a return to daily question three and a Goods Yard sum with hints. The three journeys passed with no captured page error or outside request.
- **Additional live play.** I used isolated Chromium contexts, the site's debug view and the flat scene for repeatable checks. I used fictional saves to reach higher levels, set a starting balance, test multiple windows and simulate several days. Inputs included browser mouse clicks and keyboard events. The standard helper also submits some non-yard answers through the page's buttons. I ran the journeys sequentially.
- **Local checks.** All 125 unit tests and 94 browser tests passed. I ran unit test files one at a time, then ran the browser suite with its concurrency set to one in memory (11 min 47 s). I also ran the three live screen sizes one at a time. No test, timeout or assertion was changed on disk. The passing suite includes tests that deliberately count repeated help requests and preserve progress after a small mistake. Those choices are precisely what findings 1 and 3 ask us to reconsider.
- **Limits.** No physical phone, tablet, real touch input, Safari, Firefox, assistive technology, audio assessment or child study. Reading labels cannot establish accessibility. A completed visit cannot establish learning or tell us how long children want to play.
