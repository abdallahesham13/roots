<template>
  <div
    class="service-box w-full rounded-3xl relative z-10"
    @click.prevent="
      $router.push(
        localePath({
          path: `/${service.id}/single-service`,
          query: { ...$route.query },
        })
      )
    "
  >
    <div
      class="image-contain w-full lg:h-[400px] h-[350px] relative bg-cover bg-center bg-no-repeat rounded-3xl flex flex-col justify-end items-center content-center p-10"
      :style="{ backgroundImage: `url(${service.image})` }"
    >
      <h2 class="text-light lg:text-2xl text-lg font-bold z-10 relative">
        {{ service.name }}
      </h2>
      <!-- <p class="text-light font-normal lg:text-base text-sm mt-3 z-10 relative">
        {{ service.description }}
      </p> -->
    </div>
  </div>
</template>

<script>
export default {
  props: {
    service: {
      type: Object,
      required: false,
    },
  },
};
</script>

<style lang="scss" scoped>
.service-box {
  transition: all 0.3s linear;
  cursor: pointer;
  &:after {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 24px;
    background: linear-gradient(
      to bottom,
      rgba(29, 5, 36, 0),
      rgba(34, 3, 43, 0.7)
    );
    bottom: 0;
    left: 0;
    z-index: 9;
  }
  &:hover {
    transform: translateY(-10px);
  }
}
</style>
