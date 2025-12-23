<template>
  <div>
    <subHeader :title="`الخدمات`" />
    <div class="loading_page section_loading" v-if="loadingPage">
      <div class="loader"></div>
    </div>
    <div
      class="course-main w-full lg:pt-[80px] pt-10 pb-10 z-10 relative"
      v-else
    >
      <div class="container">
        <div
          class="courses w-full relative z-10 pb-5 grid lg:grid-cols-3 grid-cols-1 gap-5"
        >
          <div v-for="(service, i) in services" :key="i">
            <serviceBox :service="service" />
          </div>
        </div>
      </div>
    </div>
    <CorePagination
      :pagination="meta"
      @page-changed="updatePage"
      v-if="services.length > 0"
    />
    <home-contact />

  </div>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    subHeader: () => import(`@/components/core/subHeader`),
    serviceBox: () => import(`@/components/core/service-box`),
    homeContact: () => import(`@/components/home/home-contact`),
    CorePagination: () => import("@/components/core/Pagination.vue"),
  },

  data() {
    return {
      services: [],
      loadingPage: false,
      meta: {
        current_page: 1,
        per_page: null,
        total: 0,
      },
    };
  },

  computed: {},
  async mounted() {
    const page = parseInt(this.$route.query.page || 1);
    await this.fetchData(page);
  },

  methods: {
    async fetchData(page) {
      this.loadingPage = true;
      try {
        const response = await this.$axios.get("site/services", {
          params: { page },
        });
        const { data, meta } = response.data;
        this.services = data;
        this.meta = meta;
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        this.loadingPage = false;
      }
    },

    async updatePage(page) {
      await this.fetchData(page);
    },
  },
  head() {
    return { title: this.$t(`الخدمات`) };
  },
};
</script>
