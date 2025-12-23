<template>
  <div>
    <subHeader :title="$t(`app.doctors`)" />
    <div class="loading_page section_loading" v-if="loadingPage">
      <div class="loader"></div>
    </div>

    <div class="course-main w-full lg:pt-[80px] pt-10 pb-10 z-10 relative">
      <div class="container">
        <div
          class="courses w-full relative z-10 pb-5 grid lg:grid-cols-3 grid-cols-1 gap-5"
        >
          <div v-for="(doctor, i) in doctors" :key="i">
            <doctorBox :doctor="doctor" />
          </div>
        </div>
      </div>
    </div>
    <CorePagination
      :pagination="meta"
      @page-changed="updatePage"
      v-if="doctors.length > 0"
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
    doctorBox: () => import(`@/components/core/doctor-box`),
    homeContact: () => import(`@/components/home/home-contact`),
    CorePagination: () => import("@/components/core/Pagination.vue"),
  },

  data() {
    return {
      doctors: [],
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
        const response = await this.$axios.get("site/doctors", {
          params: { page },
        });
        const { data, meta } = response.data;
        this.doctors = data;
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
    return { title: this.$t(`فريقنا الطبي`) };
  },
};
</script>
