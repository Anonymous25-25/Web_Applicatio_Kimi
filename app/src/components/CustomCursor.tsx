import { useEffect, useRef, useState } from 'react';
import { useApp } from '@/context/AppContext';

export function CustomCursor() {
  const { cursorState } = useApp();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouch(window.matchMedia('(hover: none)').matches);
    };
    checkTouch();
    window.addEventListener('resize', checkTouch);
    return () => window.removeEventListener('resize', checkTouch);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMove);

    let raf: number;
    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX - 2}px, ${mouseY - 2}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
      }

      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, [isTouch]);

  if (isTouch) return null;

  const getRingSize = () => {
    switch (cursorState) {
      case 'hover':
        return 'w-12 h-12 border-ember/60';
      case 'text':
        return 'w-6 h-6 border-white/60';
      case 'view':
        return 'w-16 h-16 border-ember/60';
      default:
        return 'w-8 h-8 border-white/40';
    }
  };

  const getDotSize = () => {
    switch (cursorState) {
      case 'hover':
      case 'view':
        return 'opacity-0';
      case 'text':
        return 'w-0.5 h-4 opacity-100';
      default:
        return 'w-1 h-1 opacity-100';
    }
  };

  return (
    <>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-white transition-all duration-200 ${getDotSize()}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border transition-all duration-300 ${getRingSize()}`}
        aria-hidden="true"
      >
        {cursorState === 'view' && (
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-ember tracking-wider">
            VIEW
          </span>
        )}
      </div>
    </>
  );
}
