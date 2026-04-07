/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./screens/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        primary: {
          DEFAULT: '#2563EB',  // Main brand blue
          dark: '#1D4ED8',      // Darker blue for hover/active
          light: '#1877F2',     // Alternative blue
        },
        // Accent Colors
        gold: '#D4A017',        // Gold for luxury/discount
        success: '#13AD1A',     // Green for status/arrival time
        error: '#EF4444',       // Red for warnings/logout
        
        // Text Colors
        text: {
          dark: '#0A1220',      // Black for headings
          primary: '#000000',   // Black text
          secondary: '#64748B', // Medium gray for secondary text
          muted: '#94A3B8',     // Light gray for muted text
          placeholder: '#A1ACC3', // Lightest gray for placeholders
        },
        
        // Background Colors
        bg: {
          white: '#FFFFFF',     // Main background
          light: '#F8FAFC',     // Light background for sections
          subtle: '#F5F5F5',    // Subtle background for inputs
        },
        
        // Legacy/Existing colors
        midnight: '#0f172a',
        luxury: {
          gold: '#D4A017',
          silver: '#C0C0C0',
        }
      },
      fontFamily: {
        display: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        // Typography System
        'h1': ['24px', { fontWeight: '700', lineHeight: '1.2' }],    // Page Title
        'h2': ['18px', { fontWeight: '700', lineHeight: '1.3' }],    // Section Title
        'h3': ['16px', { fontWeight: '700', lineHeight: '1.4' }],    // Card Title
        'body1': ['14px', { fontWeight: '500', lineHeight: '1.5' }], // Main text
        'body2': ['12px', { fontWeight: '500', lineHeight: '1.5' }], // Secondary text
        'caption': ['10px', { fontWeight: '600', lineHeight: '1.4' }], // Small text
      }
    },
  },
  plugins: [],
}
