'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function EmailSignup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email) {
      setError('Please enter your email address.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
      } else {
        router.push(data.listenPath || '/listen');
        return;
      }
    } catch {
      setError('Something went wrong. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: 'left', background: 'white', border: '1px solid #e5e7eb', borderRadius: 12, padding: '1.5rem' }}>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
        First name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="given-name"
          style={{ display: 'block', width: '100%', marginTop: 6, padding: '10px 14px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 14 }}
        />
      </label>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', margin: '12px 0 6px' }}>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
          style={{ display: 'block', width: '100%', marginTop: 6, padding: '10px 14px', borderRadius: 8, border: '1px solid #d1d5db', fontSize: 14 }}
        />
      </label>
      {error && <p style={{ color: '#dc2626', fontSize: 13, margin: '10px 0 0' }}>{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        style={{
          marginTop: 14,
          backgroundColor: '#1a7268',
          color: 'white',
          border: 'none',
          borderRadius: 8,
          padding: '12px 22px',
          fontSize: 15,
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        {submitting ? 'Joining...' : 'Join the list'}
      </button>
    </form>
  );
}
