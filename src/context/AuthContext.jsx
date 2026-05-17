import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to fetch the profile from the public.profiles table
  const fetchProfile = async (authUserId, activeProfileId = null) => {
    try {
      let query = supabase.from('profiles').select('*');
      
      if (activeProfileId) {
        query = query.eq('id', activeProfileId).single();
      } else {
        query = query.eq('auth_id', authUserId).order('created_at', { ascending: false }).limit(1).maybeSingle();
      }

      const { data, error } = await query;

      if (error && error.code !== 'PGRST116') {
        console.warn("Profile fetch warning:", error.message);
      }
      return data;
    } catch (err) {
      console.error("Error fetching profile:", err);
      return null;
    }
  };

  useEffect(() => {
    // Check active sessions and subscribe to auth changes
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        const activeProfileId = localStorage.getItem('activeProfileId');
        // Fetch asynchronously without blocking initialization
        fetchProfile(session.user.id, activeProfileId).then(profile => {
          setUserProfile(profile);
          if (profile) {
            localStorage.setItem('activeProfileId', profile.id);
          }
          setUser({
            ...session.user,
            role: profile?.role || 'donor',
            identifier: profile?.username || session.user.email || 'User'
          });
        }).catch(err => {
          console.error("Auth init fetch profile error:", err);
        }).finally(() => {
          setLoading(false);
        });
      } else {
        setUser(null);
        setUserProfile(null);
        setLoading(false);
      }
    }).catch(err => {
      console.error("Auth getSession error:", err);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) {
        const activeProfileId = localStorage.getItem('activeProfileId');
        // Fire and forget so we don't block supabase's internal event emitter
        fetchProfile(session.user.id, activeProfileId).then(profile => {
          setUserProfile(profile);
          if (profile) {
            localStorage.setItem('activeProfileId', profile.id);
          }
          setUser({
            ...session.user,
            role: profile?.role || 'donor',
            identifier: profile?.username || session.user.email || 'User'
          });
        }).catch(err => {
          console.error("Auth state change fetch profile error:", err);
        }).finally(() => {
          setLoading(false);
        });
      } else {
        setUser(null);
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkUsernameAvailability = async (username) => {
    if (!username || username.length < 3) return true;
    const { data, error } = await supabase
      .from('profiles')
      .select('username')
      .eq('username', username)
      .maybeSingle();
    
    if (error) return false;
    return !data; // Returns true if username is NOT found (available)
  };

  // Fail-Safe: Helper to wrap promises with a timeout
  const withTimeout = (promise, errorMessage, timeoutMs = 20000) => {
    return Promise.race([
      promise,
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error(`Slow Response: ${errorMessage}. This often happens due to database trigger delays or poor connection.`)), timeoutMs)
      )
    ]);
  };

  const completeProfile = async (username, password, fullName, role, extraData = {}) => {
    try {
      // 1. Update the auth password
      const { error: authError } = await withTimeout(
        supabase.auth.updateUser({ password }),
        "Updating password took too long"
      );
      if (authError) throw authError;

      // 2. Create the profile in the public table
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (!currentUser) throw new Error("No authenticated user found");

      const { data: newProfile, error: profileError } = await withTimeout(
        supabase
          .from('profiles')
          .insert({
            auth_id: currentUser.id,
            username,
            email: currentUser.email,
            full_name: fullName,
            role: role || 'donor',
            ...extraData
          })
          .select()
          .single(),
        "Saving profile took too long"
      );

      if (profileError) throw profileError;
      
      localStorage.setItem('activeProfileId', newProfile.id);
      
      // Refresh local profile
      const profile = await fetchProfile(currentUser.id, newProfile.id);
      setUserProfile(profile);
      return { success: true, profile: newProfile };
    } catch (err) {
      console.error("Profile setup error:", err);
      return { success: false, error: err.message };
    }
  };

  const signInByUsername = async (identifier, password) => {
    try {
      setLoading(true);
      let email = identifier;

      // 1. If it's not an email, it must be a username. Look up the email.
      if (!identifier.includes('@')) {
        const { data, error: lookupError } = await withTimeout(
          supabase
            .from('profiles')
            .select('id, email')
            .eq('username', identifier)
            .maybeSingle(),
          "Looking up username took too long"
        );

        if (lookupError || !data?.email) {
          throw new Error("Username not found. Please check your spelling or use your registered email.");
        }
        email = data.email;
        localStorage.setItem('activeProfileId', data.id);
      } else {
        localStorage.removeItem('activeProfileId');
      }

      // 2. Sign in with the resolved email and password
      const { data: signData, error: signError } = await withTimeout(
        supabase.auth.signInWithPassword({
          email,
          password
        }),
        "Sign in attempt took too long"
      );

      if (signError) throw signError;
      return { success: true, user: signData.user };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const loginContext = async (roleName, identifier) => {
    // Just update local user state for immediate UI response
    setUser(prev => ({ 
      ...prev, 
      role: roleName, 
      identifier: identifier || prev?.email 
    }));
  };

  const forgotPassword = async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/login',
      });
      if (error) throw error;
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const updatePassword = async (newPassword) => {
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const logoutContext = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setUserProfile(null);
    localStorage.removeItem('userRole');
    localStorage.removeItem('activeProfileId');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      userProfile, 
      session, 
      loading, 
      loginContext, 
      logoutContext,
      checkUsernameAvailability,
      completeProfile,
      signInByUsername,
      forgotPassword,
      updatePassword
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
