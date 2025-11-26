import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// 注意：整个文件只能有一个export default
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  return {
    server: {
      port: 3000,
      host: '0.0.0.0'
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.')
      }
    },
    // 修正：将rollup配置嵌套在build下
    build: {
      rollupOptions: {
        external: ['@google/genai'], // 显式标记外部依赖
        output: {
          globals: {
            '@google/genai': 'GoogleGenAI' // 对应CDN全局变量
          }
        }
      }
    }
  };
});