// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL
    }
  },
  modules: [
    "@pinia/nuxt",
   
    "@nuxt/ui",
    "@vueuse/nuxt",
    "@nuxtjs/i18n",
    "@nuxt/content",
    "@nuxt/eslint",
    "nuxt-og-image",
    "nuxt-llms",
    "@nuxtjs/mcp-toolkit",
    "@nuxt/image",
  ],
  css: ["~/assets/css/main.css"],
  features: {
  inlineStyles: false
},
  vite: {
    plugins: [tailwindcss()],
  },
  components: true,
 
  pinia: {
    storesDirs: ['./app/stores/**'], 
  },

  routeRules: {
    '/api/**': {
      cors: true
    }
  },
 
  
 

  i18n: {
    defaultLocale: "id", 
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: "id", language: "id-ID" },
      { code: "en", language: "en-US" },
      { code: "fr", language: "fr-FR" },
    ],
  },
  
  content: {
    
      markdown: {
        toc: {
          depth: 1,
          searchDepth: 2,
        },
        highlight: {
        theme: {
          default: 'github-light', // ← WAJIB
          light: 'github-light',
          dark: 'one-dark-pro'
        },
        preload: [
          'c',
          'cpp',
          'java',
          'python'
        ]
      }
      },
    
    
  },
  llms: {
    domain: "https://docs-template.nuxt.dev/",
    title: "Nuxt Docs Template",
    description:
      "A template for building documentation with Nuxt UI and Nuxt Content.",
    full: {
      title: "Nuxt Docs Template - Full Documentation",
      description: "This is the full documentation for the Nuxt Docs Template.",
    },
    sections: [
      {
        title: "Getting Started",
        contentCollection: "docs",
        contentFilters: [
          { field: "path", operator: "LIKE", value: "/getting-started%" },
        ],
      },
      {
        title: "Essentials",
        contentCollection: "docs",
        contentFilters: [
          { field: "path", operator: "LIKE", value: "/essentials%" },
        ],
      },
    ],
  },

  mcp: {
    name: "Docs template",
  },
  nitro: {
    prerender: {
      routes: ["/"],
      crawlLinks: true,
      autoSubfolderIndex: false,
    },
  },

  

  eslint: {
    config: {
      stylistic: {
        commaDangle: "never",
        braceStyle: "1tbs",
      },
    },
  },
});