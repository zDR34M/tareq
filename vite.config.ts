import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // نضع اسم المستودع بشكل مباشر وصريح هنا لضمان عمل الروابط
  base: '/tareq/',
})
