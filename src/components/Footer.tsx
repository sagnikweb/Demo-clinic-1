import { ICONS } from '../icons';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-6 transition-colors duration-500">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-12 pb-12 mb-8">
          
          <div>
            <div className="flex flex-col mb-6">
              <h1 className="text-2xl font-extrabold text-brand-navy dark:text-white leading-tight tracking-tight">Ora<span className="text-brand-teal">Care.</span></h1>
              <span className="text-[9px] text-slate-500 dark:text-slate-400 tracking-widest uppercase font-bold">Premium Dental Clinic</span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Your trusted partner for comprehensive and gentle dental care in the heart of Darjeeling.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold text-brand-navy dark:text-brand-teal mb-6 uppercase tracking-widest text-xs">Quick Links</h5>
            <ul className="space-y-3">
              <li><a href="#home" className="text-slate-600 dark:text-slate-400 font-medium hover:text-brand-teal dark:hover:text-brand-teal transition-colors">Home</a></li>
              <li><a href="#services" className="text-slate-600 dark:text-slate-400 font-medium hover:text-brand-teal dark:hover:text-brand-teal transition-colors">Services</a></li>
              <li><a href="#about" className="text-slate-600 dark:text-slate-400 font-medium hover:text-brand-teal dark:hover:text-brand-teal transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-slate-600 dark:text-slate-400 font-medium hover:text-brand-teal dark:hover:text-brand-teal transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold text-brand-navy dark:text-brand-teal mb-6 uppercase tracking-widest text-xs">Contact Us</h5>
            <div className="space-y-4">
              <p className="text-slate-600 dark:text-slate-400 font-medium flex items-start gap-3">
                <ICONS.MapPin className="w-5 h-5 text-brand-teal shrink-0" />
                Anjuman-e-Islamia Complex, Lal Dhiki, Darjeeling
              </p>
              <p className="text-slate-600 dark:text-slate-400 font-medium flex items-center gap-3">
                <ICONS.Phone className="w-5 h-5 text-brand-teal shrink-0" />
                085977 96380
              </p>
              <a href="#contact" className="inline-block mt-4 bg-brand-navy dark:bg-brand-teal hover:bg-brand-navy-light dark:hover:bg-brand-teal-dark text-white px-6 py-2.5 rounded-lg font-bold transition-colors">
                Book Appointment
              </a>
            </div>
          </div>
          
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6 text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold">
          <div>&copy; {new Date().getFullYear()} Ora Care Dental Clinic</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span>Best Dental Clinic in Darjeeling</span>
            <span className="text-brand-teal">Verified Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
