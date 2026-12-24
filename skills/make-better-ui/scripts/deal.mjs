// Deals starting constraints for three design directions.
// Models asked for "three different ideas" return to the same few. Chance does not.
// node deal.mjs [--for page|app|dashboard] [--tone quiet|bold] [--hands 3] [--seed text]
import { createHash, randomBytes } from 'node:crypto';
import { parseArgs, run, SetupError } from './browser.mjs';
import { FONTS } from './fonts.mjs';

// What gets the largest area, the most work and the highest quality.
const CARRIERS = {
  both: [
    'The mechanism, running. The product does its job on screen, with data people can touch or change.',
    'One sentence, set very large. It is the answer to the question people came with.',
    'A drawing made from the data: not a chart from a library, but a shape only this data would have.',
    'One colour that means one thing. It appears wherever that thing is true and nowhere else.',
    'A scale people can read: distance, depth, weight, temperature or closeness to a limit. It may run down, around or inwards.',
    'One kind of unit, repeated many times. Each unit is one real thing, and the crowd makes the picture.',
    'A shape that is missing something. The gap is what the product fills.',
    'A path that people follow with their eyes, from the first step to the last, through the whole page.',
    'Two things that touch, overlap or fit into each other. Where they meet is the point.',
    'A change of state. The whole surface looks different before and after, open and closed, safe and late.',
  ],
  page: [
    'Type as the image. Letters large enough to be cropped, stacked or interlocked, and no other picture.',
    'One object, drawn or modelled in code with real care, large enough to leave the frame.',
    'A comparison. Two sides of the page show with and without, before and after, or theirs and yours.',
    'Real material from the product: its actual output, message, label, receipt, code or screen, at full size.',
  ],
  app: [
    'Density. Everything on one surface, ordered so well that nobody needs to open a second screen.',
    'Position. Where something sits on the screen tells you its status before you read it.',
    'Row weight. Items that need attention are physically bigger. The rest shrink to a line.',
    'The next action. One thing to do now is unmistakable, and the rest of the screen supports it.',
  ],
};

// The main element of a dashboard. Each one shows the whole system, not a sample of it.
const DASHBOARD_CARRIERS = [
  'Every item as one mark on a common scale. Normal ones crowd together, and the odd ones stand apart.',
  'The path. Items sit at the step they have reached, so a jam is visible as a jam.',
  'What is against what should be. The band of the expected is drawn first, and only the gap gets colour.',
  'One dense table that is also the chart: every row has its own small drawing, on one shared scale.',
  'Where the total comes from. Start, gains, losses and end in one connected drawing.',
  'A plan of the real place or structure, with the live state in it.',
  'A grid of time by thing, one cell each, where patterns show up as texture.',
  'A situation report: two or three sentences with live figures in them, each one pointing to its evidence below.',
  'A queue in order of urgency. The top item is open in full, the rest are single lines.',
  'Small multiples: the same small chart for every item, same scale, sorted by what needs attention.',
];

// How the ground works. None of these is "off-white with an accent".
const GROUNDS = {
  both: [
    'Pure white and one ink. A single saturated colour is allowed on one kind of thing.',
    'A mid-tone: clearly coloured, neither near-white nor near-black, with dark text on it.',
    'Two grounds that meet at a hard edge, each side with its own meaning.',
    'A light ground in the dealt hue, strong enough that people could name the colour from across the room.',
    'The ground changes with state, time or section, and the change carries information.',
    'Two inks only, plus their overlap. No greys: lighter text is made with size and weight.',
  ],
  page: [
    'One saturated colour fills the entire first screen. The rest of the page is calm.',
    'Bands of flat colour, each section its own, from a palette that has only four members.',
    'Dark, because this is used or experienced in the dark. If it is not, take the mid-tone instead.',
  ],
  app: [
    'Neutral grey with visible steps, so panels separate by tone and need no borders.',
    'Dark, because the room it is used in is dark or the content is bright. If not, take visible grey steps instead.',
  ],
};

// Quiet designs: neutral grounds, and the character comes from precision. See references/quiet.md.
const QUIET_GROUNDS = [
  'Pure white. Structure comes from one-pixel lines in transparent ink, and from nothing else.',
  'White panels on a light neutral grey (chroma 0), so that layers separate by tone and need no lines.',
  'True black with one source of light. Greys are steps of that light.',
  'Dark neutral, around L 0.16 with chroma 0, not blue. Raised things are lighter.',
  'Neutral mid-grey, around L 0.92, with white for the one thing being worked on.',
];

// Quiet designs tend to come out grey and cold. Each hand gets one place for warmth or weight.
const PRESENCE = [
  'The main element stands on its own deep ground, close to black in the dealt hue. Everything else is light.',
  'A title sentence at 32 to 44px with a lot of room around it. All other type stays between 13 and 15px.',
  'The dealt hue as a family: a pale tint for the selected area, the full tone for data, a very deep one for text.',
  'The things themselves in small: pictures, swatches or drawn silhouettes in the rows and marks.',
  'One drawing with far more care than it needs: fine lines, exact joins, large enough to look at for its own sake.',
];

// Left alone, models leave cream only to settle on pale blue. So the hue is dealt as well.
const HUES = [[5, 'rose'], [28, 'brick red'], [48, 'orange'], [68, 'ochre'], [92, 'yellow'], [118, 'lime'], [145, 'leaf green'],
  [170, 'sea green'], [200, 'turquoise'], [255, 'blue'], [290, 'violet'], [318, 'plum'], [345, 'pink']];

const LAYOUTS = {
  page: [
    'Poster. One element takes at least 60% of the first screen, and everything else is small and near an edge.',
    'Full-width diagram. The first screen is one drawing from edge to edge, with text sitting inside it.',
    'Split at a seam that is not in the middle (about 38/62), where the two halves do different work.',
    'Index. The page opens with a large list or table of real content that people can act on at once.',
    'Off-axis. The main text starts at column 5 of 12. The left columns hold small facts, or nothing.',
    'Stack of full-bleed bands, each with a different internal layout. No two in a row share a structure.',
    'One narrow column with things that break out of it to full width at a few chosen moments.',
    'Large grid with cells of very different sizes, separated by lines instead of gaps and cards.',
  ],
  app: [
    'One continuous surface from edge to edge, divided by lines or tone. No cards.',
    'Lanes along an axis. Time or status runs in one direction, and every item sits at its true position.',
    'Master and detail. A dense list on one side, one item in full on the other, no page changes.',
    'Answer first. The top 40% is one statement with its evidence. The working lists come below.',
    'A table that is the interface: rows expand, cells are controls, the header holds the totals.',
    'A fixed summary edge (left or bottom) that never scrolls, next to a long working area.',
    'Uneven split, about 5 to 2, where the narrow side holds only what to do next.',
  ],
};

LAYOUTS.dashboard = [
  'The familiar frame, done well: narrow navigation, one long panel of figures divided by hairlines, a wide column for the main chart and history, a narrow one for health and what comes next. For products with several sections.',
  'Main element across the full width, about half the height. Below it three areas of clearly different widths.',
  'Main element on the left, about 8 of 12 columns, over the full height. A narrow column on the right holds what needs action.',
  'A slim row of figures at the top, one line high. Everything else is one large table that contains its own drawings.',
  'Two rows of unequal height, shared column edges, hairlines that run through. No panels.',
  'A narrow fixed column on the left holds all figures as a list. The rest belongs to the main element and one list.',
  'Main element in the middle, inputs on its left, consequences on its right, so it reads as cause and effect.',
];

const VOICES = {
  wide: 'wide and engineered: used wide and heavy, few words per line',
  condensed: 'condensed and loud: very large, tight leading, saves width for long words',
  plain: 'plain grotesque: character comes from size, weight and spacing, not from the letterforms',
  round: 'round and soft: friendly without being childish when set large and tight',
  humanist: 'humanist sans: open, warm, readable at small sizes',
  slab: 'slab serif: sturdy, direct, good with numbers',
  bookish: 'sturdy text serif: used for reading, at text sizes, not as an elegant headline',
  sharp: 'high-contrast display: only above 48px, never for text',
  odd: 'peculiar: strong flavour, only when the idea asks for exactly this',
};
// Habits this skill produced itself in testing. Two of them are taken away at random each time,
// so that they never become a house style and never become a fixed list to write around either.
const OFF_THE_TABLE = [
  'a horizontal time axis or timeline',
  'one enormous number as the main element',
  'diagonal hatching',
  'thin rules that divide the screen into panels',
  'heavy black sans-serif for the main statement',
  'a flat saturated ground on the first screen',
  'a huge statement at the top left',
  'a horizontal bar that fills up',
];

// Quiet and dashboard work needs text faces that stay clear at 13px.
const FOR_QUIET = ['plain', 'humanist'];
const FOR_APP = ['wide', 'condensed', 'plain', 'humanist', 'slab', 'round'];

function random(seed) {
  let state = createHash('sha256').update(seed).digest();
  let at = 0;
  return () => {
    if (at + 4 > state.length) { state = createHash('sha256').update(state).digest(); at = 0; }
    const value = state.readUInt32BE(at) / 2 ** 32;
    at += 4;
    return value;
  };
}

run(() => {
  const options = parseArgs(process.argv.slice(2), { for: 'value', tone: 'value', hands: 'value', seed: 'value' });
  const kind = options.for ?? 'page';
  if (!['page', 'app', 'dashboard'].includes(kind)) throw new SetupError('--for must be page, app or dashboard.');
  const tone = options.tone ?? (kind === 'dashboard' ? 'quiet' : 'bold');
  if (!['quiet', 'bold'].includes(tone)) throw new SetupError('--tone must be quiet or bold.');
  const quiet = tone === 'quiet', dashboard = kind === 'dashboard';
  const hands = Number(options.hands ?? 3);
  if (!Number.isInteger(hands) || hands < 1 || hands > 6) throw new SetupError('--hands must be a whole number from 1 to 6.');
  const seed = options.seed ?? randomBytes(4).toString('hex');
  const next = random(`${kind}:${tone}:${seed}`);
  const shuffled = (list) => { const copy = [...list]; for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; };

  const carriers = shuffled(dashboard ? DASHBOARD_CARRIERS : [...CARRIERS.both, ...CARRIERS[kind]]);
  const grounds = shuffled(quiet ? QUIET_GROUNDS : [...GROUNDS.both, ...GROUNDS[dashboard ? 'app' : kind]]);
  const hues = shuffled(HUES);
  const presence = shuffled(PRESENCE);
  const layouts = shuffled(LAYOUTS[kind]);
  const voices = quiet ? shuffled(FOR_QUIET).concat(shuffled(FOR_QUIET), shuffled(FOR_QUIET)) : shuffled(kind === 'page' ? Object.keys(VOICES) : FOR_APP);

  console.log(`Three questions stay yours: what is the mechanism, what is the one job, which direction wins.\nTone ${tone}. Seed ${seed} (repeat with --seed ${seed})`);
  console.log(`\nOFF THE TABLE this time, in all three directions:\n  - ${shuffled(OFF_THE_TABLE).slice(0, 2).join('\n  - ')}`);
  for (let i = 0; i < hands; i++) {
    const fonts = shuffled(FONTS[voices[i]]).slice(0, 3);
    console.log(`\nHAND ${'ABCDEF'[i]}`);
    console.log(`  Carried by  ${carriers[i]}`);
    console.log(`  Ground      ${grounds[i]}`);
    console.log(`  Hue         around ${hues[i][0]} in OKLCH (${hues[i][1]}), ${quiet ? dashboard ? 'for the data and the one accent, from pale to deep. The ground stays neutral' : 'for the one accent only, on less than 3% of the screen. The ground stays neutral' : 'for the ground, or for the main colour if the ground is white or grey'}`);
    if (quiet) console.log(`  Presence    ${presence[i % presence.length]}`);
    console.log(`  Layout      ${layouts[i]}`);
    console.log(`  Type voice  ${VOICES[voices[i]]}`);
    for (const font of fonts) console.log(`              ${font.split(':')[0].replaceAll('+', ' ').padEnd(28)} family=${font}`);
  }
  console.log(`\nLoad fonts with https://fonts.googleapis.com/css2?family=...&family=...&display=swap, copying the family values exactly.
If the one job truly cannot be done without something that is off the table, use it, and write the reason in DESIGN.md.
Take one hand whole as a starting point for each direction. Trading parts between hands leads back to the safe middle.
Check the text font in the real language of the page, and pick a quiet partner if the dealt voice is only for display.`);
});
