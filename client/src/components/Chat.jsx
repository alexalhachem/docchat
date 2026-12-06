import { useState, useEffect } from 'react';

function Chat({ documentId }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!documentId) return;
    fetch(`/api/history?documentId=${documentId}`, { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => setMessages(data.history.map((m) => ({ role: m.role, text: m.text }))));
  }, [documentId]);

  async function send(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    if (!documentId) { setError('Upload a document first.'); return; }
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput(''); setLoading(true); setError('');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ message: text, documentId }),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setMessages((m) => [...m, { role: 'bot', text: data.reply }]);
    } catch {
      setError('Network problem. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-label="DocChat" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div className="chat-log">
        {messages.length === 0 && !loading && (
          <p className="chat-empty">Upload a document, then ask anything about it here.</p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`bubble-row ${m.role === 'user' ? 'user' : 'bot'}`}>
            <span className="bubble-avatar">{m.role === 'user' ? 'You' : '✦'}</span>
            <div className="bubble">{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className="bubble-row bot">
            <span className="bubble-avatar">✦</span>
            <div className="bubble">
              <span className="typing-dots"><span /><span /><span /></span>
            </div>
          </div>
        )}
      </div>
      {error && <p className="chat-error" role="alert">{error}</p>}
      <form className="chat-form" onSubmit={send}>
        <input value={input} onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about this document…" aria-label="Your question" />
        <button className="btn btn-primary" disabled={loading}>Ask</button>
      </form>
      <p className="disclaimer">
        Answers are AI-generated from the file you uploaded and may be inaccurate —
        always check against the original. This is a student course project; your
        uploaded text is sent to Google's Gemini API, so don't upload sensitive or
        copyrighted material you don't have the right to use.
      </p>
    </section>
  );
}

export default Chat;
