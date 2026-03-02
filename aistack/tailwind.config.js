/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ['var(--font-sora)', 'sans-serif'],
        serif: ['var(--font-dm-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        bg: {
          DEFAULT: '#0A0B0F',
          card: '#111318',
          card2: '#16191F',
        },
        border: {
          DEFAULT: '#1E2330',
          light: '#252B3A',
        },
        accent: {
          DEFAULT: '#4F8EF7',
          teal: '#2DD4BF',
          gold: '#F5C842',
        },
        ink: {
          DEFAULT: '#E8ECF5',
          muted: '#6B7A99',
          dim: '#9AA3BC',
        },
      },
      typography: {
        invert: {
          css: {
            '--tw-prose-body': '#9AA3BC',
            '--tw-prose-headings': '#E8ECF5',
            '--tw-prose-links': '#4F8EF7',
            '--tw-prose-bold': '#E8ECF5',
            '--tw-prose-quotes': '#9AA3BC',
            '--tw-prose-code': '#2DD4BF',
          },
        },
      },
    },
  },
  plugins: [],
}
