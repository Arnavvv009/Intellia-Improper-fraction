import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';

const Slide1Illustration = () => (
  <img
    src="/assets/images/ChatGPT Image Jul 22, 2026, 12_05_43 PM.png"
    alt="Frac counts 7 pizza slices at the party, more than one whole pizza can hold"
    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
  />
);

const Slide2Illustration = () => (
  <img
    src="/assets/images/ChatGPT Image Jul 22, 2026, 12_06_04 PM.png"
    alt="Frac points out the numerator on top and the denominator on the bottom of a fraction"
    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
  />
);

const Slide3Illustration = () => (
  <img
    src="/assets/images/ChatGPT Image Jul 22, 2026, 12_06_09 PM.png"
    alt="7 slices split into 1 whole pizza plus 3/4 leftover, forming the mixed number 1 and 3/4"
    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
  />
);

const Slide4Illustration = () => (
  <img
    src="/assets/images/ChatGPT Image Jul 22, 2026, 12_06_16 PM (1).png"
    alt="Converting a mixed number back to an improper fraction, and comparing two improper fractions on a number line"
    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
  />
);

const slidesData = [
  {
    title: "Frac's Pizza Party",
    body: "At the party, 7 pizza slices are left over — but each pizza is only cut into 4 slices. Frac says every improper fraction starts with counting carefully: how many parts do we have, and how many parts make one whole?",
    fact: "Step 1: Count the parts, and know the size of one whole!",
    nudge: "Let's find out what happens when you have MORE parts than one whole needs!",
    Illustration: Slide1Illustration
  },
  {
    title: "Numerator & Denominator",
    body: "Every fraction has a numerator (the top number) and a denominator (the bottom number). The numerator counts how many parts we have — 7 slices. The denominator tells us how many parts make one whole — 4 slices per pizza.",
    fact: "Numerator (top) ÷ Denominator (bottom)",
    nudge: "In an improper fraction, the numerator is EQUAL TO or BIGGER than the denominator!",
    Illustration: Slide2Illustration
  },
  {
    title: "Turning Improper into Mixed",
    body: "To convert 7/4 into a mixed number, divide: 7 ÷ 4 = 1 remainder 3. That means 1 whole pizza, with 3/4 of another pizza left over. So 7/4 = 1¾!",
    fact: "Divide → Whole Number + Remainder as the new fraction",
    nudge: "Watch closely — the remainder always becomes the new numerator!",
    Illustration: Slide3Illustration
  },
  {
    title: "Mixed to Improper, and Comparing",
    body: "To go back the other way, multiply the whole number by the denominator, then add the numerator: (1×4)+3 = 7, so 1¾ = 7/4. When comparing improper fractions with the same denominator, just compare the numerators — 8/5 is bigger than 6/5 because 8 is bigger than 6!",
    fact: "Multiply & Add to convert · Same denominator = compare numerators",
    nudge: "Now you know all 4 parts of improper fractions — let's go practise!",
    Illustration: Slide4Illustration
  }
];

export default function StoryPhase({ onNext, speak }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = slidesData[slideIdx];

  useEffect(() => {
    speak(currentSlide.body);
  }, [slideIdx, speak]);

  const handleNext = () => {
    if (slideIdx < slidesData.length - 1) {
      setSlideIdx(prev => prev + 1);
    } else {
      onNext();
    }
  };

  const handlePrev = () => {
    if (slideIdx > 0) {
      setSlideIdx(prev => prev - 1);
    }
  };

  const pct = Math.round(((slideIdx + 1) / slidesData.length) * 100);
  const CurrentIllustration = currentSlide.Illustration;

  return (
    <div style={{ width: '100%' }}>
      <div className="story-header">
        <span>Slide {slideIdx + 1} of 4</span>
        <div className="story-dots">
          {slidesData.map((_, idx) => (
            <div
              key={idx}
              className={`story-dot ${idx === slideIdx ? 'story-dot--active' : ''}`}
            />
          ))}
        </div>
        <span>{pct}%</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="main-card" style={{ paddingBottom: '32px' }}>
        <div className="story-img-bleed">
          <CurrentIllustration />
        </div>

        <div className="story-content-section">
          <h2 className="story-title">{currentSlide.title}</h2>

          <p className="story-body">{currentSlide.body}</p>

          <div className="hint-fact-pill" style={{ alignSelf: 'flex-start' }}>
            ✨ {currentSlide.fact} ✨
          </div>

          <Mascot mood="idle" bubble={currentSlide.nudge} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
        <button
          className="btn-nav-outline"
          onClick={handlePrev}
          disabled={slideIdx === 0}
          style={{ opacity: slideIdx === 0 ? 0.5 : 1 }}
        >
          ← Previous
        </button>
        <button className="btn-nav-outline" onClick={handleNext}>
          {slideIdx < slidesData.length - 1 ? "Next ➔" : "Go to Practice ➔"}
        </button>
      </div>
    </div>
  );
}
