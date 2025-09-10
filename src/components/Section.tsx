import { motion } from 'framer-motion';
import { fadeUp } from '@lib/motion';

type Props = { id?: string; title?: string; children: React.ReactNode };

export const Section = ({ id, title, children }: Props) => (
  <section id={id} className="section">
    {title && (
      // in Section.tsx title
<motion.h2 className="h2 gradient-text"
  initial={{ clipPath: 'inset(0 100% 0 0)' }}
  whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
  transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
  viewport={{ once: true, amount: 0.5 }}
>
  {title}
</motion.h2>

    )}
    <div>{children}</div>
  </section>
);
