import { ICONS } from '../icons';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={containerRef} id="home" className="relative pt-32 pb-20 overflow-hidden bg-slate-50 dark:bg-slate-900 perspective-[2000px] transition-colors duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-mint/40 dark:from-brand-teal/20 via-slate-50 dark:via-slate-900 to-white/20 dark:to-slate-800/20 z-0"></div>
      
      <motion.div style={{ y, opacity }} className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 min-h-[500px]">
          
          <motion.div 
            initial={{ opacity: 0, y: 30, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="md:col-span-8 bg-white/60 dark:bg-slate-800/60 backdrop-blur-3xl rounded-3xl border border-white dark:border-slate-700 p-8 md:p-12 flex flex-col justify-center relative overflow-hidden shadow-2xl shadow-brand-navy/5 dark:shadow-none"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-brand-teal/20 to-brand-mint/10 dark:from-brand-teal/10 dark:to-transparent rounded-full blur-3xl -mr-20 -mt-20 opacity-60"></div>
            <div className="relative z-10">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-sm border border-brand-teal/10 text-brand-teal px-4 py-2 rounded-full mb-8"
              >
                <ICONS.Star className="w-5 h-5 fill-current" />
                <span className="text-sm font-bold italic tracking-wide">4.8 / 5 Rating (79 Google Reviews)</span>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-brand-navy dark:text-white leading-[1.1] mb-6 tracking-tight">
                Your Smile,<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-teal-dark">Our Priority.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-lg leading-relaxed font-medium">
                Expert dental care in the heart of Darjeeling. Trustworthy, painless, and professional services for your family.
                <span className="block mt-4 text-xs text-brand-teal font-extrabold uppercase tracking-widest">Welcome to Premium Care</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <motion.a 
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact" 
                  className="bg-brand-navy dark:bg-white hover:bg-brand-navy-light dark:hover:bg-slate-200 text-white dark:text-brand-navy px-8 py-4 rounded-2xl font-bold text-center transition-colors shadow-xl shadow-brand-navy/20 dark:shadow-none flex items-center justify-center gap-2"
                >
                  Request Consultation
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact" 
                  className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-brand-navy dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-2xl font-bold text-center transition-colors shadow-lg shadow-slate-200/50 dark:shadow-none flex items-center justify-center gap-2"
                >
                  Our Location
                </motion.a>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.3, delay: 0.1 }}
            whileHover={{ y: -10, rotateY: -5, rotateX: 5 }}
            className="md:col-span-4 bg-brand-navy dark:bg-slate-800 rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden relative shadow-2xl shadow-brand-navy/30 dark:shadow-none transform-gpu"
          >
            <div className="absolute inset-0 opacity-40 mix-blend-overlay">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600&h=800" 
                alt="Clinic background" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-navy dark:bg-slate-900"></div>
            </div>
            
            <div className="relative z-10 mb-8">
              <h3 className="text-2xl font-bold mb-2">Modern Care</h3>
              <p className="text-sm text-blue-200 dark:text-slate-300">Advanced technology meets compassionate community-trusted care.</p>
            </div>
            
            <div className="relative z-10 flex items-center gap-5 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-xl">
              <div className="w-16 h-16 bg-slate-300 rounded-xl overflow-hidden border-2 border-brand-teal flex items-center justify-center shrink-0 shadow-inner">
                 <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200" alt="Doctor" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-bold text-xl leading-tight">Expert Doctors</p>
                <p className="text-xs text-brand-mint dark:text-brand-teal uppercase tracking-widest font-bold mt-1">Ready to help you</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </motion.div>
    </section>
  );
}
