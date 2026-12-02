export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        terracotta: { DEFAULT: '#992A0E', dark: '#7A210B' },
        coral: { DEFAULT: '#F58F7D', soft: '#FDE3DD' },
        cream: { DEFAULT: '#FCF4E9', deep: '#F4E4D0' },
        cocoa: '#3B241C',
        muted: '#6F6A66',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(59, 36, 28, 0.18)',
      },
    },
  },
  plugins: [],
};
