/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0E141C',
        surface: '#151D28',
        ink: {
          DEFAULT: '#F3EFEA',
          soft: '#DDD7D0',
          muted: '#AEB6C2',
          faint: '#7A8492',
        },
        line: {
          DEFAULT: '#232B36',
          strong: '#364051',
        },
        accent: {
          DEFAULT: '#D4895A',
          soft: '#2A1E17',
          hover: '#E5A172',
          glow: 'rgba(212, 137, 90, 0.18)',
        },
        night: {
          DEFAULT: '#06080C',
          soft: '#0E131B',
          card: '#181F2B',
          line: '#2B3442',
          muted: '#98A2B0',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        serif: [
          '"Instrument Serif"',
          'Georgia',
          'Times New Roman',
          'serif',
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 8vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        'display': ['clamp(2.25rem, 5vw, 3.75rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        'title': ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        content: '1180px',
      },
      boxShadow: {
        soft: '0 4px 24px -2px rgba(0, 0, 0, 0.35), 0 0 1px rgba(255, 255, 255, 0.03)',
        lift: '0 14px 40px -6px rgba(0, 0, 0, 0.5), 0 4px 12px rgba(0, 0, 0, 0.3)',
        glow: '0 0 0 1px rgba(212, 137, 90, 0.18), 0 8px 32px rgba(212, 137, 90, 0.12)',
        '2xl': '0 25px 60px -12px rgba(0, 0, 0, 0.65)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(212,137,90,0.14), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, rgba(70,110,155,0.12), transparent)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease forwards',
        'fade-in': 'fade-in 0.6s ease forwards',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
