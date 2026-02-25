import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';

const socket = io('http://localhost:3001');

const colors = ['#F27438', '#212E53', '#F27438', '#212E53', '#F27438', '#212E53'];

function getColor(index) {
  return colors[index % colors.length];
}

function ResultsLive() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    socket.on('results', (data) => {
      setResults(data);
    });
    socket.emit('getResults');
    return () => {
      socket.off('results');
    };
  }, []);

  const sorted = [...results].sort((a, b) => b.count - a.count);
  const totalVotes = sorted.reduce((sum, r) => sum + r.count, 0);

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <h1>Live Voting Results</h1>
      
      {sorted.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          color: '#718096', 
          padding: '60px 20px',
          fontSize: '1.1rem'
        }}>
          No votes yet.
        </div>
      )}
      
      <div style={{ marginTop: 40 }}>
        {sorted.map((r, i) => {
          const percentage = totalVotes > 0 ? ((r.count / totalVotes) * 100).toFixed(1) : 0;
          return (
            <div key={i} style={{ 
              marginBottom: 32,
              background: '#fff',
              padding: '24px',
              borderRadius: '16px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
              transition: 'all 0.3s'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                marginBottom: 12
              }}>
                <span style={{ 
                  color: getColor(i), 
                  fontSize: '1.3rem',
                  fontWeight: 600
                }}>
                  {r.choice}
                </span>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ 
                    color: '#2d3748', 
                    fontSize: '1.5rem',
                    fontWeight: 700
                  }}>
                    {r.count}
                  </span>
                  <span style={{ color: '#718096', marginLeft: 8 }}>
                    vote{r.count > 1 ? 's' : ''}
                  </span>
                </div>
              </div>
              
              <div style={{
                background: '#e2e8f0',
                borderRadius: 12,
                height: 28,
                overflow: 'hidden',
                position: 'relative'
              }}>
                <div style={{
                  width: `${percentage}%`,
                  background: getColor(i),
                  height: '100%',
                  borderRadius: 12,
                  transition: 'width 0.8s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingRight: 12,
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '0.9rem'
                }}>
                  {percentage > 10 && `${percentage}%`}
                </div>
                {percentage <= 10 && (
                  <div style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#718096',
                    fontWeight: 600,
                    fontSize: '0.9rem'
                  }}>
                    {percentage}%
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {totalVotes > 0 && (
        <div style={{
          textAlign: 'center',
          marginTop: 40,
          padding: '20px',
          background: '#F27438',
          borderRadius: 16,
          color: 'white',
          fontSize: '1.2rem',
          fontWeight: 600
        }}>
          Total Votes: {totalVotes}
        </div>
      )}
    </div>
  );
}

export default ResultsLive;
