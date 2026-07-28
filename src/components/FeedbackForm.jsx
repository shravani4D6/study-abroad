import React, { useState } from 'react';

const FeedbackForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('http://localhost:4000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, rating, message, submittedAt: new Date().toISOString() })
      });

      if (!res.ok) throw new Error('Network error');
      setStatus('sent');
      setName(''); setEmail(''); setRating(5); setMessage('');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="text-sm font-bold">Share feedback</div>
      <input className="w-full rounded-md border px-3 py-2" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="w-full rounded-md border px-3 py-2" placeholder="Email (optional)" value={email} onChange={e=>setEmail(e.target.value)} />
      <div className="flex items-center gap-2">
        <label className="text-sm">Rating</label>
        <select className="rounded-md border px-2 py-1" value={rating} onChange={e=>setRating(Number(e.target.value))}>
          {[5,4,3,2,1].map((r)=> <option key={r} value={r}>{r} ★</option>)}
        </select>
      </div>
      <textarea className="w-full rounded-md border px-3 py-2" rows={3} placeholder="Message" value={message} onChange={e=>setMessage(e.target.value)} />

      <div className="flex items-center justify-between">
        <button type="submit" disabled={status==='sending'} className="bg-[#0b6fff] text-white px-4 py-2 rounded-md">
          {status==='sending' ? 'Sending...' : 'Send Feedback'}
        </button>
        {status==='sent' && <div className="text-sm text-green-600">Thanks — received.</div>}
        {status==='error' && <div className="text-sm text-red-600">Submit failed.</div>}
      </div>
    </form>
  );
};

export default FeedbackForm;
