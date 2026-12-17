import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    if (password.length < 6) {
      setMessage('Password must contain at least 6 characters.');
      return;
    }
    setMessage('Your demo account has been created!');
    window.setTimeout(() => navigate('/dashboard'), 700);
  }

  return (
    <main className="auth-page">
      <section className="auth-art signup-art">
        <span className="auth-brand">NORTHSTAR JOURNAL</span>
        <div><span className="small-label">JOIN THE COMMUNITY</span><h1>Every reader<br />has a <em>story.</em></h1><p>Make space for inspiration, one page at a time.</p></div>
        <span className="auth-art-foot">READ · REFLECT · REPEAT</span>
      </section>
      <section className="auth-panel">
        <div className="auth-form-wrap">
          <span className="small-label">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">Join our community of curious readers.</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="signup-name">Full name</label>
            <input id="signup-name" type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
            <label htmlFor="signup-email">Email address</label>
            <input id="signup-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label htmlFor="signup-password">Password</label>
            <input id="signup-password" type="password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} minLength="6" required />
            <button className="primary-button full-button" type="submit">Create account <span>↗</span></button>
          </form>
          {message && <p className="form-message" role="status">{message}</p>}
          <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
          <Link to="/dashboard" className="back-link">← Back to dashboard</Link>
        </div>
      </section>
    </main>
  );
}