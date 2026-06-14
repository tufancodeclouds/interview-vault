import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],

    theme: {
        extend: {
            fontFamily: {
                // Primary font for headings and display
                poppins: [
                    "var(--font-poppins)",
                    ...defaultTheme.fontFamily.sans,
                ],

                // Secondary font for body text
                inter: [
                    "var(--font-inter)",
                    ...defaultTheme.fontFamily.sans,
                ],

                // Accent font for technical/code-like text
                "space-grotesk": [
                    "var(--font-space-grotesk)",
                    ...defaultTheme.fontFamily.sans,
                ],

                // Code font
                mono: ["JetBrains Mono", ...defaultTheme.fontFamily.mono],
            },

            colors: {
                // Custom vault colors
                vault: {
                    50: "#f0f9ff",
                    100: "#e0f2fe",
                    200: "#bae6fd",
                    300: "#7dd3fc",
                    400: "#38bdf8",
                    500: "#0ea5e9",
                    600: "#0284c7",
                    700: "#0369a1",
                    800: "#075985",
                    900: "#0c3d66",
                },

                // Accent colors
                accent: {
                    cyan: "#06b6d4",
                    purple: "#a855f7",
                    pink: "#ec4899",
                    blue: "#3b82f6",
                },
            },

            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",

                // Custom gradients for UI
                "vault-gradient":
                    "linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #a855f7 100%)",
                "dark-gradient":
                    "linear-gradient(to bottom right, #0f172a, #1a1a2e, #16213e)",
                "glow-gradient":
                    "radial-gradient(circle at 30% 30%, rgba(6, 182, 212, 0.3), transparent 60%)",
            },

            boxShadow: {
                // Glowing shadows
                "glow-cyan": "0 0 20px rgba(6, 182, 212, 0.5)",
                "glow-cyan-lg": "0 0 40px rgba(6, 182, 212, 0.4)",
                "glow-purple": "0 0 20px rgba(168, 85, 247, 0.5)",
                "glow-pink": "0 0 20px rgba(236, 72, 153, 0.5)",
                "glow-blue": "0 0 20px rgba(59, 130, 246, 0.5)",

                // Elevated shadows
                "elevation-1": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                "elevation-2":
                    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                "elevation-3":
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                "elevation-4":
                    "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            },

            animation: {
                // Custom animations
                "gradient-shift": "gradient-shift 3s ease infinite",
                float: "float 3s ease-in-out infinite",
                glow: "glow 2s ease-in-out infinite",
                "pulse-scale": "pulse-scale 2s ease-in-out infinite",
                shimmer: "shimmer 2s infinite",
                "slide-up": "slide-up 0.5s ease-out",
                "slide-down": "slide-down 0.5s ease-out",
                "rotate-slow": "rotate 20s linear infinite",
            },

            keyframes: {
                "gradient-shift": {
                    "0%, 100%": {
                        backgroundPosition: "0% 50%",
                    },
                    "50%": {
                        backgroundPosition: "100% 50%",
                    },
                },
                float: {
                    "0%, 100%": {
                        transform: "translateY(0px)",
                    },
                    "50%": {
                        transform: "translateY(-10px)",
                    },
                },
                glow: {
                    "0%, 100%": {
                        boxShadow: "0 0 5px rgba(6, 182, 212, 0.5)",
                    },
                    "50%": {
                        boxShadow: "0 0 20px rgba(6, 182, 212, 0.8)",
                    },
                },
                "pulse-scale": {
                    "0%, 100%": {
                        transform: "scale(1)",
                        opacity: "1",
                    },
                    "50%": {
                        transform: "scale(1.05)",
                        opacity: "0.8",
                    },
                },
                shimmer: {
                    "0%": {
                        backgroundPosition: "-1000px 0",
                    },
                    "100%": {
                        backgroundPosition: "1000px 0",
                    },
                },
                "slide-up": {
                    "0%": {
                        transform: "translateY(20px)",
                        opacity: "0",
                    },
                    "100%": {
                        transform: "translateY(0)",
                        opacity: "1",
                    },
                },
                "slide-down": {
                    "0%": {
                        transform: "translateY(-20px)",
                        opacity: "0",
                    },
                    "100%": {
                        transform: "translateY(0)",
                        opacity: "1",
                    },
                },
            },

            transitionDuration: {
                250: "250ms",
                350: "350ms",
                750: "750ms",
            },

            transitionTimingFunction: {
                "bounce-out": "cubic-bezier(0.34, 1.56, 0.64, 1)",
                smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
            },

            backdropBlur: {
                xs: "2px",
                sm: "4px",
                md: "12px",
                lg: "16px",
                xl: "24px",
            },
        },
    },

    plugins: [
        require("@tailwindcss/typography"),
        require("@tailwindcss/forms")({
            strategy: "class",
        }),
    ],
};

export default config;
