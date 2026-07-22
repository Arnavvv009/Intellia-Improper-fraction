// Core "anatomy" of an improper fraction — parallel structure to graphData.js
// Each of the 4 structural parts is explored across Wonder / Story / Simulate / Play

export const FRACTION_PARTS = {
  numerator: {
    id: 'numerator',
    name: 'Numerator',
    emoji: '🔝',
    color: '#4A90D9',
    shortDesc: 'The top number — how many equal parts we actually have',
    countLabel: 'Numerator',
    realWorldExamples: ['slices of pizza eaten', 'minutes counted on a clock', 'steps climbed on a staircase'],
    funFact: 'In an improper fraction, the numerator is EQUAL TO or BIGGER than the denominator!',
    propertyDescription: 'counts every filled part, even ones that spill over into extra wholes',
  },
  denominator: {
    id: 'denominator',
    name: 'Denominator',
    emoji: '🔻',
    color: '#FF8A50',
    shortDesc: 'The bottom number — how many equal parts make ONE whole',
    countLabel: 'Denominator',
    realWorldExamples: ['4 quarters make a dollar', '60 minutes make an hour', '4 slices make a whole mini pizza'],
    funFact: 'The denominator sets the size of every equal part — the bigger it is, the smaller each piece!',
    propertyDescription: 'stays the same size for every single whole in the picture',
  },
  wholeNumber: {
    id: 'wholeNumber',
    name: 'Whole Number Part',
    emoji: '🟢',
    color: '#34D399',
    shortDesc: 'How many COMPLETE wholes are hiding inside the improper fraction',
    countLabel: 'Whole Number',
    realWorldExamples: ['full pizzas before the leftover slices', 'full dollars before the loose coins', 'full laps before the last few steps'],
    funFact: 'Every time you fill up "denominator" parts, that\'s ONE more whole number!',
    propertyDescription: 'is the number of full groups of "denominator" parts you can make',
  },
  remainder: {
    id: 'remainder',
    name: 'Remainder (Fraction Part)',
    emoji: '🟡',
    color: '#FFBE1A',
    shortDesc: 'The leftover parts that don\'t make one more full whole',
    countLabel: 'Remainder',
    realWorldExamples: ['the last few pizza slices', 'loose coins after the dollars', 'extra steps after the full laps'],
    funFact: 'The remainder becomes the new numerator of the fraction part in your mixed number!',
    propertyDescription: 'is always smaller than the denominator — that\'s how you know it\'s truly "leftover"',
  },
};

export const PART_COMPARISON = [
  { part: 'Numerator', role: 'Counts every filled part, including extra wholes', mustBe: '≥ Denominator (improper)' },
  { part: 'Denominator', role: 'Sets the size of one equal part', mustBe: 'Same for every whole' },
  { part: 'Whole Number Part', role: 'Counts complete groups of "denominator" parts', mustBe: 'A whole number, no fractions' },
  { part: 'Remainder', role: 'Leftover parts after the whole numbers', mustBe: 'Always < Denominator' },
];

// Sample dataset used throughout the module (story, wonder reveal, simulate stations)
export const SAMPLE_DATASET = {
  id: 'pizza',
  title: 'Pizza Slices Shared at the Party',
  context: 'Pizza',
  unitSingular: 'slice',
  unitPlural: 'slices',
  numerator: 7,
  denominator: 4,
  wholeNumber: 1,
  remainderNum: 3,
  color: '#FFBE1A',
};

// 4 mini datasets used in Simulate stations A & B, parallel to graphData.js's DATASETS
// Each also carries 3 boolean traits used by the Conversion Sandbox (Station D)
export const DATASETS = {
  pizza: {
    ...SAMPLE_DATASET,
    isGreaterThanTwoWholes: false,
    hasEvenDenominator: true,
    remainderIsMoreThanHalf: true,
  },
  chocolate: {
    id: 'chocolate',
    title: 'Chocolate Bar Halves at the Bake Sale',
    context: 'Chocolate Bar',
    unitSingular: 'half',
    unitPlural: 'halves',
    numerator: 9,
    denominator: 2,
    wholeNumber: 4,
    remainderNum: 1,
    color: '#A78BFA',
    isGreaterThanTwoWholes: true,
    hasEvenDenominator: true,
    remainderIsMoreThanHalf: false,
  },
  ribbon: {
    id: 'ribbon',
    title: 'Ribbon Thirds for Gift Wrapping',
    context: 'Ribbon',
    unitSingular: 'third-metre',
    unitPlural: 'third-metres',
    numerator: 11,
    denominator: 3,
    wholeNumber: 3,
    remainderNum: 2,
    color: '#34D399',
    isGreaterThanTwoWholes: true,
    hasEvenDenominator: false,
    remainderIsMoreThanHalf: true,
  },
  juice: {
    id: 'juice',
    title: 'Juice Jug Fifths for the Picnic',
    context: 'Juice Jug',
    unitSingular: 'fifth',
    unitPlural: 'fifths',
    numerator: 13,
    denominator: 5,
    wholeNumber: 2,
    remainderNum: 3,
    color: '#4A90D9',
    isGreaterThanTwoWholes: true,
    hasEvenDenominator: false,
    remainderIsMoreThanHalf: true,
  },
};
