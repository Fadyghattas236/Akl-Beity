import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: "/Akl-Beity/", // استبدل repo-name باسم المستودع اللي هتعمله على جيتهاب
})