import React, { useState, useEffect } from 'react';

export default function FeedbackGallery() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    const res = await fetch('http://localhost:5000/api/feedback');
    const data = await res.json();
    setFeedbacks(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: name, message: msg })
    });
    setName('');
    setMsg('');
    fetchFeedbacks();
    alert("Kesan terkirim! Pesan kasar akan difilter otomatis otomatis.");
  };

  return (
    <div className="mt-12 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl">
      <h2 className="text-2xl font-black mb-4 text-center">💬 Galeri Kesan & Kenangan</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-6 max-w-md mx-auto">
        <input type="text" placeholder="Nama Kamu" value={name} onChange={e=>setName(e.target.value)} className="p-3 border rounded-xl dark:bg-slate-700" required />
        <textarea placeholder="Tulis memory indahmu di sini..." value={msg} onChange={e=>setMsg(e.target.value)} className="p-3 border rounded-xl dark:bg-slate-700" required />
        <button type="submit" className="bg-purple-600 text-white font-bold p-3 rounded-xl shadow-md">Kirim Review</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {feedbacks.map((f, i) => (
          <div key={i} className="p-4 bg-pink-50 dark:bg-slate-700 rounded-xl shadow-sm border border-pink-100 dark:border-none">
            <p className="font-bold text-pink-600 dark:text-pink-400">@{f.username}</p>
            <p className="italic text-sm mt-1">"{f.message}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}