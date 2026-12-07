import { groupIconVitePlugin } from 'vitepress-plugin-group-icons'
import { type UserConfig } from 'vite'

const vite: UserConfig = {
  plugins: [groupIconVitePlugin()],
  server: {
    host: '0.0.0.0',
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      external: ['gitalk', 'rough-notation'],
      output: {
        globals: {
          gitalk: 'Gitalk',
          'rough-notation': 'RoughNotation',
        },
      },
    },
  },
}
export default vite
