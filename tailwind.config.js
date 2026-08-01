/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "3rem",
        "2xl": "4rem"
      }
    },

    extend: {
      /* ==========================================
         Analog Terminal Color System
      ========================================== */

      colors: {
        background: "#EDE4D3",
        surface: "#DFD3B8",

        text: {
          DEFAULT: "#2B2420",
          muted: "#6B5D4F"
        },

        accent: {
          amber: "#D97A3D",
          green: "#3E5C4E"
        },

        border: "#B8A98F"
      },

      /* ==========================================
         Typography
      ========================================== */

      fontFamily: {
        display: ["Archivo", "sans-serif"],
        body: ["Literata", "serif"],
        mono: ["Space Mono", "monospace"]
      },

      /* ==========================================
         Border Radius
      ========================================== */

      borderRadius: {
        card: "14px",
        button: "10px",
        section: "18px"
      },

      /* ==========================================
         Shadows
      ========================================== */

      boxShadow: {
        phosphor:
          "0 0 8px rgba(217,122,61,.22),0 0 18px rgba(217,122,61,.15)",

        card:
          "0 10px 30px rgba(43,36,32,.08)",

        soft:
          "0 4px 12px rgba(43,36,32,.08)"
      },

      /* ==========================================
         Letter Spacing
      ========================================== */

      letterSpacing: {
        terminal: ".12em",
        stamp: ".18em"
      },

      /* ==========================================
         Background Size
      ========================================== */

      backgroundSize: {
        grid: "32px 32px",
        scan: "100% 4px"
      },

      /* ==========================================
         Keyframes
      ========================================== */

      keyframes: {
        cursorBlink: {
          "0%,45%": {
            opacity: "1"
          },
          "46%,100%": {
            opacity: "0"
          }
        },

        crtFlicker: {
          "0%": {
            opacity: "1"
          },

          "3%": {
            opacity: ".88"
          },

          "6%": {
            opacity: "1"
          },

          "9%": {
            opacity: ".93"
          },

          "12%": {
            opacity: "1"
          },

          "100%": {
            opacity: "1"
          }
        },

        phosphorGlow: {
          "0%,100%": {
            textShadow:
              "0 0 6px rgba(217,122,61,.28)"
          },

          "50%": {
            textShadow:
              "0 0 18px rgba(217,122,61,.52)"
          }
        },

        floatSlow: {
          "0%,100%": {
            transform: "translateY(0px)"
          },

          "50%": {
            transform: "translateY(-8px)"
          }
        },

        reveal: {
          from: {
            opacity: "0",
            transform: "translateY(30px)"
          },

          to: {
            opacity: "1",
            transform: "translateY(0)"
          }
        }
      },

      /* ==========================================
         Animations
      ========================================== */

      animation: {
        cursor: "cursorBlink .9s steps(1) infinite",

        flicker: "crtFlicker .25s ease",

        glow: "phosphorGlow 3s ease-in-out infinite",

        float: "floatSlow 6s ease-in-out infinite",

        reveal: "reveal .8s ease forwards"
      },

      /* ==========================================
         Transition
      ========================================== */

      transitionTimingFunction: {
        terminal: "cubic-bezier(.22,.61,.36,1)"
      },

      transitionDuration: {
        250: "250ms",
        400: "400ms",
        700: "700ms"
      },

      /* ==========================================
         Max Width
      ========================================== */

      maxWidth: {
        reading: "72ch"
      }
    }
  },

  plugins: []
}