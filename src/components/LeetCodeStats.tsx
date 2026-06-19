import { Zap, Code2, Trophy } from "lucide-react";

interface LeetCodeStatsProps {
  theme: 'dark' | 'light';
}

export default function LeetCodeStats({ theme }: LeetCodeStatsProps) {
  const infoPanels = [
    {
      icon:  Zap,
      title: 'Coding Focus',
      body:  'Actively practicing algorithmic patterns, focusing on data structures, optimization techniques, and space/time efficiency.',
    },
    {
      icon:  Code2,
      title: 'Languages Used',
      body:  <>Primary solving languages include <span className="text-text-primary font-medium">Java</span>, <span className="text-text-primary font-medium">C++</span>, and <span className="text-text-primary font-medium">Python</span> for optimal memory management and execution speed.</>,
    },
  ];

  return (
    <section id="leetcode" className="py-20 bg-bg-secondary/10">
      <div className="section-container">
        {/* Header */}
        <div className="mb-10">
          <p className="section-eyebrow mb-2 flex items-center gap-1.5">
            <Trophy size={11} />
            Competitive Coding
          </p>
          <h2 className="section-heading">LeetCode Statistics</h2>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Stats image */}
          <div className="md:col-span-7">
            <div className="glass-card p-5 overflow-hidden flex items-center justify-center border border-border/30 hover:border-accent/25 transition-colors duration-200 max-w-xl mx-auto md:mx-0 shadow-sm">
              <img
                src={`https://leetcard.jacoblin.cool/Kartikeya_Agnihotram?theme=${theme}&font=Baloo_2&ext=contest`}
                alt="LeetCode Stats for Kartikeya_Agnihotram"
                className="w-full h-auto object-contain rounded"
                loading="lazy"
              />
            </div>
          </div>

          {/* Info panels */}
          <div className="md:col-span-5 space-y-4">
            {infoPanels.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="glass-card p-5 border border-border/30 hover:border-accent/25 transition-colors duration-200"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-accent/8 border border-accent/20 flex items-center justify-center">
                    <Icon size={14} className="text-accent" />
                  </div>
                  <h4 className="font-heading font-semibold text-text-primary text-sm">{title}</h4>
                </div>
                <p className="font-body text-xs text-text-secondary leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}