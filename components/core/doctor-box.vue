<template>
  <div
    class="doctor-box w-full rounded-3xl relative z-10 bg-cover bg-no-repeat"
    style="background-image: url('/img/doctors/profile.png')"
  >
    <div
      class="image-contain w-full h-[500px] relative bg-contain bg-center bg-no-repeat rounded-3xl flex flex-col justify-end items-center content-center p-10"
      :style="{ backgroundImage: `url(${doctor.image})` }"
    >
      <div
        class="details-box w-full z-10 relative bg-secondary p-3 rounded-2xl flex justify-center items-center gap-2 flex-col"
      >
        <h2 class="text-light lg:text-2xl text-lg font-bold">
          {{ doctor.name }}
        </h2>
        <p class="text-light font-normal lg:text-base text-sm mt-3">
          {{ doctor.specialization }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    doctor: {
      type: Object,
      required: false,
    },
  },
};
</script>

<style lang="scss" scoped>
.doctor-box {
  transition: all 0.3s linear;

  &:after {
    content: "";
    position: absolute;
    width: 100%;
    height: 0;
    border-radius: 24px;
    background: linear-gradient(
      to bottom,
      rgba(29, 5, 36, 0),
      rgba(34, 3, 43, 0.7)
    );
    bottom: 0;
    left: 0;
    z-index: 9;
    transition: height 0.3s linear, background 0.3s linear;
  }

  &:hover {
    transform: translateY(-10px);
    transition: transform 0.3s linear;
    .details-box{
      background-color: var(--primary) !important;
    }
    &::after {
      height: 100%;
      background: linear-gradient(
        to bottom,
        rgba(29, 5, 36, 0),
        rgba(34, 3, 43, 0.7)
      );
      transition: height 0.3s linear, background 0.3s linear;
    }
  }
}
</style>
