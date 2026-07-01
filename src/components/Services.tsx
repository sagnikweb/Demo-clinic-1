import { ICONS } from '../icons';
import { motion } from 'motion/react';

const services = [
  {
    id: 'general',
    title: 'General Dentistry',
    description: 'Comprehensive checkups, fillings, and preventive care to maintain your oral health.',
    icon: ICONS.Activity
  },
  {
    id: 'cleaning',
    title: 'Dental Cleaning',
    description: 'Professional hygiene treatments for plaque removal and a fresher, brighter smile.',
    icon: ICONS.Smile
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'Permanent, natural-looking solutions for missing teeth to restore your confidence.',
    icon: ICONS.Syringe
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    description: 'Safe and effective whitening procedures for a dazzling, bright smile.',
    icon: ICONS.Zap
  },
  {
    id: 'root-canal',
    title: 'Root Canal',
    description: 'Painless endodontic treatments to save infected or damaged teeth.',
    icon: ICONS.Scissors
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    description: 'Gentle and friendly dental care specially designed for children.',
    icon: ICONS.Baby
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-brand-navy dark:text-brand-teal font-bold tracking-widest uppercase text-xs mb-4">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-brand-navy dark:text-white mb-4">Comprehensive Dental Care</h3>
          <p className="text-slate-600 dark:text-slate-400 text-lg">We offer a wide range of dental treatments using modern techniques to ensure your smile stays healthy and beautiful.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={service.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10, rotateX: 5, rotateY: -5, scale: 1.02 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:border-brand-teal/30 dark:hover:border-brand-teal/50 hover:shadow-2xl hover:shadow-brand-teal/10 dark:hover:shadow-brand-teal/20 transition-all group transform-gpu"
            >
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 text-brand-teal rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-mint dark:group-hover:bg-brand-teal/20 transition-colors">
                <service.icon className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-brand-navy dark:text-white mb-2">{service.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center flex justify-center"
        >
          <a href="#contact" className="inline-flex items-center gap-2 bg-brand-navy dark:bg-brand-teal hover:bg-brand-navy-light dark:hover:bg-brand-teal-dark text-white px-8 py-3 rounded-xl font-bold transition-colors">
            Schedule a Consultation <ICONS.ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
