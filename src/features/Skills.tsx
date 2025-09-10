import { skills } from '@data/skills';

export const Skills = () => (
  <div className="section">
    <h2 className="h2">Skills</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
      {Object.entries(skills).map(([cat, list]) => (
        <article key={cat} className="card" style={{ padding: 16 }}>
          <h3 style={{ marginTop: 0 }}>{cat}</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {list.map(skill => <span key={skill} className="badge">{skill}</span>)}
          </div>
        </article>
      ))}
    </div>
  </div>
);
