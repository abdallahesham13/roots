<template>
  <div>
    <CoreSubHeader title="الصفحات الثابتة" />
    <section
      class="privacy w-full lg:py-24 md:py-10 sm:py-10 py-10 bg-light relative z-10"
    ></section>
  </div>
</template>

<script>

export default {
  layout: `home`,
  scrollToTop: true,
  components: {
  },
  head() {
    return { title: `الصفحات الثابتة` };
  },
};
</script>
