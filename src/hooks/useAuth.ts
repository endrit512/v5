import { useState, useEffect, createContext, useContext } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabaseClient';

interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  country?: string;
  created_at: string;
  updated_at: string;
}

interface UserBalance {
  user_id: string;
  balance_cents: number;
  currency: string;
  last_updated: string;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  balance: UserBalance | null;
  session: Session | null;
  loading: boolean;
  freshlyVerified: boolean;
  clearFreshlyVerified: () => void;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, userData?: any) => Promise<{ error: any }>;
  signOut: () => Promise<{ error: any }>;
  resendConfirmation: (email: string) => Promise<{ error: any }>;
  refreshBalance: () => Promise<void>;
  updateBalance: (newBalanceCents: number) => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useAuthProvider = (): AuthContextType => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [balance, setBalance] = useState<UserBalance | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [freshlyVerified, setFreshlyVerified] = useState(false);

  const clearFreshlyVerified = () => setFreshlyVerified(false);

  // Fetch user profile
  const fetchProfile = async (userId: string) => {
    try {
      // Check if Supabase is properly configured
      if (import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || 
          import.meta.env.VITE_SUPABASE_ANON_KEY === 'placeholder-key') {
        console.warn('Supabase not configured - skipping profile fetch');
        return;
      }

      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error);
        return;
      }

      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  // Fetch user balance
  const fetchBalance = async (userId: string) => {
    try {
      // Check if Supabase is properly configured
      if (import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || 
          import.meta.env.VITE_SUPABASE_ANON_KEY === 'placeholder-key') {
        console.warn('Supabase not configured - skipping balance fetch');
        return;
      }

      const { data, error } = await supabase
        .from('user_balances')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching balance:', error);
        return;
      }

      setBalance(data);
    } catch (error) {
      console.error('Error fetching balance:', error);
    }
  };

  // Refresh balance
  const refreshBalance = async () => {
    if (user) {
      await fetchBalance(user.id);
    }
  };

  // Update balance
  const updateBalance = async (newBalanceCents: number) => {
    if (!user) {
      return { error: { message: 'User not authenticated' } };
    }

    try {
      const { error } = await supabase
        .from('user_balances')
        .update({ balance_cents: newBalanceCents })
        .eq('user_id', user.id);

      if (error) {
        return { error };
      }

      // Refresh balance after update
      await refreshBalance();
      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  // Sign in function
  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      return { error };
    } catch (error) {
      return { error };
    }
  };

  // Sign up function
  const signUp = async (email: string, password: string, userData?: any) => {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData || {}
        }
      });
      return { error };
    } catch (error) {
      return { error };
    }
  };

  const resendConfirmation = async (email: string) => {
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
      });
      return { error };
    } catch (error) {
      return { error };
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (!error) {
        setUser(null);
        setProfile(null);
        setBalance(null);
        setSession(null);
      }
      return { error };
    } catch (error) {
      return { error };
    }
  };

  // Initialize auth state and listen for changes
  useEffect(() => {
    let mounted = true;

    // Get initial session
    const initializeAuth = async () => {
      try {
        setLoading(true);
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error getting session:', error);
        }

        if (mounted) {
          setSession(session);
          setUser(session?.user ?? null);
          
          if (session?.user) {
            // Fetch user data in parallel but don't wait for them to complete
            fetchProfile(session.user.id).catch(console.error);
            fetchBalance(session.user.id).catch(console.error);
          }
          
          // Always set loading to false after processing session
          setLoading(false);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return;

        setSession(session);
        setUser(session?.user ?? null);

        if (event === 'SIGNED_IN' && session?.user?.email_confirmed_at) {
          const confirmedAt = new Date(session.user.email_confirmed_at).getTime();
          const now = Date.now();
          if (now - confirmedAt < 30000) {
            setFreshlyVerified(true);
          }
        }

        if (session?.user) {
          fetchProfile(session.user.id).catch(console.error);
          fetchBalance(session.user.id).catch(console.error);
        } else {
          setProfile(null);
          setBalance(null);
        }

        // Ensure loading is always false after auth state change
        setLoading(false);
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return {
    user,
    profile,
    balance,
    session,
    loading,
    freshlyVerified,
    clearFreshlyVerified,
    signIn,
    signUp,
    signOut,
    resendConfirmation,
    refreshBalance,
    updateBalance
  };
};

export { AuthContext };