import { defineConfig } from 'astro/config';

// Two hosts build this same site:
//  - Vercel (main): served at the domain root, VERCEL=1 is set during its build
//  - GitHub Pages (mirror): served under /el-eraki/
const onVercel = !!process.env.VERCEL;
const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  site: onVercel ? 'https://el-eraki.vercel.app' : 'https://hamdy123234-alt.github.io',
  base: isProd && !onVercel ? '/el-eraki' : '/',
  server: { port: 4322 },
  devToolbar: { enabled: false },
});
