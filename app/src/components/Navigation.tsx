import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const panelVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: -20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 300,
      mass: 0.8,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: -20,
    transition: {
      duration: 0.2,
    },
  },
};

const menuItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.05 + index * 0.08,
      duration: 0.3,
    },
  }),
  exit: {
    opacity: 0,
    x: -10,
    transition: { duration: 0.15 },
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15 },
  },
};

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'methodology', label: 'Methodology' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation() {
  const { isScrolled, activeSection } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  }, []);

  return (
    <>
      <nav
        className={`floating-nav fixed top-4 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ${
          isScrolled ? 'floating-nav--scrolled' : ''
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 w-full">
          {/* Left: Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('home')}>
            <div className="logo-circle flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md mr-2">
              <span className="font-display text-sm font-bold text-black">BS</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-body text-sm font-medium text-bone leading-tight">BlackSide Security</div>
              <div className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-steel">Offensive Security</div>
            </div>
          </div>

          {/* Center Menu - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative font-body text-[0.9rem] transition-colors duration-250 px-2 py-1 cursor-pointer ${
                  activeSection === item.id
                    ? 'text-amber-500'
                    : 'text-bone/70 hover:text-bone hover:shadow-[0_0_12px_rgba(34,211,238,0.08)]'
                }`}
              >
                <span className="hover:translate-y-0.5 transition-transform duration-200">{item.label}</span>
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-cyan-400 transition-all duration-300 ${
                    activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Right CTA - Desktop */}
          <div className="hidden md:flex items-center">
            <MagneticButton variant="primary" href="#contact">
              Request Security Assessment
            </MagneticButton>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <div className="md:hidden" onClick={() => scrollTo('home')}>
              <div className="logo-circle flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-md">
                <span className="font-display text-sm font-bold text-black">BS</span>
              </div>
            </div>
            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-bone rounded-lg hover:bg-white/[0.05] transition-colors"
              animate={{ rotate: mobileOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay Backdrop */}
            <motion.div
              className="fixed inset-0 z-[98] bg-black/40 backdrop-blur-sm md:hidden"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMobileOpen(false)}
            />
            
            {/* Mobile Panel */}
            <motion.div
              className="mobile-panel fixed top-20 left-1/2 -translate-x-1/2 z-[99] md:hidden"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="w-[92vw] max-w-sm rounded-2xl bg-glass-dark backdrop-blur-md p-6 border border-cyan-400/10">
                <motion.div className="flex flex-col gap-3">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => scrollTo(item.id)}
                      custom={index}
                      variants={menuItemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className={`w-full text-left px-3 py-3 rounded-lg font-body text-sm font-medium transition-all duration-200 ${
                        activeSection === item.id
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'text-bone hover:bg-white/[0.04] hover:text-cyan-300'
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  ))}

                  <motion.div
                    className="mt-4 pt-3 border-t border-white/[0.06]"
                    variants={menuItemVariants}
                    custom={navItems.length}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <MagneticButton
                      variant="primary"
                      href="#contact"
                      className="w-full justify-center text-sm"
                    >
                      Request Security Assessment
                    </MagneticButton>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
