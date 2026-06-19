import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ExternalLink, MapPin, Mail, ChevronDown, ArrowUpRight } from 'lucide-react';
import { fetchGitHubStats, GitHubStats } from '../services/githubService';

const socialLinks = [
  { label: 'GitHub',   href: 'https://github.com/0kartik',                                          icon: Github      },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/janardan-kartikeya-agnihotram-135252291', icon: Linkedin    },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Kartikeya_Agnihotram',                         icon: ExternalLink },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Hero() {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    fetchGitHubStats()
      .then((data) => setStats(data))
      .catch((err) => console.error('Failed to fetch hero stats:', err))
      .finally(() => setLoadingStats(false));
  }, []);

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  const avatarUrl = stats?.avatarUrl || 'https://github.com/0kartik.png';

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-dark" />
      <div className="absolute inset-0 bg-hero-gradient" />
      {/* Subtle radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.09) 0%, transparent 70%)',
        }}
      />

      <div className="relative section-container pt-28 pb-20 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-12 gap-14 items-center"
        >
          {/* ── Left: Text Content ── */}
          <div className="md:col-span-7 flex flex-col justify-center">

            {/* Location + Status */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-7">
              <span className="flex items-center gap-1.5 text-xs text-text-muted font-body">
                <MapPin size={11} className="text-accent" />
                Hyderabad, India
              </span>
              <span className="w-px h-3 bg-border" />
              <span className="badge-open">
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                Open to Internships and Full-Time Opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl sm:text-6xl md:text-[68px] font-bold text-text-primary leading-[1.04] tracking-tight mb-5"
            >
              Janardan<br />
              <span className="gradient-text">Kartikeya</span><br />
              Agnihotram
            </motion.h1>

            {/* Role */}
            <motion.p
              variants={itemVariants}
              className="font-body text-[17px] text-text-secondary font-medium mb-3"
            >
              Software Engineer · Full Stack Developer · AI Systems
            </motion.p>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="font-body text-[15px] text-text-muted max-w-lg mb-9 leading-relaxed"
            >
              Building scalable software, intelligent systems, and real-world digital products.
            </motion.p>

            {/* CTA */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => scrollTo('#projects')}
                className="btn-primary"
              >
                View Projects
                <ArrowUpRight size={14} />
              </button>
              <a href="/resume.pdf" download className="btn-secondary">
                Download Resume
              </a>
              <button onClick={() => scrollTo('#contact')} className="btn-secondary">
                <Mail size={14} />
                Contact
              </button>
            </motion.div>

            {/* Social row */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary transition-colors group font-body"
                >
                  <Icon size={13} className="group-hover:text-accent transition-colors" />
                  {label}
                </a>
              ))}
              <span className="w-px h-3 bg-border" />
              <a
                href="mailto:janardanagnihotram@gmail.com"
                className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary transition-colors group font-body"
              >
                <Mail size={13} className="group-hover:text-accent transition-colors" />
                janardanagnihotram@gmail.com
              </a>
            </motion.div>
          </div>

          {/* ── Right: Profile Card ── */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group w-full max-w-[340px]">
              {/* Accent border glow */}
              <div
                className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.35), rgba(129,140,248,0.15))' }}
              />

              {/* Card */}
              <div className="relative glass-card p-6 flex flex-col items-center text-center">

                {/* Avatar */}
                <div className="relative mb-5">
                  <div
                    className="w-28 h-28 rounded-full p-[2px]"
                    style={{ background: 'linear-gradient(135deg, rgb(var(--accent)), #818cf8)' }}
                  >
                    <img
                      src={avatarUrl}
                      alt="Janardan Kartikeya Agnihotram"
                      className="w-full h-full object-cover rounded-full bg-bg-card"
                    />
                  </div>
                  {/* Online dot */}
                  <span className="absolute bottom-1 right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-success border-2 border-bg-card" />
                  </span>
                </div>

                {/* Name */}
                <h2 className="font-heading font-bold text-lg text-text-primary mb-0.5">
                  Janardan Kartikeya Agnihotram
                </h2>
                <p className="font-mono text-[11px] text-accent font-medium mb-5 uppercase tracking-widest">
                  @0kartik
                </p>

                {/* Stats row */}
                <div className="w-full grid grid-cols-2 gap-2.5 pt-4 border-t border-border/50 mb-5">
                  {[
                    { val: loadingStats ? '–' : String(stats?.publicRepos || 14), label: 'GitHub Repos' },
                    { val: '200+',  label: 'DSA Solved' },
                  ].map(({ val, label }) => (
                    <div
                      key={label}
                      className="bg-bg-secondary/50 border border-border/50 rounded-lg p-3"
                    >
                      <p className="font-heading text-lg font-bold text-text-primary">{val}</p>
                      <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider mt-0.5">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Code snippet */}
                <div className="w-full bg-bg-primary/70 border border-border/50 rounded-lg p-3.5 text-left font-mono text-xs">
                  <div className="flex gap-1.5 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-danger/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-warning/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-success/60" />
                  </div>
                  <div className="text-text-secondary space-y-1 select-none leading-5">
                    <p><span className="text-accent">const</span> dev = &#123;</p>
                    <p className="pl-3">role: <span className="text-success">'FullStack'</span>,</p>
                    <p className="pl-3">focus: <span className="text-success">'Backend &amp; AI'</span>,</p>
                    <p className="pl-3">status: <span className="text-success">'Building'</span></p>
                    <p>&#125;;</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo('#snapshot')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-text-muted hover:text-text-secondary transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-[11px] font-body uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={15} />
        </motion.div>
      </motion.button>
    </section>
  );
}
