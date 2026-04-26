import React from 'react';
import PropTypes from 'prop-types';
import { Stars } from '../components/Shared';
import { RECIPES } from '../data';

export function FavoritesView({ savedIds, onRecipe, onToggleSave }) {
  const saved = RECIPES.filter((r) => savedIds.has(r.id));

  return (
    <div style={{ height: '100%', overflowY: 'auto', background: '#fff', padding: '14px 20px 72px' }}>
      <div style={{ fontSize: 20, fontWeight: 800, color: '#1A1A1A', marginBottom: 16 }}>Favorites ❤️</div>

      {saved.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px 20px', color: '#CCC' }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>🤍</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#AAA' }}>No saved recipes yet</div>
          <div style={{ fontSize: 13, marginTop: 6, lineHeight: 1.5 }}>Heart any recipe to save it here</div>
        </div>
      ) : saved.map((r, i) => (
        <div key={r.id} onClick={() => onRecipe(r)} style={{
          display: 'flex', alignItems: 'center', gap: 14, padding: '11px 0',
          borderBottom: i < saved.length - 1 ? '1px solid #F2F2F2' : 'none', cursor: 'pointer',
        }}>
          <div style={{ width: 54, height: 54, borderRadius: 14, background: r.thumbBg, overflow: 'hidden', flexShrink: 0 }}>
            <img src={r.img} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A' }}>{r.name}</div>
            <div style={{ fontSize: 11, color: '#999', marginTop: 3 }}>⏱ {r.time} min · <Stars rating={r.rating} /></div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleSave(r.id); }}
            style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}
          >❤️</button>
        </div>
      ))}
    </div>
  );
}

FavoritesView.propTypes = {
  savedIds: PropTypes.instanceOf(Set).isRequired,
  onRecipe: PropTypes.func.isRequired,
  onToggleSave: PropTypes.func.isRequired,
};
