import { useState, useEffect } from 'react';
import { ICONS } from '../icons';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg shadow-brand-navy/5 dark:shadow-none py-4 border-b border-slate-200/50 dark:border-slate-800' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <a href="#" className="flex flex-col">
            <h1 className="text-2xl font-extrabold text-brand-navy dark:text-white leading-tight tracking-tight">Ora<span className="text-brand-teal">Care.</span></h1>
            <span className="text-[9px] text-slate-500 dark:text-slate-400 tracking-widest uppercase font-bold">Premium Dental</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-teal dark:hover:text-brand-teal transition-colors">
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-mint dark:bg-brand-teal/20 flex items-center justify-center">
                <ICONS.Phone className="w-4 h-4 text-brand-teal" />
              </div>
              <span className="text-sm font-semibold text-slate-800 dark:text-white mr-2">085977 96380</span>
            </div>
            
            <ThemeToggle />

            <a href="#contact" className="bg-brand-navy dark:bg-white hover:bg-brand-navy-light dark:hover:bg-slate-200 text-white dark:text-brand-navy px-5 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm ml-2">
              Book Appointment
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button 
              className="text-brand-navy dark:text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <ICONS.X className="w-6 h-6" /> : <ICONS.Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 shadow-lg border-t border-slate-100 dark:border-slate-800 py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-base font-medium text-slate-800 dark:text-slate-200 p-2 hover:bg-brand-mint dark:hover:bg-slate-800 rounded-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-brand-teal text-white text-center px-5 py-3 rounded-xl font-medium mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
}
