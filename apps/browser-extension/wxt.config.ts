import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';
import { icons } from '@strawberry/theme/icons';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  vite: () => ({
    plugins: [tailwindcss(), icons()],
  }),
});
