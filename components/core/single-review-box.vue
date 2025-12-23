<template>
  <div
    class="review-box w-full rounded-3xl bg-[#F3F6F8] p-6 shadow-lg relative z-10 mt-20"
  >
    <div class="image-container relative flex flex-col items-center">
      <img
        :src="review.image"
        class="profile-image w-16 h-16 object-cover rounded-full border-2 border-white shadow-md"
        loading="lazy"
        alt="User Avatar"
      />
      <h2 class="text-lg text-dark font-bold mt-2">{{ review.user_name }}</h2>
      <p class="text-sm text-gray-500 font-medium">{{ review.job }}</p>
    </div>
    <div class="review-text mt-4 text-center">
      <p class="text-dark text-sm font-normal leading-relaxed">
        {{ review.comment }}
      </p>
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
.review-box {
  position: relative;
  overflow: visible;
  transition: all 0.3s ease-in-out;

  &::after {
    content: "";
    position: absolute;
    width: 60px;
    height: 60px;
    background: url(/img/icons/quotes.svg) center / contain no-repeat;
    top: 15px;
    left: 15px;
    z-index: -1;
    transition: all 0.3s linear;
    animation: rotation 3s linear infinite alternate;
  }

  &:hover {
    transform: translateY(-10px);
    transition: transform 0.3s ease-in-out;
  }
}

.image-container {
  position: relative;
  z-index: 10;
}

.profile-image {
  position: absolute;
  top: -50%;
  transform: translateY(-50%);
}

.review-text {
  color: #1e1d1e;
}
</style>
