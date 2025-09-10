// src/components/MagneticButton.tsx
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef } from 'react';

type Props = React.PropsWithChildren<{ href?: string }>;
export const MagneticButton = ({ href, children }: Props) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dx = useSpring(x, { stiffness: 150, damping: 12 });
  const dy = useSpring(y, { stiffness: 150, damping: 12 });

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect();
    const mx = e.clientX - (rect.left + rect.width / 2);
    const my = e.clientY - (rect.top + rect.height / 2);
    x.set(mx * 0.2);
    y.set(my * 0.2);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const inner = (
    <motion.span style={{ display: 'inline-block', x: dx, y: dy }}>
      {children}
    </motion.span>
  );

  return href ? (
    <a ref={ref} href={href} className="button" onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </a>
  ) : (
    <button ref={ref as any} className="button" onMouseMove={onMove} onMouseLeave={onLeave}>
      {inner}
    </button>
  );
};
