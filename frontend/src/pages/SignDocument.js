import React, { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import SignatureCanvas from 'react-signature-canvas';

function SignDocument() {
  const sigCanvas = useRef(null);
  const [signed, setSigned] = useState(false);
  const [message, setMessage] = useState('');
  const [placing, setPlacing] = useState(false);
  const [documentId, setDocumentId] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const docId = params.get('documentId');
    setDocumentId(docId);
  }, []);

  const handleClear = () => {
    sigCanvas.current.clear();
    setSigned(false);
    setMessage('');
  };

  const handleSave = () => {
    if (sigCanvas.current.isEmpty()) {
      setMessage('Please draw your signature first!');
      return;
    }
    const signatureImage = sigCanvas.current
      .getCanvas()
      .toDataURL('image/png');
    localStorage.setItem('signature', signatureImage);
    setSigned(true);
    setMessage('Signature saved successfully! ✅');
  };

  const handlePlaceOnDocument = async () => {
    if (!documentId) {
      setMessage('⚠️ No document selected. Go back to Dashboard and click Sign Now on a document.');
      return;
    }
    const signatureImage = localStorage.getItem('signature');
    if (!signatureImage) {
      setMessage('⚠️ Please draw and save your signature first!');
      return;
    }

    setPlacing(true);
    try {
      const res = await axios.post('http://localhost:8080/api/signature/place', {
        documentId: documentId,
        signatureImage: signatureImage,
        x: 80,
        y: 120
      });
      setMessage('✅ Document signed successfully! Redirecting...');
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1500);
    } catch (err) {
      setMessage('❌ Failed to sign document: ' + (err.response?.data?.message || err.message));
    }
    setPlacing(false);
  };

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <div style={styles.navLeft}>
          <span style={styles.navLogo}>📄</span>
          <span style={styles.navTitle}>DocSign</span>
        </div>
        <button style={styles.backBtn}
          onClick={() => window.location.href = '/dashboard'}>
          ← Back to Dashboard
        </button>
      </nav>

      <div style={styles.content}>
        <div style={styles.box}>

          <div style={styles.boxHeader}>
            <div style={styles.iconCircle}>✍️</div>
            <h3 style={styles.title}>Draw Your Signature</h3>
            <p style={styles.subtitle}>
              {documentId
                ? `Signing Document ID: ${documentId}`
                : 'Use your mouse or finger to draw your signature below'}
            </p>
          </div>

          <div style={styles.canvasWrapper}>
            <SignatureCanvas
              ref={sigCanvas}
              penColor="#1a237e"
              canvasProps={{
                width: 500,
                height: 200,
                style: {
                  border: '2px dashed #c5cae9',
                  borderRadius: '14px',
                  background: '#fafbff',
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.04)'
                }
              }}
            />
          </div>

          <div style={styles.buttons}>
            <button style={styles.clearBtn} onClick={handleClear}>
              🗑️ Clear
            </button>
            <button style={styles.saveBtn} onClick={handleSave}>
              💾 Save Signature
            </button>
          </div>

          {message && (
            <div style={{
              ...styles.messageBox,
              background: message.includes('✅') ? '#e8f5e9' : '#fff8e1',
              color: message.includes('✅') ? '#2e7d32' : '#f57f17',
              border: `1px solid ${message.includes('✅') ? '#a5d6a7' : '#ffe082'}`
            }}>
              {message}
            </div>
          )}

          {signed && documentId && (
            <div style={styles.previewBox}>
              <p style={styles.previewTitle}>📋 Your Signature Preview</p>
              <div style={styles.previewImgWrapper}>
                <img
                  src={localStorage.getItem('signature')}
                  alt="signature"
                  style={styles.previewImg}
                />
              </div>
              <button
                style={{ ...styles.doneBtn, opacity: placing ? 0.7 : 1 }}
                onClick={handlePlaceOnDocument}
                disabled={placing}
              >
                {placing ? '⏳ Signing document...' : '✅ Sign This Document'}
              </button>
            </div>
          )}

          {signed && !documentId && (
            <div style={styles.previewBox}>
              <p style={styles.previewTitle}>📋 Your Signature Preview</p>
              <div style={styles.previewImgWrapper}>
                <img
                  src={localStorage.getItem('signature')}
                  alt="signature"
                  style={styles.previewImg}
                />
              </div>
              <button style={styles.doneBtn}
                onClick={() => window.location.href = '/dashboard'}>
                ✅ Done — Go to Dashboard
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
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
  backBtn: {
    background: 'rgba(255,255,255,0.1)',
    color: 'white', border: '1px solid rgba(255,255,255,0.3)',
    padding: '8px 20px', borderRadius: '25px',
    cursor: 'pointer', fontSize: '14px', fontWeight: '600'
  },
  content: {
    padding: '50px 20px',
    display: 'flex',
    justifyContent: 'center'
  },
  box: {
    background: 'white',
    borderRadius: '20px',
    width: '100%',
    maxWidth: '600px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  boxHeader: {
    background: 'linear-gradient(135deg, #1e88e5, #0d47a1)',
    padding: '35px 30px',
    textAlign: 'center',
    color: 'white'
  },
  iconCircle: {
    width: '60px', height: '60px',
    background: 'rgba(255,255,255,0.15)',
    borderRadius: '50%',
    display: 'flex', alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    margin: '0 auto 15px',
    border: '2px solid rgba(255,255,255,0.25)'
  },
  title: { fontSize: '22px', fontWeight: '800', margin: '0 0 8px' },
  subtitle: { fontSize: '14px', color: '#bbdefb', margin: 0 },
  canvasWrapper: {
    display: 'flex', justifyContent: 'center',
    padding: '35px 30px 10px'
  },
  buttons: {
    display: 'flex', gap: '15px',
    justifyContent: 'center',
    padding: '0 30px 25px'
  },
  clearBtn: {
    background: 'white', color: '#e53935',
    border: '2px solid #ef9a9a',
    padding: '12px 28px', borderRadius: '10px',
    cursor: 'pointer', fontSize: '15px', fontWeight: '700'
  },
  saveBtn: {
    background: 'linear-gradient(135deg, #43a047, #1b5e20)',
    color: 'white', border: 'none',
    padding: '12px 28px', borderRadius: '10px',
    cursor: 'pointer', fontSize: '15px', fontWeight: '700',
    boxShadow: '0 4px 15px rgba(67,160,71,0.4)'
  },
  messageBox: {
    margin: '0 30px 25px',
    padding: '12px 16px',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    textAlign: 'center'
  },
  previewBox: {
    margin: '0 30px 30px',
    padding: '25px',
    background: '#f8faff',
    borderRadius: '14px',
    border: '1px solid #e8eaf6',
    textAlign: 'center'
  },
  previewTitle: {
    fontWeight: '700',
    color: '#1a237e',
    marginBottom: '15px',
    fontSize: '15px'
  },
  previewImgWrapper: {
    background: 'white',
    borderRadius: '10px',
    padding: '15px',
    display: 'inline-block',
    border: '1px solid #e2e8f0'
  },
  previewImg: { maxWidth: '100%', display: 'block' },
  doneBtn: {
    marginTop: '18px',
    width: '100%',
    background: 'linear-gradient(135deg, #1e88e5, #0d47a1)',
    color: 'white', border: 'none',
    padding: '13px', borderRadius: '10px',
    cursor: 'pointer', fontSize: '15px', fontWeight: '700',
    boxShadow: '0 4px 15px rgba(30,136,229,0.4)'
  }
};

export default SignDocument;