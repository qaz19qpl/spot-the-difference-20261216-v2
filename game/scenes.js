// scenes.js — eight hand-placed pictures. Each builder returns the items of the
// original picture plus the differences: a target item and how the changed
// picture alters it (recolour, remove, move, resize, flip) or an added item.
// Coordinates live in an 800x600 picture; items draw back to front.

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const it = (k, x, y, s, c, c2, extra) => ({ k, x, y, s, c, c2, ...(extra || {}) });

function scatter(rand, n, make) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(make(rand, i));
  return out;
}
const stars = (rand, n, ymax = 300) =>
  scatter(rand, n, (r) => it(r() > 0.82 ? 'sparkle' : 'star', 24 + r() * 752, 22 + r() * ymax, 7 + r() * 9, r() > 0.3 ? '#fff3c4' : '#cdd8ff'));
const grassRow = (rand, n, y, color) =>
  scatter(rand, n, (r) => it('grass', 26 + r() * 748, y + r() * 46, 13 + r() * 10, color));
const waveRow = (rand, n, y, color) =>
  scatter(rand, n, (r, i) => it('wave', 60 + i * (680 / Math.max(1, n - 1)) + r() * 26, y + r() * 20, 30 + r() * 16, color));

function harborDawn() {
  const r = rng(101);
  const sun = it('sun', 150, 128, 62, '#ffb84d', '#ffe9a8');
  const cloudA = it('cloud', 392, 92, 52, '#fff1dd');
  const cloudB = it('cloud', 640, 66, 40, '#ffe3c2');
  const birdA = it('bird', 300, 168, 26, '#5a4a7a');
  const birdB = it('bird', 520, 138, 20, '#5a4a7a');
  const light = it('lighthouse', 688, 330, 118, '#fdf6ec', '#d64550');
  const boatA = it('boat', 268, 452, 74, '#b5524a', '#ffffff');
  const boatB = it('boat', 512, 486, 56, '#2e7d8c', '#ffe9a8', { f: true });
  const houseA = it('house', 92, 392, 62, '#f7dcc0', '#b5524a');
  const houseB = it('house', 196, 408, 48, '#cfe3d8', '#5a7d8c');
  const flag = it('flag', 392, 372, 44, '#ff6b8a', '#ffffff');
  const anchor = it('anchor', 612, 522, 34, '#8a6a3b');
  const lantern = it('lantern', 356, 300, 30, '#ffb84d');
  const items = [
    sun, cloudA, cloudB, it('cloud', 96, 232, 34, '#ffd9b8'), birdA, birdB,
    it('bird', 452, 196, 16, '#7a6a9a'), it('mountain', 470, 352, 150, '#8a7bb8', '#f7e8ff'),
    light, houseA, houseB, it('tree', 300, 404, 46, '#4c9a6c'), it('pine', 352, 398, 40, '#35755a'),
    flag, lantern, it('lantern', 428, 316, 24, '#ff8fab'),
    ...waveRow(r, 6, 520, '#7fc8d8'), ...waveRow(r, 5, 562, '#5aa8c4'),
    boatA, boatB, anchor,
    it('rock', 664, 470, 52, '#7d84a0'), it('rock', 96, 512, 40, '#8d94b0'),
    it('shell', 168, 556, 24, '#ffc2d1', '#e07a9a'), it('crab', 452, 556, 26, '#e4572e'),
  ];
  return {
    items,
    diffs: [
      { target: boatA, change: { c2: '#ffd166' }, label: 'the big sail turned gold' },
      { target: birdB, change: { remove: true }, label: 'a bird flew away' },
      { target: light, change: { c2: '#2e7d8c' }, label: 'the lighthouse stripes changed colour' },
      { target: flag, change: { c: '#5fe3b3' }, label: 'the harbour flag is green now' },
      { target: lantern, change: { dy: 52 }, label: 'a lantern slipped down its string' },
      { target: anchor, change: { remove: true }, label: 'the anchor is gone' },
    ],
  };
}

function bakeryWindow() {
  const r = rng(202);
  const awning = it('awning', 400, 118, 330, '#d64550', '#fff3e0');
  const sign = it('sign', 400, 238, 74, '#6b4226', '#ffd166');
  const cake = it('cake', 400, 452, 78, '#f7a8b8', '#ffffff');
  const jarA = it('jar', 168, 448, 52, '#e88ca0', '#d64550');
  const jarB = it('jar', 258, 458, 44, '#f2c14e', '#b5524a');
  const jarC = it('jar', 548, 458, 44, '#8fd0c5', '#2e7d8c');
  const jarD = it('jar', 640, 448, 52, '#c3a6e8', '#6a4a9a');
  const cat = it('cat', 668, 512, 42, '#f2a65a', '#ffb3c2');
  const clock = it('clock', 116, 262, 44, '#8a5a2b', '#d64550');
  const lampA = it('lamp', 96, 470, 62, '#ffd166');
  const gift = it('gift', 116, 540, 40, '#5a7dd6', '#ffd166');
  const appleA = it('apple', 318, 528, 30, '#d64550');
  const appleB = it('apple', 486, 528, 30, '#7bc950');
  const items = [
    awning, sign, clock,
    it('lantern', 238, 300, 30, '#ffb84d'), it('lantern', 562, 300, 30, '#ff8fab'),
    it('sparkle', 310, 250, 14, '#ffe9a8'), it('sparkle', 500, 228, 11, '#ffe9a8'),
    jarA, jarB, jarC, jarD, cake,
    it('crate', 400, 548, 66, '#b07a45', '#00000030'),
    appleA, appleB, it('apple', 402, 540, 26, '#f2c14e'),
    lampA, gift, cat,
    it('flower', 716, 420, 30, '#ff8fab', '#ffd166'), it('flower', 66, 372, 26, '#c3a6e8', '#fff3c4'),
    ...scatter(r, 7, (q) => it('sparkle', 60 + q() * 680, 180 + q() * 150, 6 + q() * 6, '#ffe9a8')),
  ];
  return {
    items,
    diffs: [
      { target: jarB, change: { c: '#8fd0c5' }, label: 'a jam jar changed flavour' },
      { target: cat, change: { f: true }, label: 'the cat turned around' },
      { target: clock, change: { remove: true }, label: 'the clock came off the wall' },
      { target: appleB, change: { c: '#d64550' }, label: 'the green apple ripened red' },
      { target: gift, change: { c: '#d64550' }, label: 'the gift box is red now' },
      { add: it('butterfly', 604, 352, 30, '#7ab8e8', '#ffffff'), label: 'a butterfly drifted in' },
    ],
  };
}

function forestCamp() {
  const r = rng(303);
  const moon = it('moon', 668, 104, 54, '#ffeec2');
  const tent = it('tent', 300, 442, 118, '#e07a3f', '#3d2c1e');
  const fire = it('campfire', 512, 492, 62, '#ff8a3d');
  const mushA = it('mushroom', 128, 520, 40, '#d64550');
  const mushB = it('mushroom', 196, 544, 28, '#e88ca0');
  const pineA = it('pine', 84, 356, 118, '#2c6e52');
  const pineB = it('pine', 716, 366, 104, '#35755a');
  const owl = it('cat', 716, 252, 34, '#8a6a4a', '#f2d8b8');
  const lantern = it('lantern', 442, 384, 30, '#ffd166');
  const gift = it('gift', 622, 536, 38, '#2e7d8c', '#ffd166');
  const items = [
    ...stars(r, 34, 260), moon,
    it('mountain', 250, 330, 170, '#3d4a7a', '#dfe8ff'),
    pineA, it('pine', 168, 392, 84, '#2c6e52'), pineB, it('pine', 632, 404, 72, '#2c6e52'),
    it('tree', 520, 380, 66, '#3e8a5f'), owl,
    tent, fire, lantern,
    it('rock', 404, 540, 44, '#6d7590'), it('rock', 584, 442, 34, '#7d84a0'),
    mushA, mushB, it('mushroom', 688, 540, 30, '#f2a65a'),
    gift, it('flower', 96, 566, 24, '#c3a6e8', '#fff3c4'), it('flower', 742, 478, 24, '#ff8fab', '#ffd166'),
    ...grassRow(r, 12, 520, '#3e8a5f'),
    it('butterfly', 452, 268, 26, '#ffb84d', '#ffffff'),
  ];
  return {
    items,
    diffs: [
      { target: tent, change: { c: '#2e7d8c' }, label: 'the tent changed colour' },
      { target: mushB, change: { remove: true }, label: 'a mushroom was picked' },
      { target: owl, change: { dy: 58 }, label: 'the owl hopped to a lower branch' },
      { target: lantern, change: { c: '#ff8fab' }, label: 'the camp lantern glows pink' },
      { target: gift, change: { remove: true }, label: 'the parcel by the fire is gone' },
      { target: moon, change: { s: 40 }, label: 'the moon shrank a little' },
      { add: it('star', 180, 96, 22, '#fff3c4'), label: 'a bright new star appeared' },
    ],
  };
}

function rooftopGarden() {
  const r = rng(404);
  const sun = it('sun', 110, 104, 52, '#ffb84d', '#ffe9a8');
  const kite = it('kite', 560, 150, 52, '#ff6b8a', '#ffd166');
  const balloon = it('balloon', 700, 210, 44, '#7ab8e8', '#ffffff66');
  const cat = it('cat', 250, 496, 44, '#5a5a72', '#ffb3c2');
  const bench = it('bench', 470, 500, 74, '#b07a45');
  const lamp = it('lamp', 648, 452, 66, '#ffd166');
  const flowerA = it('flower', 120, 500, 36, '#ff8fab', '#ffd166');
  const flowerB = it('flower', 180, 522, 30, '#c3a6e8', '#fff3c4');
  const tree = it('tree', 356, 430, 78, '#4c9a6c');
  const items = [
    sun, it('cloud', 330, 88, 46, '#ffffff'), it('cloud', 660, 70, 36, '#eef4ff'),
    it('bird', 452, 150, 22, '#5a4a7a'), it('bird', 240, 180, 17, '#7a6a9a'),
    it('building', 120, 330, 92, '#8a7bb8'), it('building', 268, 356, 76, '#6a7db8'),
    it('building', 560, 342, 84, '#9a86c4'), it('building', 700, 366, 66, '#7a8fc4'),
    kite, balloon,
    it('fence', 400, 520, 330, '#e8dcc8'),
    tree, it('bush', 96, 540, 54, '#3e8a5f'), it('bush', 730, 542, 50, '#35755a'),
    flowerA, flowerB, it('flower', 588, 528, 30, '#ffb84d', '#d64550'),
    bench, cat, lamp,
    it('butterfly', 300, 330, 26, '#ff8fab', '#ffffff'),
    ...grassRow(r, 10, 536, '#4c9a6c'),
  ];
  return {
    items,
    diffs: [
      { target: kite, change: { c: '#5fe3b3' }, label: 'the kite turned mint green' },
      { target: balloon, change: { remove: true }, label: 'the balloon floated away' },
      { target: cat, change: { dx: 84 }, label: 'the cat wandered along the fence' },
      { target: flowerA, change: { c: '#7ab8e8' }, label: 'a flower bloomed blue' },
      { target: lamp, change: { remove: true }, label: 'the garden lamp is missing' },
      { target: tree, change: { s: 60 }, label: 'the little tree got pruned' },
      { add: it('bird', 620, 300, 20, '#5a4a7a'), label: 'another bird joined the sky' },
    ],
  };
}

function nightTrain() {
  const r = rng(505);
  const moon = it('moon', 116, 100, 48, '#ffeec2');
  const train = it('train', 400, 448, 128, '#b5524a', '#ffd166');
  const sign = it('sign', 668, 330, 62, '#37415c', '#ffd166');
  const clock = it('clock', 668, 196, 42, '#5a4632', '#d64550');
  const lampA = it('lamp', 96, 430, 70, '#ffd166');
  const lampB = it('lamp', 726, 438, 62, '#ffd166');
  const bench = it('bench', 150, 530, 66, '#7a4a2b');
  const cat = it('cat', 618, 528, 38, '#f2a65a', '#ffb3c2');
  const gift = it('gift', 268, 540, 36, '#6a4a9a', '#ffd166');
  const items = [
    ...stars(r, 30, 240), moon,
    it('mountain', 300, 336, 190, '#33406e', '#dfe8ff'), it('mountain', 640, 352, 140, '#3d4a7a', '#dfe8ff'),
    it('pine', 60, 380, 84, '#24503e'), it('pine', 752, 392, 76, '#2c6e52'),
    sign, clock, train, lampA, lampB, bench, cat, gift,
    it('crate', 500, 546, 48, '#8a6a45', '#00000030'),
    it('lantern', 400, 300, 28, '#ffb84d'), it('lantern', 486, 316, 22, '#ff8fab'),
    ...grassRow(r, 8, 548, '#2c6e52'),
  ];
  return {
    items,
    diffs: [
      { target: train, change: { c: '#2e7d8c' }, label: 'the train was repainted teal' },
      { target: clock, change: { remove: true }, label: 'the station clock vanished' },
      { target: cat, change: { f: true }, label: 'the platform cat turned around' },
      { target: gift, change: { dy: -44 }, label: 'a parcel was stacked higher' },
      { target: lampB, change: { remove: true }, label: 'a platform lamp went out' },
      { target: sign, change: { c2: '#5fe3b3' }, label: 'the station sign glows green' },
      { add: it('sparkle', 560, 110, 20, '#ffe9a8'), label: 'a shooting star sparkles' },
    ],
  };
}

function coralReef() {
  const r = rng(606);
  const fishA = it('fish', 220, 220, 62, '#ff8a3d', '#ffb84d');
  const fishB = it('fish', 520, 170, 48, '#ff6b8a', '#ff8fab', { f: true });
  const fishC = it('fish', 620, 330, 56, '#ffd166', '#f2a65a', { f: true });
  const fishD = it('fish', 330, 380, 42, '#5fe3b3', '#2fbf8f');
  const coralA = it('coral', 120, 478, 78, '#ff6b8a');
  const coralB = it('coral', 680, 486, 68, '#c3a6e8');
  const crab = it('crab', 452, 528, 40, '#e4572e');
  const shell = it('shell', 250, 536, 36, '#ffc2d1', '#e07a9a');
  const starfish = it('star', 574, 540, 34, '#ffb84d');
  const items = [
    ...scatter(r, 16, (q) => it('bubble', 40 + q() * 720, 60 + q() * 380, 10 + q() * 18, '#bfeaff')),
    fishA, fishB, fishC, fishD,
    it('fish', 120, 340, 36, '#7ab8e8', '#a8d4f5'), it('fish', 700, 120, 34, '#8fd0c5', '#5fe3b3', { f: true }),
    coralA, coralB, it('coral', 400, 500, 52, '#ff8fab'),
    it('seaweed', 200, 486, 66, '#2fbf8f'), it('seaweed', 590, 492, 58, '#3e9e5f'),
    it('rock', 320, 540, 56, '#5a6a8a'), it('rock', 740, 548, 44, '#6d7a9a'),
    crab, shell, starfish,
    it('shell', 96, 556, 26, '#ffe3c2', '#e8a87a'),
  ];
  return {
    items,
    diffs: [
      { target: fishA, change: { c: '#7ab8e8' }, label: 'the orange fish turned blue' },
      { target: fishB, change: { remove: true }, label: 'a pink fish swam off' },
      { target: coralB, change: { c: '#ff8a3d' }, label: 'the purple coral turned orange' },
      { target: crab, change: { dx: -92 }, label: 'the crab scuttled sideways' },
      { target: shell, change: { remove: true }, label: 'a shell was collected' },
      { target: starfish, change: { c: '#ff6b8a' }, label: 'the starfish blushed pink' },
      { add: it('bubble', 430, 250, 34, '#bfeaff'), label: 'a big bubble rose up' },
    ],
  };
}

function marketMorning() {
  const r = rng(707);
  const awnA = it('awning', 196, 170, 170, '#2e7d8c', '#fff3e0');
  const awnB = it('awning', 604, 170, 170, '#e07a3f', '#fff3e0');
  const sign = it('sign', 400, 120, 58, '#6b4226', '#ffd166');
  const crateA = it('crate', 140, 470, 72, '#b07a45', '#00000030');
  const crateB = it('crate', 660, 470, 72, '#a06838', '#00000030');
  const pumpkin = it('pumpkin', 400, 500, 62, '#f07f2e');
  const umbrella = it('umbrella', 400, 330, 74, '#ff6b8a', '#ffffff55');
  const cat = it('cat', 512, 534, 40, '#8a8aa2', '#ffb3c2');
  const lanternA = it('lantern', 300, 262, 30, '#ffb84d');
  const lanternB = it('lantern', 500, 262, 30, '#ff8fab');
  const items = [
    it('sun', 716, 84, 44, '#ffb84d', '#ffe9a8'), it('cloud', 130, 76, 42, '#ffffff'),
    it('bird', 330, 70, 20, '#5a4a7a'),
    awnA, awnB, sign, umbrella, lanternA, lanternB,
    crateA, crateB,
    it('apple', 104, 392, 34, '#d64550'), it('apple', 168, 386, 34, '#7bc950'), it('apple', 140, 348, 32, '#f2c14e'),
    it('jar', 624, 392, 44, '#e88ca0', '#d64550'), it('jar', 696, 392, 44, '#8fd0c5', '#2e7d8c'),
    pumpkin, it('pumpkin', 300, 532, 40, '#e86a1e'), it('pumpkin', 716, 540, 36, '#f59a3d'),
    cat, it('flower', 84, 546, 28, '#ff8fab', '#ffd166'), it('flower', 238, 556, 26, '#c3a6e8', '#fff3c4'),
    it('gift', 580, 548, 34, '#d64550', '#ffd166'),
    ...scatter(r, 6, (q) => it('sparkle', 80 + q() * 640, 210 + q() * 90, 6 + q() * 6, '#ffe9a8')),
  ];
  return {
    items,
    diffs: [
      { target: awnB, change: { c: '#d64550' }, label: 'a market awning turned red' },
      { target: pumpkin, change: { s: 44 }, label: 'the big pumpkin shrank' },
      { target: umbrella, change: { c: '#5fe3b3' }, label: 'the parasol turned mint' },
      { target: cat, change: { remove: true }, label: 'the market cat slipped away' },
      { target: lanternA, change: { dy: 46 }, label: 'a lantern hangs lower now' },
      { target: sign, change: { remove: true }, label: 'the market sign came down' },
      { add: it('butterfly', 196, 300, 28, '#ffb84d', '#ffffff'), label: 'a butterfly visits the stalls' },
    ],
  };
}

function snowyVillage() {
  const r = rng(808);
  const moon = it('moon', 690, 96, 50, '#ffeec2');
  const houseA = it('house', 150, 420, 84, '#f7dcc0', '#b5524a');
  const houseB = it('house', 400, 438, 70, '#cfe3d8', '#5a7d8c');
  const houseC = it('house', 640, 420, 84, '#f2d8e8', '#8a5a9a');
  const snowman = it('snowman', 272, 478, 62, '#ffffff', '#d64550');
  const pineA = it('pine', 60, 400, 96, '#2c6e52');
  const pineB = it('pine', 744, 404, 88, '#35755a');
  const lamp = it('lamp', 520, 452, 66, '#ffd166');
  const gift = it('gift', 340, 548, 38, '#d64550', '#ffd166');
  const lantern = it('lantern', 400, 300, 32, '#ffb84d');
  const items = [
    ...stars(r, 26, 230), moon,
    ...scatter(r, 26, (q) => it('bubble', 30 + q() * 740, 40 + q() * 420, 5 + q() * 7, '#ffffff')),
    it('mountain', 400, 340, 200, '#4a5a8c', '#ffffff'),
    pineA, pineB, houseA, houseB, houseC, snowman, lamp, gift, lantern,
    it('fence', 150, 548, 130, '#d9c8a8'), it('fence', 650, 548, 130, '#d9c8a8'),
    it('cat', 560, 540, 36, '#f2a65a', '#ffb3c2'),
    it('tree', 486, 420, 58, '#3e8a5f'),
    it('rock', 96, 552, 38, '#aab4cc'),
  ];
  return {
    items,
    diffs: [
      { target: snowman, change: { c2: '#2e7d8c' }, label: 'the snowman got a teal scarf' },
      { target: houseB, change: { c2: '#d64550' }, label: 'the middle roof turned red' },
      { target: gift, change: { remove: true }, label: 'a present was delivered' },
      { target: lantern, change: { c: '#ff8fab' }, label: 'the village lantern glows pink' },
      { target: lamp, change: { remove: true }, label: 'the street lamp went dark' },
      { target: moon, change: { dx: -70 }, label: 'the moon drifted across the sky' },
      { target: pineB, change: { s: 64 }, label: 'a pine lost its top' },
      { add: it('star', 150, 110, 24, '#fff3c4'), label: 'a bright star over the village' },
    ],
  };
}

export const SCENES = [
  { name: 'Harbor Dawn', sub: 'Boats, gulls and a striped lighthouse', sky: ['#ffd9a8', '#ff9e7d'], ground: '#3e7fa8', groundY: 452, par: 75, build: harborDawn },
  { name: 'Bakery Window', sub: 'Jam jars, a cake and one smug cat', sky: ['#5a3a6e', '#3a2450'], ground: '#4a2c42', groundY: 500, par: 80, build: bakeryWindow },
  { name: 'Forest Camp', sub: 'A tent, a fire and things that glow', sky: ['#1d2a5e', '#101736'], ground: '#1e4034', groundY: 470, par: 95, build: forestCamp },
  { name: 'Rooftop Garden', sub: 'Kites and flowers above the city', sky: ['#a8dcf5', '#e8f6ff'], ground: '#7ab86a', groundY: 492, par: 95, build: rooftopGarden },
  { name: 'Night Train', sub: 'The last train under a paper moon', sky: ['#232a5e', '#141a3d'], ground: '#2c3550', groundY: 500, par: 100, build: nightTrain },
  { name: 'Coral Reef', sub: 'Fish, coral and rising bubbles', sky: ['#2a7ab8', '#144a7d'], ground: '#e8d8a8', groundY: 520, par: 100, build: coralReef },
  { name: 'Market Morning', sub: 'Awnings, pumpkins and jam', sky: ['#ffe3b3', '#ffc98a'], ground: '#c98a5a', groundY: 500, par: 105, build: marketMorning },
  { name: 'Snowy Village', sub: 'Eight changes in the falling snow', sky: ['#2c3a6e', '#1a2450'], ground: '#eef2fb', groundY: 492, par: 120, build: snowyVillage },
];

// Build the two pictures for a scene: original items, changed items, and the
// clickable difference spots (centre + radius) shared by both panels.
export function buildScene(index) {
  const scene = SCENES[index];
  const { items, diffs } = scene.build();
  const changed = items.map((item) => ({ ...item }));
  const removed = new Set();
  const spots = diffs.map((diff) => {
    if (diff.add) {
      changed.push({ ...diff.add });
      return { x: diff.add.x, y: diff.add.y, r: Math.max(40, diff.add.s * 1.15), label: diff.label };
    }
    const at = items.indexOf(diff.target);
    const spot = {
      x: diff.target.x + (diff.change.dx || 0),
      y: diff.target.y + (diff.change.dy || 0),
      ox: diff.target.x,
      oy: diff.target.y,
      r: Math.max(40, diff.target.s * 1.15),
      label: diff.label,
    };
    if (diff.change.remove) removed.add(at);
    else Object.assign(changed[at], diff.change, { x: spot.x, y: spot.y });
    return spot;
  });
  return { scene, original: items, changed: changed.filter((_, i) => !removed.has(i)), spots };
}
