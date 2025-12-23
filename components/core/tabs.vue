<template>
  <div>
    <div
      :class="`${className} tabs flex items-center justify-center gap-2 content-center rounded-xl`"
    >
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="selectedTab = tab.key"
        class="h-[50px] flex gap-2 justify-center content-center items-center text-[#3C885C] lg:text-base text-sm font-normal rounded-lg bg-light border border-solid border-[#3C885C]"
        :class="{ 'active-tab': selectedTab === tab.key }"
      >
        <img
          v-if="tab.img"
          :src="tab.img"
          class="w-6 h-6 object-contain"
          loading="lazy"
          :alt="$t(`app.title`)"
        />

        {{ tab.title[$i18n.locale] }}
      </button>
    </div>

    <div class="tab-content">
      <slot :name="selectedTab"></slot>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    tabs: {
      type: Array,
      required: true,
    },
    className: {
      typeof: String,
      required: true,
    },
  },
  data() {
    return {
      selectedTab: this.tabs[0].key,
    };
  },
};
</script>

<style lang="scss">
.tabs {
  button {
    img {
      display: none;
    }
    &.active-tab {
      background-color: #3C885C;
      color: var(--light);

      img {
        display: block;
      }
    }
    border-radius: 30px;
  }

  &.three-tabs button {
    width: calc((100% / 3) - 8px);
  }

  &.two-tabs button {
    width: calc((100% / 2) - 8px);
  }
}
</style>
