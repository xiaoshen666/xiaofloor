/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        lg: "2rem",
        xl: "3rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // 黑灰金高端商务色系
        ink: {
          900: "#0A0A0A", // 深黑
          800: "#111111", // 主黑
          700: "#1A1A1A", // 炭黑
          600: "#222222", // 暗黑
          500: "#2A2A2A", // 深灰
          400: "#3A3A3A", // 中深灰
          300: "#5A5A5A", // 中灰
          200: "#9A9A9A", // 浅灰
          100: "#D4D4D4", // 银灰
          50: "#F5F5F5",  // 米白
        },
        gold: {
          900: "#8B7227",
          800: "#9E8330",
          700: "#B08F38",
          600: "#C9A961", // 主金色
          500: "#D4AF37", // 亮金
          400: "#D9B548",
          300: "#E0C16A",
          200: "#EAD08E",
          100: "#F2DFB0",
        },
        cream: "#F8F6F1", // 米白底
      },
      fontFamily: {
        // 衬线字体用于英文标题装饰
        display: ['"Playfair Display"', '"Noto Serif SC"', "serif"],
        serif: ['"Cormorant Garamond"', '"Noto Serif SC"', "serif"],
        sans: ['"Montserrat"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        zh: ['"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', "sans-serif"],
        zhSerif: ['"Noto Serif SC"', '"Songti SC"', "serif"],
      },
      fontSize: {
        "display-1": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-2": ["clamp(2.25rem, 5vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "display-3": ["clamp(1.75rem, 3.5vw, 3rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      letterSpacing: {
        widest: "0.25em",
        ultra: "0.4em",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #C9A961 50%, #8B7227 100%)",
        "gold-shine": "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.4) 50%, transparent 100%)",
        "ink-gradient": "linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)",
        "hero-overlay": "linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.55) 60%, rgba(10,10,10,0.95) 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "fade-up": "fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-down": "fadeDown 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
        "scale-in": "scaleIn 0.8s cubic-bezier(0.22,1,0.36,1) forwards",
        "slide-left": "slideLeft 1s cubic-bezier(0.22,1,0.36,1) forwards",
        "slide-right": "slideRight 1s cubic-bezier(0.22,1,0.36,1) forwards",
        "shimmer": "shimmer 3s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeDown: {
          "0%": { opacity: "0", transform: "translateY(-30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideLeft: {
          "0%": { opacity: "0", transform: "translateX(50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-50px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        },
      },
      boxShadow: {
        "gold-sm": "0 2px 10px rgba(212,175,55,0.15)",
        "gold": "0 8px 30px rgba(212,175,55,0.2)",
        "gold-lg": "0 20px 60px rgba(212,175,55,0.25)",
        "ink-sm": "0 4px 16px rgba(0,0,0,0.4)",
        "ink": "0 12px 40px rgba(0,0,0,0.5)",
        "ink-lg": "0 24px 70px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};
