import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ICONS } from '../icons';

const faqs = [
  {
    question: "Do I need an appointment, or do you accept walk-ins?",
    answer: "While we do our best to accommodate walk-ins, we highly recommend booking an appointment to ensure minimal wait time and guaranteed consultation with our experts."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit/debit cards, UPI, mobile wallets, and cash. We also offer transparent billing with no hidden charges."
  },
  {
    question: "Is the teeth whitening procedure safe?",
    answer: "Absolutely. We use clinically approved, professional-grade whitening agents that are safe for your enamel and gums, providing brilliant results without compromising dental health."
  },
  {
    question: "How often should I get my teeth cleaned?",
    answer: "For optimal oral hygiene, we recommend professional dental cleaning every 6 months. This helps prevent plaque buildup, cavities, and gum diseases."
  },
  {
    question: "Do you provide treatments for children?",
    answer: "Yes, we specialize in pediatric dentistry. Our clinic provides a friendly, reassuring environment to make dental visits stress-free and comfortable for children."
  }
];

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden perspective-[1000px] transition-colors duration-500">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-mint/40 dark:bg-brand-teal/10 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-brand-navy dark:text-brand-teal font-bold tracking-widest uppercase text-xs mb-4">Common Questions</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-brand-navy dark:text-white mb-4">Frequently Asked Questions</h3>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Find answers to common questions about our treatments, appointments, and billing.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isActive ? 'bg-white dark:bg-slate-800 border-brand-teal shadow-xl shadow-brand-teal/5 dark:shadow-none' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-brand-teal/30 dark:hover:border-brand-teal/50 hover:bg-white dark:hover:bg-slate-800 hover:shadow-md dark:hover:shadow-none'}`}
              >
                <button 
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className={`font-bold text-lg transition-colors ${isActive ? 'text-brand-teal' : 'text-brand-navy dark:text-white'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isActive ? 'bg-brand-teal text-white rotate-180' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300'}`}>
                    <ICONS.ChevronRight className="w-5 h-5 transform rotate-90" />
                  </div>
                </button>
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700 mt-2 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
