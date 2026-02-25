import React, { useState } from 'react';

function Register({ onRegister, onSwitch }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess('Inscription réussie ! Connectez-vous.');
        setUsername('');
        setPassword('');
        if (onRegister) onRegister();
      } else {
        setError(data.error || 'Erreur lors de l’inscription');
      }
    } catch (err) {
      setError('Erreur de connexion au serveur');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <h1>LetVote</h1>
      <p className="subtitle">Create your account</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username" style={{ display: 'block', textAlign: 'left', marginBottom: 8, color: '#4a5568', fontWeight: 500 }}>Username</label>
        <input
          id="username"
          type="text"
          placeholder="Choose a username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          autoFocus
        />
        <label htmlFor="password" style={{ display: 'block', textAlign: 'left', marginBottom: 8, color: '#4a5568', fontWeight: 500 }}>Password</label>
        <input
          id="password"
          type="password"
          placeholder="Choose a password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" style={{ width: '100%', marginTop: 10 }}>Create Account</button>
        {error && <div style={{ marginTop: 16, color: '#f56565', fontWeight: 500, background: '#fff5f5', padding: 12, borderRadius: 8 }}>{error}</div>}
        {success && <div style={{ marginTop: 16, color: '#48bb78', fontWeight: 500, background: '#f0fff4', padding: 12, borderRadius: 8 }}>{success}</div>}
      </form>
      <div style={{ marginTop: 24, color: '#718096' }}>
        Already have an account?{' '}
        <span onClick={onSwitch} style={{ color: '#F27438', cursor: 'pointer', fontWeight: 600, textDecoration: 'underline' }}>
          Login
        </span>
      </div>
    </div>
  );
}

export default Register;
