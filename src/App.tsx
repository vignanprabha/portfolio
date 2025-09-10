import './styles/tokens.css';
import './styles/globals.css';
import { Helmet } from 'react-helmet-async';
import { seo } from '@lib/seo';
import { Header } from '@components/Header';
import { Hero } from '@features/Hero';
import { Projects } from '@features/Projects';
import { Experience } from '@features/Experience';
import { Skills } from '@features/Skills';
import { About } from '@features/About';
import { Contact } from '@features/Contact';
import { SectionProgress } from '@components/SectionProgress';

function App() {
  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:image" content={seo.image} />
        <meta property="og:url" content={seo.url} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <SectionProgress />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  );
}

export default App;
