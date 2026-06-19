import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const skillGroups = [
  { category: 'Languages',        skills: ['Java', 'Python', 'C', 'C++', 'Go', 'SQL', 'HTML', 'CSS'] },
  { category: 'Frontend',         skills: ['React', 'Next.js', 'Tailwind CSS', 'Responsive Design'] },
  { category: 'Backend',          skills: ['Node.js', 'Express.js', 'Flask', 'FastAPI'] },
  { category: 'Databases',        skills: ['MongoDB', 'MySQL'] },
  { category: 'AI & Data Science',skills: ['TensorFlow', 'Scikit-learn', 'NumPy', 'pandas', 'Matplotlib'] },
  { category: 'CS Fundamentals',  skills: ['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'OS', 'Networks'] },
  { category: 'Developer Tools',  skills: ['Git', 'Docker', 'REST APIs'] },
];

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 14 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const exploring = [
  'Scalable Backend Systems',
  'Cloud Native Applications',
  'FastAPI Microservices',
  'AI-Powered Software',
  'Distributed Systems',
  'Dockerized Deployments',
];

export default function Skills() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filters   = ['All', ...skillGroups.map((g) => g.category)];
  const displayed = activeFilter && activeFilter !== 'All'
    ? skillGroups.filter((g) => g.category === activeFilter)
    : skillGroups;

  return (
    <section id="skills" className="py-20 bg-bg-secondary/30" ref={ref}>
      <div className="section-container">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="section-eyebrow mb-2">Capabilities</p>
          <h2 className="section-heading">Technical Skills</h2>
          <p className="section-subheading">Languages, frameworks, and tools across the stack</p>
        </motion.div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f === 'All' ? null : f)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-mono transition-all duration-150 border ${
                (f === 'All' && !activeFilter) || f === activeFilter
                  ? 'bg-accent/8 text-accent border-accent/25 font-medium'
                  : 'text-text-muted border-border hover:text-text-secondary hover:border-border-light'
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Skill cards */}
        <motion.div
          key={activeFilter}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {displayed.map((group) => (
            <motion.div
              key={group.category}
              variants={cardVariants}
              className="card card-hover group"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest mb-3.5 text-accent">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag-default">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Currently Exploring */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 card border-accent/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[10px] text-accent uppercase tracking-widest">
              Currently Exploring
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {exploring.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-mono
                           border border-border text-text-secondary bg-bg-raised
                           hover:border-accent/30 hover:text-text-primary transition-all duration-150"
              >
                <span className="w-1 h-1 rounded-full bg-accent" />
                {topic}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
