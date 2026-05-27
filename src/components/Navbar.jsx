import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../animations/motion';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 smooth-transition ${
        scrolled ? 'border-b border-white/10 bg-primary/80 backdrop-blur-2xl' : 'bg-transparent'
      }`}
      initial="hidden"
      animate="visible"
      variants={fadeIn}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-12">
        <a 
          href="#hero" 
          className="relative text-xl font-bold tracking-tight text-white"
        >
          <span className="bg-gradient-to-r from-white to-neon-300 bg-clip-text text-transparent">
            DSTUDIO
          </span>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveSection(item.id)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium smooth-transition ${
                activeSection === item.id
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeSection === item.id && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-full bg-white/10 border border-neon-400/30"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-neon-400 px-6 py-2 text-sm font-semibold text-black smooth-transition hover:bg-neon-300 hover:shadow-glow"
        >
          Get in touch
        </a>

        <button
          className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-white smooth-transition hover:bg-white/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <motion.div 
          className="border-t border-white/10 bg-primary/95 backdrop-blur-xl px-6 pb-6 md:hidden"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-300 smooth-transition hover:bg-white/5 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-lg bg-neon-400 px-4 py-3 text-sm font-semibold text-black smooth-transition hover:bg-neon-300"
              onClick={() => setOpen(false)}
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
