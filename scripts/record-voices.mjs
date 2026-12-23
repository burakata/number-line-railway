/* Records every story line as an MP3 in src/voices. Only needed when the words
   in src/story.js change. Nothing here ships with the game.
   Tools live outside the project because they are large (about 600 MB with the model):
     npm install --prefix <folder> kokoro-js@1.2.1 @breezystack/lamejs
     node scripts/record-voices.mjs <folder> [only these people, with commas]
   Voice model: Kokoro-82M (Apache 2.0), British voices, runs on this computer. */
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const [folder, only] = process.argv.slice(2);
if (!folder) throw new Error('Give the folder that holds the tools');
const own = createRequire(import.meta.url), Story = own('../src/story.js'), Voice = own('../src/voice.js');
const tools = createRequire(path.resolve(folder, 'package.json'));
const load = (name) => import(pathToFileURL(tools.resolve(name)).href);
const { KokoroTTS } = await load('kokoro-js');
const { Mp3Encoder } = await import(pathToFileURL(path.resolve(folder, 'node_modules/@breezystack/lamejs/dist/lamejs.js')).href);

/* Who sounds like what: a mix of Kokoro voices, then pitch and pace (1 = as recorded).
   Emma is kept mostly for Wren, who speaks more than anyone. */
const F = { emma: 'bf_emma', alice: 'bf_alice', isabella: 'bf_isabella', lily: 'bf_lily' };
const M = { george: 'bm_george', fable: 'bm_fable', lewis: 'bm_lewis', daniel: 'bm_daniel' };
const V = { ...F, ...M };
const CAST = {
  Wren: ['emma', 1.02, 0.95],
  'Mr Bramble': ['daniel+fable', 0.95, 0.92], Nell: ['isabella', 1.02, 0.97], 'Old Tom': ['fable+lewis', 0.93, 0.88],
  Priya: ['emma+lily', 1.03, 0.97], Sam: ['fable+daniel', 1.05, 1], 'Mrs Adeyemi': ['isabella+alice', 0.94, 0.92],
  'Captain Joss': ['lewis+george', 0.92, 0.95], Mei: ['lily+isabella', 1.06, 1], Idris: ['fable+lewis', 0.97, 0.92],
  Rosa: ['alice+emma', 0.97, 0.96], 'Mr Shah': ['fable+george', 1, 0.93], Bea: ['isabella+emma', 1.05, 1],
  Hattie: ['lily+emma', 1.05, 0.93], Finn: ['fable', 1, 0.93], 'Dr Osei': ['george+fable', 0.95, 0.9],
  Wilf: ['daniel+lewis', 0.95, 0.88], Amina: ['isabella+lily', 1, 0.92], 'Gran Morrow': ['alice+isabella', 0.9, 0.84],
  Dev: ['fable+daniel', 0.98, 0.95], 'Mrs Pike': ['emma+alice', 0.94, 0.97], Leon: ['daniel+george', 1.04, 0.97],
  Olive: ['isabella+emma', 1, 0.97], Stefan: ['fable+lewis', 1.04, 0.95], 'Miss Quill': ['alice+isabella', 1, 0.9],
  Kit: ['emma+isabella', 1.06, 1], Bronwen: ['lily+alice', 0.94, 0.94], Arlo: ['george+lewis', 1.02, 0.92],
  'Dr Farah': ['isabella+alice', 1.01, 0.9], 'Mountain Meg': ['emma+alice', 0.92, 0.95], Elio: ['fable+george', 1.03, 0.93],
  'Inspector Bell': ['daniel+george', 0.95, 0.88], Zadie: ['lily+isabella', 1.02, 1], Marcus: ['lewis+fable', 0.98, 0.95],
  Ines: ['isabella+lily', 1.03, 0.95], 'Professor Oduya': ['fable+george', 0.96, 0.9], 'The Mayor': ['fable+daniel', 0.95, 0.9],
};

const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp16', device: 'cpu' });
tts._validate_voice = (v) => v.at(0); // allows the mixed voices written below
const bank = path.resolve(folder, 'node_modules/kokoro-js/voices');

// Mixing two voices (two parts to one) gives a third that sounds like neither.
function mix(names) {
  const ids = names.split('+').map((n) => V[n]);
  if (ids.length === 1) return ids[0];
  const [a, b] = ids.map((id) => { const f = fs.readFileSync(path.join(bank, `${id}.bin`)); return new Float32Array(f.buffer.slice(f.byteOffset, f.byteOffset + f.length)); });
  const id = `bx_${names.replace('+', '_')}`;
  fs.writeFileSync(path.join(bank, `${id}.bin`), Buffer.from(a.map((x, i) => x * 0.65 + b[i] * 0.35).buffer));
  return id;
}

// Raises or lowers the pitch by playing faster or slower; the pace is corrected when speaking.
function bend(x, by) {
  const out = new Float32Array(Math.floor(x.length / by));
  for (let i = 0; i < out.length; i++) { const p = i * by, k = Math.floor(p), t = p - k; out[i] = x[k] * (1 - t) + (x[k + 1] ?? 0) * t; }
  return out;
}

// Cuts silent ends, then brings every person to the same loudness.
function tidy(x, rate) {
  let a = 0, b = x.length - 1;
  while (a < b && Math.abs(x[a]) < 0.004) a++;
  while (b > a && Math.abs(x[b]) < 0.01) b--;
  const y = x.slice(Math.max(0, a - rate * 0.12), Math.min(x.length, b + rate * 0.15));
  let sum = 0, n = 0, peak = 0;
  for (const s of y) { peak = Math.max(peak, Math.abs(s)); if (Math.abs(s) > 0.02) { sum += s * s; n++; } }
  const gain = Math.min(0.12 / Math.sqrt(sum / n), 0.95 / peak);
  return y.map((s) => s * gain);
}

function mp3(x, rate) {
  const pcm = Int16Array.from(x, (s) => Math.round(s * 32767)), enc = new Mp3Encoder(1, rate, 56), parts = [];
  for (let i = 0; i < pcm.length; i += 1152) parts.push(Buffer.from(enc.encodeBuffer(pcm.subarray(i, i + 1152))));
  parts.push(Buffer.from(enc.flush()));
  return Buffer.concat(parts);
}

const out = path.join(here, '../src/voices');
fs.mkdirSync(out, { recursive: true });
for (const [who, , words] of Story.spoken()) {
  if (only && !only.split(',').includes(who)) continue;
  if (!CAST[who]) throw new Error(`No voice chosen for ${who}`);
  const [names, pitch, pace] = CAST[who];
  const voice = mix(names);
  let audio, rate, tries = 0;
  // This size of the model sometimes returns nothing but NaN. A 1% change of pace gets past it.
  do {
    if (tries > 6) throw new Error(`No sound for ${who}: ${words}`);
    ({ audio, sampling_rate: rate } = await tts.generate(words, { voice, speed: (pace / pitch) * (1 + tries++ * 0.01) }));
  } while (audio.some(Number.isNaN));
  const sound = tidy(bend(audio, pitch), rate);
  const file = Voice.fileFor(who, words);
  fs.writeFileSync(path.join(out, file), mp3(sound, rate));
  console.log(file.padEnd(32), `${(sound.length / rate).toFixed(1)}s${tries > 1 ? `  (try ${tries})` : ''}`);
}
