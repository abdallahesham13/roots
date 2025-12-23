<template>
  <header
    class="w-full lg:pt-[280px] lg:pb-[200px] pt-[180px] pb-[100px] relative z-10 overflow-hidden"
  >
    <div class="container grid lg:grid-cols-2 grid-cols-1 relative z-10">
      <div
        class="header-content w-full h-full flex flex-col justify-start items-start text-start"
      >
        <h1
          class="text-light lg:text-5xl text-2xl font-extrabold mt-4 mb-6 intro-title"
          style="line-height: 60px"
        >
          {{ data.title }}
        </h1>

        <p
          class="text-light lg:text-xl text-base mb-10 text-right m-0 p-0 max-w-[75%]"
        >
          {{ data.description }}
        </p>

        <div class="flex justify-start content-start items-start gap-2">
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

    <img
      class="w-full h-full object-cover object-center absolute top-0 left-0 z-0"
      :src="data.image"
      loading="lazy"
      alt=""
    />
  </header>
</template>

<script>
import callToAction from "../core/call-to-action.vue";
export default {
  props: {
    data: {
      type: Object,
      default: {},
    },
  },
  components: { callToAction },
};
</script>

<style lang="scss">
header .header-img {
  animation: translateY 1s linear infinite alternate;
}
.intro-title {
  @media (max-width: 992px) {
    line-height: 40px !important;
  }
}
.intro-desc {
  transition: all 0.3s linear;
  img {
    filter: var(--light-filter);
  }
  &:hover {
    transform: translateY(-10px);
    img {
      filter: var(--primary-filter);
    }
  }
}
</style>
