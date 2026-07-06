import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import { Stars } from '../components/Shared';
import { CATEGORIES, RECIPES } from '../data';
import { useDebounce } from '../hooks/useDebounce';

export function AllRecipesView({ onRecipe, savedIds, onToggleSave, initialCategory = 'all', initialQuery = '', accent, accentLight }) {
  const [activeTab, setActiveTab] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const debounced = useDebounce(query, 300);

  const tabs = [{ id: 'all', label: 'All' }, ...CATEGORIES.slice(0, 7)];

  const filtered = useMemo(() => RECIPES.filter((r) => {
    const matchCat = activeTab === 'all' || r.category === activeTab;
    const matchQ = !debounced || r.name.toLowerCase().includes(debounced.toLowerCase());
    return matchCat && matchQ;
  }), [activeTab, debounced]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#fff' }}
    >
      <div style={{ padding: '12px 20px 0', fontSize: 20, fontWeight: 800, color: '#1A1A1A', flexShrink: 0 }}>All Recipes</div>

      {/* Search */}
      <div style={{ padding: '10px 20px 0', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F5F5F5', borderRadius: 12, padding: '9px 14px' }}>
          <span style={{ color: '#BBB', fontSize: 14 }}>🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search here"
            style={{ border: 'none', background: 'transparent', fontSize: 13, color: '#333', outline: 'none', flex: 1 }}
          />
          {query && (
            <span onClick={() => setQuery('')} style={{ color: '#BBB', cursor: 'pointer', fontSize: 16 }}>×</span>
          )}
        </div>
      </div>

      {/* Category pills */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '10px 20px 0', flexShrink: 0 }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              flexShrink: 0, padding: '6px 15px', borderRadius: 20,
              fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer',
              background: activeTab === t.id ? '#1A1A1A' : '#F0F0F0',
              color: activeTab === t.id ? '#fff' : '#666',
              transition: 'background 0.15s, color 0.15s',
            }}
          >{t.label}</button>
        ))}
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 20px 72px' }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#BBB' }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>🥺</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>No recipes found</div>
          </div>
        )}
        {filtered.map((r, i) => (
          <motion.div
            key={r.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => onRecipe(r)}
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '11px 0',
              borderBottom: i < filtered.length - 1 ? '1px solid #F2F2F2' : 'none',
              cursor: 'pointer',
            }}
          >
            <div style={{ width: 54, height: 54, borderRadius: 14, background: r.thumbBg, overflow: 'hidden', flexShrink: 0 }}>
              <img src={r.img} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A', marginBottom: 3 }}>{r.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: '#999' }}>
                <span>⏱ {r.time} min</span>
                <Stars rating={r.rating} />
                {r.fromTelegram && (
                  <span style={{ background: '#E4F0FB', color: '#1565C0', fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 6 }}>✈ TG</span>
                )}
              </div>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); onToggleSave(r.id); }}
              style={{ background: 'none', border: 'none', fontSize: 17, cursor: 'pointer', padding: '0 4px' }}
            >
              {savedIds.has(r.id) ? '❤️' : '🤍'}
            </button>
            <span style={{ color: '#CCC', fontSize: 20, lineHeight: 1 }}>›</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

AllRecipesView.propTypes = {
  onRecipe: PropTypes.func.isRequired,
  savedIds: PropTypes.instanceOf(Set).isRequired,
  onToggleSave: PropTypes.func.isRequired,
  initialCategory: PropTypes.string,
  initialQuery: PropTypes.string,
  accent: PropTypes.string.isRequired,
  accentLight: PropTypes.string.isRequired,
};
