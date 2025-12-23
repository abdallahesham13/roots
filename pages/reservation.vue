<template>
  <div>
    <subHeader :title="`تواصل معنا`" />

    <home-contact />
  </div>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    subHeader: () => import(`@/components/core/subHeader`),

    homeContact: () => import(`@/components/home/home-contact`),
  },

  data() {
    return {
    };
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.$t(`حجز موعد`) };
  },
};
</script>
