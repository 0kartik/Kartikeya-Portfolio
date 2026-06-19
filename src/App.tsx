import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecruiterSnapshot from './components/RecruiterSnapshot';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import GitHubActivity from "./components/GitHubActivity";
import LeetCodeStats from "./components/LeetCodeStats";
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

type Theme = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem('theme') as Theme | null;
    return stored || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className={`min-h-screen bg-bg-primary text-text-primary ${theme}`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <RecruiterSnapshot />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <GitHubActivity theme={theme} />
        <LeetCodeStats theme={theme} />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
