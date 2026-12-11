import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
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
        /* Backward-compatible semantic aliases for preserved realm modules */
        cosmic: {
          bg: '#080808',
          surface: '#101010',
          border: '#303030',
          text: '#F3E8D5',
          muted: '#A6A6A6',
        },
        chakra: {
          root: '#FF3030',
          sacral: '#FF8C24',
          solar: '#FFD52A',
          heart: '#31D879',
          throat: '#27B9FF',
          thirdeye: '#625BFF',
          crown: '#B85CFF',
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
