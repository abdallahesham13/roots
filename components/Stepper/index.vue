<template>
  <div class="steps flex items-center gap-3 relative z-10 mb-10">
    <div class="flex items-center flex-1 flex-col gap-3" v-for="(item, index) in items" :key="index">
      <div
        class="min-w-[50px] min-h-[50px] rounded-[50%] transition-all duration-200 text-dark flex items-center justify-center"
        :class="`${item.active ? 'bg-primary text-white' : 'bg-[#f7f7f7]'}`">
        {{ index + 1 }}
      </div>
      <div>
        {{ item.label }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Stepper",
  props: {
    items: {
      type: Array,
      default: () => [
        { label: '', active: false }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
  .steps {
    &::after {
      content: '';
      position: absolute;
      width: 50%;
      height: 2px;
      background-color: #f7f7f7;
      top: 24px;
      left: 25%;
      z-index: -1;
    }
  }
</style>