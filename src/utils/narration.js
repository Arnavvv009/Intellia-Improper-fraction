import { say, ask, cheer, emphasize, think, celebrate, instruct } from './audio.js';

export function wonderNarration() {
  return [
    ask("At the party, 7 pizza slices are left — but each pizza is cut into only 4 slices. That's more slices than one whole pizza can hold! How can we write '7 slices out of 4 per pizza' as one single fraction?")
  ];
}

export function storySlideNarration(slideIndex) {
  const texts = [
    "At the party, 7 pizza slices are left over — but each pizza is only cut into 4 slices. Frac says every improper fraction starts with counting carefully: how many parts do we have, and how many parts make one whole?",
    "Every fraction has a numerator (the top number) and a denominator (the bottom number). The numerator counts how many parts we have — 7 slices. The denominator tells us how many parts make one whole — 4 slices per pizza.",
    "To convert 7/4 into a mixed number, divide: 7 ÷ 4 = 1 remainder 3. That means 1 whole pizza, with 3/4 of another pizza left over. So 7/4 = 1¾!",
    "To go back the other way, multiply the whole number by the denominator, then add the numerator: (1×4)+3 = 7, so 1¾ = 7/4. When comparing improper fractions with the same denominator, just compare the numerators — 8/5 is bigger than 6/5 because 8 is bigger than 6!"
  ];
  return [say(texts[slideIndex] || "")];
}

export function simulateStationNarration(stationIndex) {
  const texts = [
    "Welcome to the Fraction Anatomy Spinner! Drag to rotate, choose a dataset, and toggle highlights to explore each part of the improper fraction.",
    "In the Fraction Value Reader, let's read the numbers. Tap the segments to explore, then use the number pad to fill in the grid.",
    "Let's match the descriptions on the left with the correct fraction part names on the right.",
    "Welcome to the Conversion Sandbox. Tell me which features each fraction has, then click watch it to see why!"
  ];
  return [instruct(texts[stationIndex] || "")];
}

export function praiseNarration() {
  const phrases = ["Excellent!", "Well done!", "Brilliant!", "You got it!", "Super smart!", "Great reading!"];
  const random = phrases[Math.floor(Math.random() * phrases.length)];
  return [celebrate(random)];
}

export function reflectPromptNarration(promptText) {
  return [say("Time to reflect."), ask(promptText)];
}
