<template>
  <div>
    <nav class="w-full py-5 fixed top-0 left-0 z-50 bg-light" id="navbar">
      <div class="container flex justify-between items-center content-center">
        <nuxt-link
          :to="localePath({ path: `/`, query: { ...$route.query } })"
          class="w-[160px] lg:w-[220px] lg:h-[60px] h-[50px] object-contain object-center logo flex items-center content-center justify-center"
          :style="`background-image: url('/img/logo/logo-dark.svg')`"
        >
        </nuxt-link>
        <div
          class="hamburger w-[60px]"
          :class="showNav ? 'active' : ''"
          @click="showNav = !showNav"
        >
          <span class="line"></span>
          <span class="line"></span>
          <span class="line"></span>
        </div>

        <ul
          class="navbar-nav flex items-center content-center rtl:gap-6 ltr:gap-4"
        >
          <li
            v-for="(nav, i) in navLinks"
            :key="i"
            :class="['flex items-center content-center rtl:gap-2 ltr:gap-2 relative', nav.active ? 'mt-4' : '']"
            v-if="nav?.activeLinks"
          >
            <img
              v-if="nav.active"
              src="/img/intro/header-img.svg"
              class="absolute top-0 left-1/2 transform -translate-x-1/2 -mt-2 w-5 h-5 object-contain object-center"
              loading="lazy"
              :alt="$t('app.title')"
            />
            <nuxt-link
              :to="localePath({ path: nav.link, query: { ...$route.query } })"
              class="text-base capitalize nav-link cursor-pointer rtl:font-normal ltr:font-normal text-gray relative z-10 text-semiDark"
            >
              {{ $i18n.locale === `ar` ? nav.title_ar : nav.title_en }}
            </nuxt-link>
          </li>
        </ul>

        <ul class="navbar-nav flex items-center content-center gap-2">
          <li @click="showNav = !showNav" class="w-full">
            <nuxt-link
              :to="
                localePath({ path: `/reservation`, query: { ...$route.query } })
              "
              class="btn-shape primary-btn bg-primaryGradient lg:w-[185px] h-[50px] relative z-10 overflow-hidden flex items-center content-center gap-2 justify-center"
            >
              <span class="text-sm font-bold"> احجزي موعدك الآن</span>
            </nuxt-link>
          </li>
        </ul>
      </div>
    </nav>

    <div
      class="mobile-nav w-full h-full hidden"
      :class="showNav ? 'active-nav' : ''"
    >
      <div
        @click="showNav = !showNav"
        class="overlay w-full h-full bg-darkBlack absolute top-0 left-0 bg-opacity-75"
      ></div>

      <ul
        class="side-nav w-[90%] h-full absolute top-0 z-10 bg-light px-4 pt-10"
      >
        <div
          @click="showNav = !showNav"
          class="close w-[50px] h-[50px] bg-primary rounded-[40px] absolute top-4 rtl:left-4 ltr:right-4 z-10 flex items-center content-center justify-center"
        >
          <img
            src="/img/logo/close.svg"
            class="w-6 h-6 object-contain object-center close-btn"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </div>

        <nuxt-link :to="localePath({ path: `/`, query: { ...$route.query } })">
          <img
            src="/img/footer/logo-mobile.svg"
            class="w-[180px] h-[70px] ltr:object-left rtl:object-right object-contain logo mb-5"
            loading="lazy"
            :alt="$t(`app.title`)"
          />
        </nuxt-link>

        <li
          @click="showNav = !showNav"
          :class="['mb-5 w-full relative', nav.active ? 'mt-4' : '']"
          v-for="(nav, i) in navLinks"
          :key="i"
        >
          <img
            v-if="nav.active"
            src="/img/intro/header-img.svg"
            class="absolute top-0 left-1/2 transform -translate-x-1/2 -mt-2 w-4 h-4 object-contain object-center"
            loading="lazy"
            :alt="$t('app.title')"
          />
          <nuxt-link
            :to="localePath({ path: nav.link, query: { ...$route.query } })"
            class="text-sm capitalize nav-link cursor-pointer font-semibold text-semiDark relative z-10 hover:text-primary"
          >
            {{ $i18n.locale === `ar` ? nav.title_ar : nav.title_en }}
          </nuxt-link>
        </li>

        <li @click="showNav = !showNav" class="w-full flex gap-2">
          <nuxt-link
            :to="
              localePath({ path: `/reservation`, query: { ...$route.query } })
            "
            class="btn-shape primary-btn bg-primaryGradient w-[185px] h-[50px] relative z-10 overflow-hidden flex items-center content-center gap-2 justify-center border"
          >
            <span class="text-sm font-bold"> تواصل معنا</span>
          </nuxt-link>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    siteInfo: {
      type: Object,
      default: {},
    },
    activeLinks: {
      type: Object,
      default: {},
    },
  },
  components: {
    CallToAction: () => import(`@/components/core/call-to-action`),
  },
  data() {
    return {
      showNav: false,
    };
  },

  computed: {
    navLinks() {
      const links = [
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
          title_ar: "لماذا تختارنا",
          title_en: "Blogs",
          link: "/whyUs",
          activeLinks: this.activeLinks?.abouts,
        },
        {
          title_ar: "فريقنا الطبي",
          title_en: "Doctors",
          link: "/doctors",
          activeLinks: this.activeLinks?.doctors,
        },
        {
          title_ar: "أراء عملاؤنا",
          title_en: "Reviews",
          link: "/reviews",
          activeLinks: this.activeLinks?.testimonials,
        },
        {
          title_ar: "تواصل معنا",
          title_en: "Contact Us",
          link: "/reservation",
          activeLinks: this.activeLinks?.abouts,
        },
      ];
      return links.map(nav => ({
        ...nav,
        active: this.localePath({ path: nav.link, query: { ...this.$route.query } }) === this.$route.fullPath
      }));
    },
  },
  mounted() {
    this.$nextTick(function () {
      window.addEventListener("scroll", function () {
        var navbar = document.getElementById("navbar");
        var nav_classes = navbar.classList;
        if (document.documentElement.scrollTop >= 150) {
          if (nav_classes.contains("navscroll") === false) {
            nav_classes.toggle("navscroll");
          }
        } else {
          if (nav_classes.contains("navscroll") === true) {
            nav_classes.toggle("navscroll");
          }
        }
      });
    });
  },
};
</script>

<style lang="scss">
nav {
  transition: all 0.4s linear;

  .logo {
    transition: all 0.3s linear;
    background-color: transparent !important;
    padding: 0px !important;
    border: none !important;
    background: url("/img/logo/logo-dark.svg") center / contain no-repeat;
  }

  .nuxt-link-exact-active {
    // opacity: 64%;
    padding: 10px;
    color: var(--primary);
    font-weight: 600;
    &::after {
      bottom: 0 !important;
      visibility: visible !important;
      opacity: 1 !important;
    }
    &:hover {
      color: var(--primary) !important;
    }
  }
  .nav-link {
    transition: all 0.3s linear;
    &:hover {
      color: var(--primary);
    }
  }

  &.navscroll {
    top: 0px !important;
    padding: 10px 0px;
    box-shadow: 0px 0px 10px rgba($color: #111, $alpha: 0.1);
  }

  .hamburger {
    display: none;
    transition: all 0.3s ease-in-out;

    .line {
      width: 30px;
      height: 3px;
      background-color: var(--primary);
      display: block;
      margin: 8px auto;
      transition: all 0.3s ease-in-out;
    }

    &.active {
      .line {
        transition-delay: 0.2s;

        &:nth-child(2) {
          opacity: 0;
        }

        &:nth-child(1) {
          transform: translateY(11px) rotate(45deg);
        }

        &:nth-child(3) {
          transform: translateY(-11px) rotate(-45deg);
        }
      }
    }
  }

  .navbar-nav li {
    .nav-link {
      &:hover {
        &::after {
          bottom: 0;
          visibility: visible;
          opacity: 1;
        }
      }
    }

    // &:last-child img {
    //   display: none;
    // }
  }

  .lang,
  .dark-mode-switcher {
    &::after {
      content: "";
      position: absolute;
      width: 100%;
      height: 100%;
      background-color: var(--primary);
      top: 0;
      left: 0;
      transform: scale(0, 1);
      transform-origin: top left;
      z-index: -1;
      transition: transform 500ms cubic-bezier(0.86, 0, 0.07, 1);
    }

    &::before {
      filter: var(--primary-filter);
    }

    &:hover {
      span,
      img {
        animation: fadeInRight 500ms linear both;
        color: var(--light);
      }

      &::before {
        filter: var(--dark-filter);
      }

      &::after {
        transform: scale(1, 1);
        transform-origin: bottom right;
      }
    }
  }

  .dark-mode-switcher {
    &::before {
      content: "";
      position: absolute;
      width: 24px;
      height: 24px;
      background: url("/img/icons/moon.svg") center / contain no-repeat;
      top: calc(50% - 12px);
      left: calc(50% - 12px);
      z-index: 0;
    }
  }
}

@media (max-width: 999px) {
  nav {
    &.navscroll .navbar-nav {
      top: 88px !important;
    }

    .hamburger {
      display: block;
    }
    .data-contain {
      display: none;
    }

    .btn-shape {
      width: 100px !important;
      height: 40px !important;
      border-radius: 32px;
      &.btn-nav {
        width: 65px !important;
        height: 35px !important;
        span {
          font-size: 10px !important;
        }
      }
      span {
        font-size: 12px !important;
      }
    }

    .navbar-nav {
      display: none;
    }

    .lang {
      margin-inline-end: 0px !important;
    }
  }

  .mobile-nav {
    width: 100%;
    height: 100vh;
    position: fixed;
    display: block;
    top: 0;
    left: 0%;
    opacity: 0;
    visibility: hidden;
    z-index: 999 !important;

    .close-btn {
      filter: var(--light-filter);
    }
    .overlay {
      opacity: 0;
      transition: all 0.2s linear;
    }

    .side-nav {
      transition: all 0.3s linear;
      left: -100%;

      // &::after,
      // &::before {
      //   content: "";
      //   position: absolute;
      //   width: 100%;
      //   height: 100%;
      //   transition: all 0.3s linear;
      //   top: 0;
      //   right: 0;
      //   z-index: 2;
      //   background: url("/img/devices/pattern.svg") center center / contain
      //     no-repeat;
      //   opacity: 0.2;
      // }
    }

    &.active-nav {
      opacity: 1;
      visibility: visible;

      .overlay {
        opacity: 1;
      }

      .side-nav {
        left: 0px;

        &::after {
          animation: sideClip_2 0.8s linear;
          clip-path: polygon(0 100%, 100% 100%, 100% 0, 0 0);
        }
      }
    }
  }
}

html[dir="ltr"] {
  @media (max-width: 999px) {
    .mobile-nav {
      right: unset;
      left: 0;

      .side-nav {
        left: -100%;
        right: unset;

        &::after {
          transform: scaleX(-1);
        }
      }

      &.active-nav {
        .side-nav {
          left: 0px;
          right: unset;
        }
      }
    }
  }
}
</style>
