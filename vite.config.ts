import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
// 部署到 GitHub Pages 时需要设置 base 为仓库名
// 本地开发时 Vite 会自动兼容，无需修改
export default defineConfig({
  // 仓库名为 xiaofloor，GitHub Pages URL 为 https://用户名.github.io/xiaofloor/
  base: '/xiaofloor/',
  build: {
    sourcemap: 'hidden',
  },
  plugins: [
    react({
      babel: {
        plugins: [
          'react-dev-locator',
        ],
      },
    }),
    tsconfigPaths()
  ],
})
