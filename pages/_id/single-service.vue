<template>
  <div>
    <section class="w-full">
      <subHeader :title="service?.name" />

      <div class="w-full lg:pt-20 pt-10">
        <div class="container">
          <div
            class="image-contain w-full h-[600px] rounded-[32px] flex justify-center items-center content-center"
          >
            <img
              class="w-full h-full object-cover object-center rounded-[24px]"
              :src="service?.image"
              loading="lazy"
              :alt="$t(`app.title`)"
            />
          </div>

          <h2 class="text-primary lg:text-xl text-lg font-bold my-6">
            {{ service?.name }}
          </h2>

          <p
            class="text-[#646464] lg:text-lg text-base font-normal mb-6"
            v-html="service?.description"
          ></p>

          <div class="w-full first:flex justify-start content-start items-start gap-2">
            <nuxt-link
              :to="
                localePath({ path: `/reservation`, query: { ...$route.query } })
              "
              class="btn-shape primary-btn bg-primaryGradient w-[185px] h-[50px] relative z-10 overflow-hidden flex items-center content-center gap-2 justify-center"
            >
              <span class="text-sm font-bold"> تواصلي معنا</span>
            </nuxt-link>
          </div>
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
    service() {
      return this.services.find(
        (service) => service.id == this.$route.params.id
      );
    },
    services() {
      return this.$store.getters["home/getHomeData"]["services"];
    },
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.service?.name };
  },
};
</script>

<style lang="scss" scoped>
</style>
