import React, { useEffect, useState } from "react";
import { authApi, readableError } from "./api";

const TOKEN_KEY = "task36_jwt_token";
const USER_KEY = "task36_user";

export default function App() {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || "");
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(USER_KEY) || "null"); }
    catch { return null; }
  });
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [protectedMessage, setProtectedMessage] = useState("");

  async function verifyToken(activeToken) {
    setChecking(true);
    setError("");
    try {
      const response = await authApi.protected(activeToken);
      setProtectedMessage(response.data.message);
      setUser(response.data.user);
    } catch (err) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      setToken("");
      setUser(null);
      setProtectedMessage("");
      setError(readableError(err));
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    if (token) verifyToken(token);
    // Initial token verification only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    const cleanUsername = username.trim();

    if (!cleanUsername || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setBusy(true);
    try {
      if (mode === "register") {
        const response = await authApi.register({ username: cleanUsername, password });
        setNotice(response.data.message + " Please log in.");
        setMode("login");
        setPassword("");
      } else {
        const response = await authApi.login({ username: cleanUsername, password });
        localStorage.setItem(TOKEN_KEY, response.data.token);
        localStorage.setItem(USER_KEY, JSON.stringify(response.data.user));
        setToken(response.data.token);
        setUser(response.data.user);
        setPassword("");
        setNotice(response.data.message);
        await verifyToken(response.data.token);
      }
    } catch (err) {
      setError(readableError(err));
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken("");
    setUser(null);
    setProtectedMessage("");
    setError("");
    setNotice("You have been logged out.");
    setMode("login");
  }

  return (
    <main className="page">
      <section className="auth-card">
        <div className="brand">
          <div className="brand-icon">✓</div>
          <span>TASK 36 <b>·</b> JWT AUTHENTICATION</span>
        </div>

        {token ? (
          <div className="protected-view">
            <div className="success-icon">✓</div>
            <p className="kicker">AUTHENTICATED SESSION</p>
            <h1>Welcome{user?.username ? `, ${user.username}` : ""}!</h1>
            <p className="muted">You have successfully accessed the protected route.</p>
            <div className="protected-box">
              <span className="status-dot" />
              <div>
                <strong>Protected API response</strong>
                <p>{checking ? "Verifying token..." : protectedMessage || "Loading protected content..."}</p>
              </div>
            </div>
            <div className="token-note">
              <span>JWT TOKEN</span>
              <p>Your signed token is stored in browser localStorage.</p>
            </div>
            <button className="primary-button" onClick={logout}>Log out</button>
          </div>
        ) : (
          <>
            <p className="kicker">YOUR ACCOUNT, SECURED</p>
            <h1>{mode === "login" ? "Welcome back." : "Create your account."}</h1>
            <p className="muted">
              {mode === "login"
                ? "Log in to verify your identity and access the protected area."
                : "Register with a username and password to get started."}
            </p>
            <div className="tabs">
              <button type="button" className={mode === "login" ? "tab active" : "tab"}
                onClick={() => { setMode("login"); setError(""); setNotice(""); }}>Login</button>
              <button type="button" className={mode === "register" ? "tab active" : "tab"}
                onClick={() => { setMode("register"); setError(""); setNotice(""); }}>Register</button>
            </div>
            <form onSubmit={handleSubmit}>
              <label htmlFor="username">Username</label>
              <input id="username" value={username} onChange={e => setUsername(e.target.value)}
                placeholder="Enter your username" autoComplete="username" minLength="3" maxLength="30" />
              <label htmlFor="password">Password</label>
              <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                autoComplete={mode === "login" ? "current-password" : "new-password"} minLength="6" />
              {error && <div className="alert error" role="alert">{error}</div>}
              {notice && <div className="alert success" role="status">{notice}</div>}
              <button className="primary-button" type="submit" disabled={busy}>
                {busy ? "Please wait..." : mode === "login" ? "Log in securely →" : "Create account →"}
              </button>
            </form>
            <p className="switch-copy">
              {mode === "login" ? "New here?" : "Already registered?"}{" "}
              <button type="button" className="text-button"
                onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); setNotice(""); }}>
                {mode === "login" ? "Create an account" : "Log in"}
              </button>
            </p>
          </>
        )}
        <div className="security-footer"><span>▣</span> JWT-secured API <i /> React + Express</div>
      </section>
      <p className="page-foot">BUILD SECURELY · TASK 36</p>
    </main>
  );
}
