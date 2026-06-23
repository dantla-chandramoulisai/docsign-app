import React, { useState } from 'react';
import axios from 'axios';

function PlaceSignature() {
  const [documentId, setDocumentId] = useState('');
  const [x, setX] = useState(80);
  const [y, setY] = useState(120);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePlace = async () => {
    const signatureImage = localStorage.getItem('signature');
    if (!signatureImage) {
      setMessage('⚠️ No saved signature found. Go sign one first!');
      return;
    }
    if (!documentId) {
      setMessage('⚠️ Please enter a Document ID!');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8080/api/signature/place', {
        documentId: documentId,
        signatureImage: signatureImage,
        x: x,
        y: y
      });
      setMessage(
        '✅ ' + res.data.message +
        ' | Signed page: ' + res.data.pageSigned + ' of ' + res.data.totalPages +
        ' | File: ' + res.data.signedFileName
      );
    } catch (err) {
      setMessage('❌ Failed: ' + (err.response?.data?.message || err.message));
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🖊️ Place Signature on Document</h2>
        <p style={styles.sub}>Test the signature placement endpoint</p>

        <div style={styles.fieldBox}>
          <label style={styles.label}>Document ID</label>
          <input
            style={styles.input}
            type="text"
            placeholder="e.g. 1"
            value={documentId}
            onChange={e => setDocumentId(e.target.value)}
          />
        </div>

        <div style={styles.row}>
          <div style={styles.fieldBox}>
            <label style={styles.label}>X Position</label>
            <input
              style={styles.input}
              type="number"
              value={x}
              onChange={e => setX(e.target.value)}
            />
          </div>
          <div style={styles.fieldBox}>
            <label style={styles.label}>Y Position</label>
            <input
              style={styles.input}
              type="number"
              value={y}
              onChange={e => setY(e.target.value)}
            />
          </div>
        </div>

        <button style={styles.btn} onClick={handlePlace} disabled={loading}>
          {loading ? 'Placing signature...' : 'Place Signature'}
        </button>

        {message && <div style={styles.message}>{message}</div>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh', background: '#f0f4f8',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    fontFamily: "'Segoe UI', Arial, sans-serif"
  },
  card: {
    background: 'white', borderRadius: '16px',
    padding: '35px', width: '420px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
  },
  title: { margin: '0 0 5px', color: '#1a237e' },
  sub: { margin: '0 0 25px', color: '#888', fontSize: '14px' },
  fieldBox: { marginBottom: '18px', flex: 1 },
  row: { display: 'flex', gap: '15px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '700',
    color: '#444', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 12px', borderRadius: '8px',
    border: '1.5px solid #e2e6f0', fontSize: '14px', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '13px', background: '#1e88e5',
    color: 'white', border: 'none', borderRadius: '10px',
    cursor: 'pointer', fontSize: '15px', fontWeight: '700' },
  message: { marginTop: '18px', padding: '12px', borderRadius: '8px',
    background: '#f5f5f5', fontSize: '13px' }
};

export default PlaceSignature;