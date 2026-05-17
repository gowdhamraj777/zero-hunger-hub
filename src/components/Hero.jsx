import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const slides = [
  '/slideshow/slide1.png',
  '/slideshow/slide2.png',
  '/slideshow/slide3.png',
  '/slideshow/slide4.png',
  '/slideshow/slide5.png',
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center bg-white dark:bg-slate-950 transition-colors duration-500">
      
      {/* Background Slideshow Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={currentSlide}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ 
                x: { type: "tween", duration: 1.2, ease: [0.4, 0, 0.2, 1] },
                opacity: { duration: 1 }
            }}
            className="absolute inset-0"
          >
            <img 
              src={slides[currentSlide]}
              alt={`Zero Hunger Mission ${currentSlide + 1}`} 
              className="w-full h-full object-cover object-center scale-100 dark:brightness-[0.45] dark:contrast-[1.1] transition-all duration-700"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Subtle Darkening Overlays */}
        <div className="absolute inset-0 bg-white/25 dark:bg-black/15 pointer-events-none transition-colors duration-700"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/5 dark:from-slate-950 dark:via-transparent dark:to-transparent pointer-events-none transition-colors"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/5 dark:from-black/15 dark:via-transparent dark:to-black/35 pointer-events-none"></div>
      </div>

      {/* Content Layer - Forced on top */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-12">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-slate-800/90 text-orange-600 dark:text-orange-400 font-black text-sm mb-4 border border-orange-200 dark:border-orange-500/30 shadow-2xl backdrop-blur-md"
          >
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
            Robinhood Policy – Serve the scarcity with surplus
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 dark:text-slate-50 tracking-tight leading-[1.05] drop-shadow-[0_4px_35px_rgba(255,255,255,1)] dark:drop-shadow-[0_4px_35px_rgba(0,0,0,1)]"
          >
            Connecting extra food to <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-500 underline decoration-primary/30">empty plates</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-3xl text-slate-900 dark:text-slate-100 max-w-3xl mx-auto leading-relaxed font-bold drop-shadow-[0_2px_15px_rgba(255,255,255,1)] dark:drop-shadow-[0_2px_15px_rgba(0,0,0,1)]"
          >
            — quickly, safely, and with purpose.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <Link to="/login" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white px-10 py-5 rounded-full font-black text-xl hover:bg-primary-dark transition-all shadow-2xl shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-2 ring-4 ring-primary/20 backdrop-blur-sm">
                Log In to Platform
              </button>
            </Link>
          </motion.div>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-3 mt-12 relative z-20">
            {slides.map((_, i) => (
              <div 
                key={i} 
                className={`h-2 rounded-full transition-all duration-500 ${i === currentSlide ? 'w-8 bg-primary shadow-lg shadow-primary/50' : 'w-2 bg-slate-300 dark:bg-slate-700'}`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
