import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary:    '#080810',
        secondary:  '#0c1a3a',
        gold:       '#c9a84c',
        surface:    '#0f1525',
        border:     '#1e2a4a',
        text:       '#e8e6e0',
        muted:      '#8a8a9a',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:  ['"Raleway"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
