import React, { useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { REGISTERED_USERS } from '../data/authConfig';
export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  if (!isOpen) return null;
  const handleLogin = (e) => {
    e.preventDefault();
    const admin = REGISTERED_USERS.find((u) =>
      u.role === 'admin' &&
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password
    );
    if (!admin) {
      setError('Email ឬ Password របស់ Admin មិនត្រឹមត្រូវទេ!');
      return;
    }
    setEmail('');
    setPassword('');
    setError('');
    onLoginSuccess(admin);
  };
  return <>
    <div className="overlay" onClick={onClose} />
    <div className="modal">
      <div className="modal-box" style={{ textAlign: 'center' }}>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
        <div className="login-icon"><ShieldCheck size={24} /></div>
        <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Admin Login</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 20 }}>សម្រាប់អ្នកគ្រប់គ្រងហាងតែប៉ុណ្ណោះ</p>
        {error && <div className="error-banner">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Admin</label>
            <input type="email" placeholder="admin@email.com" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password}
              onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: 12 }}>ចូលជា Admin</button>
        </form>
      </div>
    </div>
  </>;
}
