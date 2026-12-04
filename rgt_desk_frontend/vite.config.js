import { fileURLToPath, URL } from 'node:url'

import { icons } from '@lucide/vue'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import config from './src/config/config.json' with { type: 'json' }

function configIcons() {
  const moduleId = 'virtual:desk-icons'
  const resolvedId = `\0${moduleId}`
  const configuredIcons = Object.values(config.tabs).flatMap(tab => [
    tab.icon,
    ...tab.panels.map(panel => panel.icon),
  ])
  const names = [...new Set(['Radio', ...configuredIcons])].filter(name => Object.hasOwn(icons, name))

  // Generate named imports so the browser bundle only includes configured icons.
  return {
    name: 'desk-config-icons',
    resolveId(id) {
      if (id === moduleId) return resolvedId
    },
    load(id) {
      if (id !== resolvedId) return
      return `
        import { ${names.join(', ')} } from '@lucide/vue'
        const icons = { ${names.join(', ')} }
        export function resolveIcon(name) {
          return Object.hasOwn(icons, name) ? icons[name] : Radio
        }
      `
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    configIcons(),
    vue(),
    tailwindcss(),
    // vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
