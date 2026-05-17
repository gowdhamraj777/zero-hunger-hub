import { motion } from 'framer-motion';
import { PackagePlus, Handshake, Truck } from 'lucide-react';

const steps = [
  {
    icon: PackagePlus,
    title: "1. Donor register food",
    description: "Donor can easily list their surplus food with details, making it available for pickup.",
    color: "bg-orange-100 text-orange-600",
    iconColor: "text-orange-500",
  },
  {
    icon: Handshake,
    title: "2. Volunteer pickup",
    description: "Nearby volunteers are notified to pick up the listed food and handle the logistics.",
    color: "bg-emerald-100 text-emerald-600",
    iconColor: "text-emerald-500",
  },
  {
    icon: Truck,
    title: "3. Food Delivery",
    description: "Food is delivered to an NGO if they request it, otherwise it's distributed directly to homeless people.",
    color: "bg-blue-100 text-blue-600",
    iconColor: "text-blue-500",
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-wide text-primary dark:text-primary-light uppercase mb-3">Simple Process</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-50">How It Works</h3>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">A streamlined ecosystem ensuring food reaches those who need it, faster than ever.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-slate-100 dark:bg-slate-800 -translate-y-1/2 z-0"></div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                key={index}
                className="relative z-10 flex flex-col items-center group cursor-pointer"
              >
                <div className={`w-24 h-24 rounded-full ${step.color} border-4 border-white dark:border-slate-800 flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                  <Icon className={`w-10 h-10 ${step.iconColor}`} />
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center w-full group-hover:border-primary/20 group-hover:bg-white dark:group-hover:bg-slate-800 transition-colors duration-300">
                  <h4 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-3">{step.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
