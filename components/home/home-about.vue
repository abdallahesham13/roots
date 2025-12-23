<template>
  <section class="about-us w-full relative z-10 bg-cover bg-no-repeat">
    <div class="container">
      <div
        class="grid lg:grid-cols-[1fr,1fr] grid-cols-1 lg:gap-20 gap-10 lg:pt-20 lg:pb-20 pb-10 pt-10"
      >
        <div
          class="image-contain w-full h-[440px] flex flex-col justify-center overflow-hidden lg:order-1 order-2"
        >
          <img
            :src="data.image"
            class="card-img w-full h-full object-contain object-center who-img"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </div>
        <div
          class="download-contain w-full h-full flex flex-col justify-center overflow-hidden lg:order-2 order-1"
        >
          <h2 class="text-dark lg:text-3xl text-2xl font-bold mb-6">
            {{ data.title }}
          </h2>

          <p
            class="text-semiDark lg:text-lg text-base font-normal mb-10"
            v-html="highlight(data.description, $t('app.title'))"
          ></p>

          <nuxt-link
            :to="
              localePath({ path: `/reservation`, query: { ...$route.query } })
            "
            class="btn-shape primary-btn bg-primaryGradient w-[185px] h-[50px] relative z-10 overflow-hidden flex items-center content-center gap-2 justify-center"
          >
            <span class="text-sm font-bold"> احجزيي موعدك الآن</span>
          </nuxt-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import Titles from "../core/heading.vue";
export default {
  props: {
    data: {
      type: Object,
    },
  },
  data() {
    return {};
  },
  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  methods: {
    highlight(description, word) {
      if (!description) return "";

      // احذفي div و br
      const cleanText = description
        .replace(/<\/?div[^>]*>/g, "")
        .replace(/<br\s*\/?>/gi, " ");

      const regex = new RegExp(`(${word})`, "g");

      return cleanText.replace(
        regex,
        `<span class="text-primary lg:text-2xl text-lg font-bold">$1</span>`
      );
    },
  },

  components: {
    Titles,
    CallToAction: () => import(`@/components/core/call-to-action`),
  },
  name: "CardList",
};
</script>

<style lang="scss">
.about-us {
  position: relative;
  &::after {
    content: "";
    position: absolute;
    width: 450px;
    height: 220px;
    bottom: 0;
    left: 10px;
    z-index: 9;
    background: url("/img/intro/section_pattern.svg") no-repeat center center /
      contain;
    opacity: 1;
    transition: all 0.3s linear;
    animation: translateX 1s linear infinite alternate;
    @media (max-width: 992px) {
      display: none;
    }
  }
  .download-contain {
    .name-line {
      animation: clipLeft 5s linear infinite alternate;
    }
  }
  .image-contain {
    animation: translateY 1s linear infinite alternate;
  }
}
</style>
