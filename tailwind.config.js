/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orva: {
          espresso: '#2B1712',
          chocolate: '#4A261E',
          mocha: '#783F2B',
          cinnamon: '#A66A4E',
          caramel: '#D6A98C',
          cream: '#F5E9DF',
          linen: '#FBF6F1',
          sand: '#EBE0D5',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.22em',
        widest2: '0.3em',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
