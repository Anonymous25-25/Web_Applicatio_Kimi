import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SkillBarProps {
  label: string;
  percentage: number;
  delay?: number;
  className?: string;
}

export function SkillBar({ label, percentage, delay = 0, className = '' }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <div ref={ref} className={`group ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-body text-sm text-bone/80">{label}</span>
        <span className="font-mono text-xs text-steel">{percentage}%</span>
      </div>
      <div className="relative h-[2px] bg-white/[0.08] rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #ff6b35, #ff8c5a)',
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
        {/* Shimmer overlay */}
        <motion.div
          className="absolute inset-y-0 left-0 w-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)',
            width: '40%',
          }}
          animate={isInView ? { x: ['-100%', '250%'] } : { x: '-100%' }}
          transition={{
            duration: 1.5,
            delay: delay + 0.5,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
      </div>
    </div>
  );
}
