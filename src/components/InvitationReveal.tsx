import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface InvitationRevealProps {
  children: React.ReactNode;
}

const PETAL_POSITIONS = [
  { left: '6%', delay: 0, duration: 13, size: 12 },
  { left: '22%', delay: 2.5, duration: 16, size: 10 },
  { left: '48%', delay: 1.2, duration: 14, size: 11 },
  { left: '74%', delay: 3.8, duration: 15, size: 12 },
  { left: '91%', delay: 0.7, duration: 17, size: 10 },
];

export const InvitationReveal: React.FC<InvitationRevealProps> = ({ children }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen ivory-paper-surface"
    >
      {/* Subtle floating jasmine/rose petals (hidden when reduced motion is preferred) */}
      {!shouldReduceMotion && (
        <div
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
          aria-hidden="true"
        >
          {PETAL_POSITIONS.map((petal, index) => (
            <motion.svg
              key={index}
              viewBox="0 0 24 24"
              style={{ left: petal.left, width: petal.size, height: petal.size }}
              className="absolute -top-6 opacity-25"
              animate={{
                y: ['0vh', '105vh'],
                x: [0, index % 2 === 0 ? 18 : -18, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <path
                d="M12 2 C16 6, 18 13, 12 22 C6 13, 8 6, 12 2 Z"
                fill={index % 2 === 0 ? '#C97B7E' : '#B58A45'}
              />
            </motion.svg>
          ))}
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
