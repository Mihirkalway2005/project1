import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          black: "#0B0B12", // Primary Background
          dark: "#111123",  // Secondary Background
          surface: "#16162F", // Elevated Surfaces
          primary: "#7C6BFF", // Primary Accent
          secondary: "#5A4FFF", // Deep Accent
          highlight: "#9A8CFF", // Soft Glow / Highlight
          aurora: {
            base: "#0B0B12",  // Obsidian
            primary: "#181830", // Deep Indigo
            secondary: "#221838", // Dark Violet
            accent: "#2a2a50", // Muted Blue-Purple
            text: "#F4F4FF", // High Contrast Text
          },
          text: {
            primary: "#F4F4FF",
            secondary: "#C9C9E8",
            muted: "#8E8EB8",
            disabled: "#5F5F85"
          }
        }
      },
      animation: {
        "aurora": "aurora 60s linear infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        aurora: {
          "0%": { backgroundPosition: "50% 50%, 50% 50%" },
          "100%": { backgroundPosition: "350% 50%, 350% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        }
      }
    },
  },
  plugins: [],
};
export default config;
