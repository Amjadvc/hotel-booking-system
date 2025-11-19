import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslintPlugin from 'vite-plugin-eslint';

export default defineConfig({
  plugins: [
    react(),
    eslintPlugin({
      emitWarning: true, // show warnings in terminal
      emitError: true, // show errors in terminal
    }),
  ],
});
