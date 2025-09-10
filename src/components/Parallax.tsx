import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

type Props = { children: React.ReactNode; offset?: [string, string] };
export const Parallax = ({ children, offset = ['start end', 'end start'] }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);
  return (
    <div ref={ref}>
      <motion.div style={{ y, opacity }}>
        {children}
      </motion.div>
    </div>
  );
};
