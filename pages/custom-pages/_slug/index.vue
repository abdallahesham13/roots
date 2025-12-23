<template>
  <div>
    <!-- <section
      class="privacy w-full lg:py-24 md:py-10 sm:py-10 py-10 bg-[#F9F7F7] dark:bg-[#1F1301] relative z-10"
    >
      <div class="container">
        <div class="image_page mb-5">
          <img
            :src="item?.image"
            :alt="`${item?.translations?.ar?.title}-${item?.translations?.en?.title}`"
          />
        </div>
        <h1
          class="text-primary lg:text-3xl md:text-2xl sm:text-xl text-xl font-bold mb-5"
        >
          {{
            $i18n.locale === "ar"
              ? item?.translations?.ar?.title
              : item?.translations?.en?.title
          }}
        </h1>

        <p
          class="text-dark text-base font-normal mb-3 leading-8"
          v-html="
            $i18n.locale === 'ar'
              ? item?.translations?.ar?.description
              : item?.translations?.en?.description
          "
        ></p>
      </div>
    </section> -->
    <section class="w-full">
      <CoreSubHeader
        :title="
          $i18n.locale === 'ar'
            ? item?.translations?.ar?.title
            : item?.translations?.en?.title
        "
      />
      <div class="container">
        <div class="w-full flex justify-between items-center content-center">
          <h2
            class="text-primary lg:text-3xl text-2xl font-semibold mb-10 mt-20"
          >
            {{
              $i18n.locale === "ar"
                ? item?.translations?.ar?.title
                : item?.translations?.en?.title
            }}
          </h2>
          <CoreCallToAction
            contain="justify-center items-center content-center lg:w-[50px] h-[50px]"
            :className="'primary-btn lg:w-[50px] h-[50px] mb-10 mt-20 !rounded-[4px]'"
            :img="`/img/blogs/arrow.svg`"
            @click.prevent="
              $router.push(
                localePath({
                  path: `/`,
                  query: { ...$route.query },
                })
              )
            "
          />
        </div>
        <div class="w-full lg:h-[500px] h-[300px] rounded-lg mb-10">
          <img
            :src="item?.image"
            :alt="`${item?.translations?.ar?.title}-${item?.translations?.en?.title}`"
            class="w-full h-full object-cover object-center rounded-lg"
          />
        </div>

        <p
          class="text-[#646464] lg:text-lg text-base font-normal mb-20"
          v-html="
            $i18n.locale === 'ar'
              ? item?.translations?.ar?.description
              : item?.translations?.en?.description
          "
        ></p>
      </div>

      <home-contact />
    </section>
  </div>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,
  components: {},

  data() {
    return {
      item: {},
      slug: "",
    };
  },

  methods: {
    async getSetting() {
      const { data } = await this.$axios.get(
        `site/custom_pages/${this.$route.params.slug}`
      );
      this.item = data.data;
      console.log(this.links);
    },
  },

  mounted() {
    this.getSetting();
  },
};
</script>

<style lang="scss" scoped>
// .image_page {
//   width: 100%;
//   border-radius: 12px;
//   overflow: hidden;
//   // height: 400px;
//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//     object-position: center;
//   }
// }
</style>
