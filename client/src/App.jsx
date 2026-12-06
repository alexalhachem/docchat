import { useState, useEffect } from 'react';
import './App.css';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import Uploader from './components/Uploader';
import Chat from './components/Chat';

function App() {
  const [user, setUser] = useState(null);
  const [documentId, setDocumentId] = useState(null);
  const [documentTitle, setDocumentTitle] = useState('');
  const [registrationOpen, setRegistrationOpen] = useState(true);
  const [authTab, setAuthTab] = useState('login');

  useEffect(() => {
    fetch('/api/me', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => { setUser(data.user); setRegistrationOpen(data.registrationOpen); });
  }, []);

  // after login (or reload), re-select the most recent document so its history loads
  useEffect(() => {
    if (!user) return;
    fetch('/api/documents', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => {
        if (data.documents.length) {
          setDocumentId(data.documents[0].id);
          setDocumentTitle(data.documents[0].title);
        }
      });
  }, [user]);

  async function logout() {
    await fetch('/api/logout', { method: 'POST', credentials: 'include' });
    setUser(null);
    setDocumentId(null);
    setDocumentTitle('');
  }

  if (user) {
    return (
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark">✦</span>
            DocChat
          </div>
          <div className="user-pill">
            <span className="avatar">{user.name?.[0]?.toUpperCase() ?? '?'}</span>
            {user.name}
            <button className="btn btn-ghost" onClick={logout}>Log out</button>
          </div>
        </header>
        <main className="workspace">
          <div className="panel uploader">
            <div className="panel-header">
              <h3>Document</h3>
              <span className="status-dot" />
            </div>
            <Uploader onUploaded={setDocumentId} currentTitle={documentTitle} />
          </div>
          <div className="panel chat-panel">
            <Chat documentId={documentId} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="auth-shell">
      <section className="auth-hero">
        <div className="auth-hero-glow" />
        <span className="auth-hero-badge">✦ AI-powered document chat</span>
        <h1>Talk to your documents, <span className="gradient-text">instantly.</span></h1>
        <p className="lead">
          Upload a PDF or text file and ask questions in plain language — DocChat
          reads it and answers using Gemini, grounded in your own material.
        </p>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <div className="auth-tabs">
            <button
              className={`auth-tab ${authTab === 'login' ? 'active' : ''}`}
              onClick={() => setAuthTab('login')}
            >
              Log in
            </button>
            <button
              className={`auth-tab ${authTab === 'register' ? 'active' : ''}`}
              onClick={() => setAuthTab('register')}
            >
              Create account
            </button>
          </div>
          {authTab === 'login'
            ? <LoginForm onLoggedIn={setUser} />
            : <RegisterForm onLoggedIn={setUser} disabled={!registrationOpen} />}
        </div>
      </section>
    </div>
  );
}

export default App;
