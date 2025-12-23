<template>
  <section
    class="sub-header w-full lg:pt-[220px] pt-[150px] lg:pb-[100px] pb-[60px] relative z-10 overflow-hidden bg-center lg:bg-contain bg-cover bg-no-repeat"
    style="background-image: url('/img/intro/subheader.png')"
  >
    <div class="container text-center">
      <h1 class="text-light lg:text-4xl text-2xl mb-3 font-bold relative z-10">
        {{ title }}
      </h1>

      <ul class="list flex items-center content-center justify-center mb-5">
        <slot />
      </ul>

      <h2 class="text-light opacity-70 lg:text2xl text-base font-normal">
        {{ subTitle }}
      </h2>
    </div>
  </section>
</template>

<script>
export default {
  props: {
    title: {
      typeof: String,
      required: true,
    },
    subTitle: {
      typeof: String,
      required: false,
    },
  },
};
</script>

<style lang="scss">
.sub-header {
  .list li {
    padding: 0px 20px;
    position: relative;
    z-index: 9;

    &::after {
      content: "";
      position: absolute;
      width: 24px;
      height: 24px;
      background: url("/img/icons/right-arrow.svg") center / contain no-repeat;
      top: calc(50% - 12px);
      left: -10px;
    }

    &:last-child::after {
      display: none;
    }
  }
}

html[dir="rtl"] .sub-header .list li::after {
  transform: scaleX(-1);
  left: -10px;
  right: unset;
}
</style>
