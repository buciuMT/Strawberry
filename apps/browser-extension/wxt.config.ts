import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';
import { icons } from '@strawberry/theme/icons';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    permissions: ['cookies', 'storage', 'contextMenus', 'scripting'],
    host_permissions: [
      '*://*/*',
      '*://localhost/*',
      '*://*.strawberry.app/*' // Placeholder for production
    ],
  },
  vite: () => ({
    plugins: [tailwindcss(), icons()],
  }),
});
