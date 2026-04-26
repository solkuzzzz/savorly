import React from 'react';
import PropTypes from 'prop-types';

const TABS = [
  { id: 'home',      icon: '🏠', label: 'Home' },
  { id: 'favorites', icon: '🤍', label: 'Saved' },
  { id: 'add',       icon: '+',  label: 'Add',  special: true },
  { id: 'recipes',   icon: '◉',  label: 'Explore' },
  { id: 'profile',   icon: '👤', label: 'Profile' },
];

export function BottomNav({ active, onChange, accent, accentLight }) {
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      height: 68, background: '#fff',
      borderTop: '1px solid #EDEDED',
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      boxShadow: '0 -6px 24px rgba(0,0,0,0.06)', zIndex: 10,
    }}>
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            background: 'none', border: 'none', cursor: 'pointer', padding: '6px 0',
          }}
        >
          {tab.special ? (
            <div style={{
              width: 44, height: 44, background: '#1A1A1A', borderRadius: 15,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: 26, fontWeight: 200, marginTop: -18,
              boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
            }}>+</div>
          ) : (
            <>
              <div style={{
                width: 32, height: 30, borderRadius: 10,
                background: active === tab.id ? accentLight : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 15, transition: 'background 0.15s',
              }}>
                {tab.id === 'favorites' && active === 'favorites' ? '❤️' : tab.icon}
              </div>
              <div style={{
                fontSize: 9, fontWeight: 600,
                color: active === tab.id ? accent : '#C0C0C0',
                letterSpacing: 0.1,
              }}>
                {tab.label}
              </div>
            </>
          )}
        </button>
      ))}
    </div>
  );
}

BottomNav.propTypes = {
  active: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  accent: PropTypes.string.isRequired,
  accentLight: PropTypes.string.isRequired,
};
