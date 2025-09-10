import { motion, useReducedMotion } from 'framer-motion';
import { site } from '@data/site';
import { Parallax } from '@components/Parallax';
import { Hero3D } from './Hero3D';

export const Hero = () => {
  const reduce = useReducedMotion();
  return (
    <>
      <Hero3D />
      <Parallax>
    <section id="top" className="section" style={{ paddingTop: 140 }}>
      <motion.h1
        className="h1"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.7, ease: [0.22,1,0.36,1] }}
      >
        {site.name}
      </motion.h1>
      <motion.p
        className="p"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: reduce ? 0 : 0.7 }}
      >
        {site.role} — {site.tagline}
      </motion.p>
      <div style={{ marginTop: 20 }}>
        <a href={site.cta.href} className="button">{site.cta.label}</a>
      </div>
    </section>
    </Parallax>
    </>
  );
};