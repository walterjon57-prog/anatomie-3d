import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // Nur reine Hilfsfunktionen und Daten – kein DOM nötig.
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
