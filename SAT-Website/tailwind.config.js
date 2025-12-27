module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./components/**/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Emergency actions, brand energy, premium CTAs
        primary: {
          DEFAULT: "#F36E1F", // orange-600
          50: "#FFF5F0",
          100: "#FFE8DB",
          200: "#FFD1B8",
          300: "#FFB894",
          400: "#FF9E71",
          500: "#F36E1F",
          600: "#E05A0A",
          700: "#B84808",
          800: "#8F3806",
          900: "#662804",
        },
        // Secondary Colors - Trust foundation, navigation depth, professional authority
        secondary: {
          DEFAULT: "#123042", // navy-900
          50: "#E8EDEF",
          100: "#D1DBE0",
          200: "#A3B7C1",
          300: "#7593A2",
          400: "#476F83",
          500: "#194B64",
          600: "#123042",
          700: "#0E2635",
          800: "#0A1C28",
          900: "#06121B",
        },
        // Accent Colors - Interactive elements, link states, progress indicators
        accent: {
          DEFAULT: "#4A90E2", // blue-500
          50: "#EBF5FF",
          100: "#D6EBFF",
          200: "#ADD6FF",
          300: "#85C2FF",
          400: "#5CADFF",
          500: "#4A90E2",
          600: "#3B73B5",
          700: "#2C5688",
          800: "#1D395B",
          900: "#0E1C2E",
        },
        // Background Colors
        background: "#FFFFFF", // white - Clean content canvas, premium space, clarity
        surface: "#F8FAFB", // gray-50 - Subtle card elevation, section separation, gentle depth
        
        // Text Colors
        text: {
          primary: "#1A202C", // gray-900 - Extended reading comfort, professional communication
          secondary: "#718096", // gray-500 - Supporting information, metadata, hierarchy clarity
        },
        
        // Status Colors
        success: {
          DEFAULT: "#38A169", // green-600 - Service confirmations, positive feedback, completion states
          50: "#F0FFF4",
          100: "#C6F6D5",
          200: "#9AE6B4",
          300: "#68D391",
          400: "#48BB78",
          500: "#38A169",
          600: "#2F855A",
          700: "#276749",
          800: "#22543D",
          900: "#1C4532",
        },
        warning: {
          DEFAULT: "#D69E2E", // yellow-600 - Maintenance alerts, scheduling notices, attention without alarm
          50: "#FFFFF0",
          100: "#FEFCBF",
          200: "#FAF089",
          300: "#F6E05E",
          400: "#ECC94B",
          500: "#D69E2E",
          600: "#B7791F",
          700: "#975A16",
          800: "#744210",
          900: "#5F370E",
        },
        error: {
          DEFAULT: "#E53E3E", // red-600 - Critical issues, form validation, helpful problem identification
          50: "#FFF5F5",
          100: "#FED7D7",
          200: "#FEB2B2",
          300: "#FC8181",
          400: "#F56565",
          500: "#E53E3E",
          600: "#C53030",
          700: "#9B2C2C",
          800: "#822727",
          900: "#63171B",
        },
      },
      fontFamily: {
        // Headlines - Modern geometric clarity that communicates technical precision
        headline: ['Inter', 'sans-serif'],
        // Body - Exceptional readability across devices with professional character
        body: ['Inter', 'sans-serif'],
        // CTAs - Strong weight provides confidence and clarity for critical action buttons
        cta: ['Inter', 'sans-serif'],
        // Accents - Technical specifications and service codes benefit from monospace precision
        accent: ['JetBrains Mono', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        'glass': '0 4px 6px rgba(0, 0, 0, 0.05)',
        'glass-strong': '0 10px 25px rgba(0, 0, 0, 0.1)',
        'primary-glow': '0 4px 14px rgba(243, 110, 31, 0.3)',
        'primary-glow-hover': '0 6px 20px rgba(243, 110, 31, 0.4)',
        'accent-glow': '0 0 20px rgba(74, 144, 226, 0.3)',
      },
      backdropBlur: {
        glass: '10px',
        strong: '20px',
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'out': 'ease-out',
        'in-out': 'ease-in-out',
      },
      animation: {
        'fade-in': 'fadeIn 400ms ease-in-out',
        'slide-up': 'slideUp 400ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
