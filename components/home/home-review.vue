<template>
  <section
    class="review w-full relative z-10 bg-cover bg-no-repeat pt-[40px] pb-[60px]"
  >
    <div class="container">
      <div class="title flex justify-center items-center">
          <h2 class="lg:text-5xl text-2xl font-extrabold text-dark">
            أراء عملاؤنا
          </h2>
      </div>
      <div class="swiper w-full h-full" v-swiper:swiper="options">
        <div class="swiper-wrapper relative pt-10 z-10">
          <div v-for="(review, i) in data" :key="i" class="swiper-slide">
            <singleReviewBox :review="review" />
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
    singleReviewBox: () => import(`@/components/core/single-review-box`),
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
            slidesPerView: 1,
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
