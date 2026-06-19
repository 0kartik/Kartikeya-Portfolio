import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const contactInfo = [
  { icon: Mail,   label: 'Email',    value: 'janardanagnihotram@gmail.com',     href: 'mailto:janardanagnihotram@gmail.com' },
  { icon: Phone,  label: 'Phone',    value: '+91 94418 11005',                   href: 'tel:+919441811005'                   },
  { icon: MapPin, label: 'Location', value: 'Hyderabad, Telangana, India',       href: null                                  },
];

const socialLinks = [
  { icon: Linkedin,     label: 'LinkedIn', href: 'https://www.linkedin.com/in/janardan-kartikeya-agnihotram-135252291' },
  { icon: Github,       label: 'GitHub',   href: 'https://github.com/0kartik'                                          },
  { icon: ExternalLink, label: 'LeetCode', href: 'https://leetcode.com/u/Kartikeya_Agnihotram'                        },
];

interface FormState { name: string; email: string; subject: string; message: string; }
type Status = 'idle' | 'loading' | 'success' | 'error';

const inputClass =
  'w-full bg-bg-secondary border border-border rounded-lg px-3.5 py-2.5 text-sm font-body text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all duration-150';

export default function Contact() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form,     setForm]     = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [status,   setStatus]   = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg('Please fill in all required fields.');
      setStatus('error');
      return;
    }
    setStatus('loading');
    setErrorMsg('');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(), email: form.email.trim(),
      subject: form.subject.trim(), message: form.message.trim(),
    });
    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or reach out directly by email.');
    } else {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <section id="contact" className="py-20" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="section-eyebrow mb-2">Get in touch</p>
          <h2 className="section-heading">Contact</h2>
          <p className="section-subheading">Open to internships and software engineering opportunities</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* ── Left: Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Availability */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-success/8 border border-success/20">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="font-body text-sm text-success font-medium">
                Open to Internships &amp; Opportunities
              </span>
            </div>

            <p className="font-body text-text-secondary text-[15px] leading-relaxed">
              I'm actively looking for software engineering internships and entry-level
              opportunities. If you have an interesting project or role, feel free to reach out
              directly.
            </p>

            {/* Contact info list */}
            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/8 border border-accent/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={13} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-text-muted mb-0.5 uppercase tracking-widest">
                      {label}
                    </p>
                    {href ? (
                      <a href={href} className="font-body text-sm text-text-primary hover:text-accent transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="font-body text-sm text-text-primary">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border text-text-secondary hover:text-text-primary hover:border-border-light transition-all text-sm font-body"
                >
                  <Icon size={13} />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {status === 'success' ? (
              <div className="card border-success/25 text-center py-12">
                <CheckCircle2 size={40} className="text-success mx-auto mb-3" />
                <h3 className="font-heading font-bold text-text-primary text-xl mb-2">
                  Message Sent!
                </h3>
                <p className="font-body text-text-secondary text-sm mb-6">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
                <button onClick={() => setStatus('idle')} className="btn-secondary mx-auto">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card border-border space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] text-text-muted uppercase tracking-widest block mb-1.5">
                      Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange} placeholder="Your name" required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-text-muted uppercase tracking-widest block mb-1.5">
                      Email <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange} placeholder="your@email.com" required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[10px] text-text-muted uppercase tracking-widest block mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text" name="subject" value={form.subject}
                    onChange={handleChange} placeholder="Internship opportunity / Project collaboration"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="font-mono text-[10px] text-text-muted uppercase tracking-widest block mb-1.5">
                    Message <span className="text-danger">*</span>
                  </label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell me about the opportunity or what you'd like to discuss..."
                    required rows={5} className={`${inputClass} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-sm font-body text-danger bg-danger/8 border border-danger/20 rounded-lg px-3.5 py-2.5">
                    <AlertCircle size={13} className="flex-shrink-0" />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={13} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
