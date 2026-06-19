import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BookOpen, CheckCircle2 } from 'lucide-react';

const certifications = [
  {
    title:       'Data Science for Engineers',
    issuer:      'NPTEL',
    institution: 'IIT Madras',
    topics: [
      'Statistical Analysis',
      'Machine Learning',
      'Data Visualization',
      'Data-Driven Decision Making',
    ],
    type: 'Government Certification',
  },
];

export default function Certifications() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="certifications" className="py-20 bg-bg-secondary/30" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="section-eyebrow mb-2">Learning</p>
          <h2 className="section-heading">Certifications</h2>
          <p className="section-subheading">Verified credentials from leading institutions</p>
        </motion.div>

        <div className="max-w-2xl">
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card card-hover border-accent/20"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-5">
                <div className="w-11 h-11 rounded-xl bg-accent/8 border border-accent/20 flex items-center justify-center flex-shrink-0">
                  <Award size={20} className="text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-heading font-bold text-xl text-text-primary">
                      {cert.title}
                    </h3>
                    <span className="tag-success">Verified</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-heading font-semibold text-accent text-sm">
                      {cert.issuer}
                    </span>
                    <span className="text-border">·</span>
                    <span className="font-body text-text-secondary text-sm">
                      {cert.institution}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-text-muted">{cert.type}</span>
                </div>
              </div>

              {/* Topics */}
              <div className="border-t border-border/50 pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={12} className="text-text-muted" />
                  <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">
                    Topics Covered
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  {cert.topics.map((topic) => (
                    <div key={topic} className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-success flex-shrink-0" />
                      <span className="font-body text-sm text-text-secondary">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
