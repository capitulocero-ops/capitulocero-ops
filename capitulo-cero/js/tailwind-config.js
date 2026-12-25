tailwind.config = {
  theme: {
    extend: {
      colors: {
        espresso: {
          950: 'rgb(var(--c-espresso-950) / <alpha-value>)',
          900: 'rgb(var(--c-espresso-900) / <alpha-value>)',
          850: 'rgb(var(--c-espresso-850) / <alpha-value>)',
          800: 'rgb(var(--c-espresso-800) / <alpha-value>)',
          700: 'rgb(var(--c-espresso-700) / <alpha-value>)',
        },
        copper: {
          400: 'rgb(var(--c-copper-400) / <alpha-value>)',
          500: 'rgb(var(--c-copper-500) / <alpha-value>)',
          600: 'rgb(var(--c-copper-600) / <alpha-value>)',
          700: 'rgb(var(--c-copper-700) / <alpha-value>)',
        },
        cream: {
          50: 'rgb(var(--c-cream-50) / <alpha-value>)',
          100: 'rgb(var(--c-cream-100) / <alpha-value>)',
          200: 'rgb(var(--c-cream-200) / <alpha-value>)',
          300: 'rgb(var(--c-cream-300) / <alpha-value>)',
          400: 'rgb(var(--c-cream-400) / <alpha-value>)',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Montserrat"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      }
    }
  }
};
