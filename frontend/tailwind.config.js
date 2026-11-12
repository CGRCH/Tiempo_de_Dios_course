module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: 'var(--bg)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
      },
      boxShadow: {
        card: 'var(--glass-shadow)',
      },
    },
  },
  plugins: [],
};
