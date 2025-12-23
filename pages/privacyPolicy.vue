<template>
  <div>
    <sub-header
      title="سياسة الخصوصية"
      desc="نقدر مخاوفكم واهتمامكم بشأن خصوصية بياناتكم على شبكة الإنترنت." />

    <privacy-contain />
  </div>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    privacyContain: () => import(`@/components/privacy/privacy-contain`),
  },

  head() {
    return { title: this.$t(`home.title`) };
  },
};
</script>