import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Truck, Heart, Activity, CheckCircle, AlertTriangle, X, Info, MapPin, Clock, Calendar, Wallet } from 'lucide-react';
import { useFood } from '../context/FoodContext';
import MapComponent from '../components/MapComponent';

const AdminDashboard = () => {
  const { foods, monetaryDonations } = useFood();
  const [selectedDetail, setSelectedDetail] = useState(null);
  
  const totalFunds = monetaryDonations.reduce((sum, d) => sum + d.amount, 0);

  // Group foods by distribution type
  const ngoDeliveries = foods.filter(f => f.ngoName);
  const homelessDeliveries = foods.filter(f => !f.ngoName);

  const openDetail = (type, data) => {
    setSelectedDetail({ type, data });
  };

  const closeDetail = () => {
    setSelectedDetail(null);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">Admin Overview</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Global system metrics and active operations.</p>
          </motion.div>
          <div className="bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 px-4 py-2 rounded-full font-semibold flex items-center gap-2 border border-rose-200 dark:border-rose-800">
            <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            System Live
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "NGO Distributions", value: ngoDeliveries.length, icon: Truck, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" },
            { label: "Total Funds Donated", value: `₹${totalFunds.toLocaleString()}`, icon: Activity, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
            { label: "Homeless Support", value: homelessDeliveries.length, icon: Heart, color: "text-rose-500", bg: "bg-rose-100 dark:bg-rose-900/30" },
            { label: "Active Recipients", value: "12", icon: Users, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" }
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4"
            >
              <div className={`p-4 rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-slate-900 rounded-2xl shadow-sm border border-slate-800 p-6 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 className="font-bold text-lg mb-6 relative z-10">Operational Logistics Map</h3>
            
            <div className="h-[400px] relative z-10 rounded-xl overflow-hidden border border-slate-700">
               <MapComponent 
                 theme="light" 
                 center={[11.6643, 78.1460]}
                 zoom={12} 
                 markers={foods.map(f => ({
                    position: [11.6643 + (Math.random() - 0.5) * 0.1, 78.1460 + (Math.random() - 0.5) * 0.1],
                    title: f.title,
                    popup: f.address,
                    type: 'food'
                 }))}
               />
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800 relative z-10 grid grid-cols-2 gap-4">
               <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Live Workers</p>
                  <p className="text-xl font-black">24 Active</p>
               </div>
               <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Alert Signals</p>
                  <p className="text-xl font-black text-rose-400">2 Issues</p>
               </div>
            </div>
          </motion.div>

          {/* NGO Activity Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6"
          >
            <div className="flex items-center justify-between mb-6">
               <h3 className="font-bold text-lg text-slate-900 dark:text-slate-50 flex items-center gap-2">
                 <Truck className="h-5 w-5 text-purple-500" />
                 NGO Distribution Tracking
               </h3>
            </div>
            
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="border-b border-slate-50 dark:border-slate-700/50">
                        <th className="pb-4 font-bold text-sm text-slate-400">NGO Name</th>
                        <th className="pb-4 font-bold text-sm text-slate-400">Food Item</th>
                        <th className="pb-4 font-bold text-sm text-slate-400">Time</th>
                        <th className="pb-4 font-bold text-sm text-slate-400 text-right">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                     {ngoDeliveries.map((food) => (
                       <tr 
                        key={food.id} 
                        onClick={() => openDetail('ngo', food)}
                        className="group hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all cursor-pointer"
                       >
                          <td className="py-4">
                             <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-100 dark:bg-purple-900/40 rounded-lg">
                                   <Users className="h-4 w-4 text-purple-600" />
                                </div>
                                <span className="font-bold text-slate-900 dark:text-slate-50">{food.ngoName}</span>
                             </div>
                          </td>
                          <td className="py-4 font-medium text-slate-600 dark:text-slate-400">{food.title}</td>
                          <td className="py-4 text-sm text-slate-500">{food.acceptedAt ? new Date(food.acceptedAt).toLocaleTimeString() : 'N/A'}</td>
                          <td className="py-4 text-right">
                             <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${food.status === 'collected' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {food.status === 'collected' ? 'Delivered' : 'Pending'}
                             </span>
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          </motion.div>

          {/* Field Distributions Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6"
          >
            <div className="flex items-center justify-between mb-6">
               <h3 className="font-bold text-lg text-slate-900 dark:text-slate-50 flex items-center gap-2">
                 <Heart className="h-5 w-5 text-rose-500" />
                 Field Support Distributions
               </h3>
            </div>
            
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="border-b border-slate-50 dark:border-slate-700/50">
                        <th className="pb-4 font-bold text-sm text-slate-400">Area</th>
                        <th className="pb-4 font-bold text-sm text-slate-400">Food Item</th>
                        <th className="pb-4 font-bold text-sm text-slate-400">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                     {homelessDeliveries.map((food) => (
                       <tr 
                        key={food.id} 
                        onClick={() => openDetail('field', food)}
                        className="group hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all cursor-pointer"
                       >
                          <td className="py-4 font-bold text-slate-900 dark:text-slate-50 truncate max-w-[200px]">{food.address}</td>
                          <td className="py-4 text-slate-600 dark:text-slate-400">{food.title}</td>
                          <td className="py-4">
                             <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${food.status === 'collected' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {food.status === 'collected' ? 'Completed' : 'Active'}
                             </span>
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          </motion.div>

          {/* Financial Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6"
          >
            <div className="flex items-center justify-between mb-6">
               <h3 className="font-bold text-lg text-slate-900 dark:text-slate-50 flex items-center gap-2">
                 <Wallet className="h-5 w-5 text-emerald-500" />
                 Monetary Support
               </h3>
               <div className="text-xl font-black text-emerald-600">₹{totalFunds.toLocaleString()}</div>
            </div>
            
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="border-b border-slate-50 dark:border-slate-700/50">
                        <th className="pb-4 font-bold text-sm text-slate-400">Donor</th>
                        <th className="pb-4 font-bold text-sm text-slate-400">Amount</th>
                        <th className="pb-4 font-bold text-sm text-slate-400 text-right">Method</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                     {monetaryDonations.map((donation) => (
                       <tr 
                        key={donation.id} 
                        onClick={() => openDetail('fund', donation)}
                        className="group hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all cursor-pointer"
                       >
                          <td className="py-4 font-bold text-slate-900 dark:text-slate-50">{donation.donorName || 'Anonymous'}</td>
                          <td className="py-4 font-black">₹{donation.amount.toLocaleString()}</td>
                          <td className="py-4 text-right">
                             <span className="text-[10px] font-black uppercase px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-slate-600 dark:text-slate-400">{donation.method}</span>
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedDetail && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeDetail}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2rem] shadow-2xl relative border dark:border-slate-800 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-slate-50 uppercase tracking-tight">Audit Log</h3>
                  <button onClick={closeDetail} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {selectedDetail.type === 'fund' ? (
                    <div className="p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                      <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Donor Name</p>
                      <h4 className="text-xl font-bold mb-4">{selectedDetail.data.donorName || 'Anonymous'}</h4>
                      <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Impact Amount</p>
                      <h4 className="text-2xl font-black">₹{selectedDetail.data.amount.toLocaleString()}</h4>
                    </div>
                  ) : (
                    <>
                      <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Food Item</p>
                        <h4 className="text-xl font-bold">{selectedDetail.data.title}</h4>
                        <p className="text-sm text-slate-500 mt-1">{selectedDetail.data.address}</p>
                      </div>

                      {selectedDetail.type === 'ngo' && (
                        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-800/50">
                           <p className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase mb-1">Target NGO</p>
                           <p className="font-bold text-slate-900 dark:text-slate-50">{selectedDetail.data.ngoName}</p>
                           <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{selectedDetail.data.ngoAddress}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                           <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Handler</p>
                           <p className="font-bold text-xs">{selectedDetail.data.collectedBy || 'Pending'}</p>
                        </div>
                        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                           <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Status</p>
                           <p className="font-bold text-xs capitalize">{selectedDetail.data.status}</p>
                        </div>
                      </div>
                    </>
                  )}
                  
                  <button 
                    onClick={closeDetail}
                    className="w-full py-4 bg-slate-900 dark:bg-slate-700 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
                  >
                    Close Audit
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
