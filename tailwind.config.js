/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#050506',
        panel: '#111217',
        'panel-soft': '#17181d',
        cloud: '#f5f5f7',
        fog: '#9aa0ab',
        signal: '#22d3ee',
        line: 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
