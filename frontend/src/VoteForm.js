import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

window.socket = io('http://localhost:3001');

const emojis = ['🧑‍💼', '👩‍🎓', '👨‍💻', '👩‍⚕️', '👨‍🏫', '👩‍🔬', '👨‍🎨', '👩‍💼'];
const colors = ['#F27438', '#212E53', '#F27438', '#212E53', '#F27438', '#212E53', '#F27438', '#212E53'];

function VoteForm({ userId }) {
  const [candidates, setCandidates] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/vote/candidates');
      const data = await res.json();
      setCandidates(data);
      setLoading(false);
    } catch (err) {
      setMessage('❌ Error loading candidates');
      setLoading(false);
    }
  };

  const handleVote = async (candidateName) => {
    const res = await fetch('http://localhost:3001/api/vote/vote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, choice: candidateName })
    });
    const data = await res.json();
    if (data.success) {
      setMessage(`✅ Thank you for voting for ${candidateName}!`);
      if (window.socket) window.socket.emit('newVote');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage(data.error || '❌ Error');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 40, color: '#718096' }}>Loading candidates...</div>;
  }

  if (candidates.length === 0) {
    return <div style={{ textAlign: 'center', padding: 40, color: '#718096' }}>No candidates available yet.</div>;
  }

  return (
    <div>
      <h1>Vote for Your Candidate</h1>
      
      <div className="candidate-grid">
        {candidates.map((candidate, index) => (
          <div key={candidate.id} className="candidate-card">
            <div className="candidate-avatar" style={{ 
              background: candidate.photo_url ? 'transparent' : colors[index % colors.length],
              overflow: 'hidden'
            }}>
              {candidate.photo_url ? (
                <img 
                  src={candidate.photo_url} 
                  alt={candidate.label}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                emojis[index % emojis.length]
              )}
            </div>
            <div className="candidate-name">{candidate.label}</div>
            <button 
              className="vote-button"
              onClick={() => handleVote(candidate.label)}
            >
              Vote
            </button>
          </div>
        ))}
      </div>

      {message && <div className="success-message">{message}</div>}
    </div>
  );
}

export default VoteForm;
