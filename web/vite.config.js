import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    // 只在开发环境启用 Vue DevTools
    ...(mode === 'development' ? [vueDevTools()] : []),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // 优化依赖扫描，只扫描入口文件
  optimizeDeps: {
    entries: [
      'index.html',
      'src/main.js'
    ]
  },
  // 确保外部 URL 不被处理
  assetsInclude: ['**/*.jpg', '**/*.png', '**/*.gif', '**/*.webp'],
  // 生产环境构建优化
  build: {
    // 启用压缩（使用 esbuild，更快）
    minify: 'esbuild',
    // 生产环境移除 console 和 debugger
    esbuild: {
      drop: mode === 'production' ? ['console', 'debugger'] : [],
    },
    // 代码分割
    rollupOptions: {
      output: {
        manualChunks: {
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          'element-plus': ['element-plus'],
        },
      },
    },
  },
}))
