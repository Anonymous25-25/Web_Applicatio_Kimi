import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'ghost';
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function MagneticButton({ children, variant = 'primary', href, onClick, className = '' }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const button = buttonRef.current;
    if (!button) return;
    button.style.transform = 'translate(0, 0)';
  }, []);

  const baseClasses = 'inline-flex items-center gap-2 px-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 cursor-pointer';
  const variantClasses =
    variant === 'primary'
      ? 'bg-bone text-black hover:bg-ember'
      : 'bg-transparent border border-white/[0.15] text-bone hover:border-ember/40 hover:text-ember';

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={buttonRef as any}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${baseClasses} ${variantClasses} ${className}`}
      style={{ transition: 'transform 0.2s ease-out, background-color 0.3s, border-color 0.3s, color 0.3s' }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </Component>
  );
}
