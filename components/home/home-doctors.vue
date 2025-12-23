<template>
  <section class="doctor w-full py-[50px] relative z-10">
    <div class="container">
      <div class="titles text-center mb-5">
        <div
          class="flex flex-col justify-center items-center content-center text-center gap-8"
        >
          <h2 class="lg:text-5xl text-2xl font-extrabold text-dark">
            الفريق الطبي
          </h2>

          <p class="text-semiDark lg:text-base text-xs font-normal text-center">
            يضم فريقنا نخبة من الأطباء والاستشاريين المتخصّصين في تجميل وعلاج
            الأسنان، والجلدية، والليزر، ممن يجمعون بين الخبرة العلمية والمهارة
            التطبيقية .
          </p>
        </div>
      </div>
      <div class="swiper w-full" v-swiper:swiper="options">
        <div class="swiper-wrapper relative pt-10 z-10">
          <div v-for="(doctor, i) in data" :key="i" class="swiper-slide">
            <doctorBox :doctor="doctor" />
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
    doctorBox: () => import(`@/components/core/doctor-box`),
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
