import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Monitor, CheckCircle2 } from 'lucide-react';

const highlights = [
  'Built full stack applications using React and Node.js',
  'Worked with authentication, routing, and REST APIs',
  'Integrated databases into production-grade workflows',
  'Followed Agile development methodologies throughout',
  'Used Git-based collaboration and version control practices',
];

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden:  { opacity: 0, x: -14 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Experience() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" className="py-20 bg-bg-secondary/30" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="section-eyebrow mb-2">Experience</p>
          <h2 className="section-heading">Professional Development</h2>
          <p className="section-subheading">Hands-on training and applied engineering practice</p>
        </motion.div>

        <div className="relative max-w-3xl">
          {/* Timeline spine */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative pl-14"
          >
            {/* Timeline icon */}
            <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-accent/8 border-2 border-accent flex items-center justify-center">
              <Monitor size={15} className="text-accent" />
            </div>

            <div className="card border-accent/20">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-heading font-bold text-xl text-text-primary">
                    Full Stack Development Program
                  </h3>
                  <p className="font-body text-accent text-sm mt-0.5">
                    Intensive Workshop Training
                  </p>
                </div>
                <span className="tag-success">Completed</span>
              </div>

              <p className="font-body text-text-secondary text-[15px] leading-relaxed mb-5">
                Participated in a structured full stack development program covering the complete
                MERN stack, from frontend React interfaces to backend Node.js APIs and database
                integration. Practiced industry-standard workflows including Agile methodology
                and Git-based team collaboration.
              </p>

              {/* Highlights */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="space-y-2.5"
              >
                {highlights.map((h) => (
                  <motion.div key={h} variants={itemVariants} className="flex items-start gap-2.5">
                    <CheckCircle2 size={14} className="text-success flex-shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-text-secondary">{h}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Stack tags */}
              <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-border/50">
                {['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git', 'Agile'].map((t) => (
                  <span key={t} className="tag-default">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
