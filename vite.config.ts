import { defineConfig, loadEnv } from 'vite';
import { fileURLToPath } from 'node:url';

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// 部署到 GitHub Pages 子路径 /bootcamp/；可用 VITE_BASE 覆盖（例如 VITE_BASE=/ npm run build）
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: env.VITE_BASE || '/bootcamp/',
    build: {
      outDir: 'dist',
      target: 'es2020',
      assetsInlineLimit: 0, // 不把资源 base64 进 JS/HTML
      rollupOptions: {
        input: {
          main: r('./index.html'),
          presenter: r('./presenter.html'),
          vote: r('./vote.html'),
          need: r('./need.html'),
          demo: r('./demo.html'),
          openfilm: r('./openfilm.html'),
          checkin: r('./checkin.html'),
          screen: r('./screen.html'),
          leads: r('./leads.html'),
        },
      },
    },
    server: { host: true },
  };
});
