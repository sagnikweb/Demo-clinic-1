import { ICONS } from '../icons';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-900 relative overflow-hidden perspective-[1000px] transition-colors duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-brand-mint/20 dark:from-slate-800 dark:via-slate-900 dark:to-brand-teal-dark/10 z-0"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-brand-navy dark:text-brand-teal font-bold tracking-widest uppercase text-xs mb-4">Visit Us</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-brand-navy dark:text-white mb-4">Location & Contact</h3>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30, rotateX: 5 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="grid lg:grid-cols-12 gap-8 bg-white/80 dark:bg-slate-800/80 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-brand-navy/5 dark:shadow-none border border-white dark:border-slate-700 p-6 md:p-8 transform-gpu"
        >
          
          {/* Contact Form & Info */}
          <div className="lg:col-span-7 flex flex-col justify-between p-2 md:p-6">
            <h4 className="text-2xl font-bold text-brand-navy dark:text-white mb-8">Send a Message</h4>
            
            <form className="space-y-6 mb-12">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600 focus:border-brand-teal dark:focus:border-brand-teal text-slate-800 dark:text-white focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest mb-2">Phone</label>
                  <input type="tel" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600 focus:border-brand-teal dark:focus:border-brand-teal text-slate-800 dark:text-white focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all" placeholder="Your phone number" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600 focus:border-brand-teal dark:focus:border-brand-teal text-slate-800 dark:text-white focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button type="button" className="w-full bg-brand-navy dark:bg-brand-teal hover:bg-brand-navy-light dark:hover:bg-brand-teal-dark text-white font-bold py-4 rounded-xl transition-colors shadow-sm">
                Submit Request
              </button>
            </form>
          </div>

          {/* Map and Details Block */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-navy to-brand-navy-light dark:from-slate-900 dark:to-slate-800 rounded-3xl p-8 flex flex-col justify-between h-full min-h-[450px] text-white relative overflow-hidden shadow-inner border dark:border-slate-700">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
            
            <div className="relative z-10">
              <h4 className="font-bold text-2xl mb-2">Contact & Location</h4>
              <p className="text-sm text-blue-200 mb-6">Anjuman-e-Islamia Complex, Lal Dhiki, Darjeeling, 734101</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl h-64 overflow-hidden shadow-lg relative mb-8 border border-white/20 transform-gpu group cursor-pointer">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3553.8643194090515!2d88.2625!3d27.0375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e42e65451a31ab%3A0x6b8f3a388b15d0b4!2sAnjuman-e-Islamia%20Complex!5e0!3m2!1sen!2sin!4v1709210000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0 grayscale dark:invert"
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Ora Care Dental Clinic Location on Google Maps"
              ></iframe>
            </div>

            <div className="flex justify-between items-end relative z-10">
              <div className="text-sm font-bold flex flex-col gap-1">
                <span className="text-blue-200 uppercase tracking-widest text-xs">Working Hours</span>
                <span className="text-brand-mint text-lg">Opens 9:00 AM</span>
              </div>
              <div className="flex gap-3">
                <motion.div whileHover={{ scale: 1.1, rotate: 10 }} className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/20 text-brand-mint cursor-pointer">
                  <ICONS.MapPin className="w-5 h-5" />
                </motion.div>
                <motion.div whileHover={{ scale: 1.1, rotate: -10 }} className="w-12 h-12 rounded-xl bg-brand-teal flex items-center justify-center shadow-lg shadow-brand-teal/30 text-white cursor-pointer">
                  <ICONS.Phone className="w-5 h-5" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
