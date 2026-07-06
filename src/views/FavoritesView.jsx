import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import { Stars } from '../components/Shared';
import { RECIPES } from '../data';

/**
 * @param {object} props
 * @param {Set<number>} props.savedIds
 * @param {function} props.onRecipe
 * @param {function} props.onToggleSave
 */
export function FavoritesView({ savedIds, onRecipe, onToggleSave }) {
  const saved = RECIPES.filter((r) => savedIds.has(r.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      style={{ height: '100%', overflowY: 'auto', background: '#fff', padding: '14px 20px 72px' }}
    >
      <div style={{ fontSize: 20, fontWeight: 800, color: '#1A1A1A', marginBottom: 16 }}>Saved ❤️</div>

      {saved.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px 20px', color: '#CCC' }}>
          <div style={{ fontSize: 52, marginBottom: 14 }}>🤍</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#AAA', marginBottom: 8 }}>Nothing saved yet</div>
          <div style={{ fontSize: 13, lineHeight: 1.6, color: '#CCC' }}>
            Tap the heart on any recipe<br />to save it here for later
          </div>
        </div>
      ) : saved.map((r, i) => (
        <motion.div
          key={r.id}
          whileTap={{ scale: 0.98 }}
          onClick={() => onRecipe(r)}
          style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '11px 0',
            borderBottom: i < saved.length - 1 ? '1px solid #F2F2F2' : 'none', cursor: 'pointer',
          }}
        >
          <div style={{ width: 54, height: 54, borderRadius: 14, background: r.thumbBg, overflow: 'hidden', flexShrink: 0 }}>
            <img src={r.img} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A' }}>{r.name}</div>
            <div style={{ fontSize: 11, color: '#999', marginTop: 3, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>⏱ {r.time} min</span>
              <Stars rating={r.rating} />
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleSave(r.id); }}
            style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}
          >❤️</button>
        </motion.div>
      ))}
    </motion.div>
  );
}

FavoritesView.propTypes = {
  savedIds: PropTypes.instanceOf(Set).isRequired,
  onRecipe: PropTypes.func.isRequired,
  onToggleSave: PropTypes.func.isRequired,
};
