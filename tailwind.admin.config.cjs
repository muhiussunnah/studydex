/**
 * Utilities for the admin panel only. The public site uses Tailwind 4 from
 * globals.css. The admin was built on Tailwind 3 tokens, so its classes are
 * compiled once into src/app/admin/admin.css and committed: the Hostinger build
 * just bundles that plain CSS file. After changing admin class names, rerun:
 *
 *   npx tailwindcss@3 -c tailwind.admin.config.cjs -i tailwind.admin.input.css -o src/app/admin/admin.css --minify
 */
module.exports = {
  // Never dark: the admin always uses its light palette.
  darkMode: ['class', '[data-admin-never-dark]'],
  content: [
    './src/app/admin/**/*.js',
    './src/app/login/**/*.js',
    './src/components/admin/**/*.js',
    './src/lib/ad-placements.js',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#fb9005',
          50: '#fff8ec',
          100: '#ffedc9',
          200: '#ffd98e',
          300: '#ffc153',
          400: '#ffa92b',
          500: '#de6f02',
          600: '#de6f02',
          700: '#b84f06',
          800: '#953d0c',
          900: '#7a340d',
        },
        secondary: { DEFAULT: '#b84f06' },
        ink: {
          50: '#f7f7f6',
          100: '#ededec',
          200: '#d9d9d6',
          300: '#a3a39d',
          500: '#5c5c56',
          700: '#454541',
          900: '#1a1a19',
        },
      },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(12, 10, 19, 0.08)',
        pink: '0 12px 30px -14px rgba(251, 144, 5, 0.55)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
