


import React, { useState } from 'react';
import './App.css';

import VoteForm from './VoteForm';
import ResultsLive from './ResultsLive';
import Login from './Login';
import Register from './Register';
import AdminCandidates from './AdminCandidates';

function App() {
  const [page, setPage] = useState('vote');
  const [code, setCode] = useState('');
  const [codeOk, setCodeOk] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [adminCodeOk, setAdminCodeOk] = useState(false);
  const [tried, setTried] = useState(false);
  const [adminTried, setAdminTried] = useState(false);
  const [userId, setUserId] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const ACCESS_CODE = 'letvote2026'; // Change ce code si besoin
  const ADMIN_CODE = 'admin2026'; // Code pour l'administration

  function normalize(str) {
    return (str || '').trim().toLowerCase();
  }

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    setTried(true);
    if (normalize(code) === normalize(ACCESS_CODE)) {
      setCodeOk(true);
    } else {
      setCodeOk(false);
    }
  };

  const handleAdminCodeSubmit = (e) => {
    e.preventDefault();
    setAdminTried(true);
    if (normalize(adminCode) === normalize(ADMIN_CODE)) {
      setAdminCodeOk(true);
    } else {
      setAdminCodeOk(false);
    }
  };

  const handleNav = (target) => {
    setPage(target);
    setCode('');
    setCodeOk(false);
    setAdminCode('');
    setAdminCodeOk(false);
    setTried(false);
    setAdminTried(false);
  };

  if (!userId) {
    return (
      <div className="app-container">
        {showRegister ? (
          <Register onRegister={() => setShowRegister(false)} onSwitch={() => setShowRegister(false)} />
        ) : (
          <Login onLogin={setUserId} onSwitch={() => setShowRegister(true)} />
        )}
      </div>
    );
  }

  return (
    <div className="app-container">
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 40, flexWrap: 'wrap' }}>
        <button 
          onClick={() => handleNav('vote')} 
          style={{ 
            opacity: page === 'vote' ? 1 : 0.6,
            background: page === 'vote' ? '#F27438' : '#cbd5e0'
          }}
        >
          Vote
        </button>
        <button 
          onClick={() => handleNav('results')} 
          style={{ 
            opacity: page === 'results' ? 1 : 0.6,
            background: page === 'results' ? '#F27438' : '#cbd5e0'
          }}
        >
          Results
        </button>
        <button 
          onClick={() => handleNav('admin')} 
          style={{ 
            opacity: page === 'admin' ? 1 : 0.6,
            background: page === 'admin' ? '#F27438' : '#cbd5e0'
          }}
        >
          Admin
        </button>
      </div>
      {page === 'vote' && <VoteForm userId={userId} />}
      {page === 'admin' && !adminCodeOk && (
        <div style={{ maxWidth: 400, margin: '40px auto', textAlign: 'center' }}>
          <h2 style={{ marginBottom: 16, color: '#2d3748' }}>Admin Access</h2>
          <form onSubmit={handleAdminCodeSubmit}>
            <label htmlFor="adminCode" style={{ fontSize: '1rem', color: '#718096' }}>Enter admin code:</label>
            <input
              id="adminCode"
              type="password"
              value={adminCode}
              onChange={e => setAdminCode(e.target.value)}
              placeholder="Enter admin code"
              style={{ marginTop: 10 }}
              autoFocus
              required
            />
            <button type="submit" style={{ marginTop: 20, width: '100%' }}>Unlock Admin</button>
            {adminTried && normalize(adminCode) !== normalize(ADMIN_CODE) && (
              <div style={{ 
                color: '#f56565', 
                marginTop: 16,
                padding: '12px',
                background: '#fff5f5',
                borderRadius: 8,
                fontWeight: 500
              }}>
                ❌ Incorrect admin code
              </div>
            )}
          </form>
        </div>
      )}
      {page === 'admin' && adminCodeOk && <AdminCandidates />}
      {page === 'results' && !codeOk && (
        <div style={{ maxWidth: 400, margin: '40px auto', textAlign: 'center' }}>
          <h2 style={{ marginBottom: 16, color: '#2d3748' }}>Access Results</h2>
          <form onSubmit={handleCodeSubmit}>
            <label htmlFor="code" style={{ fontSize: '1rem', color: '#718096' }}>Enter access code:</label>
            <input
              id="code"
              type="password"
              value={code}
              onChange={e => setCode(e.target.value)}
              placeholder="Enter code"
              style={{ marginTop: 10 }}
              autoFocus
              required
            />
            <button type="submit" style={{ marginTop: 20, width: '100%' }}>Unlock Results</button>
            {tried && normalize(code) !== normalize(ACCESS_CODE) && (
              <div style={{ 
                color: '#f56565', 
                marginTop: 16,
                padding: '12px',
                background: '#fff5f5',
                borderRadius: 8,
                fontWeight: 500
              }}>
                ❌ Incorrect code
              </div>
            )}
          </form>
        </div>
      )}
      {page === 'results' && codeOk && <ResultsLive />}
    </div>
  );
}

export default App;
