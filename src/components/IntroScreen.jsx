import React from 'react';
import Mascot from './shared/Mascot';

export default function IntroScreen({ onBegin }) {
  return (
    <div className="main-card" style={{ alignItems: 'center', textAlign: 'center', minHeight: '520px' }}>
      {/* Curriculum Badge */}
      <div className="card-header-badge">
        <span>✨</span> MOE Curriculum · 5 · Fractions
      </div>

      {/* Main Page Title */}
      <h1 style={{ fontSize: '44px', lineHeight: '1.1', marginBottom: '24px', fontWeight: '900' }}>
        <span className="title-white">Improper</span><br />
        <span className="title-gold">Fractions!</span>
      </h1>

      {/* Mascot Greeting */}
      <Mascot mood="curious" bubble="Ready to discover fractions bigger than a whole? Let's go! 🍕" />

      {/* Introductory Paragraph */}
      <p style={{
        color: 'var(--text-muted-lavender)',
        fontSize: '15px',
        lineHeight: '1.6',
        maxWidth: '580px',
        marginBottom: '24px'
      }}>
        Join Frac the Fraction Robot and discover how numerators, denominators, whole numbers, and remainders combine to make improper fractions — through stories, simulations, and exciting games!
      </p>

      {/* Journey Map Section (3 + 2 layout) */}
      <div style={{
        backgroundColor: 'var(--surface-card-nested)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '18px',
        padding: '16px 20px',
        width: '100%',
        maxWidth: '620px',
        textAlign: 'center',
        marginBottom: '24px'
      }}>
        <div style={{
          fontSize: '11px',
          fontWeight: '800',
          color: 'var(--accent-gold)',
          letterSpacing: '1px',
          marginBottom: '16px'
        }}>
          YOUR LEARNING JOURNEY
        </div>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px',
          color: 'var(--text-muted-lavender)',
          fontSize: '12px',
          fontWeight: '700',
          marginBottom: '8px'
        }}>
          <div style={{ background: '#1b103c', padding: '8px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>🔍 Wonder</div>
          <div style={{ background: '#1b103c', padding: '8px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>📖 Story</div>
          <div style={{ background: '#1b103c', padding: '8px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>✏️ Simulate</div>
        </div>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px',
          color: 'var(--text-muted-lavender)',
          fontSize: '12px',
          fontWeight: '700'
        }}>
          <div style={{ background: '#1b103c', padding: '8px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>🎮 Play</div>
          <div style={{ background: '#1b103c', padding: '8px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>📋 Reflect</div>
        </div>
      </div>

      {/* CTA Button */}
      <button className="btn-gold" onClick={onBegin} style={{ marginBottom: '28px' }}>
        🚀 Begin Your Journey!
      </button>

      {/* Feature Highlights (3 + 2 layout) */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: '100%',
        maxWidth: '620px',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 110px', maxWidth: '160px', backgroundColor: 'rgba(14, 7, 36, 0.4)', borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '32px' }}>🍕</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted-lavender)' }}>4 Fraction Parts</span>
          </div>
          <div style={{ flex: '1 1 110px', maxWidth: '160px', backgroundColor: 'rgba(14, 7, 36, 0.4)', borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '32px' }}>🧮</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted-lavender)' }}>4 Simulations</span>
          </div>
          <div style={{ flex: '1 1 110px', maxWidth: '160px', backgroundColor: 'rgba(14, 7, 36, 0.4)', borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '32px' }}>🏆</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted-lavender)' }}>10 Fraction Worlds</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 110px', maxWidth: '160px', backgroundColor: 'rgba(14, 7, 36, 0.4)', borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '32px' }}>💡</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted-lavender)' }}>Fun Facts</span>
          </div>
          <div style={{ flex: '1 1 110px', maxWidth: '160px', backgroundColor: 'rgba(14, 7, 36, 0.4)', borderRadius: '14px', padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '32px' }}>🎯</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted-lavender)' }}>Quizzes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
