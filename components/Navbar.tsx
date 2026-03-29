'use client';

import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../Assets-port/icon.png';
import { useEffect, useState } from 'react';
import { twMerge } from 'tailwind-merge';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['about', 'skills', 'projects', 'contact'];
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) current = section;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[92vw] md:w-[85vw] max-w-5xl flex items-center justify-between"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Left Pill (Logo) */}
        <div className={twMerge(
          'transition-all duration-300 rounded-full border border-white/10 p-1 pr-4 md:pr-6 flex items-center gap-3 bg-[#0a0a0a]',
          isScrolled ? 'shadow-lg' : ''
        )}>
          <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border border-white/10 shrink-0 shadow-inner">
            <img src={logoImg.src} alt="Satwik's Portfolio Logo" className="w-full h-full object-cover scale-110" />
          </div>
          <span className="font-bold text-base md:text-lg tracking-wide">
            <span className="text-accent-primary">Satwik's</span> <span className="text-white">Portfolio</span>
          </span>
        </div>

        {/* Desktop Right Pill (Links) */}
        <div className={twMerge(
          'hidden md:flex transition-all duration-300 rounded-full border border-white/10 px-8 py-3 bg-[#0a0a0a]',
          isScrolled ? 'shadow-lg' : ''
        )}>
          <ul className="flex items-center gap-8 text-sm font-medium text-text-muted relative">
            {['about', 'skills', 'projects', 'contact'].map((section) => (
              <li
                key={section}
                onClick={() => scrollTo(section)}
                className={twMerge(
                  'relative cursor-pointer transition-colors duration-300 tracking-wide capitalize',
                  activeSection === section ? 'text-accent-primary' : 'hover:text-white'
                )}
              >
                {section}
                {activeSection === section && (
                  <motion.div layoutId="navbar-underline" className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent-primary rounded-full" />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-10 h-10 bg-[#0a0a0a] border border-white/10 rounded-full flex items-center justify-center text-white"
        >
          {mobileOpen ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-40 w-[85vw] bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-4">
              {['about', 'skills', 'projects', 'contact'].map((section) => (
                <li
                  key={section}
                  onClick={() => scrollTo(section)}
                  className={twMerge(
                    'text-lg font-semibold capitalize cursor-pointer py-2 px-4 rounded-xl transition-all',
                    activeSection === section
                      ? 'text-accent-primary bg-accent-primary/10'
                      : 'text-text-muted hover:text-white hover:bg-white/5'
                  )}
                >
                  {section}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
