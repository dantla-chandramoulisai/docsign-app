import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [focus, setFocus] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password) {
      setMessage('⚠️ Please fill in all fields!');
      return;
    }
    setLoading(true);
    try {
      await axios.post('http://localhost:8080/api/auth/register', {
        name, email, password
      });
      setMessage('✅ Registration successful! Please login.');
    } catch (err) {
      setMessage('❌ Registration failed. Try again.');
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleRegister();
  };

  const inputStyle = (field) => ({
    ...styles.input,
    borderColor: focus === field ? '#3949ab' : '#e2e6f0',
    boxShadow: focus === field ? '0 0 0 4px rgba(57,73,171,0.08)' : 'none'
  });

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>

        {/* Left brand panel */}
        <div style={styles.leftPanel}>
          <div style={styles.leftInner}>
            <div style={styles.logoRow}>
              <div style={styles.logoMark}>📄</div>
              <span style={styles.logoText}>DocSign</span>
            </div>

            <h1 style={styles.headline}>
              Sign documents with confidence.
            </h1>
            <p style={styles.subheadline}>
              Create your account and start sending, signing, and
              tracking documents in minutes.
            </p>

            <div style={styles.pointsList}>
              <div style={styles.point}>
                <div style={styles.pointIcon}>🔐</div>
                <div>
                  <p style={styles.pointTitle}>Bank-level encryption</p>
                  <p style={styles.pointDesc}>JWT-secured sessions, every time</p>
                </div>
              </div>
              <div style={styles.point}>
                <div style={styles.pointIcon}>⚡</div>
                <div>
                  <p style={styles.pointTitle}>Fast turnaround</p>
                  <p style={styles.pointDesc}>Upload, sign, and send in seconds</p>
                </div>
              </div>
              <div style={styles.point}>
                <div style={styles.pointIcon}>📱</div>
                <div>
                  <p style={styles.pointTitle}>Works everywhere</p>
                  <p style={styles.pointDesc}>Desktop, tablet, or phone</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div style={styles.rightPanel}>
          <div style={styles.formWrapper}>

            <h2 style={styles.formTitle}>Create your account</h2>
            <p style={styles.formSub}>It only takes a minute</p>

            <div style={styles.fieldBox}>
              <label style={styles.label}>Full Name</label>
              <input
                style={inputStyle('name')}
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={e => setName(e.target.value)}
                onFocus={() => setFocus('name')}
                onBlur={() => setFocus('')}
                onKeyPress={handleKeyPress}
              />
            </div>

            <div style={styles.fieldBox}>
              <label style={styles.label}>Email Address</label>
              <input
                style={inputStyle('email')}
                type="email"
                placeholder="jane@company.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onFocus={() => setFocus('email')}
                onBlur={() => setFocus('')}
                onKeyPress={handleKeyPress}
              />
            </div>

            <div style={styles.fieldBox}>
              <label style={styles.label}>Password</label>
              <input
                style={inputStyle('password')}
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onFocus={() => setFocus('password')}
                onBlur={() => setFocus('')}
                onKeyPress={handleKeyPress}
              />
            </div>

            <button
              style={{ ...styles.registerBtn, opacity: loading ? 0.75 : 1 }}
              onClick={handleRegister}
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            {message && (
              <div style={{
                ...styles.alert,
                background: message.includes('✅') ? '#edf7ed'
                  : message.includes('⚠️') ? '#fff7e6' : '#fdecea',
                color: message.includes('✅') ? '#2e7d32'
                  : message.includes('⚠️') ? '#a36a00' : '#c62828'
              }}>
                {message}
              </div>
            )}

            <p style={styles.loginRow}>
              Already have an account?{' '}
              <span style={styles.loginLink}
                onClick={() => window.location.href = '/'}>
                Sign in
              </span>
            </p>

            <p style={styles.footerNote}>
              🔒 Secured with Spring Boot &amp; JWT Authentication
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f5f6fa',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Segoe UI', Arial, sans-serif",
    padding: '24px'
  },
  wrapper: {
    display: 'flex',
    width: '100%',
    maxWidth: '980px',
    minHeight: '600px',
    background: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 20px 60px rgba(20,30,70,0.12)'
  },
  leftPanel: {
    flex: '0 0 42%',
    background: 'linear-gradient(160deg, #11154f, #1a237e 55%, #283593)',
    padding: '50px 44px',
    display: 'flex',
    alignItems: 'center'
  },
  leftInner: { color: 'white' },
  logoRow: {
    display: 'flex', alignItems: 'center',
    gap: '10px', marginBottom: '40px'
  },
  logoMark: { fontSize: '24px' },
  logoText: { fontSize: '19px', fontWeight: '800', letterSpacing: '0.3px' },
  headline: {
    fontSize: '28px',
    fontWeight: '800',
    lineHeight: '1.3',
    margin: '0 0 14px'
  },
  subheadline: {
    fontSize: '14.5px',
    color: '#c5cae9',
    lineHeight: '1.6',
    margin: '0 0 40px'
  },
  pointsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  point: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px'
  },
  pointIcon: {
    width: '36px', height: '36px',
    background: 'rgba(255,255,255,0.08)',
    borderRadius: '10px',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center',
    fontSize: '17px', flexShrink: 0
  },
  pointTitle: {
    margin: '0 0 2px',
    fontSize: '14px',
    fontWeight: '700',
    color: 'white'
  },
  pointDesc: {
    margin: 0,
    fontSize: '12.5px',
    color: '#9fa8da'
  },
  rightPanel: {
    flex: '1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '50px 44px'
  },
  formWrapper: { width: '100%', maxWidth: '360px' },
  formTitle: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#1a1d29',
    margin: '0 0 6px'
  },
  formSub: {
    fontSize: '14px',
    color: '#8a8f9c',
    margin: '0 0 28px'
  },
  fieldBox: { marginBottom: '18px' },
  label: {
    display: 'block',
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#4a4f5e',
    marginBottom: '7px',
    letterSpacing: '0.2px'
  },
  input: {
    width: '100%',
    padding: '12px 14px',
    border: '1.5px solid #e2e6f0',
    borderRadius: '10px',
    fontSize: '14.5px',
    outline: 'none',
    color: '#1a1d29',
    background: '#fbfbfd',
    boxSizing: 'border-box',
    transition: 'all 0.2s'
  },
  registerBtn: {
    width: '100%',
    padding: '13px',
    background: '#283593',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '700',
    marginTop: '6px',
    marginBottom: '16px',
    letterSpacing: '0.2px'
  },
  alert: {
    padding: '11px 14px',
    borderRadius: '9px',
    fontSize: '13.5px',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: '18px'
  },
  loginRow: {
    textAlign: 'center',
    fontSize: '13.5px',
    color: '#6b7080',
    margin: '0 0 28px'
  },
  loginLink: {
    color: '#283593',
    fontWeight: '700',
    cursor: 'pointer'
  },
  footerNote: {
    textAlign: 'center',
    fontSize: '11.5px',
    color: '#b0b4c0',
    margin: 0
  }
};

export default Register;