import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';

const education = [
  {
    degree:      'Bachelor of Technology',
    field:       'Computer Science and Engineering',
    institution: 'Sreyas Institute of Engineering and Technology',
    period:      '2023 – 2027',
    score:       'CGPA: 8.73',
    location:    'Hyderabad, Telangana',
    current:     true,
  },
  {
    degree:      'Intermediate (MPC)',
    field:       'Mathematics, Physics, Chemistry',
    institution: 'Narayana Junior College',
    period:      '2021 – 2023',
    score:       '90.2%',
    location:    'Vijayawada, Andhra Pradesh',
    current:     false,
  },
];

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden:  { opacity: 0, x: -16 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function About() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-20" ref={ref}>
      <div className="section-container">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="section-eyebrow mb-2">Background</p>
          <h2 className="section-heading">About</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* ── Summary ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <BookOpen size={15} className="text-accent" />
              <span className="font-heading font-semibold text-text-primary text-sm uppercase tracking-wide">
                Professional Summary
              </span>
            </div>

            {/* Profile image */}
            <div className="flex flex-col sm:flex-row gap-6 items-start mb-6">
              <div className="flex-shrink-0 relative">
                <div
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl p-[2px]"
                  style={{ background: 'linear-gradient(135deg, rgb(var(--accent)), #818cf8)' }}
                >
                  <img
                    src="https://github.com/0kartik.png"
                    alt="Janardan Kartikeya Agnihotram"
                    className="w-full h-full object-cover rounded-xl bg-bg-card"
                  />
                </div>
              </div>

              <div className="space-y-3.5 font-body text-text-secondary leading-relaxed text-[15px]">
                <p>
                  Computer Science undergraduate at Sreyas Institute of Engineering and Technology
                  with strong interests in software engineering, backend systems, full stack
                  development, artificial intelligence, and scalable application architecture.
                </p>
                <p>
                  Experienced in building end-to-end applications ranging from healthcare management
                  platforms to multimedia security systems. Strong foundation in Data Structures,
                  Algorithms, OOP, and DBMS.
                </p>
              </div>
            </div>

            <p className="font-body text-text-secondary leading-relaxed text-[15px] mb-7">
              Passionate about creating practical software solutions that combine engineering
              excellence with measurable real-world impact.
            </p>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Location',   value: 'Hyderabad, India'        },
                { label: 'Degree',     value: 'B.Tech CSE'               },
                { label: 'Graduation', value: '2027'                     },
                { label: 'Focus',      value: 'Backend · AI · Full Stack' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-bg-card border border-border rounded-lg p-3.5">
                  <p className="font-mono text-[10px] text-text-muted mb-1 uppercase tracking-widest">
                    {label}
                  </p>
                  <p className="font-body text-sm text-text-primary font-medium">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Education ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <div className="flex items-center gap-2 mb-5">
              <GraduationCap size={15} className="text-accent" />
              <span className="font-heading font-semibold text-text-primary text-sm uppercase tracking-wide">
                Education
              </span>
            </div>

            <div className="relative">
              {/* Timeline spine */}
              <div className="absolute left-4 top-4 bottom-4 w-px bg-border" />

              <div className="space-y-6">
                {education.map((edu) => (
                  <motion.div
                    key={edu.institution}
                    variants={itemVariants}
                    className="relative pl-10"
                  >
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                        edu.current
                          ? 'bg-accent/8 border-accent'
                          : 'bg-bg-card border-border'
                      }`}
                    >
                      <GraduationCap
                        size={13}
                        className={edu.current ? 'text-accent' : 'text-text-muted'}
                      />
                    </div>

                    <div className="card card-hover">
                      {edu.current && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-success bg-success/8 border border-success/20 rounded px-2 py-0.5 mb-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-success" />
                          Current
                        </span>
                      )}
                      <h3 className="font-heading font-semibold text-text-primary text-base">
                        {edu.degree}
                      </h3>
                      <p className="font-body text-accent text-sm mt-0.5">{edu.field}</p>
                      <p className="font-body text-text-secondary text-sm mt-1">{edu.institution}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2.5 text-xs text-text-muted font-body">
                        <span className="flex items-center gap-1">
                          <Calendar size={10} />
                          {edu.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={10} />
                          {edu.location}
                        </span>
                      </div>
                      <div className="mt-3">
                        <span className="tag-accent">{edu.score}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
