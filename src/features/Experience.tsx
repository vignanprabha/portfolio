import { motion } from 'framer-motion';
import { experience } from '@data/experience';
import { fadeUp } from '@lib/motion';

export const Experience = () => (
  <div className="section">
    <motion.h2 className="h2" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
      Experience
    </motion.h2>
    <div style={{ display: 'grid', gap: 16 }}>
      {experience.map(job => (
        <article key={`${job.company}-${job.role}`} className="card" style={{ padding: 16 }}>
          <h3 style={{ margin: '0 0 6px' }}>{job.role} — {job.company}</h3>
          <p className="p">{job.start} — {job.end}</p>
          <ul>
            {job.points.map(pt => <li key={pt} className="p" style={{ marginBottom: 8 }}>{pt}</li>)}
          </ul>
        </article>
      ))}
    </div>
  </div>
);
