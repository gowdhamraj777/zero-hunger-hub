import { motion } from 'framer-motion';
import { HeartHandshake, Quote } from 'lucide-react';

const Mission = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"></div>
            
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="/mother_teresa.png" 
                alt="Mother Teresa feeding children" 
                className="w-full h-auto object-cover aspect-[4/5] sm:aspect-square lg:aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 flex items-center gap-2 text-white bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                <HeartHandshake className="h-5 w-5 text-primary-light" />
                <span className="font-bold text-sm tracking-wide">Our Inspiration</span>
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex p-3 rounded-2xl bg-primary/10 text-primary">
              <Quote className="h-8 w-8 fill-current" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight">
              Driven by <span className="text-primary italic">Compassion</span>, <br/>
              Fuelled by Community.
            </h2>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              "Not all of us can do great things. But we can do small things with great love." 
              Inspired by the selfless service of Mother Teresa, Zero Hunger Hub is our 
              collective "small thing" aimed at solving one of humanity's largest challenges.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-full bg-emerald-500 flex-shrink-0 flex items-center justify-center text-white">
                  <span className="text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100">Zero Waste Policy</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Every gram of surplus food is a missed opportunity for a hungry soul.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-full bg-emerald-500 flex-shrink-0 flex items-center justify-center text-white">
                  <span className="text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100">Immediate Impact</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Direct matching between donors and volunteers saves precious time.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Mission;
