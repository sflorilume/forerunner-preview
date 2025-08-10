import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Auth() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOtp({ email });
      if (error) throw error;
      alert('Check your email for the login link!');
    } catch (error) {
      alert(error.error_description || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold mb-4">Prayer & Cycle Tracker</h1>
      <p className="mb-4">Sign in via magic link with your email below</p>
      <form onSubmit={handleLogin} className="w-full max-w-sm">
        <input
          className="w-full p-2 mb-4 border rounded"
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="w-full p-2 bg-green-500 text-white rounded" disabled={loading}>
          {loading ? <span>Loading...</span> : <span>Send magic link</span>}
        </button>
      </form>
    </div>
  );
}
