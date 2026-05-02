import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Pro GitHub Pages nastav base na '/JMENO-REPA/'.
// Pro Vercel/Netlify/lokální dev nech '/'.
// Můžeš to přepínat přes env proměnnou nebo natvrdo.
const base = process.env.GITHUB_PAGES === 'true' ? '/darts-501/' : '/';

export default defineConfig({
  plugins: [react()],
  base,
});
