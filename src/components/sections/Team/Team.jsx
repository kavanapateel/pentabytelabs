import { motion } from 'framer-motion';
import { Container, Section, SectionHeader } from '../../ui';
import { teamData } from '../../../data';

export const Team = ({ showHeader = true }) => {
  return (
    <Section id="team" background="muted" className="py-12 md:py-16">
      <Container>
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeader
              badge={teamData.header.badge}
              title={teamData.header.title}
              description={teamData.header.description}
              align="center"
            />
          </motion.div>
        )}

        {/* Centered Credibility Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl bg-[var(--card)] border border-[var(--border)]/80 p-8 sm:p-10 lg:p-14 text-center shadow-lg">
            {/* Subtle top accent gradient */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/70 via-purple-500/70 to-cyan-500/70" />
            {/* Soft ambient glow */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                background: 'radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.12), transparent 65%)'
              }}
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 shadow-xs">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>

              <span className="inline-block py-1 px-3.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase mb-5">
                {teamData.credibility.badge}
              </span>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--foreground)] leading-snug mb-5 max-w-3xl">
                {teamData.credibility.headline}
              </h3>

              <p className="text-base md:text-lg text-[var(--muted-foreground)] leading-relaxed max-w-2xl mb-8 font-normal">
                {teamData.credibility.description}
              </p>

              <div className="w-full pt-8 border-t border-[var(--border)]/60 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                {teamData.credibility.pillars.map((pillar, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <span className="text-xl sm:text-2xl font-extrabold text-[var(--foreground)] tracking-tight mb-1">
                      {pillar.value}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[var(--muted-foreground)]">
                      {pillar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};
