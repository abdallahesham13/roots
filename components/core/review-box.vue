<template>
  <div class="review w-full relative z-10">
    <div
      class="relative flex flex-col lg:flex-row items-center justify-center bg-[#f9f9f9] p-6 rounded-3xl overflow-hidden"
    >
      <div
        class="review-box w-full lg:w-[60%] bg-white/80 backdrop-blur-md rounded-3xl -mt-16 lg:-mt-0 lg:-ml-16 p-8 z-10 text-center shadow-md"
      >
        <div class="flex justify-center mb-4">
          <img
            :src="review.image"
            class="w-[150px] h-[120px] object-cover rounded-2xl"
            loading="lazy"
            alt="User Avatar"
          />
        </div>

        <p
          class="text-gray-700 text-base lg:text-lg leading-relaxed max-w-xl mx-auto mb-4"
        >
          {{ review.comment }}
        </p>
        <h2 class="text-green-900 text-lg font-bold">
          {{ review.user_name }}
        </h2>

        <p class="text-sm text-gray-500 font-medium mt-1">
          {{ review.job }}
        </p>
      </div>
      <div class="w-full lg:w-1/2 h-[500px] relative">
        <img
          src="/img/reviews/review_img.png"
          class="w-full h-full object-cover rounded-3xl"
          loading="lazy"
          :alt="$t('app.title')"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    review: {
      type: Object,
      required: false,
    },
  },
};
</script>

<style lang="scss" scoped>
.review {
  .review-box {
    position: relative;
    overflow: visible;
    transition: all 0.3s ease-in-out;

    &:hover {
      transform: translateY(-10px);
      transition: transform 0.3s ease-in-out;
    }
  }
}


.review-text {
  color: #1e1d1e;
}
</style>
