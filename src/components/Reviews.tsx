import { ICONS } from '../icons';
import { motion } from 'motion/react';

const reviews = [
  {
    id: 1,
    name: "Gitanjali Subba",
    text: "The dentist was incredibly professional, explaining every step of the procedure to keep me at ease. The staff is warm, organized and very helpful. Also the clinic was very clean.",
    rating: 5
  },
  {
    id: 2,
    name: "Anushka Dewan",
    text: "I recently visited Ora Care Dental Clinic and had an amazing experience!",
    rating: 5
  },
  {
    id: 3,
    name: "Omsang Tamang",
    text: "Good doctor, very well communicated, clean place.",
    rating: 5
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-brand-navy dark:text-brand-teal font-bold tracking-widest uppercase text-xs mb-4">Patient Stories</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-brand-navy dark:text-white mb-6">Loved by Darjeeling</h3>
          
          <a 
            href="https://maps.google.com/?cid=YOUR_CID_HERE" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-brand-mint/50 dark:bg-brand-teal/10 px-6 py-3 rounded-full border border-brand-teal/20 hover:bg-brand-mint dark:hover:bg-brand-teal/20 transition-colors"
          >
            <div className="flex gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => <ICONS.Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="font-bold text-brand-navy dark:text-white text-lg">4.8</span>
            <span className="text-slate-600 dark:text-slate-400 font-semibold border-l border-brand-teal/30 pl-3 text-sm">79 Google Reviews</span>
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div 
              key={review.id} 
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10, rotateX: 5, rotateY: 5, scale: 1.03 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4, delay: idx * 0.15 }}
              className={`p-8 rounded-3xl flex flex-col justify-between transform-gpu shadow-xl ${idx === 0 ? 'bg-gradient-to-br from-brand-teal to-brand-teal-dark text-white shadow-brand-teal/20 dark:shadow-none' : 'bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-brand-navy/5 dark:shadow-none'}`}
            >
              <div>
                <h4 className={`font-bold uppercase tracking-widest text-xs mb-4 ${idx === 0 ? 'opacity-80' : 'text-brand-navy dark:text-brand-teal'}`}>
                  Patient Testimonial
                </h4>
                <p className={`text-lg italic leading-snug mb-8 ${idx === 0 ? 'text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                  "{review.text}"
                </p>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="font-bold text-sm">— {review.name}</span>
                <div className="flex gap-1 text-yellow-400">
                  {[...Array(review.rating)].map((_, i) => <ICONS.Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
