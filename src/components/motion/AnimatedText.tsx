import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  as: Component = 'h2',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');

  if (shouldReduceMotion) {
    return <Component className={className}>{text}</Component>;
  }

  return (
    <Component className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}>
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden pb-[0.05em]">
          <motion.span
            className="inline-block"
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
              delay: index * 0.04,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Component>
  );
};

export default AnimatedText;
