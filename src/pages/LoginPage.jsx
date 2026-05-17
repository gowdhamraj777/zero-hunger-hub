import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, ArrowRight, ShieldCheck, ArrowLeft, Loader2, Heart, Truck, ShieldAlert, Users, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../supabaseClient';

const LoginPage = () => {
  const navigate = useNavigate();
  const { 
    loginContext, 
    checkUsernameAvailability, 
    completeProfile, 
    signInByUsername,
    forgotPassword,
    updatePassword 
  } = useAuth();
  
  // App States
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [step, setStep] = useState(1); // steps vary by mode
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form Data
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('donor');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isUsernameAvailable, setIsUsernameAvailable] = useState(null);
  const [address, setAddress] = useState(''); // Only for NGO
  const [availableProfiles, setAvailableProfiles] = useState([]);

  // --- Handlers ---

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await signInByUsername(email, password); // 'email' variable now holds username or email
      if (!res.success) throw new Error(res.error);
      
      if (email.includes('@')) {
        const { data: profiles } = await supabase.from('profiles').select('*').eq('auth_id', res.user.id);
        if (profiles && profiles.length > 1) {
          setAvailableProfiles(profiles);
          setAuthMode('select_profile');
          setLoading(false);
          return;
        } else if (profiles && profiles.length === 1) {
          localStorage.setItem('activeProfileId', profiles[0].id);
        }
      }
      
      navigateByRole(res.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: true }
      });
      if (otpError) throw otpError;
      setStep(2); // Go to OTP verification
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // 1. Verify the OTP with a safety timeout
      const verifyPromise = supabase.auth.verifyOtp({
        email,
        token: otp.join(''),
        type: 'email'
      });

      // 20-second safety timeout
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Slow Response: Verification is taking too long. Please try refreshing the page; you may already be logged in.')), 20000)
      );

      const { data, error: verifyError } = await Promise.race([verifyPromise, timeoutPromise]);
      
      if (verifyError) throw verifyError;

      // 2. IMPORTANT: Instead of waiting for a slow profile check here, 
      // we check the global AuthContext state which is already reacting 
      // to the new session.
      
      // We give the DB a tiny moment (1s) to settle, then check if we need more info.
      setTimeout(async () => {
        const { data: profiles } = await supabase.from('profiles').select('*').eq('auth_id', data.user.id);
        if (profiles && profiles.length > 0) {
          if (profiles.length === 1) {
            localStorage.setItem('activeProfileId', profiles[0].id);
            navigateByRole(data.user);
          } else {
            setAvailableProfiles(profiles);
            setAuthMode('select_profile');
            setLoading(false);
          }
        } else {
          setAuthMode('signup');
          setStep(3); // Go to Profile Setup
          setLoading(false);
        }
      }, 1000);

    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleCompleteProfile = async (e) => {
    e.preventDefault();
    if (!isUsernameAvailable) return setError("Please choose a different username");
    
    setLoading(true);
    setError(null);
    try {
      // Pass the address ONLY if the role is NGO to keep data clean
      const extraData = role === 'ngo' ? { address } : { address: null };
      const res = await completeProfile(username, password, fullName, role, extraData);
      if (!res.success) throw new Error(res.error);
      
      // Navigate to dashboard
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      navigateByRole(currentUser);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Debounced Username Check
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (username.length >= 3) {
        setLoading(true);
        const available = await checkUsernameAvailability(username);
        setIsUsernameAvailable(available);
        setLoading(false);
      } else {
        setIsUsernameAvailable(null);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [username]);

  const handleUsernameChange = (val) => {
    // Only allow alphanumeric and underscores
    const sanitized = val.toLowerCase().replace(/[^a-z0-9_]/g, '');
    setUsername(sanitized);
  };

  const navigateByRole = async (user) => {
    setLoading(true);
    try {
       const activeProfileId = localStorage.getItem('activeProfileId');
       let query = supabase.from('profiles').select('id, role, username, full_name').eq('auth_id', user.id);
       if (activeProfileId) {
         query = query.eq('id', activeProfileId);
       } else {
         query = query.order('created_at', { ascending: false }).limit(1);
       }

       const { data: profile } = await Promise.race([
         query.maybeSingle(),
         new Promise((_, reject) => setTimeout(() => reject(new Error('Slow Response: Failed to determine user role in time.')), 15000))
       ]);
       
       if (profile && !activeProfileId) {
           localStorage.setItem('activeProfileId', profile.id);
       }
       
       const userRole = profile?.role || 'donor';
       const identifier = profile?.username || profile?.full_name || user.email;
       
       // Force global state update so navbar reflects changes immediately
       loginContext(userRole, identifier);
       
       if (userRole === 'donor') navigate('/donate-food');
       else if (userRole === 'worker') navigate('/worker');
       else if (userRole === 'ngo') navigate('/ngo');
       else if (userRole === 'admin') navigate('/admin');
       else navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) document.getElementById(`otp-${index + 1}`)?.focus();
  };

  // --- Render Helpers ---

  const handleSendResetOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { success, error: resetError } = await forgotPassword(email);
      if (!success) throw new Error(resetError);
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyResetOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token: otp.join(''),
        type: 'recovery'
      });
      if (verifyError) throw verifyError;
      setStep(3); // Go to new password input
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { success, error: updateError } = await updatePassword(password);
      if (!success) throw new Error(updateError);
      
      // Password updated, log them in
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      navigateByRole(currentUser);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderForgot = () => {
    if (step === 1) return (
      <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSendResetOtp} className="space-y-4">
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold dark:text-white">Recover Password</h3>
          <p className="text-xs text-slate-500 mt-1">We'll send a recovery code to your email</p>
        </div>
        <input
          type="email" placeholder="Enter your email"
          className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-rose-500 outline-none transition-all dark:text-white"
          value={email} onChange={(e) => setEmail(e.target.value)} required
        />
        <button type="submit" className="w-full py-4 rounded-2xl bg-rose-600 text-white font-bold hover:bg-rose-700 transition-all flex justify-center items-center gap-2">
          {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Send Recovery Code'}
        </button>
        <button onClick={() => setAuthMode('login')} className="w-full text-xs font-bold text-slate-400 hover:text-slate-600">Back to Login</button>
      </motion.form>
    );

    if (step === 2) return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-bold dark:text-white">Verify Identity</h3>
          <p className="text-xs text-slate-500">Enter the recovery code sent to <b>{email}</b></p>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {otp.map((digit, i) => (
            <input
              key={i} id={`otp-${i}`}
              className="w-full aspect-square text-center text-xl font-bold rounded-xl bg-slate-100 dark:bg-slate-900 dark:text-white border-2 border-transparent focus:border-rose-500 outline-none transition-all"
              value={digit} maxLength="1" 
              onChange={(e) => handleOtpChange(i, e.target.value)}
              onKeyDown={(e) => e.key === 'Backspace' && !digit && i > 0 && document.getElementById(`otp-${i-1}`).focus()}
            />
          ))}
        </div>
        <button onClick={handleVerifyResetOtp} className="w-full py-4 rounded-2xl bg-rose-600 text-white font-bold hover:bg-rose-700 transition-all">
          {loading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Verify Code'}
        </button>
      </motion.div>
    );

    if (step === 3) return (
      <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleUpdatePassword} className="space-y-4">
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold dark:text-white">New Password</h3>
          <p className="text-xs text-slate-500 mt-1">Create a secure password for your account</p>
        </div>
        <input
          type="password" placeholder="Enter new password"
          className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
          value={password} onChange={(e) => setPassword(e.target.value)} required
        />
        <button type="submit" className="w-full py-4 rounded-2xl bg-primary text-white font-bold hover:opacity-90 transition-all">
          {loading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Set New Password'}
        </button>
      </motion.form>
    );
  };

  const renderSelectProfile = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-xl font-black text-slate-900 dark:text-white">Select Identity</h3>
        <p className="text-xs text-slate-500 mt-1">Choose which profile to use for this session</p>
      </div>
      
      <div className="space-y-3">
        {availableProfiles.map(profile => (
          <button 
            key={profile.id}
            onClick={() => {
              localStorage.setItem('activeProfileId', profile.id);
              navigateByRole({ id: profile.auth_id, email: profile.email });
            }}
            className="w-full flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary transition-all"
          >
            <div className="text-left">
              <p className="font-bold text-slate-900 dark:text-white">{profile.full_name}</p>
              <p className="text-xs text-slate-500">@{profile.username}</p>
            </div>
            <span className="text-[10px] uppercase font-bold px-2 py-1 bg-primary/10 text-primary rounded-md">
              {profile.role}
            </span>
          </button>
        ))}
        
        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white dark:bg-slate-800 px-2 text-xs text-slate-500">OR</span>
          </div>
        </div>
        
        <button 
          onClick={() => {
            setAuthMode('signup');
            setStep(3); // Jump straight to profile setup
          }}
          className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-sm"
        >
          Create New Identity
        </button>
      </div>
    </motion.div>
  );

  const renderLogin = () => (
    <motion.form 
      initial={{ opacity: 0, x: -20 }} 
      animate={{ opacity: 1, x: 0 }} 
      onSubmit={handleLogin} 
      className="space-y-4"
    >
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Username or Email</label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Username or your@email.com"
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Password</label>
        <div className="relative">
          <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="password"
            placeholder="••••••••"
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="text-right">
        <button 
          type="button" 
          onClick={() => {setAuthMode('forgot'); setStep(1); setError(null);}}
          className="text-xs font-bold text-primary hover:underline"
        >
          Forgot password?
        </button>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-2xl bg-slate-900 dark:bg-primary text-white font-bold hover:opacity-90 transition-all flex justify-center items-center gap-2 shadow-xl"
      >
        {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Access Account'}
      </button>
    </motion.form>
  );

  const renderSignup = () => {
    if (step === 1) return (
      <motion.form 
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} 
        onSubmit={handleSendOtp} className="space-y-4"
      >
        <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800/30 mb-6">
          <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium leading-relaxed">
            Verify your email with a secure code to begin your journey with Zero Hunger Hub.
          </p>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Email Address</label>
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-emerald-500 outline-none transition-all dark:text-white text-lg font-medium"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 flex justify-center items-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Send Verification Code'}
        </button>
      </motion.form>
    );

    if (step === 2) return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-bold dark:text-white">Check your mail</h3>
          <p className="text-xs text-slate-500 mt-1">Sent a code to <b>{email}</b></p>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {otp.map((digit, i) => (
            <input
              key={i} id={`otp-${i}`}
              className="w-full aspect-square text-center text-xl font-bold rounded-xl bg-slate-100 dark:bg-slate-900 dark:text-white border-2 border-transparent focus:border-primary outline-none transition-all"
              value={digit} maxLength="1" 
              onChange={(e) => handleOtpChange(i, e.target.value)}
              onKeyDown={(e) => e.key === 'Backspace' && !digit && i > 0 && document.getElementById(`otp-${i-1}`).focus()}
            />
          ))}
        </div>
        <button
          onClick={handleVerifyOtp} disabled={loading}
          className="w-full py-4 rounded-2xl bg-primary text-white font-bold hover:opacity-90 transition-all"
        >
          {loading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Confirm OTP'}
        </button>
      </motion.div>
    );

    if (step === 3) return (
      <motion.form initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} onSubmit={handleCompleteProfile} className="space-y-4">
        <div className="text-center mb-6">
          <h3 className="text-xl font-black text-slate-900 dark:text-white">Almost there!</h3>
          <p className="text-xs text-slate-500 mt-1">Help us personalize your experience</p>
        </div>
        
        {/* Role Selection inside Setup */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {['donor', 'worker', 'ngo', 'admin'].map(r => (
            <button
              key={r} type="button"
              onClick={() => setRole(r)}
              className={`py-2 text-[10px] font-bold rounded-lg border-2 transition-all uppercase tracking-wider ${role === r ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400'}`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-1 ml-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase">Unique Username</label>
              {isUsernameAvailable === true && <span className="text-[10px] text-emerald-500 font-bold">Available!</span>}
              {isUsernameAvailable === false && <span className="text-[10px] text-rose-500 font-bold">Taken</span>}
            </div>
            <input
              placeholder="@username"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
              value={username} onChange={(e) => handleUsernameChange(e.target.value)} required
            />
          </div>
          <input
            placeholder="Full Name (e.g. John Doe)"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
            value={fullName} onChange={(e) => setFullName(e.target.value)} required
          />
          <input
            type="password" placeholder="Create Password"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
            value={password} onChange={(e) => setPassword(e.target.value)} required
          />
          {role === 'ngo' && (
            <input
              placeholder="NGO Office Address"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 focus:border-primary outline-none transition-all dark:text-white"
              value={address} onChange={(e) => setAddress(e.target.value)} required
            />
          )}
        </div>

        <button
          type="submit" disabled={loading || !isUsernameAvailable}
          className="w-full py-4 rounded-2xl bg-slate-900 dark:bg-primary text-white font-bold hover:opacity-90 transition-all mt-4"
        >
          {loading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Complete Registration'}
        </button>
      </motion.form>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 sm:p-12 transition-colors duration-300">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <img src="/logo.png" alt="Logo" className="h-16 w-auto mx-auto mb-4" />
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight italic">ZERO HUNGER HUB</h2>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl shadow-slate-200 dark:shadow-black/50 p-8 sm:p-10 border border-slate-100 dark:border-slate-700/50">
          
          {/* Mode Switcher */}
          {(authMode !== 'forgot' && authMode !== 'select_profile') && (
            <div className="flex bg-slate-100 dark:bg-slate-900/50 rounded-2xl p-1.5 mb-8">
              <button 
                onClick={() => {setAuthMode('login'); setStep(1); setError(null);}}
                className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${authMode === 'login' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400'}`}
              >
                SIGN IN
              </button>
              <button 
                onClick={() => {setAuthMode('signup'); setStep(1); setError(null);}}
                className={`flex-1 py-3 text-sm font-black rounded-xl transition-all ${authMode === 'signup' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400'}`}
              >
                CREATE ACCOUNT
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {authMode === 'login' ? renderLogin() : authMode === 'signup' ? renderSignup() : authMode === 'select_profile' ? renderSelectProfile() : renderForgot()}
          </AnimatePresence>

          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 p-4 bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800/20 rounded-2xl"
            >
              <p className="text-[10px] text-rose-600 dark:text-rose-400 font-bold text-center italic">{error}</p>
            </motion.div>
          )}

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-700/50 text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Secured by Supabase Authentication
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
