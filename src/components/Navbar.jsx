import { useState, useEffect, useRef } from 'react';
import { Menu, X, Heart, UserCircle2, LogOut, Sun, Moon, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const { user, logoutContext } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logoutContext();
    setProfileOpen(false);
    setMobileMenuOpen(false);
  };

  const navBg = 'glass-panel py-3 shadow-xl bg-white/95 dark:bg-slate-950/95 border-b border-slate-100 dark:border-slate-800 backdrop-blur-md';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 cursor-pointer"
            >
              <img 
                src="/logo.png" 
                alt="Logo Icon" 
                className="h-10 w-auto object-contain transition-transform hover:scale-105 rounded-xl border border-slate-200/50 dark:border-slate-700/50" 
              />
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-slate-50">Zero Hunger Hub</span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link to="/" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors">Home</Link>
            
            {(!user || user.role === 'donor' || user.role === 'admin') && (
              <Link to="/donate-food" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors">Donate Food</Link>
            )}
            
            <Link to="/donate-money" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors">Donate Funds</Link>
            
            {(!user || user.role === 'worker' || user.role === 'admin') && (
               <Link to="/worker" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors">Worker Area</Link>
            )}

            {(!user || user.role === 'ngo' || user.role === 'admin') && (
               <Link to="/ngo" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light transition-colors">NGO Dashboard</Link>
            )}

            {user?.role === 'admin' && (
              <Link to="/admin" className="text-rose-500 font-bold hover:text-rose-400 transition-colors">Admin Dashboard</Link>
            )}

            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme} 
              className="p-2 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light transition-all rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Auth section */}
            {!user ? (
              <div className="flex items-center gap-4 border-l pl-4 border-slate-200 dark:border-slate-700">
                <Link to="/login" className="text-primary dark:text-primary-light font-semibold hover:text-primary-dark transition-colors px-2">Login</Link>
              </div>
            ) : (
              <div className="relative border-l pl-4 border-slate-200 dark:border-slate-700" ref={dropdownRef}>
                 <button 
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 py-2 px-4 rounded-full transition-colors group"
                 >
                    <UserCircle2 className="h-5 w-5 text-slate-500 dark:text-slate-300 group-hover:text-primary dark:group-hover:text-primary-light" />
                    <span className="font-semibold text-slate-700 dark:text-slate-200 capitalize">{user.role}</span>
                 </button>

                 <AnimatePresence>
                   {profileOpen && (
                     <motion.div 
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: 10 }}
                       className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 py-2 flex flex-col overflow-hidden"
                     >
                        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 mb-2">
                          <p className="text-xs font-semibold text-slate-400">LOGGED IN AS</p>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-50 line-clamp-1">{user.identifier}</p>
                        </div>
                        <Link to="/profile" className="px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-between transition-colors w-full text-left font-medium">
                          My Profile
                          <UserCircle2 className="h-4 w-4" />
                        </Link>
                        <button 
                          onClick={handleLogout}
                          className="px-4 py-2 text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-slate-700 flex items-center justify-between transition-colors w-full text-left font-medium mt-1 border-t border-slate-50 dark:border-slate-700/50 pt-2"
                        >
                          Sign Out
                          <LogOut className="h-4 w-4" />
                        </button>
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button 
              onClick={toggleTheme} 
              className="text-slate-500 dark:text-slate-400 p-2"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 dark:text-slate-300 p-2">
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 shadow-xl absolute w-full overflow-hidden"
          >
            <div className="px-4 py-4 space-y-4 flex flex-col text-center divide-y divide-slate-50 dark:divide-slate-800">
              
              {user && (
                 <div className="py-4 bg-slate-50 dark:bg-slate-800 rounded-xl mb-2 flex flex-col items-center justify-center gap-3">
                   <div className="flex items-center gap-3">
                     <UserCircle2 className="h-6 w-6 text-slate-500 dark:text-slate-300" />
                     <div className="text-left leading-tight">
                       <p className="text-sm font-bold text-slate-900 dark:text-slate-50">{user.identifier}</p>
                       <p className="text-xs font-bold text-primary capitalize">{user.role}</p>
                     </div>
                   </div>
                   <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="mt-2 text-sm text-primary dark:text-primary-light font-medium">
                     Edit Profile
                   </Link>
                 </div>
              )}

              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 dark:text-slate-300 font-medium py-3">Home</Link>
              
              {(!user || user.role === 'donor' || user.role === 'admin') && (
                <Link to="/donate-food" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 dark:text-slate-300 font-medium py-3">Donate Food</Link>
              )}
              
              <Link to="/donate-money" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 dark:text-slate-300 font-medium py-3">Donate Funds</Link>
              
              {(!user || user.role === 'worker' || user.role === 'admin') && (
                <Link to="/worker" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 dark:text-slate-300 font-medium py-3">Worker Area</Link>
              )}

              {(!user || user.role === 'ngo' || user.role === 'admin') && (
                <Link to="/ngo" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 dark:text-slate-300 font-medium py-3">NGO Dashboard</Link>
              )}
              
              {user?.role === 'admin' && (
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block text-rose-500 hover:text-rose-400 font-bold py-3">Admin Dashboard</Link>
              )}

              <div className="pt-2">
                {!user ? (
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <button className="bg-primary text-white px-5 py-3 rounded-full font-medium w-full shadow-md mt-2 hover:bg-primary-dark">
                      Log In / Sign Up
                    </button>
                  </Link>
                ) : (
                  <button 
                    onClick={handleLogout}
                    className="bg-rose-50 dark:bg-slate-800 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30 px-5 py-3 rounded-full font-medium w-full mt-2 flex items-center justify-center gap-2 hover:bg-rose-100 dark:hover:bg-slate-700"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
