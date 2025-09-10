// src/components/SectionProgress.tsx
import { motion, useScroll, useSpring } from 'framer-motion';

export const SectionProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, background: 'transparent', zIndex: 100 }}>
      <motion.div style={{ height: '100%', width: '100%', scaleX, originX: 0, background: 'linear-gradient(90deg,var(--accent),var(--accent-2))' }} />
    </motion.div>
  );
};
