import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Camera, Save, ShieldCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const UserProfilePage = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.identifier || 'Guest User',
    email: user?.identifier?.includes('@') ? user.identifier : 'user@example.com',
    phone: '+91 98765 43210',
    location: 'Chennai, Tamil Nadu',
    bio: 'Dedicated to making a difference in the community through the Zero Hunger Hub initiative.'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    // In a real app, this would persist to the backend
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">Your Profile</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage your personal information and preferences.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Avatar & Summary */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-700 text-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary/20 to-emerald-400/20"></div>
               
               <div className="relative z-10">
                 <div className="relative inline-block mb-4">
                   <div className="h-32 w-32 bg-slate-100 dark:bg-slate-700 rounded-full mx-auto flex items-center justify-center border-4 border-white dark:border-slate-800 shadow-lg overflow-hidden">
                      <User className="h-16 w-16 text-slate-400 dark:text-slate-500" />
                   </div>
                   <button className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-lg hover:bg-primary-dark transition-colors border-2 border-white dark:border-slate-800">
                     <Camera className="h-4 w-4" />
                   </button>
                 </div>

                 <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">{profileData.name}</h2>
                 <p className="text-sm font-bold text-primary uppercase tracking-widest mt-1">{user?.role || 'Guest'}</p>
                 
                 <div className="mt-6 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-xl text-xs font-bold border border-emerald-100 dark:border-emerald-900/30">
                    <ShieldCheck className="h-4 w-4" />
                    Verified Contributor
                 </div>

                 <div className="mt-8 grid grid-cols-2 gap-4 border-t dark:border-slate-700 pt-8">
                   <div className="text-center">
                     <p className="text-lg font-bold text-slate-900 dark:text-slate-50">12</p>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight">Donations</p>
                   </div>
                   <div className="text-center border-l dark:border-slate-700">
                     <p className="text-lg font-bold text-slate-900 dark:text-slate-50">45</p>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight">Impact (kg)</p>
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>

          {/* Right Column: Edit Profile Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
               <div className="px-8 py-6 border-b border-slate-50 dark:border-slate-700 flex justify-between items-center">
                 <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">Public Profile</h3>
                 <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    isEditing 
                      ? 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300' 
                      : 'bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light hover:bg-primary/20'
                  }`}
                 >
                   {isEditing ? 'Cancel' : 'Edit Profile'}
                 </button>
               </div>

               <form onSubmit={handleSave} className="p-8 space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <User className="h-3 w-3" /> Full Name
                     </label>
                     <input 
                       name="name"
                       value={profileData.name}
                       onChange={handleInputChange}
                       disabled={!isEditing}
                       className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-transparent focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-slate-900 dark:text-slate-100 disabled:opacity-60 font-medium"
                     />
                   </div>

                   <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <Mail className="h-3 w-3" /> Email Address
                     </label>
                     <input 
                       name="email"
                       value={profileData.email}
                       onChange={handleInputChange}
                       disabled={!isEditing}
                       className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-transparent focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-slate-900 dark:text-slate-100 disabled:opacity-60 font-medium"
                     />
                   </div>

                   <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <Phone className="h-3 w-3" /> Phone Number
                     </label>
                     <input 
                       name="phone"
                       value={profileData.phone}
                       onChange={handleInputChange}
                       disabled={!isEditing}
                       className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-transparent focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-slate-900 dark:text-slate-100 disabled:opacity-60 font-medium"
                     />
                   </div>

                   <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <MapPin className="h-3 w-3" /> Location
                     </label>
                     <input 
                       name="location"
                       value={profileData.location}
                       onChange={handleInputChange}
                       disabled={!isEditing}
                       className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-transparent focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-slate-900 dark:text-slate-100 disabled:opacity-60 font-medium"
                     />
                   </div>
                 </div>

                 <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">About Me</label>
                    <textarea 
                      name="bio"
                      value={profileData.bio}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      rows="4"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-transparent focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-slate-900 dark:text-slate-100 disabled:opacity-60 font-medium resize-none"
                    ></textarea>
                 </div>

                 {isEditing && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="pt-4"
                    >
                      <button 
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
                      >
                        <Save className="h-5 w-5" />
                        Save Changes
                      </button>
                    </motion.div>
                 )}
               </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
