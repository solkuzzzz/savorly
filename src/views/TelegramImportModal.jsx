import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { TELEGRAM_RECIPE } from '../data';

export function TelegramImportModal({ onApprove, onDiscard, accent }) {
  const [phase, setPhase] = useState('loading');
  const [approving, setApproving] = useState(false);
  const r = TELEGRAM_RECIPE;

  useEffect(() => {
    const t = setTimeout(() => setPhase('preview'), 1400);
    return () => clearTimeout(t);
  }, []);

  const handleApprove = () => {
    setApproving(true);
    setTimeout(() => { setApproving(false); onApprove(); }, 800);
  };

  return (
    <div
      onClick={onDiscard}
      style={{
        position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.48)',
        display: 'flex', alignItems: 'flex-end', zIndex: 30,
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div onClick={(e) => e.stopPropagation()} style={{
        width: '100%', background: '#fff', borderRadius: '22px 22px 0 0',
        padding: '20px 22px 28px', animation: 'slideUp 0.28s ease',
      }}>
        <div style={{ width: 36, height: 4, background: '#E0E0E0', borderRadius: 2, margin: '0 auto 18px' }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{ width: 42, height: 42, background: '#D9EEFF', borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>✈️</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#1A1A1A' }}>New Telegram Recipe</div>
            <div style={{ fontSize: 11, color: '#AAA' }}>via @SavorlyBot · just now</div>
          </div>
        </div>

        {/* Preview card */}
        {phase === 'loading' ? (
          <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 18 }}>
            <div className="shimmer-box" style={{ height: 130, borderRadius: 14, marginBottom: 12 }} />
            <div className="shimmer-box" style={{ height: 16, width: '55%', marginBottom: 8 }} />
            <div className="shimmer-box" style={{ height: 13, width: '80%', marginBottom: 6 }} />
            <div className="shimmer-box" style={{ height: 13, width: '40%' }} />
          </div>
        ) : (
          <div style={{ background: '#F8F8F8', borderRadius: 16, overflow: 'hidden', marginBottom: 18, animation: 'fadeIn 0.3s ease' }}>
            <div style={{ height: 140, overflow: 'hidden', background: r.thumbBg }}>
              <img src={r.img} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '14px 16px' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#1A1A1A', marginBottom: 4 }}>{r.name}</div>
              <div style={{ fontSize: 12, color: '#777', lineHeight: 1.6, marginBottom: 10 }}>{r.description}</div>
              <div style={{ display: 'flex', gap: 16, fontSize: 11, color: '#999' }}>
                <span>⏱ {r.time} min</span>
                <span>👨‍🍳 {r.difficulty}</span>
                <span>🍽 {r.servings} servings</span>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onDiscard} style={{
            flex: 1, background: '#F0F0F0', color: '#555', border: 'none',
            borderRadius: 14, padding: '13px 0', fontSize: 14, fontWeight: 700, cursor: 'pointer',
          }}>Discard</button>
          <button onClick={handleApprove} disabled={phase === 'loading' || approving} style={{
            flex: 2, background: phase === 'loading' ? '#ccc' : accent,
            color: '#fff', border: 'none', borderRadius: 14, padding: '13px 0',
            fontSize: 14, fontWeight: 700, cursor: 'pointer',
            transition: 'background 0.2s',
          }}>
            {approving ? 'Adding…' : '✓ Add to My Recipes'}
          </button>
        </div>
      </div>
    </div>
  );
}

TelegramImportModal.propTypes = {
  onApprove: PropTypes.func.isRequired,
  onDiscard: PropTypes.func.isRequired,
  accent: PropTypes.string.isRequired,
};
