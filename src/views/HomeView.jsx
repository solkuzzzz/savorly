import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import { Stars } from '../components/Shared';
import { CATEGORIES, RECIPES } from '../data';
import { useDebounce } from '../hooks/useDebounce';

/**
 * @param {object} props
 * @param {function} props.onRecipe
 * @param {function} props.onNavToRecipes
 * @param {Set<number>} props.savedIds
 * @param {function} props.onToggleSave
 * @param {object} props.profile
 * @param {string} props.accent
 * @param {string} props.accentLight
 * @param {string} props.accentMid
 */
export function HomeView({ onRecipe, onNavToRecipes, savedIds, onToggleSave, profile, accent, accentLight, accentMid }) {
  const [query, setQuery] = useState('');
  useDebounce(query, 300);
  const trending = RECIPES.filter((r) => r.trending);

  const handleSearch = (q) => {
    setQuery(q);
    if (q.trim()) onNavToRecipes(q.trim(), 'all');
  };

  const cats = CATEGORIES.map((c) => ({
    ...c,
    bg: c.bg === '__ACCENT__' ? accent : c.bg,
  }));

  const firstName = profile?.name?.split(' ')[0] ?? 'Chef';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      style={{ height: '100%', overflowY: 'auto', background: '#fff', paddingBottom: 72 }}
    >
      {/* Header */}
      <div style={{ padding: '10px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 20,
            background: accentMid, display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden', fontSize: 22,
          }}>{profile?.avatar ?? '👩'}</div>
          <div>
            <div style={{ fontSize: 11, color: '#AAA', fontWeight: 500 }}>Hello,</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#1A1A1A' }}>{firstName} 👋</div>
          </div>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: 12,
          background: accentLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17,
        }}>🔔</div>
      </div>

      {/* Heading */}
      <div style={{ padding: '14px 20px 0', fontSize: 22, fontWeight: 800, color: '#1A1A1A', lineHeight: 1.25 }}>
        What's cooking<br />today? 🍴
      </div>

      {/* Search */}
      <div style={{ padding: '14px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F5F5F5', borderRadius: 14, padding: '10px 14px' }}>
          <span style={{ color: '#BBB', fontSize: 15 }}>🔍</span>
          <input
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search recipes…"
            style={{ border: 'none', background: 'transparent', fontSize: 14, color: '#333', outline: 'none', flex: 1 }}
          />
          {query && (
            <span onClick={() => setQuery('')} style={{ color: '#BBB', cursor: 'pointer', fontSize: 18 }}>×</span>
          )}
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: '18px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#1A1A1A' }}>Categories</div>
          <span
            onClick={() => onNavToRecipes('', 'all')}
            style={{ fontSize: 12, color: accent, fontWeight: 600, cursor: 'pointer' }}
          >See all</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {cats.map((cat) => (
            <motion.div
              key={cat.id}
              whileTap={{ scale: 0.94 }}
              onClick={() => onNavToRecipes('', cat.id === 'more' ? 'all' : cat.id)}
              style={{
                background: cat.bg, borderRadius: 14, padding: '12px 4px',
                textAlign: 'center', cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 4 }}>{cat.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: cat.dark ? '#fff' : '#444', lineHeight: 1 }}>{cat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trending */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#1A1A1A' }}>Trending Now 🔥</div>
          <span
            onClick={() => onNavToRecipes('', 'all')}
            style={{ fontSize: 12, color: accent, fontWeight: 600, cursor: 'pointer' }}
          >See all</span>
        </div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 6 }}>
          {trending.map((r) => (
            <motion.div
              key={r.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              onClick={() => onRecipe(r)}
              style={{
                minWidth: 155, height: 195, borderRadius: 18, overflow: 'hidden',
                position: 'relative', cursor: 'pointer', flexShrink: 0, background: r.thumbBg,
              }}
            >
              <img src={r.img} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)' }} />
              <button
                onClick={(e) => { e.stopPropagation(); onToggleSave(r.id); }}
                style={{
                  position: 'absolute', top: 10, right: 10, width: 30, height: 30,
                  borderRadius: 15, background: '#fff', border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
                }}
              >{savedIds.has(r.id) ? '❤️' : '🤍'}</button>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 12px 12px' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>{r.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                  <Stars rating={r.rating} />
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)' }}>· {r.time} min</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick picks */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#1A1A1A', marginBottom: 12 }}>Quick &amp; Easy ⚡</div>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 6 }}>
          {RECIPES.filter((r) => r.difficulty === 'Easy').map((r) => (
            <motion.div
              key={r.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              onClick={() => onRecipe(r)}
              style={{
                minWidth: 120, borderRadius: 14, overflow: 'hidden',
                background: r.thumbBg, cursor: 'pointer', flexShrink: 0,
              }}
            >
              <div style={{ height: 80, overflow: 'hidden' }}>
                <img src={r.img} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '8px 10px 10px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#1A1A1A', lineHeight: 1.3 }}>{r.name}</div>
                <div style={{ fontSize: 10, color: '#999', marginTop: 2 }}>⏱ {r.time} min</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

HomeView.propTypes = {
  onRecipe: PropTypes.func.isRequired,
  onNavToRecipes: PropTypes.func.isRequired,
  savedIds: PropTypes.instanceOf(Set).isRequired,
  onToggleSave: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    name: PropTypes.string,
    avatar: PropTypes.string,
  }),
  accent: PropTypes.string.isRequired,
  accentLight: PropTypes.string.isRequired,
  accentMid: PropTypes.string.isRequired,
};
