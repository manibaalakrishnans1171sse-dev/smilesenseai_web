import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 9562,
    strictPort: true, // Fail if port 9562 is already in use
  },
})
