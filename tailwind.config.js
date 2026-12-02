/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      matcha: { DEFAULT: '#71866A', 700: '#55694F' },
      terracotta: { DEFAULT: '#C47755', 700: '#A85F3E' },
      ivory: '#F7F3EA', brown: '#3E3932', sand: '#DCCDB5',
    },
    fontFamily: { serif: ['Lora', 'Georgia', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
}
