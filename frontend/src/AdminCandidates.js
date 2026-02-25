import React, { useState, useEffect } from 'react';

function AdminCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [newCandidate, setNewCandidate] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/vote/candidates');
      const data = await res.json();
      setCandidates(data);
    } catch (err) {
      setMessage('❌ Error loading candidates');
    }
  };

  const addCandidate = async (e) => {
    e.preventDefault();
    if (!newCandidate.trim()) return;
    
    try {
      const res = await fetch('http://localhost:3001/api/vote/candidates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ label: newCandidate, photo_url: newPhotoUrl || null })
      });
      const data = await res.json();
      if (data.success) {
        setMessage('✅ Candidate added!');
        setNewCandidate('');
        setNewPhotoUrl('');
        loadCandidates();
        setTimeout(() => setMessage(''), 2000);
      }
    } catch (err) {
      setMessage('❌ Error adding candidate');
    }
  };

  const deleteCandidate = async (id) => {
    if (!window.confirm('Delete this candidate?')) return;
    
    try {
      const res = await fetch(`http://localhost:3001/api/vote/candidates/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setMessage('✅ Candidate deleted!');
        loadCandidates();
        setTimeout(() => setMessage(''), 2000);
      }
    } catch (err) {
      setMessage('❌ Error deleting candidate');
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <h1>Manage Candidates</h1>

      <form onSubmit={addCandidate} style={{ marginBottom: 40 }}>
        <label htmlFor="candidateName" style={{ display: 'block', textAlign: 'left', marginBottom: 8, color: '#4a5568', fontWeight: 500 }}>
          Candidate Name
        </label>
        <input
          id="candidateName"
          type="text"
          value={newCandidate}
          onChange={e => setNewCandidate(e.target.value)}
          placeholder="Enter candidate name"
          style={{ margin: '0 0 16px 0' }}
          required
        />
        
        <label htmlFor="photoUrl" style={{ display: 'block', textAlign: 'left', marginBottom: 8, color: '#4a5568', fontWeight: 500 }}>
          Photo URL (optional)
        </label>
        <input
          id="photoUrl"
          type="url"
          value={newPhotoUrl}
          onChange={e => setNewPhotoUrl(e.target.value)}
          placeholder="https://example.com/photo.jpg"
          style={{ margin: '0 0 16px 0' }}
        />
        
        <button type="submit" style={{ margin: 0, width: '100%' }}>Add Candidate</button>
      </form>

      {message && (
        <div style={{
          padding: 12,
          borderRadius: 8,
          marginBottom: 20,
          background: message.includes('✅') ? '#f0fff4' : '#fff5f5',
          color: message.includes('✅') ? '#48bb78' : '#f56565',
          fontWeight: 500
        }}>
          {message}
        </div>
      )}

      <div>
        <h2 style={{ fontSize: '1.3rem', marginBottom: 20 }}>Current Candidates</h2>
        {candidates.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#718096', padding: 40 }}>
            No candidates yet. Add one above!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {candidates.map((candidate) => (
              <div
                key={candidate.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 20px',
                  background: '#fff',
                  borderRadius: 12,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  gap: 16
                }}
              >
                {candidate.photo_url && (
                  <img 
                    src={candidate.photo_url} 
                    alt={candidate.label}
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }}
                  />
                )}
                <span style={{ fontSize: '1.1rem', fontWeight: 500, color: '#2d3748', flex: 1 }}>
                  {candidate.label}
                </span>
                <button
                  onClick={() => deleteCandidate(candidate.id)}
                  style={{
                    background: '#f56565',
                    padding: '8px 20px',
                    margin: 0,
                    fontSize: '0.9rem'
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminCandidates;
