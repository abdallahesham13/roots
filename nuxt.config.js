const primary = "#FDD301";
const accent = "#FDD301";

export default {
  publicRuntimeConfig: {
    API_URL: process.env.API_URL,
    GTM_ID: process.env.GTM_ID,
  },

  target: "static",
  server: {
    port: 3942,
  },

  buildModules: ["nuxt-font-loader", "@nuxt/postcss8"],

  modules: [
    "@nuxtjs/axios",
    "nuxt-i18n",
    "@nuxtjs/sitemap",
    "@nuxtjs/toast",
    "@nuxtjs/gtm",
    "@nuxtjs/pwa",
    ["vue-scrollto/nuxt", { duration: 250 }],
  ],

  plugins: [
    "@/plugins/axios",
    "@/plugins/mixins",
    "@/plugins/wow",
    { src: "@/plugins/swiper", mode: "client" },
  ],

  css: [
    "@/assets/sass/app.scss",
    "@/assets/css/tailwind.css",
    "@/assets/css/swiper.css",
  ],

  gtm: {
    id: process.env.GTM_ID,
    scriptDefer: true,
  },

  router: { middleware: ["errors", "nav"] },

  axios: {
    baseURL: process.env.API_URL || "http://localhost:3000/api",
    retry: { retries: 0 },
  },

  toast: { duration: 5000, keepOnHover: true },

  fontLoader: { url: "/fonts/fonts.css" },

  sitemap: {
    hostname: process.env.HOST_NAME || "http://localhost:3000",
    gzip: true,
    i18n: {
      defaultLocale: "ar",
      locales: ["ar", "en"],
      routesNameSeparator: "___",
    },
  },

  i18n: {
    seo: false,
    lazy: true,
    langDir: "lang/",
    defaultLocale: "ar",
    vueI18nLoader: true,
    detectBrowserLanguage: false,
    vueI18n: { fallbackLocale: "ar" },
    locales: [
      { code: "ar", name: "عربي", file: "ar.js" },
      { code: "en", name: "English", file: "en.js" },
    ],
  },

  loading: { color: primary },

  render: { http2: { push: true } },

  pwa: {
    manifest: {
      lang: "ar",
      theme_color: primary,
      name: "roots beauty",
      display: "standalone",
    },
  },

  generate: { fallback: true },
  components: true,

  build: {
    splitChunks: { layouts: true, pages: true, commons: true },

    extractCSS: true,

    optimizeCSS: true,

    optimization: {
      splitChunks: {
        cacheGroups: {
          styles: {
            name: "styles",
            test: /\.(css|vue)$/,
            chunks: "all",
            enforce: true,
          },
        },
      },
    },

    postcss: {
      plugins: {
        tailwindcss: {},
        autoprefixer: {},
      },

      preset: {
        features: { "focus-within-pseudo-class": false },
      },
    },
  },

  head: {
    titleTemplate: "roots beauty- %s",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        hid: "description",
        name: "description",
        content: "",
      },
      { hid: "google", name: "google", content: "notranslate" },
    ],
    link: [
      { rel: "icon", type: "image/png", href: "/favIcon.png" },

      {
        rel: "stylesheet",
        href: "https://cdn.jsdelivr.net/npm/@fancyapps/fancybox@3.5.7/dist/jquery.fancybox.min.css",
      },
    ],
    script: [
      {
        src: "https://cdn.jsdelivr.net/npm/jquery@3.4.1/dist/jquery.min.js",
        body: true,
      },
      {
        src: "https://cdn.jsdelivr.net/npm/@fancyapps/fancybox@3.5.7/dist/jquery.fancybox.min.js",
        body: true,
      },
    ],
  },
};
