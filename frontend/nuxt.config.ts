// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  // Pinia (gestion d'état obligatoire dans le sujet)
  modules: ['@pinia/nuxt'],

  // CSS global (tokens + styles de base)
  css: ['~/assets/css/main.css'],

  // URL de l'API back exposée au front (modifiable via NUXT_PUBLIC_API_BASE)
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001',
    },
  },

  app: {
    head: {
      title: 'CyberTwin',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Simulateur de risque cyber pour PME' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;700&display=swap',
        },
      ],
    },
  },
});
