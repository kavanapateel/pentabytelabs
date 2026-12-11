import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container, Section } from '../components/ui';
import { Team as TeamSection, FinalCta } from '../components/sections';

export const Team = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Team Hero Section (Matching Careers & Services Hero Styling) */}
      <Section id="team-hero" background="default" className="pt-4 pb-10 md:pt-6 md:pb-14 text-center">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase mb-6">
              PentaByte Leadership
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Experienced Engineering Leadership
            </h1>
            <p className="text-lg md:text-xl text-[var(--muted-foreground)] leading-relaxed max-w-2xl mx-auto font-normal">
              We are a dedicated collective of software architects, AI/ML engineers, cloud specialists, and technical leaders delivering enterprise-grade software.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Centered Credibility Banner Section */}
      <TeamSection showHeader={false} />

      {/* Final Call to Action Banner */}
      <FinalCta />
    </div>
  );
};
