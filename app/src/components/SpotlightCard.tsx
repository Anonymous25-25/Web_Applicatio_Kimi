import { useRef, useCallback } from 'react';
import { useApp } from '@/context/AppContext';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  cursorState?: 'hover' | 'view';
}

export function SpotlightCard({ children, className = '', tilt = false, cursorState }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { setCursorState } = useApp();

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    if (tilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }
  }, [tilt]);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty('--mouse-x', '-9999px');
    card.style.setProperty('--mouse-y', '-9999px');

    if (tilt) {
      card.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }

    setCursorState('default');
  }, [tilt, setCursorState]);

  const handleMouseEnter = useCallback(() => {
    if (cursorState) {
      setCursorState(cursorState);
    } else {
      setCursorState('hover');
    }
  }, [cursorState, setCursorState]);

  return (
    <div
      ref={cardRef}
      className={`spotlight-card relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{ transition: tilt ? 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : undefined }}
    >
      {children}
    </div>
  );
}
