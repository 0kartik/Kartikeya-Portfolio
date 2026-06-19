import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Trophy, Github, ExternalLink, Shield, Heart, X, CheckCircle2, Cpu, LucideIcon } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  tags: string[];
  achievement?: { label: string; sub: string };
  icon: LucideIcon;
  flagship: boolean;
  architecture: { design: string; components: string[] };
}

const projects: Project[] = [
  {
    id: 'stegx',
    name: 'StegX',
    subtitle: 'Flagship Project',
    category: 'Cybersecurity + Deep Learning',
    description:
      'Engineered a multi-media steganography platform enabling secure information hiding across text, image, audio, and video formats. Evaluated performance using PSNR, MSE, and perceptual quality metrics to optimize the distortion versus data-capacity trade-off.',
    highlights: [
      'Designed encoding and decoding pipelines for multiple media types (text, image, audio, video)',
      'Evaluated performance using PSNR, MSE, and perceptual quality metrics',
      'Optimized distortion versus data-capacity trade-offs for high-fidelity output',
      'Ensured high integrity during secure data extraction processes',
      'Developed responsive user interfaces for media interaction',
      'Built backend processing services for real-time steganography execution',
    ],
    stack: ['Python', 'React', 'Node.js', 'Deep Learning', 'Git'],
    tags: ['Cybersecurity', 'Deep Learning', 'Steganography', 'Multimedia Processing'],
    achievement: { label: 'Sankalp Summit 2026', sub: '2nd Place among 40+ teams' },
    icon: Shield,
    flagship: true,
    architecture: {
      design: 'Python Deep Learning & media encoding core linked with an Express.js controller and an interactive React web dashboard.',
      components: ['PyTorch Stego-Models', 'FFmpeg Audio/Video Decoders', 'Express.js File Stream API', 'React Canvas Renderer'],
    },
  },
  {
    id: 'medicore',
    name: 'MediCore',
    subtitle: 'Full Stack Healthcare Platform',
    category: 'Healthcare Management System',
    description:
      'Built a full-stack hospital management system designed to streamline patient management, doctor workflows, appointment scheduling, and billing operations for healthcare providers.',
    highlights: [
      'Developed scalable REST APIs with Express.js for all platform operations',
      'Built relational MongoDB data models using Mongoose with ObjectId references',
      'Implemented computed billing workflows using virtual fields',
      'Created responsive dashboards and full CRUD interfaces',
      'Automated demo-data generation for rapid development onboarding',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    tags: ['MERN', 'Healthcare', 'Backend Systems', 'Database Design'],
    icon: Heart,
    flagship: false,
    architecture: {
      design: 'Monolithic MVC REST API using MongoDB references, Express.js middleware layers, and React state management.',
      components: ['Mongoose Schemas & Middleware', 'JWT Auth Router', 'Virtual Field Calculators', 'React Context API Store'],
    },
  },
];

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 22 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Projects() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="section-eyebrow mb-2">Work</p>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subheading">End-to-end applications built with engineering excellence</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-6"
        >
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                variants={itemVariants}
                className={`relative overflow-hidden rounded-xl border bg-bg-card transition-all duration-200
                  ${project.flagship
                    ? 'border-accent/25 hover:border-accent/40'
                    : 'border-border hover:border-border-light'}`}
              >
                {/* Flagship tint */}
                {project.flagship && (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent pointer-events-none" />
                )}

                <div className="relative z-10 p-6 md:p-8">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-accent/8 border border-accent/20">
                        <Icon size={20} className="text-accent" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <h3 className={`font-heading font-bold text-text-primary ${
                            project.flagship ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
                          }`}>
                            {project.name}
                          </h3>
                          {project.flagship && (
                            <span className="tag-accent font-semibold">Flagship</span>
                          )}
                        </div>
                        <p className="font-mono text-[11px] text-text-muted">{project.category}</p>
                      </div>
                    </div>

                    {/* Achievement badge */}
                    {project.achievement && (
                      <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-warning/8 border border-warning/20">
                        <Trophy size={13} className="text-warning flex-shrink-0" />
                        <div>
                          <p className="font-heading font-semibold text-warning text-xs">
                            {project.achievement.label}
                          </p>
                          <p className="font-mono text-[10px] text-text-muted">
                            {project.achievement.sub}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="font-body text-text-secondary leading-relaxed mb-6 text-[15px] max-w-3xl">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-6">
                    <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-3">
                      Key Highlights
                    </p>
                    <div className={`grid sm:grid-cols-2 gap-2 ${project.flagship ? 'md:grid-cols-3' : ''}`}>
                      {project.highlights.slice(0, 3).map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm font-body text-text-secondary">
                          <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent/60" />
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/50">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag-default">{tech}</span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[11px] font-body text-text-muted">
                          {tag}
                        </span>
                      ))}
                      <a
                        href="https://github.com/0kartik/Hospital-Management-System"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-body text-text-secondary hover:text-text-primary transition-colors"
                      >
                        <Github size={12} />
                        GitHub
                      </a>
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="flex items-center gap-1.5 text-xs font-body text-accent hover:text-accent-dim font-medium transition-colors"
                      >
                        <ExternalLink size={12} />
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* ── Project Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1,    y: 0  }}
              exit={{   opacity: 0, scale: 0.96, y: 16  }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative glass-card border border-border w-full max-w-2xl max-h-[85vh] overflow-y-auto z-10 shadow-2xl p-6 md:p-8"
            >
              {/* Close */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-text-secondary hover:text-text-primary p-1.5 rounded-lg border border-border bg-bg-card hover:bg-bg-raised transition-all"
                aria-label="Close modal"
              >
                <X size={15} />
              </button>

              {/* Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-accent/8 border border-accent/20">
                  <selectedProject.icon size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-2xl text-text-primary">
                    {selectedProject.name}
                  </h3>
                  <p className="font-mono text-[10px] text-accent uppercase tracking-wider mt-0.5">
                    {selectedProject.category}
                  </p>
                </div>
              </div>

              <div className="space-y-6 font-body">
                {/* Description */}
                <p className="text-text-secondary leading-relaxed text-sm">
                  {selectedProject.description}
                </p>

                {/* Highlights */}
                <div>
                  <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-3 font-semibold">
                    Key Highlights & Accomplishments
                  </p>
                  <div className="space-y-2.5">
                    {selectedProject.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <CheckCircle2 size={14} className="text-success flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architecture */}
                <div className="bg-bg-secondary/60 border border-border/60 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Cpu size={13} className="text-accent" />
                    <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest font-semibold">
                      System Architecture
                    </span>
                  </div>
                  <p className="text-text-secondary text-xs leading-relaxed mb-4">
                    {selectedProject.architecture.design}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProject.architecture.components.map((comp, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 bg-bg-primary/60 border border-border/50 rounded-lg p-2.5 font-mono text-[10px] text-text-secondary"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                        {comp}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-3 font-semibold">
                    Technologies Used
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span key={tech} className="tag-accent">{tech}</span>
                    ))}
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="tag-default">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 mt-8 pt-4 border-t border-border/50">
                <a
                  href="https://github.com/0kartik/Hospital-Management-System"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs px-4 py-2"
                >
                  <Github size={13} />
                  Codebase
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="btn-primary text-xs px-4 py-2"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
