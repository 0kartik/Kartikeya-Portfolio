import { Github, Linkedin, ExternalLink, Mail, Braces } from 'lucide-react';

const navLinks = [
  { label: 'About',        href: '#about'        },
  { label: 'Skills',       href: '#skills'       },
  { label: 'Projects',     href: '#projects'     },
  { label: 'Experience',   href: '#experience'   },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact',      href: '#contact'      },
];

const socials = [
  { icon: Github,       href: 'https://github.com',                                          label: 'GitHub'   },
  { icon: Linkedin,     href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: ExternalLink, href: 'https://leetcode.com',                         label: 'LeetCode' },
  { icon: Mail,         href: 'https://google.com.', label: 'Email' },
];

export default function Footer() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t border-border bg-bg-secondary/40">
      <div className="section-container py-10">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-accent/8 border border-accent/25 flex items-center justify-center">
                <Braces size={15} className="text-accent" />
              </div>
              <span className="font-heading font-semibold text-text-primary text-sm tracking-tight">
                Janardan K. Agnihotram
              </span>
            </div>
            <p className="font-body text-xs text-text-muted leading-relaxed max-w-[220px]">
              Software Engineer &amp; Full Stack Developer building scalable software and intelligent systems.
            </p>
            <div className="flex items-center gap-1.5 mt-3">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              <span className="font-mono text-[11px] text-success">Open to opportunities</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-3">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="text-left font-body text-xs text-text-secondary hover:text-text-primary transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-3">
              Connect
            </p>
            <div className="space-y-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-body text-xs text-text-secondary hover:text-text-primary transition-colors group"
                >
                  <Icon size={12} className="group-hover:text-accent transition-colors" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/50 pt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-text-muted">
            &copy; {new Date().getFullYear()} Janardan Kartikeya Agnihotram
          </p>

        </div>
      </div>
    </footer>
  );
}
