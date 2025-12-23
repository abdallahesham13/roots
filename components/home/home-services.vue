<template>
  <section
    class="service w-full relative z-10 bg-cover bg-no-repeat pt-[40px] pb-[60px] bg-[#F3F6F8]"
  >
    <div class="container">
      <div
        class="title flex justify-center content-center items-center lg:my-10 my-5"
      >
        <h2 class="text-dark lg:text-4xl text-2xl font-semibold">خدمات جذور الجمال</h2>
      </div>

      <div class="swiper w-full" v-swiper:swiper="options">
        <div class="swiper-wrapper relative pt-10 z-10">
          <div v-for="(service, i) in data" :key="i" class="swiper-slide">
            <serviceBox :service="service" />
          </div>
        </div>

        <div class="swiper-button-prev"></div>
        <div class="swiper-button-next"></div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  props: {
    data: {
      type: Array,
      default: {},
    },
  },
  components: {
    serviceBox: () => import(`@/components/core/service-box`),
    heading: () => import(`@/components/core/heading`),
  },
  data() {
    return {
      options: {
        loop: false,
        autoplay: { delay: 3000 },
        keyboard: true,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        breakpoints: {
          1024: {
            slidesPerView: 3,
            spaceBetween: 16,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          640: {
            slidesPerView: 1,
            spaceBetween: 16,
          },
          320: {
            slidesPerView: 1,
            spaceBetween: 16,
          },
        },
      },
    };
  },
};
</script>

<style lang="scss"></style>
