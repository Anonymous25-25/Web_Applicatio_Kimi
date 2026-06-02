import { motion } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  staggerDelay?: number;
  splitBy?: 'chars' | 'words';
}

export function TextReveal({
  text,
  className = '',
  as: Tag = 'h2',
  delay = 0.1,
  staggerDelay = 0.03,
  splitBy = 'chars',
}: TextRevealProps) {
  const items = splitBy === 'chars' ? text.split('') : text.split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  const itemVariants = {
    hidden: {
      y: '110%',
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  return (
    <Tag className={className}>
      <motion.span
        className="inline-flex flex-wrap"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {items.map((item, index) => (
          <span
            key={index}
            className="inline-block overflow-hidden"
            style={{ paddingBottom: '0.1em' }}
          >
            <motion.span
              className="inline-block"
              variants={itemVariants}
            >
              {item === ' ' ? '\u00A0' : item}
              {splitBy === 'words' && index < items.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
