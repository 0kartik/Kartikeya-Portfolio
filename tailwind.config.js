/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary:   'rgb(var(--bg-primary)   / <alpha-value>)',
          secondary: 'rgb(var(--bg-secondary) / <alpha-value>)',
          card:      'rgb(var(--bg-card)      / <alpha-value>)',
          raised:    'rgb(var(--bg-raised)    / <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgb(var(--border)       / <alpha-value>)',
          light:   'rgb(var(--border-light) / <alpha-value>)',
        },
        text: {
          primary:   'rgb(var(--text-primary)   / <alpha-value>)',
          secondary: 'rgb(var(--text-secondary) / <alpha-value>)',
          muted:     'rgb(var(--text-muted)     / <alpha-value>)',
        },
        /* Single primary accent — Indigo */
        accent: {
          DEFAULT: 'rgb(var(--accent)     / <alpha-value>)',
          dim:     'rgb(var(--accent-dim) / <alpha-value>)',
          glow:    'rgb(var(--accent-glow)/ <alpha-value>)',
        },
        /* Semantic tokens */
        success: 'rgb(var(--success) / <alpha-value>)',
        warning: 'rgb(var(--warning) / <alpha-value>)',
        danger:  'rgb(var(--danger)  / <alpha-value>)',

        /* ─ Legacy aliases so existing component code still compiles ─ */
        'accent-blue':   'rgb(var(--accent)   / <alpha-value>)',
        'accent-violet': 'rgb(var(--accent)   / <alpha-value>)',
        'accent-green':  'rgb(var(--success)  / <alpha-value>)',
        'accent-amber':  'rgb(var(--warning)  / <alpha-value>)',
        'accent-red':    'rgb(var(--danger)   / <alpha-value>)',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"',         'sans-serif'],
        mono:    ['"JetBrains Mono"','monospace'],
      },
      animation: {
        'fade-in':    'fadeIn 0.6s ease-out forwards',
        'slide-up':   'slideUp 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow':  'spin 8s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(var(--accent), 0.10) 0%, transparent 65%)',
        'card-gradient':
          'linear-gradient(135deg, rgb(var(--bg-card)) 0%, rgb(var(--bg-secondary)) 100%)',
      },
      boxShadow: {
        'accent-sm': '0 2px 12px rgba(var(--accent-glow), 0.18)',
        'accent-md': '0 4px 24px rgba(var(--accent-glow), 0.22)',
        'accent-lg': '0 8px 40px rgba(var(--accent-glow), 0.28)',
      },
    },
  },
  plugins: [],
};
