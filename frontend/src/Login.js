import React, { useState } from 'react';

function Login({ onLogin, onSwitch }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success && data.userId) {
        onLogin(data.userId);
      } else {
        setError(data.error || '❌ Invalid credentials');
      }
    } catch (err) {
      setError('❌ Server connection error');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <h1>LetVote</h1>
      <p className="subtitle">Sign in to cast your vote</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username" style={{ display: 'block', textAlign: 'left', marginBottom: 8, color: '#4a5568', fontWeight: 500 }}>Username</label>
        <input
          id="username"
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          autoFocus
        />
        <label htmlFor="password" style={{ display: 'block', textAlign: 'left', marginBottom: 8, color: '#4a5568', fontWeight: 500 }}>Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" style={{ width: '100%', marginTop: 10 }}>Login</button>
        {error && <div style={{ marginTop: 16, color: '#f56565', fontWeight: 500, background: '#fff5f5', padding: 12, borderRadius: 8 }}>{error}</div>}
      </form>
      <div style={{ marginTop: 24, color: '#718096' }}>
        Don't have an account?{' '}
        <span onClick={onSwitch} style={{ color: '#F27438', cursor: 'pointer', fontWeight: 600, textDecoration: 'underline' }}>
          Sign up
        </span>
      </div>
    </div>
  );
}

export default Login;
