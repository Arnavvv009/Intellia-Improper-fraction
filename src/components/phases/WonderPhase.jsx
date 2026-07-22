import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import FractionRotator from '../shared/FractionRotator';
import { SAMPLE_DATASET } from '../../data/fractionData';

export default function WonderPhase({ onNext, playSound, speak }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    speak("At the party, 7 pizza slices are left — but each pizza is cut into only 4 slices. That's more slices than one whole pizza can hold! How can we write '7 slices out of 4 per pizza' as one single fraction?");
  }, [speak]);

  const handleReveal = () => {
    if (revealed) {
      onNext();
      return;
    }
    setRevealed(true);
    playSound('shapeReveal');
    speak("It's an Improper Fraction — 7 over 4! The numerator is bigger than the denominator, which means there's more than one whole. Let's explore how to build one in the story.");
  };

  return (
    <div className="main-card">
      <Mascot
        mood={revealed ? 'happy' : 'thinking'}
        bubble={revealed ? "Aha! It's 7/4 — an Improper Fraction! 🍕" : 'Hmm... I wonder...'}
      />

      <div className="wonder-badge-circle">
        <div className={`wonder-silhouette ${revealed ? 'wonder-revealed' : ''}`}>
          <FractionRotator
            numerator={SAMPLE_DATASET.numerator}
            denominator={SAMPLE_DATASET.denominator}
            wholeNumber={revealed ? SAMPLE_DATASET.wholeNumber : 0}
            remainderNum={revealed ? SAMPLE_DATASET.remainderNum : 0}
            color={SAMPLE_DATASET.color}
            size={200}
            highlight={revealed ? 'numerator' : null}
            autoRotate={revealed}
          />
        </div>
      </div>

      <h2 className="wonder-heading">
        At the party, 7 pizza slices are left — but each pizza is cut into only 4 slices. That's more slices than one whole pizza can hold!
      </h2>

      <p className="wonder-subtitle">
        What if we wrote "7 slices" over "4 slices per pizza" as one single fraction?
      </p>

      <div className="hint-fact-pill">
        ✨ We could stack the slices into whole pizzas first, then count what's left over! ✨
      </div>

      {revealed && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}>
          {Array.from({ length: 24 }).map((_, i) => {
            const left = Math.random() * 100;
            const delay = Math.random() * 0.5;
            const size = Math.random() * 6 + 6;
            const color = ['#ffbe1a', '#22c55e', '#a78bfa', '#ff8a50'][i % 4];
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: `${left}%`,
                  top: '60%',
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: color,
                  borderRadius: i % 2 === 0 ? '50%' : '0',
                  opacity: 0.8,
                  transform: 'translateY(0)',
                  animation: `floatUp 1.2s ease-out forwards`,
                  animationDelay: `${delay}s`
                }}
              />
            );
          })}
        </div>
      )}

      <button
        className="btn-gold"
        onClick={handleReveal}
        style={{ marginTop: 'auto', alignSelf: 'center' }}
      >
        {revealed ? "Let's Read the Story! ➔" : "I have a guess! 🔍 Let's Find Out!"}
      </button>
    </div>
  );
}
