<template>
  <div class="h-screen min-h-screen">
    <home-header :siteInfo="homeData?.settings" :activeLinks="homeData?.active_site_models" />

    <nuxt />

    <home-footer :siteInfo="homeData?.settings" :activeLinks="homeData?.active_site_models" />
  </div>
</template>

<script>
import Cookies from "js-cookie";

export default {
  components: {
    homeHeader: () => import(`@/components/home/home-header`),
    homeFooter: () => import(`@/components/home/home-footer`),
  },

  mounted() {
    if (process.browser) {
      Cookies.set(`_source`, this.$route.query._source);
    }
  },

  created() {
    this.$store.dispatch("home/getData");
  },

  head() {
    const gtmId = this.homeData?.marketing_tools?.gtm;

    const head = {
      titleTemplate: `%s - ${this.$t(`app.title`)}`,
      htmlAttrs: { lang: this.$i18n.locale, dir: this.$t(`app.dir`) },
      bodyAttrs: { class: `${this.$t(`app.dir`)} font-body` },
      meta: [
        {
          hid: "description",
          name: "description",
          content: this.$t(`app.description`),
        },
      ],
    };

    if (gtmId) {
      head.script = [
        {
          hid: "script-gtm",
          innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
          type: "text/javascript",
          ssr: true,
        },
      ];
      head.noscript = [
        {
          hid: "gtm-noscript",
          innerHTML: `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          body: true,
        },
      ];
      head.__dangerouslyDisableSanitizersByTagID = {
        "script-gtm": ["innerHTML"],
        "gtm-noscript": ["innerHTML"], // لتعطيل الفحص على كود HTML
      };
    }

    return head;
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },
};
</script>
