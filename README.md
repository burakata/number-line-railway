# Number Line

A maths game for children in Years 1 to 6 in England, set on a railway that has gone to sleep. Every right answer helps to wake it up.

**[Play it in your browser](https://number-line-railway.netlify.app)**. It is free. There are no adverts and nothing to sign up for.

![The front page: a blue steam train waits at a station under the words Number Line](docs/images/front.jpg)

## How it works

Each school year is a line with six stations, and each station is a topic. Finish a topic in a game, or get 8 out of 10 when you practise it, and the lights of its station come on.

![The map of the Year 3 line. Two of its six stations are lit and the train stands at the third](docs/images/map.jpg)

| Year | Stations |
| --- | --- |
| 1 | Count the dots, Number bonds to 10, Add up to 10, Take away from 10, Number line to 20, Add and take to 20 |
| 2 | Number bonds to 20, 2, 5 and 10 times tables, Add up to 100, Take away to 100, Count the coins, Halves and quarters |
| 3 | 3, 4 and 8 times tables, Divide by 3, 4 and 8, Make 100, Three-digit numbers, Tell the time, Fractions |
| 4 | 6, 7 and 9 times tables, 11 and 12 times tables, Division facts, Rounding, Below zero, Tenths and hundredths |
| 5 | Times 10, 100 and 1,000, Squares and cubes, Primes and factors, Bigger multiplying, Percentages, Adding decimals |
| 6 | Order of operations, Negative numbers, Percentages of amounts, Fractions and decimals, Find n, Ratio and mean |

## Ways to play

**With no clock**

- **Today's train.** 24 questions a day. It brings back the ones that were missed on other days, after 1, 2, 4, 8 and then 16 days.
- **Practice.** 10 questions on the topics you choose.
- **Gem mine.** Choose a stone, then answer its question. There are 12 kinds to find. It can also be played against the clock.
- **Goods Yard.** Column addition and subtraction for Years 2, 3 and 4, with crates, pallets and wagons.

**Against the clock**

- **Clear the line.** Blast 20 blocks off the track before three lamps go out.
- **Express.** Go as far as you can in 60 seconds.
- **Rival race.** Be the first to 15 against three computer trains.
- **Last train.** Right answers add time and wrong ones take it away.
- **Tables check.** 25 times tables, 6 seconds each.

### The gem mine

A bigger rock has a harder question and a rarer stone. A mistake cracks the rock and takes nothing away. A little later the same question comes back, and the cracks glow. Put it right and the stone comes out shining.

![Three rocks in a cave. Two have dark cracks, and the one in the middle glows because an old question is back](docs/images/gem-mine.jpg)

### The Goods Yard

The sum stands in the yard as things to move: a crate is one, a pallet is ten and a wagon is a hundred. Ten crates have to become a pallet before the column fits, just as on paper. The written sum beside it follows every move, and the child writes the answer.

![46 + 39 in the yard. 15 crates stand in the ones, which is too many for one digit](docs/images/goods-yard.jpg)

## When an answer is wrong

A mistake is where the learning is, so the game stops there. In the games with no clock it shows the right answer and a tip. For the topics of Years 3 and 4 the explanation uses the numbers of that very question, nearly always with a picture, and **Show me** works through an example.

![3 × 11 was answered with 34. The game shows 33, ten rows of 3 and one more, and a Show me button](docs/images/mistake.jpg)

## For parents and teachers

- **Up to four children on one computer.** Each one chooses a picture instead of a name and has their own progress.
- **The Grown-ups page** shows what is going well, what needs practice and what happened this week.
- **Progress stays in the browser.** The game has no accounts and sends no answers or progress anywhere. The other side of this is that clearing the browser's data deletes it.
- **Keep a copy.** The players page can save the progress as a file and put it back, on another computer too.
- **Sound and motion.** Sound can be turned off, and the game moves less when the computer is set to reduce motion.

## Play it without the internet

1. Choose **Code**, then **Download ZIP** at the top of this page, and unpack the file.
2. Open `index.html` with a double click.

There is nothing to install. Progress there is separate from progress on the website.

The website is updated now and then, so it can be a few changes behind this page.

## For developers

The game is plain HTML, CSS and JavaScript, with [Three.js](https://threejs.org) for the 3D scene. It runs straight from the files, with no framework and no server.

You need [Node.js](https://nodejs.org) for the tools. The checks on GitHub use version 24. Run `npm install` once for the browser tests and the 3D build. The browser tests use the Chrome or Edge already on your computer.

| Command | What it does |
| --- | --- |
| `npm start` | Serves the game at http://localhost:4180. Opening `index.html` works too |
| `npm test` | Checks the rules and the maths. Every topic is sampled, and its answers are worked out a second time |
| `npm run test:browser` | Plays the real game in a browser. For one part: `node tests/browser/game.test.js mine` |
| `npm run verify` | Plays a first visit at three screen sizes and leaves pictures in `.verify/` to look at |
| `npm run build` | Builds the 3D scene again after a change in `src/scene3d/` |
| `npm run site` | Copies only the files the game needs into `site/` |

| Folder | What is in it |
| --- | --- |
| `src/` | The rules, such as questions, memory, stones and the yard, and the styles |
| `src/game/` | The pages of the game, in small scripts that `index.html` loads in order |
| `src/scene3d/` | The train, the landscape and the mine |
| `tests/` | Tests of the rules, and in `tests/browser/` tests that play the game |
| `docs/` | How the project works, what was decided and what was reviewed. Some of it is in Turkish |

Add `?debug` to the address to look inside a running game, and `?flat` for the simple 2D scene.

Every change is a pull request. The tests, a code scan and a check of the packages run on it, and all of them must be green before it is merged. [Engineering](docs/engineering.md) has the details, and [current state](docs/current-state.md) says what works today and what is not online yet.

## What has not been tried

The game is tested in Chrome and Edge on a computer, at phone and tablet sizes too. It has not been tried on a real phone or tablet, in Safari or Firefox, or with a real screen reader. No school has used it yet.

If something looks wrong, please [open an issue](https://github.com/burakata/number-line-railway/issues). Do not write a child's name or other personal details there, because issues are public.

## Credits

- Fonts: Hammersmith One, Cabin and Lato, under the [SIL Open Font License](src/fonts/)
- 3D: [Three.js](https://threejs.org), MIT licence
- Voices: made on a computer with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), Apache 2.0. They are not recordings of people

The code itself has no licence yet.
