import { motion } from 'framer-motion';
import { MapPin, Users, Heart, Globe } from 'lucide-react';
import MapComponent from './MapComponent';

const LiveMapSection = () => {
    // Mock data for community pins in Salem
    const communityPins = [
        { position: [11.6643, 78.1460], title: "Salem Central Kitchen", popup: "200 meals ready" },
        { position: [11.6966, 78.1517], title: "Hasthampatti Hub", popup: "Volunteer meeting active" },
        { position: [11.6508, 78.1643], title: "Dadagapatti NGO", popup: "Receiving donations" },
        { position: [11.6496, 78.1257], title: "Suramangalam Support", popup: "Direct feeding drive" },
        { position: [11.6781, 78.1345], title: "Fairlands Center", popup: "5 Workers active" },
    ];

    return (
        <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold text-sm mb-6 border border-emerald-100 dark:border-emerald-800"
                    >
                        <Globe className="h-4 w-4 animate-spin-slow" />
                        Live Community Network
                    </motion.div>
                    <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 tracking-tight mb-6">
                        Real-Time Impact <span className="text-primary">Near You</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 font-medium">
                        See where the magic happens. Our live network connects surplus food to hungry souls in minutes, not days.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2 h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 relative group">
                        <MapComponent center={[11.6643, 78.1460]} markers={communityPins} zoom={12} />
                        <div className="absolute bottom-6 right-6 z-[400] bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-white/50 dark:border-slate-700/50">
                            <div className="flex items-center gap-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="h-8 w-8 rounded-full bg-primary border-2 border-white dark:border-slate-800 flex items-center justify-center text-[10px] font-bold text-white uppercase">
                                            U{i}
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                    <span className="text-primary">12 Active</span> Workers Now
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {[
                            { title: "Dynamic Routing", desc: "AI-powered paths for fastest delivery.", icon: MapPin, color: "bg-blue-500" },
                            { title: "Local Coordination", desc: "NGOs can track incoming donations live.", icon: Users, color: "bg-emerald-500" },
                            { title: "Transparent Impact", desc: "See exactly where your donated food goes.", icon: Heart, color: "bg-rose-500" },
                        ].map((item, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-all cursor-default group"
                            >
                                <div className={`${item.color} h-12 w-12 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                                    <item.icon className="h-6 w-6 text-white" />
                                </div>
                                <h4 className="font-bold text-slate-900 dark:text-slate-50 text-xl mb-2">{item.title}</h4>
                                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LiveMapSection;
