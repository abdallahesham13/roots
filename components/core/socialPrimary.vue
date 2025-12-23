<template>
  <div>
    <ul :class="`${socialBtn} social-media-intro  flex-wrap`">
      <li v-if="homeData?.contact_info?.facebook_link">
        <a
          :href="homeData?.contact_info?.facebook_link"
          target="_blank"
          class="social-link w-10 h-10 flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/facebook.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.discord_link">
        <a
          :href="homeData?.contact_info?.discord_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/discord.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.instagram_link">
        <a
          :href="homeData?.contact_info?.instagram_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/instagram.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.tiktok_link">
        <a
          :href="homeData?.contact_info?.tiktok_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/tiktok.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.x_link">
        <a
          :href="homeData?.contact_info?.x_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/x.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.linkedIn_link">
        <a
          :href="homeData?.contact_info?.linkedIn_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/linkedin.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <!--  -->
      <li v-if="homeData?.contact_info?.pinterest_link">
        <a
          :href="homeData?.contact_info?.pinterest_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/pinterest.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.quora_link">
        <a
          :href="homeData?.contact_info?.quora_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/quora.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.reddit_link">
        <a
          :href="homeData?.contact_info?.reddit_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/reddit.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.snapchat_link">
        <a
          :href="homeData?.contact_info?.snapchat_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/snapchat.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.telegram_link">
        <a
          :href="homeData?.contact_info?.telegram_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/telegram.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.threads_link">
        <a
          :href="homeData?.contact_info?.threads_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/threads.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
      <li v-if="homeData?.contact_info?.youtube_link">
        <a
          :href="homeData?.contact_info?.youtube_link"
          target="_blank"
          class="social-link w-10 h-10  flex items-center justify-center rounded-full p-2 border border-primary"
        >
          <img
            :src="`/img/footer/youtube.svg`"
            class="w-6 h-6 object-contain object-center"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </a>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  methods: {},
  mounted() {
    if (this.homeData && Object.keys(this.homeData).length > 0) {
      this.loading = false;
    }
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },
  mounted() {
    // this.getContactSocial();
  },
  props: {
    socialBtn: {
      typeof: String,
      required: false,
    },
    darkIcons: {
      typeof: Boolean,
      required: false,
    },
  },
  // computed: {
  //   homeData() {
  //     return this.$store.getters["home/getHomeData"];
  //   },
  // },
};
</script>

<style lang="scss">
.social-media-intro {
  transition: all 0.3s linear;
  li {
    .social-link {
      position: relative;
      z-index: 9;
      overflow: hidden;
      border-radius: 50%;
      // img {
      //   filter: var(--primary-filter) !important;
      // }

      &::after {
        content: "";
        position: absolute;
        width: 100%;
        height: 100%;
        bottom: 0;
        left: 0;
        background-color: var(--primary) !important;
        transition: all 0.3s linear;
        opacity: 0;
        z-index: -1;
      }

      &:hover {
        img {
          animation: fadeInLeft 0.5s linear;
        }

        &::after {
          animation: sideClip 0.5s linear;
          opacity: 1;
        }
      }
    }
  }
}
</style>
