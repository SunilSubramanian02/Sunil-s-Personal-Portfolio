/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Idhu dhaan unga index.css-la irukara 'vintage-bg' ku color ah assign pannudhu!
        vintage: {
          bg: '#fcfbf7',       // Warm Ivory / Cream background
          card: '#f4f1ea',     // Soft Bone for clean subtle sections
          text: '#2e2d2a',     // Elegant Charcoal Slate for soft readability
          muted: '#7a746b',    // Muted Sepia for subtitles
          accent: '#c97d4c',   // Terra Cotta / Warm Amber accent
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}