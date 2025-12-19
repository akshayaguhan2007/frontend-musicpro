import React, { useState } from 'react';

export default function UploadForm({ token }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [duration, setDuration] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return setMessage('Select a file');

    const fd = new FormData();
    fd.append('audio', file);
    fd.append('title', title);
    fd.append('artist', artist);
    fd.append('duration', duration);

    try {
      const res = await fetch('/api/upload/audio', {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : undefined,
        body: fd
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || JSON.stringify(data));
      setMessage('Uploaded successfully');
    } catch (err) {
      setMessage('Upload failed: ' + err.message);
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 480 }}>
      <div>
        <label>Audio file</label>
        <input type="file" accept="audio/*" onChange={e => setFile(e.target.files[0])} />
      </div>
      <div>
        <label>Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} />
      </div>
      <div>
        <label>Artist</label>
        <input value={artist} onChange={e => setArtist(e.target.value)} />
      </div>
      <div>
        <label>Duration (seconds)</label>
        <input value={duration} onChange={e => setDuration(e.target.value)} />
      </div>
      <button type="submit">Upload & Save</button>
      <div>{message}</div>
    </form>
  );
}
