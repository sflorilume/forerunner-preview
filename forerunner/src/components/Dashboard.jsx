import React from 'react';
import useAppStore from '../store';
import Calendar from './Calendar';
import CycleTracker from './CycleTracker';

export default function Dashboard() {
  const { signOut, profile } = useAppStore();

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <button 
          onClick={signOut}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Sign Out
        </button>
      </header>

      <main className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <Calendar />
        </div>
        <div className="md:col-span-1">
            {profile?.gender === 'female' && <CycleTracker />}
            {/* You can add prayer debt components here later */}
        </div>
      </main>
    </div>
  );
}