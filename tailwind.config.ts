import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          bg: '#080808',
          surface: '#101010',
          elevated: '#181818',
          border: '#303030',
        },
        ivory: '#F3E8D5',
        accent: {
          DEFAULT: '#FF6A00',
          glow: '#FF851B',
          deep: '#C94400',
        },
        ink: {
          secondary: '#A6A6A6',
          muted: '#777777',
          soft: '#D0D0D0',
          slate: '#9AA0A6',
        },
        depth: {
          intro: '#B85CFF',
          foundations: '#625BFF',
          experience: '#27B9FF',
          projects: '#31D879',
          docs: '#FFD52A',
          achievements: '#FF8C24',
          contact: '#FF3030',
        },
      },
      fontFamily: {
        display: ['"Manrope"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
