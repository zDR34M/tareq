import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // يقوم بتحميل متغيرات البيئة من النظام
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [react()],
    // يقرأ المسار الممرر من الـ GitHub Actions، وإذا لم يجد، يستخدم اسم المستودع '/tareq/' كخيار بديل
    base: env.VITE_BASE_PATH || '/tareq/',
  }
})
