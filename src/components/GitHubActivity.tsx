import { useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { Github, Users, FolderGit2 } from "lucide-react";
import { fetchGitHubStats, GitHubStats } from "../services/githubService";

interface GitHubActivityProps {
  theme: 'dark' | 'light';
}

export default function GitHubActivity({ theme }: GitHubActivityProps) {
  const [stats,   setStats]   = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGitHubStats()
      .then((data) => setStats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="github" className="py-20">
        <div className="section-container text-center font-mono text-sm text-text-muted">
          <div className="w-8 h-8 border-2 border-accent/20 border-t-accent rounded-full animate-spin mx-auto mb-3" />
          Loading GitHub contributions...
        </div>
      </section>
    );
  }

  const statCards = [
    { icon: FolderGit2, label: 'Repositories', value: stats?.publicRepos ?? 0 },
    { icon: Users,      label: 'Followers',     value: stats?.followers    ?? 0 },
    { icon: Users,      label: 'Following',     value: stats?.following    ?? 0 },
  ];

  return (
    <section id="github" className="py-20 bg-bg-secondary/20">
      <div className="section-container">
        {/* Header */}
        <div className="mb-10">
          <p className="section-eyebrow mb-2 flex items-center gap-1.5">
            <Github size={11} />
            Contributions
          </p>
          <h2 className="section-heading">GitHub Activity</h2>
        </div>

        {/* Stats row */}
        {stats && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {statCards.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="glass-card p-5 text-center flex flex-col items-center justify-center hover:border-accent/25 transition-colors duration-200"
              >
                <Icon className="text-accent mb-2.5" size={18} />
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-text-primary mb-0.5">
                  {value}
                </h3>
                <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
                  {label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Calendar */}
        <div className="glass-card p-6 overflow-x-auto flex justify-center border border-border/30">
          <GitHubCalendar
            username="0kartik"
            colorScheme={theme}
          />
        </div>
      </div>
    </section>
  );
}