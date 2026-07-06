import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'motion/react';
import { Stars, Tag } from '../components/Shared';

const DIFF_COLOR = { Easy: '#28A745', Medium: '#FD9A00', Hard: '#E53935' };

export function RecipeDetailView({ recipe, onBack, savedIds, onToggleSave, accent }) {
  const [activeSection, setActiveSection] = useState('ingredients');
  const [ratedStars, setRatedStars] = useState(null);
  const [showRate, setShowRate] = useState(false);
  const [hoverStar, setHoverStar] = useState(null);
  const isSaved = savedIds.has(recipe.id);

  const displayRating = ratedStars
    ? ((recipe.rating * 4 + ratedStars) / 5)
    : recipe.rating;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#fff', position: 'relative' }}
    >
      {/* Hero */}
      <div style={{ position: 'relative', height: 230, background: recipe.thumbBg, flexShrink: 0 }}>
        <img src={recipe.img} alt={recipe.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 55%)' }} />
        <button onClick={onBack} style={{
          position: 'absolute', top: 14, left: 16, width: 36, height: 36,
          borderRadius: 11, background: 'rgba(255,255,255,0.92)', border: 'none',
          cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>‹</button>
        <button onClick={() => onToggleSave(recipe.id)} style={{
          position: 'absolute', top: 14, right: 16, width: 36, height: 36,
          borderRadius: 11, background: 'rgba(255,255,255,0.92)', border: 'none',
          cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{isSaved ? '❤️' : '🤍'}</button>
        {recipe.fromTelegram && (
          <div style={{
            position: 'absolute', bottom: 14, left: 16, background: '#2196F3',
            color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 8,
          }}>✈ From Telegram</div>
        )}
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
            { emoji: '⏱', top: 'Time', val: `${recipe.time} min` },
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

        {/* Section tabs */}
        {recipe.steps?.length > 0 && (
          <div style={{ display: 'flex', gap: 0, marginBottom: 18, background: '#F5F5F5', borderRadius: 12, padding: 4 }}>
            {[
              { id: 'ingredients', label: `Ingredients (${recipe.ingredients.length})` },
              { id: 'steps', label: `Steps (${recipe.steps.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                style={{
                  flex: 1, padding: '8px 0', border: 'none', borderRadius: 9,
                  fontSize: 12, fontWeight: 700, cursor: 'pointer',
                  background: activeSection === tab.id ? '#fff' : 'transparent',
                  color: activeSection === tab.id ? '#1A1A1A' : '#AAA',
                  boxShadow: activeSection === tab.id ? '0 1px 6px rgba(0,0,0,0.08)' : 'none',
                  transition: 'background 0.15s, color 0.15s',
                }}
              >{tab.label}</button>
            ))}
          </div>
        )}

        {/* Ingredients */}
        <AnimatePresence mode="wait">
          {activeSection === 'ingredients' && (
            <motion.div
              key="ingredients"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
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
            </motion.div>
          )}

          {/* Steps */}
          {activeSection === 'steps' && recipe.steps?.length > 0 && (
            <motion.div
              key="steps"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              {recipe.steps.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 14, background: accent,
                    color: '#fff', fontSize: 12, fontWeight: 800,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1,
                  }}>{i + 1}</div>
                  <div style={{ fontSize: 13, color: '#444', lineHeight: 1.65, paddingTop: 4 }}>{step}</div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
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
      <AnimatePresence>
        {showRate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRate(false)}
            style={{
              position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)',
              display: 'flex', alignItems: 'flex-end', zIndex: 20,
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%', background: '#fff', borderRadius: '22px 22px 0 0',
                padding: '20px 24px 30px',
              }}
            >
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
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
    steps: PropTypes.arrayOf(PropTypes.string),
    fromTelegram: PropTypes.bool,
  }).isRequired,
  onBack: PropTypes.func.isRequired,
  savedIds: PropTypes.instanceOf(Set).isRequired,
  onToggleSave: PropTypes.func.isRequired,
  accent: PropTypes.string.isRequired,
};
