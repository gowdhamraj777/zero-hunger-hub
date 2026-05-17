import { motion } from 'framer-motion';
import { RefreshCw, LayoutList, MapPin, Zap } from 'lucide-react';

const featureList = [
  {
    icon: RefreshCw,
    title: "Real-time Matching",
    description: "Our algorithm matches surplus food with the nearest NGO instantly, reducing waste.",
    color: "text-emerald-500 bg-emerald-100",
  },
  {
    icon: LayoutList,
    title: "Easy Food Listing",
    description: "Donors can list their items in under 30 seconds with a simple, photo-first interface.",
    color: "text-blue-500 bg-blue-100",
  },
  {
    icon: MapPin,
    title: "Location-Based",
    description: "Proximity routing ensures food travels less, stays fresh, and reaches the community.",
    color: "text-orange-500 bg-orange-100",
  },
  {
    icon: Zap,
    title: "Lightning Delivery",
    description: "Coordination tools help volunteers pick up and drop off seamlessly using minimal time.",
    color: "text-purple-500 bg-purple-100",
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-wide text-secondary dark:text-secondary-light uppercase mb-3">Capabilities</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-50">Platform Features</h3>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Built with the latest technology to ensure maximum efficiency in the food rescue process.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {featureList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                key={idx}
                className="bg-white dark:bg-slate-800 rounded-3xl p-8 hover:shadow-xl hover:shadow-emerald-500/10 transition-all border border-slate-100 dark:border-slate-700 group flex flex-col sm:flex-row items-start gap-6"
              >
                <div className={`p-4 rounded-2xl flex-shrink-0 ${feature.color} dark:bg-opacity-20 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-primary dark:group-hover:text-primary-light transition-colors">{feature.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
