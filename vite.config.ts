import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  // Unterpfad für GitHub Pages (z. B. /anatomie-3d/) über VITE_BASE; lokal '/'.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  test: {
    // Nur reine Hilfsfunktionen und Daten – kein DOM nötig.
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
