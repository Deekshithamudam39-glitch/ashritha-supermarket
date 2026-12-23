import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'], theme: { extend: { colors: { leaf: '#14583F', cream: '#FFFAEF', mango: '#FFBF38', tomato: '#B63824', ink: '#192E25' }, fontFamily: { heading: ['var(--font-nunito)', 'Nunito', 'sans-serif'], sans: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'] }, boxShadow: { soft: '0 12px 35px rgba(25,46,37,.07)' } } }, plugins: [] };
export default config;
