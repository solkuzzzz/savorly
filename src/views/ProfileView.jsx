import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import { Stars } from '../components/Shared';
import { RECIPES } from '../data';

export function ProfileView({ savedIds, onRecipe, onShowTelegram, onEditProfile, profile, userRecipes, accent, accentLight, accentMid }) {
  const [activeTab, setActiveTab] = useState('my');

  const myRecipes = [...userRecipes, ...RECIPES.filter((r) => [1, 3, 7].includes(r.id))];
  const savedRecipes = RECIPES.filter((r) => savedIds.has(r.id));
  const telegramRecipes = RECIPES.filter((r) => r.fromTelegram);

  const tabData = { my: myRecipes, saved: savedRecipes, telegram: telegramRecipes };
  const currentRecipes = tabData[activeTab] ?? [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      style={{ height: '100%', overflowY: 'auto', background: '#fff', paddingBottom: 72 }}
    >
      {/* Profile hero */}
      <div style={{ background: accentLight, padding: '18px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{
            width: 68, height: 68, borderRadius: 34, background: accentMid,
            border: `3px solid ${accent}`, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 34, flexShrink: 0,
          }}>{profile.avatar}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#1A1A1A' }}>{profile.name}</div>
            <div style={{ fontSize: 12, color: '#777', marginTop: 2 }}>{profile.bio}</div>
          </div>
          <button onClick={onEditProfile} style={{
            background: '#fff', color: accent,
            border: `1.5px solid ${accent}`, borderRadius: 10, padding: '6px 14px',
            fontSize: 12, fontWeight: 700, cursor: 'pointer',
          }}>Edit</button>
        </div>

        {/* Stats bar */}
        <div style={{
          background: '#fff', borderRadius: 16, display: 'flex',
          boxShadow: '0 2px 14px rgba(0,0,0,0.07)', marginBottom: 16,
        }}>
          {[
            { label: 'Recipes', val: myRecipes.length },
            { label: 'Saved', val: savedIds.size },
            { label: 'Following', val: 42 },
          ].map((s, i) => (
            <div key={s.label} style={{
              flex: 1, textAlign: 'center', padding: '14px 0',
              borderRight: i < 2 ? '1px solid #F0F0F0' : 'none',
            }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: accent }}>{s.val}</div>
              <div style={{ fontSize: 10, color: '#AAA', marginTop: 1, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Telegram banner */}
        <div onClick={onShowTelegram} style={{
          background: '#EBF5FF', border: '1px solid #BDD8F5', borderRadius: 14,
          padding: '11px 14px', marginBottom: 18, display: 'flex',
          alignItems: 'center', gap: 12, cursor: 'pointer',
        }}>
          <span style={{ fontSize: 22 }}>✈️</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#1558B0' }}>New recipe via Telegram!</div>
            <div style={{ fontSize: 11, color: '#5A8EC0', marginTop: 1 }}>Mom's Borscht is waiting for review</div>
          </div>
          <span style={{ color: '#2196F3', fontWeight: 800, fontSize: 18 }}>›</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '2px solid #F0F0F0', padding: '0 20px' }}>
        {[
          { id: 'my', label: 'My Recipes' },
          { id: 'saved', label: 'Saved' },
          { id: 'telegram', label: 'Telegram' },
        ].map((t) => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            flex: 1, padding: '11px 0', border: 'none', background: 'none',
            fontSize: 12, fontWeight: 700, cursor: 'pointer',
            color: activeTab === t.id ? accent : '#AAA',
            borderBottom: activeTab === t.id ? `2.5px solid ${accent}` : '2.5px solid transparent',
            marginBottom: -2,
          }}>{t.label}</button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ padding: '14px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {currentRecipes.length === 0 ? (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '32px 0', color: '#CCC', fontSize: 13 }}>
            {activeTab === 'saved' ? '❤️ No saved recipes yet'
              : activeTab === 'telegram' ? '✈️ No Telegram recipes yet'
              : 'No recipes added yet'}
          </div>
        ) : currentRecipes.map((r) => (
          <motion.div
            key={r.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            onClick={() => onRecipe(r)}
            style={{ borderRadius: 16, overflow: 'hidden', background: r.thumbBg, cursor: 'pointer', position: 'relative' }}
          >
            <div style={{ height: 110, overflow: 'hidden' }}>
              <img src={r.img} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            {r.fromTelegram && (
              <div style={{
                position: 'absolute', top: 8, right: 8, background: '#2196F3',
                color: '#fff', fontSize: 8, fontWeight: 700, padding: '3px 7px', borderRadius: 6,
              }}>✈ TG</div>
            )}
            <div style={{ padding: '8px 10px 10px' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#1A1A1A', lineHeight: 1.3 }}>{r.name}</div>
              <div style={{ fontSize: 10, color: '#999', marginTop: 2 }}>
                ⏱ {r.time} min · <span style={{ color: '#F5A623' }}>★</span> {r.rating ?? '—'}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

ProfileView.propTypes = {
  savedIds: PropTypes.instanceOf(Set).isRequired,
  onRecipe: PropTypes.func.isRequired,
  onShowTelegram: PropTypes.func.isRequired,
  onEditProfile: PropTypes.func.isRequired,
  profile: PropTypes.shape({
    name: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  userRecipes: PropTypes.array.isRequired,
  accent: PropTypes.string.isRequired,
  accentLight: PropTypes.string.isRequired,
  accentMid: PropTypes.string.isRequired,
};
