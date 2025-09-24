/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(240 70% 50%)',
        accent: 'hsl(180 60% 45%)',
        bg: 'hsl(220 12% 95%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsla(220 15% 25%)',
        'text-secondary': 'hsla(220 15% 45%)',
        dark: {
          bg: 'hsl(220 15% 8%)',
          surface: 'hsl(220 15% 12%)',
          'surface-light': 'hsl(220 15% 16%)',
          'text-primary': 'hsl(220 15% 95%)',
          'text-secondary': 'hsl(220 15% 70%)',
        }
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.16)',
        'dark-card': '0 4px 16px hsla(0, 0%, 0%, 0.3)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}