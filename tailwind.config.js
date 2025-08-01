/** @type {import('tailwindcss').Config} */
  module.exports = {
    darkMode: ['class'],
    content: [
      './pages/**/*.{js,jsx}',
      './components/**/*.{js,jsx}',
      './app/**/*.{js,jsx}',
      './src/**/*.{js,jsx}',
    ],
    theme: {
      container: {
        center: true,
        padding: '2rem',
        screens: {
          '2xl': '1400px',
        },
      },
      extend: {
        colors: {
          border: 'hsl(var(--border))',
          input: 'hsl(var(--input))',
          ring: 'hsl(var(--ring))',
          background: 'hsl(var(--background))',
          foreground: 'hsl(var(--foreground))',
          primary: {
            DEFAULT: 'hsl(var(--primary))',
            foreground: 'hsl(var(--primary-foreground))',
          },
          secondary: {
            DEFAULT: 'hsl(var(--secondary))',
            foreground: 'hsl(var(--secondary-foreground))',
          },
          destructive: {
            DEFAULT: 'hsl(var(--destructive))',
            foreground: 'hsl(var(--destructive-foreground))',
          },
          muted: {
            DEFAULT: 'hsl(var(--muted))',
            foreground: 'hsl(var(--muted-foreground))',
          },
          accent: {
            DEFAULT: 'hsl(var(--accent))',
            foreground: 'hsl(var(--accent-foreground))',
          },
          popover: {
            DEFAULT: 'hsl(var(--popover))',
            foreground: 'hsl(var(--popover-foreground))',
          },
          card: {
            DEFAULT: 'hsl(var(--card))',
            foreground: 'hsl(var(--card-foreground))',
          },
          'brand-blue': {
            light: '#89CFF0',
            DEFAULT: '#0077B6',
            dark: '#023E8A',
          },
          'brand-gold': {
            light: '#FFD700',
            DEFAULT: '#FFC300',
            dark: '#D4AF37',
          },
          'brand-background': '#F0F4F8', 
          'brand-text': '#333333',
        },
        borderRadius: {
          lg: 'var(--radius)',
          md: 'calc(var(--radius) - 2px)',
          sm: 'calc(var(--radius) - 4px)',
        },
        keyframes: {
          'accordion-down': {
            from: { height: 0 },
            to: { height: 'var(--radix-accordion-content-height)' },
          },
          'accordion-up': {
            from: { height: 'var(--radix-accordion-content-height)' },
            to: { height: 0 },
          },
          'fadeInUp': {
            '0%': { opacity: 0, transform: 'translateY(20px)' },
            '100%': { opacity: 1, transform: 'translateY(0)' },
          },
          'slideInLeft': {
            '0%': { opacity: 0, transform: 'translateX(-50px)' },
            '100%': { opacity: 1, transform: 'translateX(0)' },
          },
          'pulseGlow': {
            '0%, 100%': { boxShadow: '0 0 5px #FFC300, 0 0 10px #FFC300, 0 0 15px #0077B6, 0 0 20px #0077B6' },
            '50%': { boxShadow: '0 0 10px #FFD700, 0 0 20px #FFD700, 0 0 25px #89CFF0, 0 0 30px #89CFF0' },
          }
        },
        animation: {
          'accordion-down': 'accordion-down 0.2s ease-out',
          'accordion-up': 'accordion-up 0.2s ease-out',
          'fadeInUp': 'fadeInUp 0.5s ease-out forwards',
          'slideInLeft': 'slideInLeft 0.5s ease-out forwards',
          'pulseGlow': 'pulseGlow 3s infinite ease-in-out',
        },
        backgroundImage: {
          'gradient-spiritual': 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)',
          'hero-pattern': "url(\"data:image/svg+xml,%3Csvg width='52' height='26' viewBox='0 0 52 26' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%230077b6' fill-opacity='0.1'%3E%3Cpath d='M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        },
        typography: (theme) => ({
          DEFAULT: {
            css: {
              color: theme('colors.brand-text'),
              a: {
                color: theme('colors.brand-blue.DEFAULT'),
                '&:hover': {
                  color: theme('colors.brand-blue.dark'),
                },
              },
              h1: {
                fontFamily: '"Georgia", "Times New Roman", serif',
                fontWeight: '700',
                color: theme('colors.brand-blue.dark'),
              },
              h2: {
                fontFamily: '"Georgia", "Times New Roman", serif',
                fontWeight: '600',
                color: theme('colors.brand-blue.dark'),
              },
              h3: {
                fontFamily: '"Georgia", "Times New Roman", serif',
                fontWeight: '600',
                color: theme('colors.brand-blue.DEFAULT'),
              },
            },
          },
        }),
      },
    },
    plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
  };