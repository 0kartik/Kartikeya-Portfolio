import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Code2, Users, Star } from 'lucide-react';

const achievements = [
  {
    icon:      Trophy,
    title:     'Sankalp Summit 2026',
    result:    '2nd Place',
    detail:    'Competed among 40+ teams. Built StegX, a multi-media steganography platform combining deep learning and cybersecurity — awarded 2nd place at Sankalp Summit 2026.',
    highlight: '40+ Teams',
    badgeText: 'Hackathon Winner',
    year:      '2026',
    accent:    true,   // primary accent
  },
  {
    icon:      Star,
    title:     'National Hackathon',
    result:    'Top 5',
    detail:    'Ranked in the top 5 teams out of 130+ participating teams across India in a national-level hackathon competition.',
    highlight: '130+ Teams',
    badgeText: 'National Level',
    year:      '2025',
    accent:    false,
  },
  {
    icon:      Code2,
    title:     'Competitive Programming',
    result:    '200+ Problems',
    detail:    'Solved 200+ algorithmic problems across LeetCode and other platforms, spanning dynamic programming, graphs, trees, sorting, and system design.',
    highlight: 'DSA Solved',
    badgeText: 'LeetCode',
    year:      'Ongoing',
    accent:    true,
  },
  {
    icon:      Users,
    title:     'Class Representative',
    result:    '70+ Students',
    detail:    'Elected as Class Representative for a cohort of 70+ students. Served as the primary liaison between faculty and classmates, coordinating academic activities and student feedback.',
    highlight: 'Students Led',
    badgeText: 'Leadership',
    year:      '2023–Present',
    accent:    false,
  },
];

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const cardVariants = {
  hidden:  { opacity: 0, y: 18 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Achievements() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="py-20" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="section-eyebrow mb-2">Recognition</p>
          <h2 className="section-heading">Achievements</h2>
          <p className="section-subheading">Competition wins, competitive programming, and leadership</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 gap-5"
        >
          {achievements.map((a) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                variants={cardVariants}
                className="card card-interactive group relative overflow-hidden"
              >
                <div className="relative z-10">
                  {/* Icon + Year */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="inline-flex p-2.5 rounded-xl bg-accent/8 border border-accent/20">
                      <Icon size={17} className="text-accent" />
                    </div>
                    <span className="font-mono text-[11px] text-text-muted bg-bg-raised border border-border px-2.5 py-1 rounded-md">
                      {a.year}
                    </span>
                  </div>

                  <div className="font-heading text-2xl font-bold text-text-primary mb-1">
                    {a.result}
                  </div>
                  <h3 className="font-heading font-semibold text-text-primary text-base mb-2">
                    {a.title}
                  </h3>
                  <p className="font-body text-sm text-text-secondary leading-relaxed mb-4">
                    {a.detail}
                  </p>

                  <div className="flex items-center gap-2">
                    <span className="tag-accent">{a.badgeText}</span>
                    <span className="font-mono text-[11px] text-text-muted">{a.highlight}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
