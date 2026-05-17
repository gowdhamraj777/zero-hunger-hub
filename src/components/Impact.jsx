import { motion } from 'framer-motion';

const stats = [
  { value: '2.5M+', label: 'Meals Saved' },
  { value: '850K', label: 'Lbs Food Rescued' },
  { value: '450+', label: 'Active NGOs' },
  { value: '12K+', label: 'Volunteers' }
];

const Impact = () => {
  return (
    <section id="impact" className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-emerald-100 uppercase mb-3">Our Footprint</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white">Making Tangible Impact</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              key={idx}
              className="text-center"
            >
              <div className="text-4xl md:text-6xl font-black text-white mb-2 drop-shadow-md">{stat.value}</div>
              <div className="text-emerald-100 font-medium text-lg md:text-xl">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
