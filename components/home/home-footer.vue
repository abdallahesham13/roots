<template>
  <div>
    <footer
      class="w-full lg:pt-20 md:pt-10 sm:pt-10 pt-10 relative z-10 overflow-hidden bg-cover bg-center bg-no-repeat"
    >
      <div class="container mx-auto text-right rtl text-light">
        <div class="grid lg:grid-cols-4 grid-cols-1 gap-5">
          <!-- Right Column - About roots beauty -->
          <div class="lg:col-start-1 lg:col-end-3">
            <img
              :src="siteInfo?.image"
              class="w-[160px] h-[80px] object-center object-contain"
              loading="lazy"
              :alt="$t(`app.title`)"
            />
            <p
              v-html="homeData?.settings?.footer"
              class="text-sm leading-loose text-base text-[#021025] mt-6 lg:w-[70%] w-full"
            ></p>
            <socialApp :darkIcons="true" socialBtn="flex lg:gap-5 gap-3 mt-6" />
          </div>

          <!-- Middle Column - Sections -->
          <div class="lg:col-start-3 lg:col-end-4">
            <h3 class="text-lg text-[#151F26] font-semibold mb-4">الأقسام</h3>
            <ul
              class="navbar-nav flex flex-col justify-start content-start items-start gap-5"
            >
              <li v-for="(nav, i) in navLinks" :key="i" v-if="nav?.activeLinks">
                <nuxt-link
                  :to="
                    localePath({ path: nav.link, query: { ...$route.query } })
                  "
                  class="lg:text-base text-sm capitalize nav-link cursor-pointer rtl:font-normal ltr:font-normal text-[#151F26] relative z-10 hover:text-primary"
                >
                  {{ $i18n.locale === `ar` ? nav.title_ar : nav.title_en }}
                </nuxt-link>
              </li>

              <li v-for="link in homeData.custom_pages" :key="link">
                <nuxt-link
                  :to="`/custom-pages/${link.slug}`"
                  class="text-base capitalize nav-link cursor-pointer text-light relative z-10 font-normal"
                >
                  {{
                    $i18n.locale === `ar`
                      ? link.translations.ar.title
                      : link.translations.en.title
                  }}
                </nuxt-link>
              </li>
            </ul>
          </div>

          <!-- Left Column - Services -->
          <div class="lg:col-start-4 lg:col-end-5">
            <h2 class="text-[#151F26] text-lg font-bold mb-4">تواصلي معنا</h2>

            <ul class="social-links flex flex-col gap-4">
              <li>
                <a
                  v-if="homeData?.contact_info?.unified_number"
                  :href="`tel:${homeData?.contact_info?.unified_number}`"
                  @click="handleSubmit('phone')"
                  target="_blank"
                  class="flex items-center content-center gap-3"
                >
                  <div
                    class="w-[50px] h-[50px] flex items-center justify-center content-center border border-[#4F2060] rounded-full"
                  >
                    <img
                      src="/img/footer/phone-call.svg"
                      class="w-6 h-6 object-contain"
                      loading="lazy"
                      :alt="$t(`app.title`)"
                    />
                  </div>

                  <span
                    class="text-dark text-base font-normal block"
                    style="width: calc(100% - 60px)"
                  >
                    {{ homeData?.contact_info?.unified_number }}
                  </span>
                </a>
              </li>

              <li>
                <a
                  v-if="homeData?.contact_info?.email"
                  :href="`mailto:${homeData?.contact_info?.email}`"
                  @click="handleSubmit('email')"
                  target="_blank"
                  class="flex items-center content-center gap-3"
                >
                  <div
                    class="w-[50px] h-[50px] flex items-center justify-center content-center border border-[#4F2060] rounded-full"
                  >
                    <img
                      src="/img/footer/sms.svg"
                      class="w-6 h-6 object-contain"
                      loading="lazy"
                      :alt="$t(`app.title`)"
                    />
                  </div>

                  <span
                    class="text-dark text-base font-normal block"
                    style="width: calc(100% - 60px)"
                  >
                    {{ homeData?.contact_info?.email }}
                  </span>
                </a>
              </li>

              <li>
                <a
                  v-if="homeData?.contact_info?.location_link"
                  :href="`mailto:${homeData?.contact_info?.location_link}`"
                  @click="handleSubmit('email')"
                  target="_blank"
                  class="flex items-center content-center gap-3"
                >
                  <div
                    class="w-[50px] h-[50px] flex items-center justify-center content-center border border-[#4F2060] rounded-full"
                  >
                    <img
                      src="/img/footer/location.svg"
                      class="w-6 h-6 object-contain"
                      loading="lazy"
                      :alt="$t(`app.title`)"
                    />
                  </div>

                  <span
                    class="text-dark text-base font-normal block"
                    style="width: calc(100% - 60px)"
                  >
                    {{ homeData?.contact_info?.address_ar }}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div
          class="copyright w-full py-3 border-t border-[#4F2060] border-opacity-70 lg:mt-[75px] mt-[50px] text-center lg:flex justify-between"
        >
          <p>
            <span class="text-dark font-normal lg:text-base text-sm">
              {{
                $i18n.locale === `ar`
                  ? `جميع الحقوق محفوظة لدي`
                  : `all right reserved`
              }}
            </span>
            <a
              href="#"
              target="_blank"
              class="lg:text-lg text-base font-normal text-dark"
            >
              {{ $i18n.locale === `ar` ? ` جذور الجمال` : `roots beauty` }}
            </a>
            <span class="text-dark font-normal text-base"> © 2026 </span>
          </p>
          <p class="flex justify-center content-center items-center gap-2 mt-2">
            <span class="text-dark font-normal lg:text-base text-sm">
              {{ $i18n.locale === `ar` ? ` صُنع في كيان` : `develop by` }}
            </span>
            <img
              src="/img/footer/cayan.svg"
              class="lg:w-24 w-20 lg:h-8 object-contain object-center"
              :alt="$t(`app.title`)"
              loading="lazy"
            />
          </p>
        </div>
      </div>
    </footer>

    <div class="fixed-icons fixed bottom-2 rtl:left-3 ltr:right-3 z-30">
      <a
        :href="`https://api.whatsapp.com/send?phone=966${homeData.contact_info?.whatsApp_link}`"
        target="_blank"
        class="whatsapp_btn w-12 h-12 flex relative z-10 justify-center items-center content-center rounded-full bg-primary mb-3"
        v-if="homeData.contact_info?.whatsApp_link"
        @click="handleSubmit('whatsapp')"
      >
        <img
          src="/img/footer/whatsapp.svg"
          class="w-5 h-5 object-center object-contain pointer-events-none"
          :alt="$t(`app.title`)"
        />
      </a>

      <a
        :href="`tel:+${homeData.contact_info?.unified_number}`"
        target="_blank"
        class="call_btn w-12 h-12 flex relative z-10 justify-center items-center content-center rounded-full"
        v-if="homeData.contact_info?.unified_number"
        @click="handleSubmit('call')"
      >
        <img
          src="/img/footer/phone-call.svg"
          class="w-5 h-5 object-center object-contain pointer-events-none"
          :alt="$t(`app.title`)"
        />
      </a>
    </div>
  </div>
</template>

<script>
import socialApp from "../core/socialApp.vue";
export default {
  props: {
    socails: {
      type: Array,
      default: () => [],
    },
    siteInfo: {
      type: Object,
      default: {},
    },
    activeLinks: {
      type: Object,
      default: {},
    },
  },
  computed: {
    homeData() {
      return this.$store.getters["home/getHomeData"];
    },
    navLinks() {
      return [
        {
          title_ar: "الرئيسية",
          title_en: "Home",
          link: "/",
          activeLinks: true,
        },
        {
          title_ar: "من نحن",
          title_en: "About us",
          link: "/about",
          activeLinks: this.activeLinks?.abouts,
        },
        {
          title_ar: "الخدمات",
          title_en: "Services",
          link: "/services",
          activeLinks: this.activeLinks?.services,
        },
        {
          title_ar: "معرض الصور",
          title_en: "Blogs",
          link: "/gallery",
          activeLinks: this.activeLinks?.blogs,
        },
        {
          title_ar: "أراء العملاء",
          title_en: "Reviews",
          link: "/reviews",
          activeLinks: this.activeLinks?.testimonials,
        },
        {
          title_ar: "فريق العمل",
          title_en: "Doctors",
          link: "/doctors",
          activeLinks: this.activeLinks?.doctors,
        },
      ];
    },
  },
  components: {
    CallToAction: () => import(`@/components/core/call-to-action`),
    socialApp,
  },
  data() {
    return {};
  },

  methods: {
    async handleSubmit(type) {
      this.handleSourceClicks({
        identifier: this.$route.query["_source"],
        type,
      });
    },
  },
};
</script>

<style lang="scss">
.call_btn {
  img {
    filter: var(--light-filter);
  }
}
.filter-light {
  filter: var(--light-filter);
}
.navbar-nav-footer {
  li {
    display: flex;
    align-items: center;
    gap: 1rem;
    &::before {
      content: "";
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--light);
    }
    &:first-child {
      &::before {
        display: none;
      }
    }
  }
}
footer {
  background-color: #f7f7f7;
  // background-image: url("/img/footer/footer_img.svg");
  background-position: top right;
  background-repeat: no-repeat;

  @media (max-width: 992px) {
    background-image: none;
  }

  .social-media-intro {
    transition: all 0.3s linear;
    li {
      .social-link {
        // position: relative;
        // z-index: 9;
        // overflow: hidden;
        img {
          filter: var(--primary-filter);
        }

        &:hover {
          img {
            animation: fadeInLeft 0.5s linear;
            // filter: var(--primary-filter) !important;
          }

          &::after {
            animation: sideClip 0.5s linear;
            opacity: 1;
          }
        }
      }
    }
  }

  .social-media-intro {
    transition: all 0.3s linear;

    .social-link {
      position: relative;
      z-index: 9;
      overflow: hidden;
      border-radius: 50%;
      // img {
      //   filter: var(--light-filter) !important;
      // }

      &::after {
        content: "";
        position: absolute;
        width: 100%;
        height: 100%;
        bottom: 0;
        left: 0;
        background-color: var(--light);
        transition: all 0.3s linear;
        opacity: 0;
        z-index: -1;
      }

      &:hover {
        img {
          animation: fadeInLeft 0.5s linear;
          // filter: var(--primary-filter) !important;
        }

        &::after {
          animation: sideClip 0.5s linear;
          opacity: 1;
        }
      }
    }
  }
}
.social-links {
  transition: all 0.3s linear;
  a {
    div {
      transition: all 0.3s linear;
      img {
        filter: var(--primary-filter);
      }

      &:hover {
        border-color: var(--primary);
        background-color: var(--primary);

        img {
          animation: fadeInLeft 0.5s linear;
          filter: var(--light-filter) !important;
        }
      }
    }
  }
}

.fixed-icons {
  a {
    overflow: hidden;

    &:first-child {
      background-color: var(--primary);
    }

    &:nth-child(1) {
      background-color: #25d366;
    }

    &:last-child {
      background-color: var(--primary);
    }

    &:hover img {
      animation: fadeInLeft 0.3s linear;
    }
  }
}

@media (max-width: 999px) {
  footer {
    h1 {
      margin: 10px 0px 20px 0px !important;
    }

    .links {
      justify-content: flex-start !important;
      overflow-x: scroll;
      flex-wrap: nowrap;

      li {
        min-width: 100px !important;
        justify-content: center !important;
        margin-inline-end: 0px !important;
      }

      &::-webkit-scrollbar-thumb,
      &::-webkit-scrollbar {
        width: 0px !important;
        height: 0px !important;
        background: transparent !important;
      }
    }

    .padding-shape {
      padding: 0px !important;
    }

    .copyrights {
      div {
        flex-direction: column;
        justify-content: center;

        p {
          margin-bottom: 10px;
          font-size: 12px !important;
        }
      }
    }
  }
}
</style>
