import { motion } from 'framer-motion';

const DIRECTION_OFFSET = {
  up: { x: 0, y: 36 },
  down: { x: 0, y: -36 },
  left: { x: 36, y: 0 },
  right: { x: -36, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Smoothly reveals content when it enters the viewport during scrolling.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.65,
  direction = 'up',
  className = '',
}) {
  const offset = DIRECTION_OFFSET[direction] || DIRECTION_OFFSET.up;

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
