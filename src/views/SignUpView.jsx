import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { InputField } from '../components/Shared';
import { BackBtn } from '../components/Shared';

export function LoginScreen({ onLogin, onGoRegister, accent }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!email || !pw) { setErr('Please fill in all fields.'); return; }
    if (!email.includes('@')) { setErr('Enter a valid email address.'); return; }
    setErr('');
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 900);
  };

  return (
    <div style={{ height: '100%', overflowY: 'auto', background: '#fff', padding: '28px 22px 24px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{
          width: 60, height: 60, background: accent, borderRadius: 18,
          margin: '0 auto 10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
        }}>🍃</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#1A1A1A', letterSpacing: -0.5 }}>Savorly</div>
        <div style={{ fontSize: 13, color: '#999', marginTop: 3 }}>Discover · Save · Share recipes</div>
      </div>

      <div style={{ fontSize: 20, fontWeight: 800, color: '#1A1A1A', marginBottom: 20 }}>Welcome back 👋</div>

      <InputField label="Email address" value={email} onChange={setEmail} type="email" placeholder="you@email.com" accent={accent} />
      <InputField label="Password" value={pw} onChange={setPw} type="password" placeholder="••••••••" accent={accent} />

      {err && <div style={{ fontSize: 12, color: '#D44', marginBottom: 12 }}>{err}</div>}

      <div style={{ textAlign: 'right', marginBottom: 20 }}>
        <span style={{ fontSize: 12, color: accent, fontWeight: 600, cursor: 'pointer' }}>Forgot password?</span>
      </div>

      <button onClick={submit} style={{
        width: '100%', background: accent, color: '#fff', border: 'none',
        borderRadius: 14, padding: '14px', fontSize: 15, fontWeight: 700,
        cursor: 'pointer', marginBottom: 16, opacity: loading ? 0.75 : 1,
        transition: 'opacity 0.15s',
      }}>
        {loading ? 'Signing in…' : 'Sign In'}
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{ flex: 1, height: 1, background: '#EBEBEB' }} />
        <span style={{ color: '#BBB', fontSize: 12 }}>or continue with</span>
        <div style={{ flex: 1, height: 1, background: '#EBEBEB' }} />
      </div>

      {[{ icon: 'G', label: 'Google' }, { icon: '🍎', label: 'Apple' }].map((s) => (
        <button key={s.label} style={{
          width: '100%', border: '1.5px solid #E8E8E8', borderRadius: 12,
          padding: '11px', fontSize: 14, fontWeight: 600, cursor: 'pointer',
          background: '#fff', color: '#333', display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: 8, marginBottom: 10,
        }}>
          <span style={{ fontWeight: 900, fontSize: 15 }}>{s.icon}</span>
          Continue with {s.label}
        </button>
      ))}

      <div style={{ textAlign: 'center', marginTop: 'auto', paddingTop: 20, fontSize: 13, color: '#999' }}>
        No account?{' '}
        <span onClick={onGoRegister} style={{ color: accent, fontWeight: 700, cursor: 'pointer' }}>Sign Up</span>
      </div>
    </div>
  );
}

LoginScreen.propTypes = {
  onLogin: PropTypes.func.isRequired,
  onGoRegister: PropTypes.func.isRequired,
  accent: PropTypes.string.isRequired,
};

export function RegisterScreen({ onRegister, onGoLogin, accent }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!name || !email || !pw) { setErr('Please fill in all fields.'); return; }
    if (!email.includes('@')) { setErr('Enter a valid email.'); return; }
    if (pw.length < 6) { setErr('Password must be at least 6 characters.'); return; }
    setErr('');
    setLoading(true);
    setTimeout(() => { setLoading(false); onRegister(); }, 900);
  };

  return (
    <div style={{ height: '100%', overflowY: 'auto', background: '#fff', padding: '22px 22px 24px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <BackBtn onBack={onGoLogin} />
        <div style={{ fontSize: 19, fontWeight: 800, color: '#1A1A1A' }}>Create account</div>
      </div>

      <InputField label="Full Name" value={name} onChange={setName} placeholder="Samantha Lee" accent={accent} />
      <InputField label="Email address" value={email} onChange={setEmail} type="email" placeholder="you@email.com" accent={accent} />
      <InputField label="Password" value={pw} onChange={setPw} type="password" placeholder="min. 6 characters" accent={accent} />

      {err && <div style={{ fontSize: 12, color: '#D44', marginBottom: 12 }}>{err}</div>}

      <button onClick={submit} style={{
        width: '100%', background: accent, color: '#fff', border: 'none',
        borderRadius: 14, padding: '14px', fontSize: 15, fontWeight: 700,
        cursor: 'pointer', marginTop: 6, opacity: loading ? 0.75 : 1,
      }}>
        {loading ? 'Creating account…' : 'Create Account'}
      </button>

      <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#999' }}>
        Already have an account?{' '}
        <span onClick={onGoLogin} style={{ color: accent, fontWeight: 700, cursor: 'pointer' }}>Sign In</span>
      </div>
    </div>
  );
}

RegisterScreen.propTypes = {
  onRegister: PropTypes.func.isRequired,
  onGoLogin: PropTypes.func.isRequired,
  accent: PropTypes.string.isRequired,
};
