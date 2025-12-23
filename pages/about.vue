<template>
  <div>
    <subHeader :title="`من نحن`" />
    <!-- <div class="loading_page section_loading" v-if="loadingPage">
      <div class="loader"></div>
    </div> -->

    <home-about
      :data="homeData.abouts"
      style="background-image: none !important"
    />
    <section
      class="w-full pt-[40px] pb-[60px] relative z-10 bg-cover bg-no-repeat bg-[#F3F6F8]"
    >
      <div class="container">
        <div
          class="grid lg:grid-cols-2 grid-cols-1 gap-4 mt-10 justify-center items-center place-items-center"
        >
          <div
            class="our-vision w-full h-[275px] rounded-2xl py-10 px-5 flex flex-col justify-center items-center gap-4 bg-light"
          >
            <div
              class="image-contain w-[56px] h-[56px] bg-primary rounded-full flex justify-center items-center"
            >
              <img
                :src="homeData?.visions?.image"
                class="card-img w-[32px] h-[32px] object-contain object-center"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </div>
            <h2 class="text-dark lg:text-2xl text-xl font-bold">
              {{ homeData?.visions?.title }}
            </h2>
            <p
              v-html="homeData?.visions?.description"
              class="text-semiDark lg:text-base text-sm font-normal text-center"
            ></p>
          </div>

          <div
            class="our-message w-full h-[275px] rounded-2xl py-10 px-5 flex flex-col justify-center items-center gap-4 bg-light"
          >
            <div
              class="image-contain w-[56px] h-[56px] bg-primary rounded-full flex justify-center items-center"
            >
              <img
                :src="homeData?.messages?.image"
                class="card-img w-[32px] h-[32px] object-contain object-center"
                loading="lazy"
                :alt="$t(`app.title`)"
              />
            </div>
            <h2 class="text-dark lg:text-2xl text-xl font-bold">
              {{ homeData?.messages?.title }}
            </h2>
            <p
              v-html="homeData?.messages?.description"
              class="text-semiDark lg:text-base text-sm font-normal text-center"
            ></p>
          </div>
        </div>
      </div>
    </section>

    <section class="w-full why-us pt-[40px] pb-[60px]">
      <div class="container">
        <div
          class="grid lg:grid-cols-2 grid-cols-1 gap-6 mt-10 justify-start items-start place-items-start"
        >
          <div class="flex flex-col justify-start items-start w-full">
            <div class="titles text-center">
              <div
                class="flex justify-center items-center content-center text-center gap-4"
              >
                <h2 class="text-dark lg:text-4xl text-xl font-semibold">
                  لماذا تختارين عيادات جذور الجمال في جدة؟
                </h2>
              </div>
            </div>
          </div>

          <div class="flex flex-col justify-start items-start gap-6 w-full">
            <div
              v-for="(advantage, i) in advantages"
              :key="i"
              class="box w-full text-start relative z-10 p-10 rounded-2xl flex justify-between items-start gap-4 bg-[#F3F6F8]"
            >
              <div
                class="details flex flex-col justify-start items-start gap-2"
              >
                <span
                  class="number text-primary font-bold lg:text-xl text-base"
                >
                  {{ advantage.title }}
                </span>
                <span
                  class="text-semiDark text-right font-normal lg:text-base text-xs"
                >
                  {{ advantage.desc }}
                </span>
              </div>
              <div
                class="min-w-[56px] h-[56px] flex justify-center items-center"
              >
                <span class="count text-primary text-4xl">
                  {{ advantage.count }}</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <home-contact />
  </div>
</template>

<script>
export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    subHeader: () => import(`@/components/core/subHeader`),
    homeAbout: () => import(`@/components/home/home-about`),
    homeContact: () => import(`@/components/home/home-contact`),
  },

  data() {
    return {
      advantages: [
        {
          title: `نخبة من الأطباء والاستشاريين`,
          desc: ` في جذور الجمال يجتمع فريق من الأطباء والاستشاريين المتخصّصين في تجميل وعلاج الأسنان، والجلدية، والليزر، لنمنحك تجربة طبية موثوقة ونتائج مدروسة.`,
        },
        {
          title: ` إجراءات آمنة وفعّالة`,
          desc: `نلتزم بأعلى معايير السلامة في جميع خدماتنا؛ من جلسات إزالة الشعر بالليزر إلى حقن البوتوكس والفيلر وعلاجات البشرة وتجميل الأسنان، مع أجهزة معتمدة وتقييم دقيق لكل حالة.`,
        },
        {
          title: `نتائج طبيعية تعزّز ثقتك`,
          desc: ` نؤمن أن أجمل نتيجة هي التي تحافظ على ملامحك الطبيعية. لذلك نصمّم خطط علاج مخصّصة تمنحك بشرة نضرة، وابتسامة جذابة، وملامح متناسقة بعيدًا عن المبالغة.`,
        },
      ],
    };
  },

  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
  },

  head() {
    return { title: this.$t(`من نحن`) };
  },
};
</script>
