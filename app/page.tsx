'use client';

import { useState, FormEvent } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setIsError(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage('Please enter a valid email address');
      setIsError(true);
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error);
        setIsError(true);
      } else {
        setMessage(data.message);
        setIsError(false);
        setEmail('');
      }
    } catch {
      setMessage('Something went wrong. Please try again.');
      setIsError(true);
    }

    setIsLoading(false);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-slate-100">
      <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-lg border-2 border-slate-300 bg-white p-8">
        <h1 className="text-3xl font-semibold">Gulp! Water Tracking App</h1>
        <p className="text-gray-600">
          Busy working and keep forgetting to drink water? Gulp is a fun water tracking app to help you stay hydrated. 
          Receive notification reminders, complete challenges, and keep your fish alive by hitting your water goals!
        </p>

        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-2 sm:flex-row sm:gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500 sm:flex-1"
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            onMouseDown={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(4px)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.boxShadow = '0px 4px 0px #0284c7';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0px 6px 0px #0284c7';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0px 4px 0px #0284c7';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            className="w-full rounded-md bg-sky-500 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 sm:w-auto"
            style={{ boxShadow: '0px 4px 0px #0284c7', transition: 'box-shadow 0.075s, transform 0.075s' }}
          >
            {isLoading ? '...' : 'Join the waitlist'}
          </button>
        </form>

        {message && (
          <p className={`text-sm ${isError ? 'text-red-500' : 'text-green-500'}`}>
            {message}
          </p>
        )}
      </div>
    </main>
  );
}
