// src/components/Auth/Login.jsx
import React, { useState } from 'react';
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';

export default function Login({ user, onAuthChange }) {
  const [error, setError] = useState('');
  const auth = getAuth();
  const provider = new GoogleAuthProvider();

  const handleLogin = async () => {
    try {
      setError('');
      const result = await signInWithPopup(auth, provider);
      onAuthChange(result.user);
    } catch (err) {
      console.error("Authentication failed:", err);
      setError("Failed to securely sign in. Please try again.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      onAuthChange(null);
    } catch (err) {
      console.error("Logout failed:", err);
      setError("Failed to securely log out.");
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
      {error && <span style={{ color: '#ff4444', fontSize: '0.8rem', marginBottom: '4px' }}>{error}</span>}
      {user ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: '#aaa', fontSize: '0.9rem' }}>{user.displayName}</span>
          <button 
            onClick={handleLogout}
            style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Sign Out
          </button>
        </div>
      ) : (
        <button 
          onClick={handleLogin}
          style={{ padding: '6px 12px', backgroundColor: '#4285F4', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Sign In with Google
        </button>
      )}
    </div>
  );
}