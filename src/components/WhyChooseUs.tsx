import { ICONS } from '../icons';
import { motion } from 'motion/react';

const features = [
  "Explains every procedure clearly",
  "Gentle and professional doctor",
  "Warm, cooperative, and organized staff",
  "Clean and hygienic clinic environment",
  "Fast process"
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden perspective-[1000px] transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30, rotateY: 10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring" }}
            className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-700 p-8 md:p-12 shadow-2xl shadow-brand-navy/5 dark:shadow-none relative z-10"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-brand-mint/50 dark:from-brand-teal/10 to-transparent rounded-full blur-3xl -mr-20 -mt-20 opacity-60 pointer-events-none"></div>
            <h2 className="text-brand-navy dark:text-brand-teal font-bold tracking-widest uppercase text-xs mb-4">Why Ora Care?</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-brand-navy dark:text-white mb-6">Patient-Centered Excellence</h3>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              Our patients consistently praise our dedication to their comfort and health. We believe in transparent communication, pristine hygiene, and gentle care for every visit.
            </p>
            
            <ul className="space-y-4">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                  <span className="w-6 h-6 bg-brand-mint dark:bg-brand-teal/20 text-brand-teal rounded-full flex items-center justify-center text-xs shrink-0 font-bold">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            
            <div className="mt-8">
               <a href="#contact" className="inline-flex bg-brand-navy dark:bg-brand-teal hover:bg-brand-navy-light dark:hover:bg-brand-teal-dark text-white px-8 py-3 rounded-xl font-bold transition-colors">
                Book Your Visit
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -15, z: -100 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0, z: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.4, delay: 0.2 }}
            whileHover={{ scale: 1.02, rotateY: -5 }}
            className="relative h-full min-h-[500px] transform-gpu"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-brand-teal to-brand-teal-dark rounded-3xl opacity-20 transform -translate-x-6 -translate-y-6 blur-md"></div>
             <img 
               src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800&h=600" 
               alt="Modern dental clinic interior" 
               className="rounded-3xl shadow-2xl shadow-brand-navy/20 dark:shadow-none relative z-10 w-full object-cover h-full"
             />
             
             {/* Floating 3D Elements */}
             <motion.div 
               animate={{ y: [0, -15, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -right-8 top-1/4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-4 rounded-2xl shadow-xl dark:shadow-none border border-white/50 dark:border-slate-700 z-20 flex items-center gap-3"
             >
               <div className="bg-brand-mint dark:bg-brand-teal/20 text-brand-teal w-12 h-12 rounded-xl flex items-center justify-center">
                 <ICONS.ShieldCheck className="w-6 h-6" />
               </div>
               <div>
                 <p className="font-bold text-brand-navy dark:text-white text-sm">Safe & Clean</p>
                 <p className="text-xs text-slate-500 dark:text-slate-400">100% Sanitized</p>
               </div>
             </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
