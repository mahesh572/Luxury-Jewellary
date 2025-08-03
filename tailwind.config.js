/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'script': ['Dancing Script', 'cursive'],
      },
      colors: {
        luxury: {
          navy: '#0f172a',
          slate: '#1e293b',
          teal: '#134e4a',
          gold: '#d4af37',
          'gold-light': '#fbbf24',
          'gold-dark': '#b8860b',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out infinite 2s',
        'bounce-slow': 'bounce 3s infinite',
        'spin-slow': 'spin 20s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'luxury': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        'gold': '0 10px 30px -5px rgba(251, 191, 36, 0.3)',
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 50%, #0d9488 75%, #134e4a 100%)',
        'gold-gradient': 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
      },
    },
  },
  plugins: [],
};