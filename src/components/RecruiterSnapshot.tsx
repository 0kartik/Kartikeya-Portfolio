import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Code2, Trophy, Users, Layers } from 'lucide-react';

const stats = [
  {
    icon: GraduationCap,
    value:   8.73,
    display: '8.73',
    suffix:  '',
    label:   'CGPA',
    sub:     'B.Tech CSE',
    decimals: 2,
  },
  {
    icon: Code2,
    value:   200,
    display: '200',
    suffix:  '+',
    label:   'DSA Problems',
    sub:     'LeetCode & more',
    decimals: 0,
  },
  {
    icon: Trophy,
    value:   2,
    display: '2nd',
    suffix:  '',
    label:   'Hackathon Rank',
    sub:     '40+ teams · Sankalp Summit',
    isOrdinal: true,
  },
  {
    icon: Trophy,
    value:   5,
    display: 'Top 5',
    suffix:  '',
    label:   'National Hackathon',
    sub:     '130+ teams nationwide',
    isTopN: true,
  },
  {
    icon: Users,
    value:   70,
    display: '70',
    suffix:  '+',
    label:   'Students Led',
    sub:     'Class Representative',
    decimals: 0,
  },
  {
    icon: Layers,
    value:   0,
    display: 'MERN',
    suffix:  '',
    label:   'Tech Focus',
    sub:     'FastAPI · Docker · AI',
    isText: true,
  },
];

function AnimatedNumber({
  value, suffix, decimals = 0,
  isOrdinal, isTopN, isText, display, active,
}: {
  value: number; suffix: string; decimals?: number;
  isOrdinal?: boolean; isTopN?: boolean; isText?: boolean;
  display: string; active: boolean;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active || isOrdinal || isTopN || isText) return;
    const steps = 50;
    const inc   = value / steps;
    let step    = 0;
    const timer = setInterval(() => {
      step++;
      setCurrent(Math.min(inc * step, value));
      if (step >= steps) clearInterval(timer);
    }, 1400 / steps);
    return () => clearInterval(timer);
  }, [active, value, isOrdinal, isTopN, isText]);

  const text =
    isOrdinal || isTopN || isText
      ? `${display}${suffix}`
      : `${decimals > 0 ? current.toFixed(decimals) : Math.round(current)}${suffix}`;

  return (
    <span className="font-heading text-3xl sm:text-4xl font-bold text-text-primary">
      {text}
    </span>
  );
}

const containerVariants = {
  hidden:   { opacity: 0 },
  visible:  { opacity: 1, transition: { staggerChildren: 0.09 } },
};
const cardVariants = {
  hidden:   { opacity: 0, y: 18 },
  visible:  { opacity: 1, y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function RecruiterSnapshot() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="snapshot" className="py-16 relative" ref={ref}>
      <div className="absolute inset-0 bg-bg-secondary/40 pointer-events-none" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="section-eyebrow mb-2">At a glance</p>
          <h2 className="section-heading">Recruiter Snapshot</h2>
          <p className="section-subheading">Key metrics that define the profile</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={cardVariants}
                className="card card-interactive group"
              >
                {/* Icon */}
                <div className="inline-flex p-2 rounded-lg bg-accent/8 border border-accent/20 mb-4">
                  <Icon size={16} className="text-accent" />
                </div>

                {/* Value */}
                <div className="mb-1">
                  <AnimatedNumber
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    isOrdinal={stat.isOrdinal}
                    isTopN={stat.isTopN}
                    isText={stat.isText}
                    display={stat.display}
                    active={inView}
                  />
                </div>

                <p className="font-heading font-semibold text-text-primary text-sm mb-0.5">
                  {stat.label}
                </p>
                <p className="font-body text-text-muted text-xs">{stat.sub}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
