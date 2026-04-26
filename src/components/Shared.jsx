import React, { useState } from 'react';
import PropTypes from 'prop-types';

export function Stars({ rating }) {
  return (
    <span style={{ color: '#F5A623', fontSize: 12, fontWeight: 700 }}>
      ★ {rating.toFixed(1)}
    </span>
  );
}
Stars.propTypes = { rating: PropTypes.number.isRequired };

const TAG_COLORS = {
  Protein: { bg: '#E6F4EA', fg: '#1E6B30' },
  Fat:     { bg: '#FFF3E0', fg: '#BF6000' },
  Carbs:   { bg: '#E8F0FC', fg: '#1A56C4' },
};

export function Tag({ label }) {
  const c = TAG_COLORS[label] || { bg: '#F0F0F0', fg: '#666' };
  return (
    <span style={{
      background: c.bg, color: c.fg,
      fontSize: 9, fontWeight: 700, padding: '2px 7px',
      borderRadius: 20, letterSpacing: 0.3, whiteSpace: 'nowrap',
    }}>{label}</span>
  );
}
Tag.propTypes = { label: PropTypes.string.isRequired };

export function InputField({ label, value, onChange, type = 'text', placeholder, accent }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6, letterSpacing: 0.2 }}>{label}</div>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '11px 14px',
          border: `1.5px solid ${focused ? accent : '#E5E5E5'}`,
          borderRadius: 12, fontSize: 14, outline: 'none',
          color: '#1A1A1A', background: focused ? '#fff' : '#FAFAFA',
          transition: 'border-color 0.15s, background 0.15s',
        }}
      />
    </div>
  );
}
InputField.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  accent: PropTypes.string.isRequired,
};

export function BackBtn({ onBack }) {
  return (
    <button onClick={onBack} style={{
      width: 36, height: 36, borderRadius: 11,
      background: '#F0F0F0', border: 'none', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 16, color: '#333', flexShrink: 0,
    }}>‹</button>
  );
}
BackBtn.propTypes = { onBack: PropTypes.func.isRequired };
