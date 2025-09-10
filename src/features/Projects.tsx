import { motion } from 'framer-motion';
import { projects } from '@data/projects';
import { fadeUp, stagger } from '@lib/motion';

export const Projects = () => (
  <div className="section">
    <motion.h2 className="h2" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
      Projects
    </motion.h2>
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={stagger(0.1)}
      style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}
    >
      {projects.map(p => (
        <motion.article key={p.title} className="card" variants={fadeUp} style={{ padding: 16 }}>
          {p.thumbnail && <img src={p.thumbnail} alt={`${p.title} thumbnail`} style={{ borderRadius: 12, marginBottom: 12 }} />}
          <h3 style={{ margin: '0 0 8px' }}>{p.title}</h3>
          <p className="p">{p.blurb}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
            {p.tech.map(t => <span key={t} className="badge">{t}</span>)}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
            {p.demo && <a className="button" href={p.demo} target="_blank" rel="noreferrer">Live</a>}
            {p.repo && <a className="button" href={p.repo} target="_blank" rel="noreferrer">Code</a>}
          </div>
          {p.impact && <p className="p" style={{ marginTop: 12 }}>{p.impact}</p>}
        </motion.article>
      ))}
    </motion.div>
  </div>
);
