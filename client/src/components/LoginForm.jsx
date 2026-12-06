import { useState } from 'react';

function LoginForm({ onLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page reloading
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // send/receive the session cookie
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.error) setError(data.error);
    else onLoggedIn(data); // tell the app we're in
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="login-email">Email</label>
        <input id="login-email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="login-password">Password</label>
        <input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button className="btn btn-primary">Log in</button>
      {error && <p className="auth-error" role="alert">{error}</p>}
    </form>
  );
}

export default LoginForm;
