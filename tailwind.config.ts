import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sim: {
          bg: '#D5DCE6',
          navy: '#15224B',
          'navy-light': '#1E3168',
          blue: '#2563EB',
          'blue-dark': '#1D4ED8',
          purple: '#7E22CE',
          'purple-light': '#9333EA',
          emerald: '#00B87C',
          approved: '#15803D',
          'approved-bg': '#DCFCE7',
          'approved-border': '#86EFAC',
          danger: '#DC2626',
          amber: '#D97706',
          'amber-bg': '#FEF3C7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        sim: '0 2px 10px -2px rgba(21, 34, 75, 0.08)',
        'sim-md': '0 4px 16px -2px rgba(21, 34, 75, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
