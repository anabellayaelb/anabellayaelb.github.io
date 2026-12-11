import { Seo } from '@/lib/head';
import { profile } from '@/content/profile';
import { Hero } from '@/components/Hero';
import { Work } from '@/components/Work';
import { About, Contact, Explorations, Systems, Thinking } from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Seo
        title={`${profile.fullName} · ${profile.role}`}
        description="Portfolio de Ani Benadossi, Product Designer y UX/UI Designer. Casos en fintech, educación e impacto social: problema, proceso y decisiones."
        path="/"
      />
      <Hero />
      <Work />
      <Thinking />
      <Systems />
      <Explorations />
      <About />
      <Contact />
    </>
  );
}
