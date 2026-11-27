import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const REPO_NAME = 'Caro-AI-Arena-v1.1a';

export default defineConfig({
    server: {
      port: 3000,
      host: '0.0.0.0',
    },

    base: `/${REPO_NAME}/`,

    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve('.'),
      },
    },
});
