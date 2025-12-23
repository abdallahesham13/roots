<template>
  <div>
    <home-intro :data="homeData.hero_section" />
    <home-about
      :data="homeData.abouts"
      v-if="homeData?.active_site_models?.abouts"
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

    <!-- <home-why
      :data="homeData.goals"
      v-if="homeData?.active_site_models?.goals"
    /> -->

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
    <home-services
      :data="homeData.services"
      v-if="homeData?.active_site_models?.services"
    />
    <home-doctors :data="homeData.doctors" />

    <home-review
      :data="homeData.testimonials"
      v-if="homeData?.active_site_models?.testimonials"
    />

    <HomeContact />

    <!-- START:: LOADING PAGE -->
    <!-- <div class="loading_page" v-if="loading">
      <div class="loader"></div>
    </div> -->
  </div>
</template>

<script>
import CallToAction from "../components/core/call-to-action.vue";
import HomeContact from "../components/home/home-contact.vue";

export default {
  layout: `home`,
  scrollToTop: true,

  components: {
    homeIntro: () => import(`@/components/home/home-intro`),
    homeAbout: () => import(`@/components/home/home-about`),
    homeServices: () => import(`@/components/home/home-services`),
    homeReview: () => import(`@/components/home/home-review`),
    homeDoctors: () => import(`@/components/home/home-doctors`),
    CallToAction,
    HomeContact,
  },

  data() {
    return {
      options: {
        loop: false,
        autoplay: { delay: 5000 },
        keyboard: true,

        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },

        breakpoints: {
          1024: {
            slidesPerView: 10,
            spaceBetween: 40,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 12,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 12,
          },
          320: {
            slidesPerView: 3,
            spaceBetween: 12,
          },
        },
      },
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
    // loading() {
    //   return this.$store.getters["home/getIsLoading"];
    // },
  },

  head() {
    return { title: this.$t(`home.title`) };
  },
};
</script>
<style lang="scss">
.loading_page {
  position: fixed;
  background-color: var(--light);
  inset: 0;
  width: 100%;
  height: 100vh;
  z-index: 9999999999;
  display: flex;
  justify-content: center;
  align-items: center;
  &.section_loading {
    position: relative;
    height: 400px;
  }
}
.loader {
  width: 50px;
  aspect-ratio: 1;
  display: grid;
  border: 4px solid #0000;
  border-radius: 50%;
  border-right-color: var(--primary);
  animation: l15 1s infinite linear;
}
.loader::before,
.loader::after {
  content: "";
  grid-area: 1/1;
  margin: 2px;
  border: inherit;
  border-radius: 50%;
  animation: l15 2s infinite;
}
.loader::after {
  margin: 8px;
  animation-duration: 3s;
}
@keyframes l15 {
  100% {
    transform: rotate(1turn);
  }
}
.our-message,
.our-vision {
  transition: all 0.3s linear;
  &:hover {
    transform: translateY(-10px);
  }
}
.why-us {
  position: relative;
  &::after {
    content: "";
    position: absolute;
    width: 450px;
    height: 220px;
    bottom: 0;
    right: 10px;
    z-index: 9;
    background: url("/img/intro/section_pattern.svg") no-repeat center center /
      contain;
    opacity: 1;
    transition: all 0.3s linear;
    animation: translateX 1s linear infinite alternate;
    @media(max-width:992px){
      display:none;
    }
  }
}
</style>
