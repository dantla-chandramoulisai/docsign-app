import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(true);

  const fetchDocuments = async () => {
    setLoadingDocs(true);
    try {
      const res = await axios.get('http://localhost:8080/api/documents');
      setDocuments(res.data.reverse());
    } catch (err) {
      console.error('Failed to load documents', err);
    }
    setLoadingDocs(false);
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage('');
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('⚠️ Please select a file first!');
      return;
    }
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('http://localhost:8080/api/documents/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        setMessage('✅ Document uploaded successfully!');
        setFile(null);
        fetchDocuments();
      } else {
        setMessage('❌ Upload failed. Try again.');
      }
    } catch (err) {
      setMessage('❌ Upload failed. Try again.');
    }
    setUploading(false);
  };

  const handleSignClick = (docId) => {
    window.location.href = '/sign?documentId=' + docId;
  };

  const handleViewClick = (docId) => {
    window.open('http://localhost:8080/api/documents/' + docId + '/download', '_blank');
  };

  return (
    <div style={styles.page}>

      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.navLeft}>
          <span style={styles.navLogo}>📄</span>
          <span style={styles.navTitle}>DocSign</span>
        </div>
        <div style={styles.navRight}>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>📄 Document Signature App</h1>
        <p style={styles.heroSub}>
          Upload, Sign and Manage your documents securely
        </p>
      </div>

      {/* Upload Section */}
      <div style={styles.uploadSection}>
        <div style={styles.uploadCard}>
          <div style={{...styles.cardTop, background:
            'linear-gradient(135deg, #43a047, #1b5e20)'}}>
            <span style={styles.cardTopIcon}>📤</span>
            <h3 style={styles.cardTopTitle}>Upload Document</h3>
            <p style={styles.cardTopSub}>
              Upload your PDF to get started
            </p>
          </div>
          <div style={styles.cardBody}>
            <input
              type="file" accept=".pdf"
              onChange={handleFileChange}
              style={{ display: 'none' }}
              id="fileInput"
            />
            <label htmlFor="fileInput" style={styles.dropZone}>
              <span style={styles.dropIcon}>📁</span>
              <span style={styles.dropTitle}>
                {file ? `✅ ${file.name}` : 'Click to Choose PDF'}
              </span>
              <span style={styles.dropHint}>
                Supports PDF up to 10MB
              </span>
            </label>
            <button
              style={{
                ...styles.uploadBtn,
                opacity: uploading ? 0.7 : 1
              }}
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading ? '⏳ Uploading...' : '📤 Upload Now'}
            </button>
            {message && (
              <div style={{
                ...styles.msgBox,
                background: message.includes('✅')
                  ? '#e8f5e9' : '#ffebee',
                color: message.includes('✅')
                  ? '#2e7d32' : '#c62828',
                border: `1px solid ${message.includes('✅')
                  ? '#a5d6a7' : '#ef9a9a'}`
              }}>
                {message}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Documents List */}
      <div style={styles.docsSection}>
        <h2 style={styles.docsTitle}>📋 Your Documents</h2>

        {loadingDocs && (
          <p style={styles.loadingText}>Loading documents...</p>
        )}

        {!loadingDocs && documents.length === 0 && (
          <p style={styles.emptyText}>No documents uploaded yet.</p>
        )}

        {!loadingDocs && documents.length > 0 && (
          <div style={styles.docsList}>
            {documents.map((doc) => (
              <div key={doc.id} style={styles.docRow}>
                <div style={styles.docInfo}>
                  <span style={styles.docIcon}>📄</span>
                  <div>
                    <p style={styles.docName}>{doc.originalFileName}</p>
                    <p style={styles.docMeta}>
                      ID: {doc.id} &nbsp;•&nbsp;
                      {doc.signed
                        ? <span style={styles.signedBadge}>✅ Signed</span>
                        : <span style={styles.unsignedBadge}>⏳ Not Signed</span>
                      }
                    </p>
                  </div>
                </div>
                <div style={styles.docActions}>
                  {!doc.signed && (
                    <button
                      style={styles.signBtn}
                      onClick={() => handleSignClick(doc.id)}
                    >
                      ✍️ Sign Now
                    </button>
                  )}
                  <button
                    style={styles.viewBtn}
                    onClick={() => handleViewClick(doc.id)}
                  >
                    👁️ View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          © 2026 DocSign
        </p>
      </footer>

    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f0f4f8',
    fontFamily: "'Segoe UI', Arial, sans-serif"
  },
  navbar: {
    background: 'linear-gradient(90deg, #0d47a1, #1565c0)',
    padding: '0 30px', height: '65px',
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 3px 15px rgba(0,0,0,0.3)',
    position: 'sticky', top: 0, zIndex: 100
  },
  navLeft: { display: 'flex', alignItems: 'center', gap: '12px' },
  navLogo: { fontSize: '28px' },
  navTitle: {
    color: 'white', fontSize: '22px',
    fontWeight: '800', letterSpacing: '1px'
  },
  navRight: { display: 'flex', alignItems: 'center', gap: '15px' },
  logoutBtn: {
    background: 'rgba(255,255,255,0.1)',
    color: 'white', border: '1px solid rgba(255,255,255,0.3)',
    padding: '8px 20px', borderRadius: '25px',
    cursor: 'pointer', fontSize: '14px', fontWeight: '600'
  },
  hero: {
    background: 'linear-gradient(135deg, #0d47a1, #1976d2, #42a5f5)',
    padding: '50px 30px', textAlign: 'center', color: 'white'
  },
  heroTitle: {
    fontSize: '36px', fontWeight: '800',
    margin: '0 0 12px',
    textShadow: '0 2px 8px rgba(0,0,0,0.3)'
  },
  heroSub: {
    fontSize: '17px', color: '#bbdefb',
    margin: 0
  },
  uploadSection: {
    display: 'flex', justifyContent: 'center',
    padding: '35px 20px 15px'
  },
  uploadCard: {
    background: 'white', borderRadius: '18px',
    width: '100%', maxWidth: '420px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  cardTop: {
    padding: '25px', textAlign: 'center',
    color: 'white'
  },
  cardTopIcon: { fontSize: '40px' },
  cardTopTitle: {
    fontSize: '20px', fontWeight: '800',
    margin: '10px 0 5px'
  },
  cardTopSub: { color: 'rgba(255,255,255,0.8)', fontSize: '13px', margin: 0 },
  cardBody: { padding: '25px' },
  dropZone: {
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', gap: '8px',
    padding: '25px', border: '2px dashed #1e88e5',
    borderRadius: '12px', cursor: 'pointer',
    background: '#f0f8ff', marginBottom: '18px'
  },
  dropIcon: { fontSize: '35px' },
  dropTitle: {
    color: '#1565c0', fontWeight: '700',
    fontSize: '14px', textAlign: 'center'
  },
  dropHint: { color: '#90a4ae', fontSize: '12px' },
  uploadBtn: {
    width: '100%', padding: '13px',
    background: 'linear-gradient(135deg, #43a047, #1b5e20)',
    color: 'white', border: 'none',
    borderRadius: '10px', cursor: 'pointer',
    fontSize: '15px', fontWeight: '700',
    boxShadow: '0 4px 15px rgba(67,160,71,0.4)'
  },
  msgBox: {
    marginTop: '12px', padding: '10px 14px',
    borderRadius: '10px', fontSize: '13px',
    fontWeight: '600', textAlign: 'center'
  },
  docsSection: {
    padding: '15px 30px 40px',
    maxWidth: '700px',
    margin: '0 auto'
  },
  docsTitle: {
    color: '#1a237e', fontSize: '20px',
    fontWeight: '800', marginBottom: '15px'
  },
  loadingText: { color: '#888', fontSize: '14px' },
  emptyText: { color: '#888', fontSize: '14px' },
  docsList: {
    display: 'flex', flexDirection: 'column',
    gap: '12px'
  },
  docRow: {
    background: 'white', borderRadius: '14px',
    padding: '16px 20px',
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.06)'
  },
  docInfo: {
    display: 'flex', alignItems: 'center', gap: '14px'
  },
  docIcon: { fontSize: '26px' },
  docName: {
    margin: '0 0 4px', fontWeight: '700',
    color: '#1a237e', fontSize: '14px'
  },
  docMeta: { margin: 0, fontSize: '12px', color: '#888' },
  signedBadge: { color: '#2e7d32', fontWeight: '700' },
  unsignedBadge: { color: '#f57f17', fontWeight: '700' },
  docActions: { display: 'flex', gap: '10px' },
  signBtn: {
    padding: '8px 16px', background: '#1e88e5',
    color: 'white', border: 'none', borderRadius: '8px',
    cursor: 'pointer', fontSize: '13px', fontWeight: '700'
  },
  viewBtn: {
    padding: '8px 16px', background: 'white',
    color: '#1e88e5', border: '1.5px solid #1e88e5',
    borderRadius: '8px', cursor: 'pointer',
    fontSize: '13px', fontWeight: '700'
  },
  footer: {
    background: 'linear-gradient(90deg, #0d47a1, #1565c0)',
    padding: '20px', textAlign: 'center'
  },
  footerText: {
    color: '#90caf9', margin: 0, fontSize: '14px'
  }
};

export default Dashboard;