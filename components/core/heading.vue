<template>
  <div class="titles text-center mb-5">
    <div class="flex flex-col justify-center items-center content-center text-center gap-4">
      <h2 class="lg:text-3xl text-xl font-bold text-[#B7881A]">{{ title }}</h2>

      <p class="text-primary text-base font-normal">
      {{ subTitle }}
    </p>
    </div>
  </div>
</template>

<script>
export default {
  name:'Titles',
  props: {
    title: {
      typeof: String,
      required: true,
    },
    subTitle: {
      typeof: String,
      required: true,
    },
  },
  data(){
    return{

    }
  }

}
</script>

<style lang="scss">
  .titles {
    img {
      animation: spin 5s linear infinite;
    }
  }
</style>
