import React, { useEffect } from 'react';
import useAppStore from './store';
import { supabase } from './supabaseClient';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Setup from './components/Setup';

function App() {
  const { session, profile, checkUser, isDataLoaded } = useAppStore();

  useEffect(() => {
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      useAppStore.setState({ session });
      if (session?.user) {
          useAppStore.getState().fetchProfileAndCycles();
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const renderContent = () => {
      if (!isDataLoaded) {
          return <div className="text-center p-10">Loading...</div>;
      }
      if (!session) {
          return <Auth />;
      }
      if (!profile) {
          return <Setup />;
      }
      return <Dashboard key={session.user.id} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto p-4">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
