import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Clock, CheckCircle, PackageSearch, AlertTriangle, Timer, Heart, Users, X, Map as MapIcon } from 'lucide-react';
import { useFood } from '../context/FoodContext';
import { useAuth } from '../hooks/useAuth';
import MapComponent from '../components/MapComponent';

const WorkerDashboard = () => {
  const { userProfile } = useAuth();
  const { foods, markCollected } = useFood();
  const [activeTab, setActiveTab] = useState('all'); // all, active, expired
  const [viewPhoto, setViewPhoto] = useState(null); // url of image to view

  const isExpired = (createdAt) => {
    const createdDate = new Date(createdAt);
    const now = new Date();
    const diffInHours = (now - createdDate) / (1000 * 60 * 60);
    return diffInHours > 3; // Food expires after 3 hours for safety
  };

  const filteredFoods = foods.filter(food => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return !isExpired(food.createdAt) && food.status === 'available';
    if (activeTab === 'expired') return isExpired(food.createdAt) && food.status === 'available';
    return true;
  });

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">Worker Dashboard</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400 font-medium">
              You are viewing {foods.filter(f => f.status === 'available').length} active food requests in your area.
            </p>
          </motion.div>
          
          <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-1.5 rounded-2xl shadow-sm border dark:border-slate-700 w-full md:w-auto">
            {['all', 'active', 'expired'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-grow md:flex-initial px-4 py-2 rounded-xl text-sm font-bold transition-all capitalize ${
                  activeTab === tab 
                    ? 'bg-primary text-white shadow-md' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Pickups List */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <PackageSearch className="h-5 w-5 text-primary" />
                Live Food Queue
              </h3>
              <div className="bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
                On Duty
              </div>
            </div>
            
            <AnimatePresence mode="popLayout">
              {filteredFoods.length > 0 ? (
                filteredFoods.map((food) => {
                  const expired = isExpired(food.createdAt);
                  return (
                    <motion.div 
                      key={food.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`bg-white dark:bg-slate-800 rounded-2xl p-5 border shadow-sm transition-all relative overflow-hidden group ${
                        food.status === 'collected' 
                          ? "border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/30 dark:bg-emerald-900/10 opacity-70" 
                          : expired 
                            ? "border-rose-200 dark:border-rose-900/40 bg-rose-50/30 dark:bg-rose-900/10 hover:border-rose-300"
                            : "border-slate-100 dark:border-slate-700 hover:border-primary/40 hover:shadow-md"
                      }`}
                    >
                      {expired && food.status === 'available' && (
                        <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
                      )}

                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-start gap-3">
                          {food.image && (
                            <button 
                              onClick={() => setViewPhoto(food.image)}
                              className="relative shrink-0 flex items-center justify-center group/img focus:outline-none"
                            >
                                <img src={food.image} alt={food.title} className="w-12 h-12 rounded-lg object-cover border border-slate-100 dark:border-slate-700 group-hover/img:brightness-75 transition-all" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none">
                                    <PackageSearch className="h-4 w-4 text-white" />
                                </div>
                            </button>
                          )}
                          <div>
                            <h4 className={`font-bold ${expired && food.status === 'available' ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-slate-50'}`}>
                              {food.title}
                            </h4>
                            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 capitalize">{food.type}</p>
                          </div>
                        </div>

                        {food.status === "collected" ? (
                          <span className="text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                            <CheckCircle className="h-3 w-3" /> Collected
                          </span>
                        ) : expired ? (
                          <span className="text-[10px] font-bold bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-400 px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                            <AlertTriangle className="h-3 w-3" /> Expired
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400 px-2 py-1 rounded-full uppercase tracking-wider">
                            Serves {food.servings}
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
                        <p className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-slate-400 dark:text-slate-500" />
                          <span className="font-medium text-xs">Pickup: {food.address}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                          <span className={`font-medium ${expired && food.status === 'available' ? 'text-rose-500 dark:text-rose-400 font-bold' : ''}`}>
                             {expired ? 'Expired at' : 'Ready by'} {food.pickupTime}
                          </span>
                        </p>
                        
                        {/* Delivery Destination Section */}
                        <div className={`mt-3 p-3 rounded-xl border flex items-center gap-3 ${
                          food.ngoName 
                            ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800' 
                            : 'bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800'
                        }`}>
                           <div className={`p-2 rounded-lg ${food.ngoName ? 'bg-purple-500' : 'bg-amber-500'}`}>
                              {food.ngoName ? <Heart className="h-4 w-4 text-white" /> : <Users className="h-4 w-4 text-white" />}
                           </div>
                           <div className="overflow-hidden flex-grow">
                              <p className={`text-[10px] font-black uppercase tracking-wider ${food.ngoName ? 'text-purple-600 dark:text-purple-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                 {food.ngoName ? 'Deliver to NGO' : 'Deliver to Homeless'}
                              </p>
                              <p className="text-xs font-bold text-slate-900 dark:text-slate-50 truncate">
                                 {food.ngoName || 'Direct Field Distribution'}
                              </p>
                              {food.ngoAddress && (
                                <p className="text-[10px] mt-1 text-slate-500 dark:text-slate-400 font-medium italic line-clamp-1">
                                  Dest: {food.ngoAddress}
                                </p>
                              )}
                           </div>
                        </div>
                      </div>

                      {food.status === "available" && !expired && (
                        <button 
                          onClick={() => markCollected(food.id, userProfile?.full_name || userProfile?.username)}
                          className="w-full flex items-center justify-center gap-2 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light py-2 rounded-xl font-bold hover:bg-primary/20 dark:hover:bg-primary/30 transition-all border border-primary/20"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Mark Collected
                        </button>
                      )}

                      {expired && food.status === 'available' && (
                        <div className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-rose-900/20 rounded-xl border border-rose-100 dark:border-rose-900/30">
                          <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0" />
                          <p className="text-[11px] font-bold text-rose-800 dark:text-rose-400 leading-tight">
                            Freshness window surpassed. Verify before collection.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
                  <PackageSearch className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-500 dark:text-slate-400 font-medium">No {activeTab} pickups found.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Map Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col min-h-[400px]"
          >
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
              <h3 className="font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <Navigation className="h-5 w-5 text-emerald-500" />
                Live Routing Engine
              </h3>
              <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-1 rounded-full uppercase tracking-widest">Active Live</span>
            </div>
            
            <div className="flex-grow relative">
               <MapComponent 
                 center={[11.6643, 78.1460]}
                 zoom={13}
                 markers={foods.filter(f => f.status === 'available').map(f => ({
                    position: [11.6643 + (Math.random() - 0.5) * 0.08, 78.1460 + (Math.random() - 0.5) * 0.08],
                    title: f.title,
                    popup: f.address,
                    type: 'food'
                 }))}
               />
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t dark:border-slate-800">
               <p className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  Real-time pickup coordination active. Stay safe while driving.
               </p>
            </div>
          </motion.div>
        
        </div>
      </div>

      {/* Photo Modal */}
      <AnimatePresence>
        {viewPhoto && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
                onClick={() => setViewPhoto(null)}
            >
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white dark:bg-slate-800 p-2 rounded-3xl max-w-lg w-full relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button 
                            onClick={() => setViewPhoto(null)}
                            className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all z-10"
                        >
                            <X className="h-5 w-5" />
                        </button>
                        <img src={viewPhoto} alt="Food Info" className="w-full h-auto rounded-2xl shadow-2xl" />
                    </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default WorkerDashboard;
