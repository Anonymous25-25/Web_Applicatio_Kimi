import { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';

interface CountUpStatProps {
  target: number;
  label: string;
  suffix?: string;
  className?: string;
  delay?: number;
}

export function CountUpStat({ target, label, suffix = '', className = '', delay = 0 }: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const startTime = performance.now();
    const timer = setTimeout(() => {
      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime - delay;
        if (elapsed < 0) {
          requestAnimationFrame(animate);
          return;
        }
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        start = Math.floor(eased * target);
        setCount(start);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };
      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timer);
  }, [isInView, target, delay]);

  return (
    <div ref={ref} className={`text-center ${className}`}>
      <div className="font-display text-3xl md:text-4xl text-bone">
        {String(count).padStart(2, '0')}
        {suffix}
      </div>
      <div className="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-steel mt-1">
        {label}
      </div>
    </div>
  );
}
