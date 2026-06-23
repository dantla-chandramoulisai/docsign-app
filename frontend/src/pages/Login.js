import React, { useState } from 'react';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setMessage('⚠️ Please fill in all fields!');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', {
        email, password
      });
      localStorage.setItem('token', res.data.token);
      setMessage('✅ Login successful!');
      setTimeout(() => { window.location.href = '/dashboard'; }, 1000);
    } catch (err) {
      setMessage('❌ Invalid email or password!');
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>

      {/* Background Circles */}
      <div style={styles.circle1}></div>
      <div style={styles.circle2}></div>
      <div style={styles.circle3}></div>

      {/* Login Card */}
      <div style={styles.card}>

        {/* Top Header */}
        <div style={styles.cardHeader}>
          <div style={styles.logoCircle}>📄</div>
          <h1 style={styles.appName}>DocSign Pro</h1>
          <p style={styles.appTagline}>Sign documents securely & digitally</p>
        </div>

        {/* Form Body */}
        <div style={styles.cardBody}>
          <h2 style={styles.formTitle}>Welcome Back! 👋</h2>
          <p style={styles.formSub}>Sign in to continue to your dashboard</p>

          {/* Email */}
          <div style={styles.fieldBox}>
            <label style={styles.label}>📧 Email Address</label>
            <input
              style={styles.input}
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div style={styles.fieldBox}>
            <label style={styles.label}>🔒 Password</label>
            <input
              style={styles.input}
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {/* Login Button */}
          <button
            style={{ ...styles.loginBtn, opacity: loading ? 0.8 : 1 }}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? '⏳ Signing in...' : ' Sign In'}
          </button>

          {/* Message */}
          {message && (
            <div style={{
              ...styles.alert,
              background: message.includes('✅') ? '#e8f5e9'
                : message.includes('⚠️') ? '#fff8e1' : '#ffebee',
              color: message.includes('✅') ? '#2e7d32'
                : message.includes('⚠️') ? '#f57f17' : '#c62828',
              border: `1px solid ${message.includes('✅') ? '#a5d6a7'
                : message.includes('⚠️') ? '#ffe082' : '#ef9a9a'}`
            }}>
              {message}
            </div>
          )}

          {/* Features Row */}
          <div style={styles.featuresRow}>
            <div style={styles.feature}>
              <span>🔐</span>
              <span style={styles.featureText}>JWT Secured</span>
            </div>
            <div style={styles.feature}>
              <span>⚡</span>
              <span style={styles.featureText}>Fast & Reliable</span>
            </div>
            <div style={styles.feature}>
              <span>✍️</span>
              <span style={styles.featureText}>E-Signature</span>
            </div>
          </div>

          {/* Divider */}
          <div style={styles.divider}>
            <div style={styles.line}></div>
            <span style={styles.divText}>New here?</span>
            <div style={styles.line}></div>
          </div>

          {/* Register Button */}
          <button
            style={styles.registerBtn}
            onClick={() => window.location.href = '/register'}
          >
            📝 Create New Account
          </button>
        </div>

        {/* Footer */}
        <div style={styles.cardFooter}>
          🔒 Secured with Spring Boot & JWT Authentication
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Segoe UI', Arial, sans-serif",
    position: 'relative',
    overflow: 'hidden',
    padding: '20px'
  },
  circle1: {
    position: 'fixed',
    width: '600px', height: '600px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '50%',
    top: '-200px', left: '-200px',
    zIndex: 0
  },
  circle2: {
    position: 'fixed',
    width: '400px', height: '400px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '50%',
    bottom: '-100px', right: '-100px',
    zIndex: 0
  },
  circle3: {
    position: 'fixed',
    width: '300px', height: '300px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '50%',
    top: '40%', right: '20%',
    zIndex: 0
  },
  card: {
    background: 'white',
    borderRadius: '24px',
    width: '100%',
    maxWidth: '480px',
    boxShadow: '0 30px 80px rgba(0,0,0,0.3)',
    overflow: 'hidden',
    position: 'relative',
    zIndex: 1
  },
  cardHeader: {
    background: 'linear-gradient(135deg, #1a237e, #3949ab)',
    padding: '35px 30px',
    textAlign: 'center',
    color: 'white'
  },
  logoCircle: {
    width: '80px', height: '80px',
    background: 'rgba(255,255,255,0.15)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '38px',
    margin: '0 auto 15px',
    border: '3px solid rgba(255,255,255,0.2)'
  },
  appName: {
    fontSize: '32px',
    fontWeight: '800',
    margin: '0 0 8px',
    background: 'linear-gradient(135deg, #fff, #90caf9)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  appTagline: {
    color: '#90caf9',
    fontSize: '14px',
    margin: 0
  },
  cardBody: { padding: '35px 35px 25px' },
  formTitle: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#1a237e',
    margin: '0 0 5px'
  },
  formSub: {
    color: '#888',
    fontSize: '14px',
    margin: '0 0 25px'
  },
  fieldBox: { marginBottom: '18px' },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: '700',
    color: '#444',
    marginBottom: '7px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    border: '2px solid #e8eaf6',
    borderRadius: '12px',
    fontSize: '15px',
    outline: 'none',
    color: '#333',
    background: '#f8f9ff',
    boxSizing: 'border-box',
    transition: 'border 0.3s'
  },
  loginBtn: {
    width: '100%',
    padding: '15px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '17px',
    fontWeight: '700',
    marginBottom: '15px',
    boxShadow: '0 5px 20px rgba(102,126,234,0.5)'
  },
  alert: {
    padding: '12px 15px',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: '20px'
  },
  featuresRow: {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '15px 0',
    background: '#f8f9ff',
    borderRadius: '12px',
    marginBottom: '20px'
  },
  feature: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '5px'
  },
  featureText: {
    fontSize: '11px',
    color: '#666',
    fontWeight: '600'
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '15px'
  },
  line: { flex: 1, height: '1px', background: '#e0e0e0' },
  divText: { color: '#aaa', fontSize: '12px', fontWeight: '600' },
  registerBtn: {
    width: '100%',
    padding: '13px',
    background: 'white',
    color: '#667eea',
    border: '2px solid #667eea',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '700'
  },
  cardFooter: {
    background: '#f8f9ff',
    padding: '15px',
    textAlign: 'center',
    color: '#888',
    fontSize: '12px',
    borderTop: '1px solid #e8eaf6'
  }
};

export default Login;