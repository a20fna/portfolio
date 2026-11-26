import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base 使用相对路径，兼容 Gitee Pages 的子路径部署（/仓库名/）
export default defineConfig({
  base: './',
  plugins: [react()],
});
