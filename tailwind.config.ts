import type { Config } from "tailwindcss";

const config: Config = {
    content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
    theme: {
        extend: {
            colors: {
                cream: { 50: '#FDFAF5', 100: '#F9F3E8', 200: '#F2E8D5', 300: '#E8D9BF' },
                blush: { 100: '#F5E6E0', 200: '#EDD5CB', 300: '#E0B8AA', 400: '#D4987F', 500: '#C4785A' },
                mocha: { 100: '#8B6F5E', 200: '#7A5C4A', 300: '#6B4E3D', 400: '#5C3D2E', 500: '#3D2416' },
                champagne: { 100: '#F7EED3', 200: '#F0DC9E', 300: '#E8C96A', 400: '#D4A843', 500: '#B8891A' },
                gold: { DEFAULT: '#C9A84C', light: '#E2C97E', dark: '#9B7B2A' },
                ivory: '#FAF7F2',
                warmwhite: '#F8F4EE',
            },
            fontFamily: {
                serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'fade-up': 'fadeUp 0.8s ease forwards',
                'fade-in': 'fadeIn 0.6s ease forwards',
                'shimmer': 'shimmer 2s linear infinite',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            backgroundImage: {
                'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #E2C97E 50%, #9B7B2A 100%)',
                'blush-gradient': 'linear-gradient(135deg, #F5E6E0 0%, #EDD5CB 50%, #E0B8AA 100%)',
                'hero-overlay': 'linear-gradient(180deg, rgba(61,36,22,0.3) 0%, rgba(61,36,22,0.6) 100%)',
            },
            backdropBlur: {
                'xs': '2px',
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(61,36,22,0.12)',
                'card': '0 4px 24px rgba(61,36,22,0.08)',
                'gold': '0 4px 20px rgba(201,168,76,0.3)',
            },
        }
    },
};
export default config;
