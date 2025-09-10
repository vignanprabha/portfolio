import { Section } from '@components/Section';
import { site } from '@data/site';

export const Contact = () => (
  <Section id="contact" title="Contact">
    <p className="p">Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    <p className="p">Prefer GitHub Pages for deployment.</p>
  </Section>
);
