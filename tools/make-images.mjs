/* Generates one picture per card with Gemini, ONCE, and saves it in images/ideas/. Visitors then load plain files.
   Usage, in the repository folder (Node.js 20+, a Gemini API key with billing on):
     npm install --no-save @google/genai sharp
     GEMINI_API_KEY=your-key node tools/make-images.mjs 3      <- try 3 cards first
     GEMINI_API_KEY=your-key node tools/make-images.mjs        <- all cards that have no picture yet
   Do not like one? Delete its file and run again. Never put the key into a file in this repository. */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
const MODEL = 'gemini-3.1-flash-lite-image';
const STYLE = 'Flat, bold editorial illustration, simple geometric shapes, a little witty, no text, no letters, no logos. ' +
  'Limited palette: lavender #b5aae6, violet #6d5bd0, yellow #f2d98c, pink #e48fc4, pale green #c9ecc0, cream #f6f1e9, near-black #201d19. ' +
  'One clear central subject. It should inspire ideas, not illustrate a finished solution. Theme: an idea that must ';
const DIR = 'images/ideas/', LIST = 'js/idea-images.js';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const src = readFileSync('js/idea-cards.js', 'utf8');
const cards = [...src.matchAll(/^\s*\[\["([^"]+)",/gm)].map(m => m[1]);
const has = s => ['.webp', '.svg', '.jpg', '.png'].some(e => existsSync(DIR + s + e));
const writeList = () => writeFileSync(LIST, '/* Pictures for the cards. Written by tools/make-images.mjs; a file is named after the English card text. */\nwindow.IDEA_IMAGES = ' +
  JSON.stringify(readdirSync(DIR).filter(f => /\.(webp|svg|jpe?g|png)$/.test(f)).sort(), null, 2) + ';\n');
if (process.argv[2] === 'list') { writeList(); process.exit(); }   // only refresh the list, e.g. after adding your own pictures
if (!process.env.GEMINI_API_KEY) { console.error('GEMINI_API_KEY is missing'); process.exit(1); }
const { GoogleGenAI } = await import('@google/genai');
const sharp = (await import('sharp')).default;
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
for (const text of cards.filter(c => !has(slug(c))).slice(0, Number(process.argv[2]) || undefined)) {
  try {
    const r = await ai.interactions.create({ model: MODEL, input: STYLE + text + '.', response_format: { type: 'image', aspect_ratio: '1:1', image_size: '1K' } });
    await sharp(Buffer.from(r.output_image.data, 'base64')).resize(1000, 1000).webp({ quality: 80 }).toFile(DIR + slug(text) + '.webp');
    console.log('ok  ', text);
  } catch (e) { console.error('FAIL', text, '-', e.message); }
}
writeList();
