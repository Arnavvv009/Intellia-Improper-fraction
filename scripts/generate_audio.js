import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import dotenv from 'dotenv';
import slugify from 'slugify';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { questionBank } from '../src/data/questionBank.js';
import { DATASETS } from '../src/data/fractionData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: '.env.local' });

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const voiceSettings = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

// ---- Static UI narration (Wonder / Story / Simulate / Play / Reflect chrome) ----
const uiPhrases = [
  // Wonder Phase
  { text: "At the party, 7 pizza slices are left — but each pizza is cut into only 4 slices. That's more slices than one whole pizza can hold! How can we write '7 slices out of 4 per pizza' as one single fraction?", style: 'question' },
  { text: "It's an Improper Fraction — 7 over 4! The numerator is bigger than the denominator, which means there's more than one whole. Let's explore how to build one in the story.", style: 'celebration' },

  // Story Phase Slides (paragraph text only, matches on-screen body copy)
  { text: "At the party, 7 pizza slices are left over — but each pizza is only cut into 4 slices. Frac says every improper fraction starts with counting carefully: how many parts do we have, and how many parts make one whole?", style: 'statement' },
  { text: "Every fraction has a numerator (the top number) and a denominator (the bottom number). The numerator counts how many parts we have — 7 slices. The denominator tells us how many parts make one whole — 4 slices per pizza.", style: 'statement' },
  { text: "To convert 7/4 into a mixed number, divide: 7 ÷ 4 = 1 remainder 3. That means 1 whole pizza, with 3/4 of another pizza left over. So 7/4 = 1¾!", style: 'statement' },
  { text: "To go back the other way, multiply the whole number by the denominator, then add the numerator: (1×4)+3 = 7, so 1¾ = 7/4. When comparing improper fractions with the same denominator, just compare the numerators — 8/5 is bigger than 6/5 because 8 is bigger than 6!", style: 'statement' },

  // Simulate Phase Stations
  { text: "Welcome to the Fraction Anatomy Spinner! Drag to rotate, choose a dataset, and toggle highlights to explore each part of the improper fraction.", style: 'instruction' },
  { text: "In the Fraction Value Reader, let's read the numbers. Tap the segments to explore, then use the number pad to fill in the grid.", style: 'instruction' },
  { text: "Let's match the descriptions on the left with the correct fraction part names on the right.", style: 'instruction' },
  { text: "Welcome to the Conversion Sandbox. Tell me which features each fraction has, then click watch it to see why!", style: 'instruction' },

  // Play Phase praises / feedback
  { text: "Excellent!", style: 'celebration' },
  { text: "Well done!", style: 'celebration' },
  { text: "Brilliant!", style: 'celebration' },
  { text: "You got it!", style: 'celebration' },
  { text: "Super smart!", style: 'celebration' },
  { text: "Great reading!", style: 'celebration' },
  { text: "Oh no! You have run out of hearts. Let's retry this world.", style: 'statement' },

  // Reflect Phase
  { text: "Amazing work! Let's reflect on everything you've learned about improper fractions.", style: 'celebration' },
];

// ---- Dataset titles spoken when switching datasets in Simulate Phase ----
const datasetTitlePhrases = Object.values(DATASETS).map(d => ({ text: d.title, style: 'statement' }));

// ---- Question Bank narration: question text + both hints (paragraph/question content only) ----
const questionPhrases = questionBank.flatMap(q => ([
  { text: q.questionText, style: 'question' },
  { text: q.hint1, style: 'thinking' },
  { text: q.hint2, style: 'thinking' },
]));

const phrases = [...uiPhrases, ...datasetTitlePhrases, ...questionPhrases];

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
const AUDIO_DIR = join(__dirname, '..', 'public', 'assets', 'audio');
const AUDIO_MAP_PATH = join(__dirname, '..', 'src', 'utils', 'audioMap.js');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function generateAudio() {
  if (!API_KEY) {
    console.error('Error: VITE_ELEVENLABS_API_KEY not found in .env.local');
    process.exit(1);
  }

  if (!existsSync(AUDIO_DIR)) {
    await mkdir(AUDIO_DIR, { recursive: true });
  }

  const audioMap = {};

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const settings = voiceSettings[style] || voiceSettings.statement;
    const slug = slugify(text.toLowerCase(), { replacement: '_', lower: true, strict: true });
    const filename = `${slug}_${i}.mp3`;
    const filePath = join(AUDIO_DIR, filename);

    try {
      console.log(`Generating ${i + 1}/${phrases.length}: "${text}" (${style})...`);

      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': API_KEY
          },
          body: JSON.stringify({
              text,
              model_id: MODEL_ID,
              voice_settings: settings
            })
        }
      );

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const buffer = await response.arrayBuffer();
      await writeFile(filePath, Buffer.from(buffer));
      audioMap[text] = `/assets/audio/${filename}`;
      console.log(`Saved to ${filePath}`);

      await sleep(500);
    } catch (err) {
      console.error(`Error generating "${text}":`, err);
    }
  }

  const audioMapContent = `export const audioMap = ${JSON.stringify(audioMap, null, 2)};`;
  await writeFile(AUDIO_MAP_PATH, audioMapContent);
  console.log('audioMap.js generated successfully!');
  console.log('Done!');
}

generateAudio().catch(console.error);
