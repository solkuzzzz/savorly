import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Stars, Tag } from '../components/Shared';

const DIFF_COLOR = { Easy: '#28A745', Medium: '#FD9A00', Hard: '#E53935' };

export function RecipeDetailView({ recipe, onBack, savedIds, onToggleSave, accent }) {
  const [ratedStars, setRatedStars] = useState(null);
  const [showRate, setShowRate] = useState(false);
  const [hoverStar, setHoverStar] = useState(null);
  const isSaved = savedIds.has(recipe.id);

  const displayRating = ratedStars
    ? ((recipe.rating * 4 + ratedStars) / 5)
    : recipe.rating;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#fff', position: 'relative' }}>
      {/* Hero */}
      <div style={{ position: 'relative', height: 230, background: recipe.thumbBg, flexShrink: 0 }}>
        <img src={recipe.img} alt={recipe.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 50%)' }} />
        <button onClick={onBack} style={{
          position: 'absolute', top: 14, left: 16, width: 36, height: 36,
          borderRadius: 11, background: 'rgba(255,255,255,0.92)', border: 'none',
          cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>‹</button>
        <button onClick={() => onToggleSave(recipe.id)} style={{
          position: 'absolute', top: 14, right: 16, width: 36, height: 36,
          borderRadius: 11, background: 'rgba(255,255,255,0.92)', border: 'none',
          cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{isSaved ? '❤️' : '🤍'}</button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px 90px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <div style={{ fontSize: 21, fontWeight: 800, color: '#1A1A1A', flex: 1, lineHeight: 1.2, paddingRight: 10 }}>{recipe.name}</div>
          <Stars rating={displayRating} />
        </div>
        <div style={{ fontSize: 13, color: '#888', lineHeight: 1.65, marginBottom: 18 }}>{recipe.description}</div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
          {[
            { emoji: '⏱', top: 'Cooking time', val: `${recipe.time} min` },
            { emoji: '👨‍🍳', top: 'Difficulty', val: recipe.difficulty },
            { emoji: '🍽', top: 'Servings', val: `${recipe.servings} ppl` },
          ].map((s) => (
            <div key={s.top} style={{ flex: 1, background: '#F8F8F8', borderRadius: 14, padding: '11px 6px', textAlign: 'center' }}>
              <div style={{ fontSize: 18, marginBottom: 3 }}>{s.emoji}</div>
              <div style={{ fontSize: 9, color: '#BBB', marginBottom: 2, textTransform: 'uppercase', letterSpacing: 0.4 }}>{s.top}</div>
              <div style={{
                fontSize: 12, fontWeight: 700,
                color: s.top === 'Difficulty' ? DIFF_COLOR[recipe.difficulty] : '#1A1A1A',
              }}>{s.val}</div>
            </div>
          ))}
        </div>

        {/* Ingredients */}
        <div style={{ fontSize: 15, fontWeight: 800, color: '#1A1A1A', marginBottom: 12 }}>
          Ingredients ({recipe.ingredients.length})
        </div>
        {recipe.ingredients.map((ing, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
            borderBottom: i < recipe.ingredients.length - 1 ? '1px solid #F2F2F2' : 'none',
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12, background: recipe.thumbBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, flexShrink: 0,
            }}>🥘</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1A1A' }}>{ing.name}</div>
              <div style={{ fontSize: 11, color: '#AAA', marginTop: 1 }}>{ing.amount}</div>
            </div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: 100 }}>
              {ing.tags.map((t) => <Tag key={t} label={t} />)}
            </div>
          </div>
        ))}
      </div>

      {/* Rate CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '10px 20px 14px', background: '#fff',
        borderTop: '1px solid #F0F0F0',
      }}>
        <button onClick={() => setShowRate(true)} style={{
          width: '100%', background: '#1A1A1A', color: '#fff', border: 'none',
          borderRadius: 15, padding: '14px 0', fontSize: 15, fontWeight: 700,
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          ⭐ {ratedStars ? `Rated ${ratedStars}/5 — change?` : 'Rate Recipe'}
        </button>
      </div>

      {/* Rate modal */}
      {showRate && (
        <div
          onClick={() => setShowRate(false)}
          style={{
            position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)',
            display: 'flex', alignItems: 'flex-end', zIndex: 20,
            animation: 'fadeIn 0.2s ease',
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{
            width: '100%', background: '#fff', borderRadius: '22px 22px 0 0',
            padding: '20px 24px 30px', animation: 'slideUp 0.25s ease',
          }}>
            <div style={{ width: 36, height: 4, background: '#E0E0E0', borderRadius: 2, margin: '0 auto 18px' }} />
            <div style={{ fontSize: 17, fontWeight: 800, textAlign: 'center', marginBottom: 6 }}>Rate this recipe</div>
            <div style={{ fontSize: 13, color: '#AAA', textAlign: 'center', marginBottom: 20 }}>{recipe.name}</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <span
                  key={s}
                  onMouseEnter={() => setHoverStar(s)}
                  onMouseLeave={() => setHoverStar(null)}
                  onClick={() => { setRatedStars(s); setTimeout(() => setShowRate(false), 500); }}
                  style={{
                    fontSize: 34, cursor: 'pointer',
                    opacity: (hoverStar || ratedStars || 0) >= s ? 1 : 0.25,
                    transition: 'opacity 0.1s',
                  }}
                >⭐</span>
              ))}
            </div>
            <div style={{ fontSize: 12, color: '#CCC', textAlign: 'center' }}>Tap a star to submit your rating</div>
          </div>
        </div>
      )}
    </div>
  );
}

RecipeDetailView.propTypes = {
  recipe: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    img: PropTypes.string.isRequired,
    thumbBg: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    time: PropTypes.number.isRequired,
    difficulty: PropTypes.string.isRequired,
    servings: PropTypes.number.isRequired,
    rating: PropTypes.number.isRequired,
    ingredients: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      amount: PropTypes.string.isRequired,
      tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    })).isRequired,
  }).isRequired,
  onBack: PropTypes.func.isRequired,
  savedIds: PropTypes.instanceOf(Set).isRequired,
  onToggleSave: PropTypes.func.isRequired,
  accent: PropTypes.string.isRequired,
};
