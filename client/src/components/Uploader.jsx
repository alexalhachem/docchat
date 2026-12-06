import { useState } from 'react';

function Uploader({ onUploaded, currentTitle }) {
  const [status, setStatus] = useState('');

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setStatus(`Reading "${file.name}"…`);
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', credentials: 'include', body: form });
    const data = await res.json();
    if (data.error) setStatus(data.error);
    else { setStatus(`Loaded "${data.title}" (${data.chars} characters).`); onUploaded(data.id); }
  }

  return (
    <div className="uploader">
      <label className="dropzone">
        <span className="dropzone-icon">⇪</span>
        <span className="dropzone-title">Choose a document</span>
        <span className="dropzone-sub">PDF, .txt or .md</span>
        <input type="file" accept=".pdf,.txt,.md" onChange={handleFile} style={{ display: 'none' }} />
      </label>
      <p className="doc-status" role="status">
        {status || (currentTitle ? `Current document: ${currentTitle}` : 'No document loaded yet.')}
      </p>
    </div>
  );
}

export default Uploader;
