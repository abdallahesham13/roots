<template>
  <div>
    <section class="w-full">
      <subHeader :title="blog.title" />
      <div class="w-full bg-[#F5F3F0] pt-10 pb-5">
        <div class="container">
          <div class="w-full lg:h-[500px] h-[300px] rounded-lg">
            <img
              :src="blog?.avatar"
              class="w-full h-full object-cover object-center rounded-lg"
              loading="lazy"
              :alt="$t(`app.title`)"
            />
          </div>
          <p class="text-[#646464] lg:text-xl text-lg font-normal mt-4">
            {{ formattedDate }}
          </p>

          <h2 class="text-primary lg:text-xl text-lg font-normal my-10">
            {{ blog?.short_description }}
          </h2>

          <p
            class="text-[#646464] lg:text-lg text-base font-normal mb-20"
            v-html="blog?.long_description"
          ></p>
        </div>
      </div>

      <home-contact />
    </section>
  </div>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    subHeader: () => import(`@/components/core/subHeader`),
    CallToAction: () => import(`@/components/core/call-to-action`),
    homeContact: () => import(`@/components/home/home-contact`),
  },

  data() {
    return {};
  },

  computed: {
    blog() {
      return this.blogs.find((blog) => blog.id == this.$route.params.id);
    },
    blogs() {
      return this.$store.getters["home/getHomeData"]["blogs"];
    },
    formattedDate() {
      if (!this.blog?.date) return "";

      const daysOfWeek = [
        "الأحد",
        "الإثنين",
        "الثلاثاء",
        "الأربعاء",
        "الخميس",
        "الجمعة",
        "السبت",
      ];

      const date = new Date(this.blog.date);

      if (isNaN(date.getTime())) {
        return "Invalid date";
      }

      const dayName = daysOfWeek[date.getDay()];

      const day = date.getDate().toString().padStart(2, "0");
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const year = date.getFullYear().toString().slice(-2);

      return `${day} / ${month} / ${year} ${dayName}`;
    },
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.$t(`blogs.title`) };
  },
};
</script>

<style lang="scss" scoped>
.primary-btn {
  width: 50px !important;
  height: 50px !important;
  border-radius: 4px !important;
}
</style>
