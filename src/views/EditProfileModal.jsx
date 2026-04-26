import React, { useState } from 'react';
import PropTypes from 'prop-types';

const AVATARS = ['👩', '👨', '🧑', '👩‍🍳', '👨‍🍳', '🧑‍🍳', '👩🏻', '👨🏻', '🧑🏽', '👩🏿', '👨🏾', '🧑🏼'];

export function EditProfileModal({ profile, onSave, onClose, accent, accentLight }) {
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => { onSave({ name, bio, avatar }); }, 700);
  };

  const fieldStyle = {
    width: '100%', padding: '11px 13px', border: '1.5px solid #E5E5E5',
    borderRadius: 12, fontSize: 14, outline: 'none',
    color: '#1A1A1A', background: '#FAFAFA',
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)',
        display: 'flex', alignItems: 'flex-end', zIndex: 30,
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div onClick={(e) => e.stopPropagation()} style={{
        width: '100%', background: '#fff', borderRadius: '22px 22px 0 0',
        padding: '20px 22px 32px', animation: 'slideUp 0.25s ease',
        maxHeight: '85%', overflowY: 'auto',
      }}>
        <div style={{ width: 36, height: 4, background: '#E0E0E0', borderRadius: 2, margin: '0 auto 18px' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#1A1A1A' }}>Edit Profile</div>
          <button onClick={onClose} style={{ background: '#F0F0F0', border: 'none', borderRadius: 8, width: 30, height: 30, cursor: 'pointer', fontSize: 16, color: '#666' }}>×</button>
        </div>

        {/* Avatar picker */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 10 }}>Profile Photo</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 32, background: accentLight,
              border: `3px solid ${accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34,
            }}>{avatar}</div>
            <div style={{ flex: 1, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {AVATARS.map((a) => (
                <span key={a} onClick={() => setAvatar(a)} style={{
                  fontSize: 24, cursor: 'pointer', padding: 4, borderRadius: 8,
                  background: avatar === a ? accentLight : '#F5F5F5',
                  border: avatar === a ? `1.5px solid ${accent}` : '1.5px solid transparent',
                }}>{a}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Name */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6 }}>Full Name</div>
          <input value={name} onChange={(e) => setName(e.target.value)} style={fieldStyle} />
        </div>

        {/* Bio */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 6 }}>Bio</div>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3}
            placeholder="Tell us about yourself…"
            style={{ ...fieldStyle, resize: 'none', lineHeight: 1.55 }} />
        </div>

        <button onClick={handleSave} style={{
          width: '100%', background: accent, color: '#fff', border: 'none',
          borderRadius: 14, padding: '14px 0', fontSize: 15, fontWeight: 700,
          cursor: 'pointer', opacity: saving ? 0.75 : 1,
        }}>
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}

EditProfileModal.propTypes = {
  profile: PropTypes.shape({
    name: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  onSave: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  accent: PropTypes.string.isRequired,
  accentLight: PropTypes.string.isRequired,
};
