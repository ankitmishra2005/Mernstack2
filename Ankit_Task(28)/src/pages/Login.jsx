import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    if (!email || !password) {
      setMessage('Please enter your email and password.');
      return;
    }
    setMessage('Demo login successful! Welcome back.');
    window.setTimeout(() => navigate('/dashboard'), 700);
  }

  return (
    <main className="auth-page">
      <section className="auth-art">
        <span className="auth-brand">NORTHSTAR JOURNAL</span>
        <div><span className="small-label">A SPACE FOR IDEAS</span><h1>Find your<br /><em>next story.</em></h1><p>Thoughtful reads for curious minds.</p></div>
        <span className="auth-art-foot">READ · REFLECT · REPEAT</span>
      </section>
      <section className="auth-panel">
        <div className="auth-form-wrap">
          <span className="small-label">WELCOME BACK</span>
          <h2>Log in to your account</h2>
          <p className="auth-subtitle">Good to see you again. Enter your details below.</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <input id="login-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label htmlFor="login-password">Password</label>
            <input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button className="primary-button full-button" type="submit">Log in <span>↗</span></button>
          </form>
          {message && <p className="form-message" role="status">{message}</p>}
          <p className="auth-switch">New to Northstar? <Link to="/signup">Create an account</Link></p>
          <Link to="/dashboard" className="back-link">← Back to dashboard</Link>
        </div>
      </section>
    </main>
  );
}