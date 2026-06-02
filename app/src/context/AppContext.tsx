import React, { createContext, useContext, useState, useEffect } from 'react';

interface AppState {
  isScrolled: boolean;
  scrollProgress: number;
  activeSection: string;
  cursorState: 'default' | 'hover' | 'text' | 'view';
  setCursorState: (state: 'default' | 'hover' | 'text' | 'view') => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'text' | 'view'>('default');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 100);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollY / docHeight : 0);

      // Determine active section
      const sections = ['home', 'about', 'services', 'methodology', 'projects', 'research', 'certifications', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AppContext.Provider
      value={{ isScrolled, scrollProgress, activeSection, cursorState, setCursorState }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
