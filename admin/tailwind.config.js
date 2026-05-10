/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4A90E2',
          light: '#7AB3F0',
          dark: '#357ABD',
        },
        accent: {
          DEFAULT: '#FF6B6B',
          light: '#FF9999',
          dark: '#E05555',
        },
        vip: '#FFD700',
      },
      borderRadius: {
        'card': '16px',
        'button': '24px',
      },
    },
  },
  plugins: [],
}