<template>
  <div>
    <subHeader :title="$t(`app.testimonials`)" />
    <!-- START:: LOADING PAGE -->
    <div class="loading_page section_loading" v-if="loadingPage">
      <div class="loader"></div>
    </div>
    <div
      class="course-main w-full lg:pt-[80px] pb-5 pt-10 z-10 relative bg-light"
      v-else
    >
      <div class="container">
        <div
          class="courses w-full relative z-10 pb-5 grid lg:grid-cols-3 grid-cols-1 gap-5"
        >
          <div v-for="(review, i) in testimonials" :key="i">
            <singleReviewBox :review="review" />
          </div>
        </div>
      </div>
    </div>
    <CorePagination :pagination="meta" @page-changed="updatePage" v-if="testimonials.length > 0" />

    <home-contact/>
  </div>
</template>

<script>
import singleReviewBox from "@/components/core/single-review-box.vue";

export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    subHeader: () => import(`@/components/core/subHeader`),
    homeContact: () => import(`@/components/home/home-contact`),
    singleReviewBox,
    CorePagination: () => import("@/components/core/Pagination.vue"),
  },

  data() {
    return {
      testimonials: [],
      loadingPage: false,
      meta: {
        current_page: 1,
        per_page: null,
        total: 0,
      },
    };
  },
  async mounted() {
    const page = parseInt(this.$route.query.page || 1);
    await this.fetchData(page);
  },

  methods: {
    async fetchData(page) {
      this.loadingPage = true;
      try {
        const response = await this.$axios.get("site/testimonials", {
          params: { page },
        });
        const { data, meta } = response.data;
        this.testimonials = data;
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
  computed: {

  },

  head() {
    return { title: this.$t(`أراء العملاء`) };
  },
};
</script>
