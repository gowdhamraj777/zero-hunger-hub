import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PackageSearch, CheckCircle, XCircle, MapPin, Clock, Info, X } from 'lucide-react';
import { useFood } from '../context/FoodContext';
import { useAuth } from '../hooks/useAuth';
import MapComponent from '../components/MapComponent';

const NGODashboard = () => {
    const { foods, acceptFoodByNGO, rejectFoodByNGO } = useFood();
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('available'); // available, accepted
    const [viewPhoto, setViewPhoto] = useState(null); // url of image to view

    const isExpired = (createdAt) => {
        const createdDate = new Date(createdAt);
        const now = new Date();
        const diffInHours = (now - createdDate) / (1000 * 60 * 60);
        return diffInHours > 3; 
    };

    const ngoFoods = foods.filter(food => {
        if (activeTab === 'available') {
            return food.status === 'available' && !food.ngoAcceptedBy && !isExpired(food.createdAt);
        }
        if (activeTab === 'accepted') {
            return food.ngoAcceptedBy === (user?.identifier || user?.email);
        }
        return true;
    });

    const handleAccept = (foodId) => {
        acceptFoodByNGO(
            foodId, 
            user?.identifier || "Registered NGO", 
            user?.identifier || user?.email,
            user?.address || "Address not provided"
        );
    };

    const handleReject = (foodId) => {
        rejectFoodByNGO(foodId);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">NGO Dashboard</h1>
                        <p className="mt-2 text-slate-600 dark:text-slate-400 font-medium">
                            Manage your food collections and discoveries.
                        </p>
                    </motion.div>
                    
                    <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-1.5 rounded-2xl shadow-sm border dark:border-slate-700 w-full md:w-auto">
                        {['available', 'accepted'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-grow md:flex-initial px-6 py-2 rounded-xl text-sm font-bold transition-all capitalize ${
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

                <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8">
                    {/* List Section */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <AnimatePresence mode="popLayout">
                                {ngoFoods.length > 0 ? (
                                    ngoFoods.map((food) => (
                                        <motion.div 
                                            key={food.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group"
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    {food.image && (
                                                        <button 
                                                            onClick={() => setViewPhoto(food.image)}
                                                            className="relative shrink-0 group/img focus:outline-none"
                                                        >
                                                            <img src={food.image} alt="" className="w-14 h-14 rounded-2xl object-cover border border-slate-100 dark:border-slate-700 group-hover/img:brightness-75 transition-all" />
                                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none">
                                                                <PackageSearch className="h-4 w-4 text-white" />
                                                            </div>
                                                        </button>
                                                    )}
                                                    <div>
                                                        <h4 className="font-bold text-slate-900 dark:text-slate-50 text-lg leading-tight">{food.title}</h4>
                                                        <p className="text-xs font-bold text-primary uppercase tracking-widest mt-1">{food.type}</p>
                                                    </div>
                                                </div>
                                                <div className="bg-slate-100 dark:bg-slate-700/50 px-3 py-1 rounded-full text-[10px] font-black text-slate-500 uppercase">
                                                    Serves {food.servings}
                                                </div>
                                            </div>

                                            <div className="space-y-3 mb-6 text-sm">
                                                <div className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                                                    <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-slate-400" />
                                                    <span className="font-medium">{food.address}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                                    <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                                                    <span className="font-medium">Ready by {food.pickupTime}</span>
                                                </div>
                                            </div>

                                            {activeTab === 'available' ? (
                                                <div className="grid grid-cols-2 gap-3">
                                                    <button 
                                                        onClick={() => handleAccept(food.id)}
                                                        className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-2xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                                                    >
                                                        <CheckCircle className="h-4 w-4" />
                                                        Accept
                                                    </button>
                                                    <button className="flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 py-3 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-all">
                                                        <Info className="h-4 w-4" />
                                                        Details
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-3">
                                                    <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 p-4 rounded-2xl flex items-center gap-3">
                                                        <div className="bg-emerald-500 p-2 rounded-full">
                                                            <CheckCircle className="h-4 w-4 text-white" />
                                                        </div>
                                                        <div>
                                                            <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">Accepted by You</p>
                                                            <p className="text-[10px] text-emerald-600/70 dark:text-emerald-400/70">Awaiting volunteer collection</p>
                                                        </div>
                                                    </div>
                                                    <button 
                                                        onClick={() => handleReject(food.id)}
                                                        className="flex items-center justify-center gap-2 text-rose-500 font-bold text-sm hover:text-rose-600 transition-colors"
                                                    >
                                                        <XCircle className="h-4 w-4" />
                                                        Cancel Acceptance
                                                    </button>
                                                </div>
                                            )}
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="col-span-full text-center py-20 bg-white dark:bg-slate-800 rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-700 shadow-inner">
                                        <PackageSearch className="h-16 w-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-2">No {activeTab} Donations</h3>
                                        <p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                                            {activeTab === 'available' 
                                                ? "There are currently no available food donations in the system." 
                                                : "You haven't accepted any food yet. Check the available tab!"}
                                        </p>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                    
                    {/* Map Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white dark:bg-slate-800 rounded-[2rem] p-6 border border-slate-100 dark:border-slate-700 shadow-sm sticky top-24">
                            <h3 className="font-bold text-slate-900 dark:text-slate-50 mb-4 flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-primary" />
                                Discovery Map
                            </h3>
                            <div className="h-[400px] rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700">
                                <MapComponent 
                                    center={[11.6643, 78.1460]}
                                    zoom={12} 
                                    markers={foods.filter(f => f.status === 'available').map(f => ({
                                        position: [11.6643 + (Math.random() - 0.5) * 0.1, 78.1460 + (Math.random() - 0.5) * 0.1],
                                        title: f.title,
                                        popup: f.address,
                                        type: 'food'
                                    }))} 
                                />
                            </div>
                            <div className="mt-4 p-4 bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/10">
                                <p className="text-[10px] font-bold text-primary uppercase mb-1">Logistics Note</p>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-tight">
                                    Markers show approximate locations. Exact address is provided upon acceptance.
                                </p>
                            </div>
                        </div>
                    </div>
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
                            <img src={viewPhoto} alt="Food Preview" className="w-full h-auto rounded-2xl shadow-2xl" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NGODashboard;
