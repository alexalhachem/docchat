import { useState } from 'react';

function RegisterForm({ onLoggedIn, disabled }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, name, password }),
    });
    const data = await res.json();
    if (data.error) setError(data.error);
    else onLoggedIn(data);
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {disabled && (
        <p className="auth-note" role="note">
          Sign-up is disabled for this educational demo — new accounts can't be
          created on the live site. Use an account made during development.
        </p>
      )}
      <div className="field">
        <label htmlFor="register-email">Email</label>
        <input id="register-email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={disabled} />
      </div>
      <div className="field">
        <label htmlFor="register-name">Name</label>
        <input id="register-name" value={name} onChange={(e) => setName(e.target.value)} disabled={disabled} />
      </div>
      <div className="field">
        <label htmlFor="register-password">Password</label>
        <input id="register-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={disabled} />
      </div>
      <button className="btn btn-primary" disabled={disabled}>Register</button>
      {error && <p className="auth-error" role="alert">{error}</p>}
    </form>
  );
}

export default RegisterForm;
