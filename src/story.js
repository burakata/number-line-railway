/* The story: the railway closed years ago, and right answers bring it back.
   One place and one person for each station, in the same order as questions.js.
   Lines are short on purpose: most readers are seven to nine. */
(function (root) {
  'use strict';

  // What Today's train carries. One load a day, in turn.
  const LOADS = ['a crate of oranges', 'four new kites', 'a very quiet piano', 'the library books', 'a box of odd socks', 'tins of red paint', 'a birthday cake', 'garden gnomes', 'warm blankets', 'a new school bell', 'seed potatoes', 'a grandfather clock', 'jars of honey', 'three bicycles'];

  const LINES = ['Meadow Line', 'Coast Line', 'Forest Line', 'Town Line', 'Mountain Line', 'City Line'];

  // place, person, job, what they say when their station opens
  const STOPS = [
    ['Dotley Halt', 'Mr Bramble', 'farmer', 'My sheep can go to market again. I counted them twice!'],
    ['Tenbridge', 'Nell', 'baker', 'Flour at last! Warm buns for everyone, ten on a tray.'],
    ['Addlesham', 'Old Tom', 'beekeeper', 'Bees, honey and a train. What a good day.'],
    ['Little Lessing', 'Priya', 'vet', 'Now I can reach every farm. The goats say thank you.'],
    ['Hopwell', 'Sam', 'postie', 'I walked with these letters for years. My feet love you!'],
    ['Twentyacre', 'Mrs Adeyemi', 'teacher', 'The whole class came to wave. Can you hear them?'],

    ['Pairs Bay', 'Captain Joss', 'ferry captain', 'My ferry has been waiting for your train. All aboard!'],
    ['Fivesands', 'Mei', 'ice cream maker', 'Look at that queue! I need more cones.'],
    ['Sumner Cove', 'Idris', 'lighthouse keeper', 'You lit the station, so I lit the lamp. We match.'],
    ['Ebb End', 'Rosa', 'fisher', 'Fresh fish in town by lunch. That used to take two days.'],
    ['Pennyquay', 'Mr Shah', 'shopkeeper', 'I kept one old ticket in my till. It still works!'],
    ['Halfmoon Sands', 'Bea', 'painter', 'I painted this station in grey for years. Pass me the red!'],

    ['Owlbury', 'Hattie', 'owl watcher', 'The owls came out to look at the lights. Eight of them!'],
    ['Sharing Oak', 'Finn', 'woodcutter', 'That tree is older than the railway. It leaned in to see.'],
    ['Hundred Elms', 'Dr Osei', 'doctor', 'I can reach the far cottages tonight. That matters a lot.'],
    ['Fernditch', 'Wilf', 'track walker', 'I kept these rails clear, just in case. I knew it.'],
    ['Clockhouse Wood', 'Amina', 'clock mender', 'The station clock stopped with the last train. Listen: tick!'],
    ['Splitpine', 'Gran Morrow', 'storyteller', 'I rode the last train out. Now I have a better ending.'],

    ['Millbrook', 'Dev', 'miller', 'The wheel is turning and the wagons are full.'],
    ['Dozen Green', 'Mrs Pike', 'market trader', 'Twelve stalls today. Yesterday there was only me.'],
    ['Quarter Cross', 'Leon', 'bus driver', 'My bus meets your train now. No more waiting in the rain.'],
    ['Nearly', 'Olive', 'signwriter', 'People used to say we were nearly on the map. Now we are!'],
    ['Coldharbour', 'Stefan', 'ice skater', 'Below zero and lovely. The rink opens tonight.'],
    ['Tenthorpe', 'Miss Quill', 'librarian', 'Nine boxes of new books came on your train. Whisper it: hooray!'],

    ['High Tenfold', 'Kit', 'mountain guide', 'Climbers on the platform before sunrise. I missed this.'],
    ['Squarestone', 'Bronwen', 'stone mason', 'I cut every block in this station. Doesn’t it shine?'],
    ['Prime Pass', 'Arlo', 'snow plough driver', 'I cleared the pass. You brought the reason.'],
    ['Multon Heights', 'Dr Farah', 'star watcher', 'I turned off my lamp to see the stars. Yours can stay on.'],
    ['Hundredth Ridge', 'Mountain Meg', 'rescuer', 'Help is one hour away now, not one day.'],
    ['Pointe Hollow', 'Elio', 'cheesemaker', 'My cheese has waited long enough. Some would say too long.'],

    ['Ordergate', 'Inspector Bell', 'station inspector', 'Everything in the right order. I am very nearly smiling.'],
    ['Lowlevel', 'Zadie', 'tunnel engineer', 'Down here we forgot what daylight looks like. This will do!'],
    ['Century Street', 'Marcus', 'chef', 'The night kitchen is open. Follow the smell of garlic.'],
    ['Evenside', 'Ines', 'musician', 'I play better with a train for a drum.'],
    ['Enn Cross', 'Professor Oduya', 'inventor', 'I had one thing left to find, and it was you.'],
    ['Kingsgate', 'The Mayor', 'mayor', 'Every line in the land meets here. You brought them home.'],
  ].map(([place, who, job, line]) => ({ place, who, job, line }));

  // People with a deeper voice when the story is read aloud
  const DEEP = new Set(['Mr Bramble', 'Old Tom', 'Sam', 'Captain Joss', 'Idris', 'Mr Shah', 'Finn', 'Dr Osei', 'Wilf', 'Dev', 'Leon', 'Stefan', 'Arlo', 'Elio', 'Inspector Bell', 'Marcus', 'Professor Oduya', 'The Mayor']);

  const intro = [
    ['Wren', 'signaller', 'Hello, driver! I’m Wren. I look after the signals.'],
    ['Wren', 'signaller', 'Years ago the trains stopped. One by one, the stations went dark.'],
    ['Wren', 'signaller', 'But this railway runs on right answers. Let’s wake it up, starting right here.'],
  ];
  const lineOpen = (year) => ['Wren', 'signaller', `That was the last one. The whole ${LINES[year]} is open! Look at all those lights.`];
  const allOpen = ['Wren', 'signaller', 'Every line. Every station. You woke up the whole railway, driver.'];

  // Everything anyone says. Each line has a recording: see scripts/record-voices.mjs.
  const spoken = () => [...intro, ...LINES.map((_, y) => lineOpen(y)), allOpen, ...STOPS.map((s) => [s.who, s.job, s.line])];

  const api = { LINES, STOPS, DEEP, intro, lineOpen, allOpen, spoken, LOADS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Story = api;
})(typeof window !== 'undefined' ? window : globalThis);
