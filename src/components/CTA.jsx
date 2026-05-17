import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl relative min-h-[400px] flex items-center"
        >
          {/* Mock Map Background */}
          <div className="absolute inset-0 z-0 opacity-40">
            <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/12.9716,77.5946,12,0/1200x600?access_token=pk.eyJ1IjoiYm9vdHNoYXAiLCJhIjoiY2p3em1qZmR4MGZhajQ0b2Z4OWZ4OWZ4In0.0_0_0_0')] bg-cover bg-center"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent"></div>
          </div>
          
          <div className="relative z-10 p-10 md:p-16 max-w-xl">
             <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-light px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-md border border-primary/20">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                Live Impact Tracking
             </div>
             <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
               Finding Hunger, <br/>
               <span className="text-primary">One Location</span> at a Time
             </h2>
             <p className="text-xl text-slate-300 mb-10 leading-relaxed">
               Our upcoming interactive map will connect donors and volunteers directly to areas in need, ensuring your contribution reaches the right hands.
             </p>
             
             <button className="bg-primary hover:bg-emerald-400 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2 group shadow-lg shadow-primary/20 hover:scale-105">
               Learn More <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </button>
          </div>

          {/* Map Decorative Elements */}
          <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2 z-10 w-80 h-80">
             <div className="relative w-full h-full">
                <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-primary/30 rounded-full animate-ping"></div>
                <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-primary/50 rounded-full flex items-center justify-center border border-primary">
                    <div className="w-4 h-4 bg-primary rounded-full"></div>
                </div>

                <div className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-secondary/30 rounded-full animate-ping delay-700"></div>
                <div className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center border border-secondary">
                    <div className="w-4 h-4 bg-secondary rounded-full"></div>
                </div>

                <div className="absolute top-1/3 right-1/3 p-4 bg-white/10 dark:bg-slate-800/40 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl scale-125">
                   <div className="flex gap-2 items-center mb-2">
                       <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                           <Heart className="w-4 h-4 text-primary" />
                       </div>
                       <div>
                           <p className="text-[10px] text-slate-400 font-bold uppercase">Recent Support</p>
                           <p className="text-sm text-white font-bold">NGO Center Hub</p>
                       </div>
                   </div>
                   <div className="h-1 w-full bg-slate-700 rounded-full overflow-hidden">
                       <div className="h-full w-2/3 bg-primary"></div>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
