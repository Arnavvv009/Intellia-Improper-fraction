import React, { useEffect } from 'react';
import Mascot from '../shared/Mascot';

const getBadgeIcon = (id) => {
  switch (id) {
    case 'fraction_spotter': return '🔍';
    case 'parts_pro': return '✏️';
    case 'fraction_master': return '👑';
    case 'perfect_world': return '🎯';
    case 'streak_legend': return '🔥';
    case 'real_world_champion': return '🌍';
    case 'fraction_explorer': return '🍕';
    case 'full_journey': return '🎓';
    default: return '⭐';
  }
};

const getBadgeLabel = (id) => {
  switch (id) {
    case 'fraction_spotter': return 'Fraction Spotter';
    case 'parts_pro': return 'Parts Pro';
    case 'fraction_master': return 'Fraction Master';
    case 'perfect_world': return 'Perfect World';
    case 'streak_legend': return 'Streak Legend';
    case 'real_world_champion': return 'Real World Champion';
    case 'fraction_explorer': return 'Fraction Explorer';
    case 'full_journey': return 'Full Journey';
    default: return 'Badge Unlocked';
  }
};

const WORLD_DATA = [
  { name: "Slice Counting Studio", emoji: "🔢" },
  { name: "Whole & Remainder Workshop", emoji: "➗" },
  { name: "Mixed to Improper Factory", emoji: "🏭" },
  { name: "Fraction Number Line Park", emoji: "📏" },
  { name: "Comparing Fractions Arena", emoji: "⚖️" },
  { name: "Equivalent Wholes Factory", emoji: "🎯" },
  { name: "Real World Fraction Bakery", emoji: "🥐" },
  { name: "Fraction Pattern Lab", emoji: "🔬" },
  { name: "Mixed Number Mansion", emoji: "🏰" },
  { name: "Mystery Fraction Palace", emoji: "🎪" },
];

const REFLECTION_PROMPTS = [
  "Tell me one real-life moment where you might see an improper fraction!",
  "What's your favourite part of a fraction — the numerator, denominator, whole number, or remainder?",
  "Can you explain how to turn an improper fraction into a mixed number, in your own words?",
  "Which is trickier for you: improper to mixed, or mixed to improper?",
  "How do you know which of two improper fractions is bigger?"
];

export default function ReflectPhase({
  xp, totalStars, unlockedBadges, worldScores, correctAnswers,
  onReset, playSound, speak, unlockBadge
}) {
  useEffect(() => {
    unlockBadge('full_journey');
  }, []);

  const getStarRating = (score) => {
    if (score === null) return 0;
    if (score >= 9) return 3;
    if (score >= 7) return 2;
    if (score >= 5) return 1;
    return 0;
  };

  const totalStarsEarned = worldScores.reduce((acc, score) => acc + getStarRating(score), 0);
  const worldsCompleted = worldScores.filter(score => score !== null).length;

  return (
    <div className="main-card" style={{ minHeight: '520px' }}>
      <Mascot mood="excited" bubble="Amazing work! Let's reflect a little! 📋" />

      <h2 style={{ color: 'var(--accent-gold)', fontSize: '28px', fontWeight: 'bold', textAlign: 'center', marginBottom: '24px' }}>
        Your Performance!
      </h2>

      <div className="results-stats-row" style={{ marginBottom: '32px' }}>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>⭐</div>
          <div className="results-stat-val">{totalStarsEarned}</div>
          <div className="results-stat-label">Total Stars</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>✅</div>
          <div className="results-stat-val">{correctAnswers}</div>
          <div className="results-stat-label">Correct Answers</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>🌍</div>
          <div className="results-stat-val">{worldsCompleted}/10</div>
          <div className="results-stat-label">Worlds Completed</div>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px', fontSize: '18px', textAlign: 'center' }}>
          World Progress
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', justifyContent: 'center', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
          {WORLD_DATA.map((world, idx) => {
            const stars = getStarRating(worldScores[idx]);
            const completed = worldScores[idx] !== null;
            return (
              <div key={idx} style={{ background: completed ? 'rgba(255, 190, 26, 0.15)' : 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', padding: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '20px' }}>{world.emoji}</span>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[0, 1, 2].map(i => (
                    <span key={i} style={{ fontSize: '10px', opacity: i < stars ? 1 : 0.2 }}>☆</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {unlockedBadges.length > 0 && (
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px', fontSize: '18px', textAlign: 'center' }}>
            Badges Earned
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {unlockedBadges.map((id) => (
              <div key={id} style={{ background: 'rgba(255, 190, 26, 0.12)', border: '1px solid rgba(255, 190, 26, 0.3)', borderRadius: '12px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '700', color: 'var(--accent-gold)' }}>
                <span style={{ fontSize: '18px' }}>{getBadgeIcon(id)}</span>
                {getBadgeLabel(id)}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center' }}>
        <h3 style={{ color: 'var(--accent-gold)', fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>
          Time to Reflect!
        </h3>
        <p style={{ color: 'var(--text-muted-lavender)', fontSize: '14px', marginBottom: '16px' }}>
          {REFLECTION_PROMPTS[0]}
        </p>
        <div style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', padding: '16px', color: 'var(--text-muted-lavender)', fontSize: '13px' }}>
          I could see an improper fraction when sharing pizza slices with friends — if we have more slices left than one pizza can hold, that's an improper fraction!
        </div>
      </div>

      <button className="btn-nav-outline" onClick={onReset} style={{ marginTop: '24px', padding: '10px 24px', fontSize: '14px', alignSelf: 'center' }}>
        🔄 Start a New Journey
      </button>
    </div>
  );
}
