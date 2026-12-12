import { defineConfig, configDefaults } from 'vitest/config';

export default defineConfig({
  base: '/sp2/',
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        login: 'pages/login/index.html',
        register: 'pages/register/index.html',
        profile: 'pages/profile/index.html',
        create: 'pages/create-listing/index.html',
        listing: 'pages/listing/index.html',
        faq: 'pages/faq/index.html',
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions'],
      },
    },
  },
  test: {
    exclude: [...configDefaults.exclude, 'e2e/**'],
  },
});
