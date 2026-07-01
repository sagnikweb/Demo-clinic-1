import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden perspective-[1000px] transition-colors duration-500">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-mint/30 dark:bg-brand-teal/10 rounded-full blur-3xl opacity-50 transform translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30, rotateY: 10, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.3 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
            className="relative order-2 md:order-1 h-[550px] transform-gpu"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-mint to-brand-teal/20 dark:from-brand-teal/20 dark:to-brand-teal-dark/10 rounded-3xl opacity-50 transform translate-x-6 translate-y-6 blur-md"></div>
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600&h=600" 
              alt="Professional Dentist" 
              className="rounded-3xl shadow-2xl shadow-brand-navy/10 dark:shadow-none relative z-10 w-full h-full object-cover border-4 border-white dark:border-slate-800"
            />
            
            {/* Floating Element */}
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 bottom-1/4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-5 rounded-2xl shadow-xl dark:shadow-none border border-white/50 dark:border-slate-700 z-20 max-w-[200px]"
            >
              <p className="text-2xl font-extrabold text-brand-teal mb-1">15+</p>
              <p className="text-xs text-brand-navy dark:text-white font-bold uppercase tracking-wider">Years of Experience</p>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-brand-navy dark:text-brand-teal font-bold tracking-widest uppercase text-xs mb-4">About The Doctor</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-brand-navy dark:text-white mb-6">Meet Your Dentist</h3>
            
            <p className="text-slate-600 dark:text-slate-300 text-lg mb-6 leading-relaxed">
              Welcome to Ora Care! As your trusted dental professional in Darjeeling, my goal is to provide you with the highest standard of dental care in a comfortable and relaxed environment.
            </p>
            
            <p className="text-slate-600 dark:text-slate-300 text-lg mb-8 leading-relaxed">
              We understand that visiting the dentist can sometimes be stressful. That's why we take the time to clearly explain every procedure, answer all your questions, and ensure you feel completely at ease before we begin. Your smile and your comfort are our top priorities.
            </p>
            
            <div className="bg-gradient-to-br from-brand-mint/50 to-white/50 dark:from-brand-teal/20 dark:to-transparent backdrop-blur-md border border-brand-teal/20 dark:border-brand-teal/30 p-8 rounded-3xl relative shadow-lg shadow-brand-teal/5 dark:shadow-none">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <span className="text-8xl text-brand-teal font-serif leading-none">"</span>
              </div>
              <p className="text-brand-navy dark:text-brand-mint font-bold text-lg italic relative z-10 leading-relaxed">
                Our philosophy is simple: Treat every patient like family, with gentle care, transparency, and clinical excellence.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
