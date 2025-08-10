import { create } from 'zustand';
import { supabase } from './supabaseClient';

const useAppStore = create((set, get) => ({
  // STATE
  session: null,
  profile: null,
  cycleLog: [],
  isDataLoaded: false,

  // ACTIONS
  // Authentication
  setSession: (session) => set({ session }),
  checkUser: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    set({ session });
  },
  signOut: async () => {
    await supabase.auth.signOut();
    set({ session: null, profile: null, cycleLog: [], isDataLoaded: false });
  },

  // Data Fetching
  fetchProfileAndCycles: async () => {
    const user = get().session?.user;
    if (!user) return;

    set({ isDataLoaded: false });

    // Fetch profile
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    
    if (profileData) set({ profile: profileData });
    if (profileError) console.error("Profile fetch error:", profileError);

    // Fetch cycle logs
    const { data: cycleData, error: cycleError } = await supabase
      .from('cycle_logs')
      .select('*')
      .eq('user_id', user.id)
      .order('start_date', { ascending: true });

    if (cycleData) set({ cycleLog: cycleData });
    if (cycleError) console.error("Cycle log fetch error:", cycleError);
    
    set({ isDataLoaded: true });
  },

  // Cycle Actions
  logPeriodStart: async () => {
    const user = get().session?.user;
    if (!user) return;

    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('cycle_logs')
      .insert({ user_id: user.id, start_date: today })
      .select()
      .single();
    
    if (data) {
      // Refetch data to update UI immediately
      get().fetchProfileAndCycles();
    }
    if (error) console.error("Error logging period start:", error);
  },

  logPeriodEnd: async () => {
      const user = get().session?.user;
      const cycleLog = get().cycleLog;
      if (!user || !cycleLog) return;

      // Find the most recent cycle log entry that has not been ended
      const activePeriod = cycleLog.find(log => log.end_date === null);
      
      if (!activePeriod) {
          console.error("No active period found to end.");
          return;
      }

      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('cycle_logs')
        .update({ end_date: today })
        .eq('id', activePeriod.id)
        .select();

      if (data) {
          // Refetch data to update UI
          get().fetchProfileAndCycles();
      }
      if (error) console.error("Error logging period end:", error);
  }
}));

export default useAppStore;