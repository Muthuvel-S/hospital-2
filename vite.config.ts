import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import {existsSync} from 'node:fs'
import {resolve} from 'node:path'
const aliases = {}
if (!existsSync('node_modules/lenis')) aliases['lenis'] = resolve('src/nativeScroll.ts')
if (!existsSync('node_modules/@fontsource-variable/space-grotesk/index.css')) aliases['@fontsource-variable/space-grotesk/index.css'] = resolve('src/localFont.css')
export default defineConfig({plugins:[react(),tailwind()],resolve:{alias:aliases},build:{chunkSizeWarningLimit:1100}})
