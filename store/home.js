export const state = () => ({
  loading: true,
  nav: false,
  assets: {},
  homeData: {
    hero_section: {},
    abouts: {},
    sliders: [],
    categories: [],
    services: [],
    offers: [],
    doctors: [],
    testimonials: [],
    blogs: [],
    custom_pages: [],
    contact_info: {},
    visions: {},
    values: {},
    messages: {},
    goals: {},
    projects: [],
    products: [],
    settings: {},
    active_site_models: {},
    // marketing_tools: {},
  },
});

export const mutations = {
  SET_LOADING(state, loading) {
    state.loading = loading;
  },

  nav: (state, bool) => {
    state.nav = bool;
  },

  assets: (state, assets) => {
    state.assets = assets;
  },

  SET_DATA(state, payload) {
    state.homeData.hero_section = payload.hero_section.data.data;
    state.homeData.abouts = payload.abouts.data.data;
    state.homeData.sliders = payload.sliders.data.data;
    state.homeData.categories = payload.categories.data.data;
    state.homeData.services = payload.services.data.data;
    state.homeData.offers = payload.offers.data.data;
    state.homeData.doctors = payload.doctors.data.data;
    state.homeData.testimonials = payload.testimonials.data.data;
    state.homeData.blogs = payload.blogs.data.data;
    state.homeData.custom_pages = payload.custom_pages.data.data;
    state.homeData.contact_info = payload.contact_info.data.data;
    state.homeData.visions = payload.visions.data.data;
    state.homeData.values = payload.values.data.data;
    state.homeData.messages = payload.messages.data.data;
    state.homeData.goals = payload.goals.data.data;
    state.homeData.products = payload.products.data.data;
    state.homeData.settings = payload.settings.data.data;
    state.homeData.projects = payload.projects.data.data;
    state.homeData.active_site_models = payload.active_site_models.data.data;
    // state.homeData.marketing_tools = payload.marketing_tools.data.data;
  },
};

export const actions = {
  async getData({ commit }) {
    commit("SET_LOADING", true);

    try {
      // Fetch all the required data in parallel using `Promise.all`
      const [
        hero_section,
        abouts,
        sliders,
        categories,
        services,
        offers,
        doctors,
        testimonials,
        blogs,
        custom_pages,
        contact_info,
        visions,
        values,
        messages,
        goals,
        products,
        settings,
        projects,
        active_site_models,
        // marketing_tools,
      ] = await Promise.all([
        this.$axios.get(`site/hero_section`),
        this.$axios.get(`site/abouts`),
        this.$axios.get(`site/sliders`),
        this.$axios.get(`site/categories`),
        this.$axios.get(`site/services`),
        this.$axios.get(`site/offers`),
        this.$axios.get(`site/doctors`),
        this.$axios.get(`site/testimonials`),
        this.$axios.get(`site/blogs`),
        this.$axios.get(`site/custom_pages`),
        this.$axios.get(`site/contact_info`),
        this.$axios.get(`site/visions`),
        this.$axios.get(`site/values`),
        this.$axios.get(`site/messages`),
        this.$axios.get(`site/goals`),
        this.$axios.get(`site/products`),
        this.$axios.get(`site/settings`),
        this.$axios.get(`site/projects`),
        this.$axios.get(`site/active_site_models`),
        // this.$axios.get(`site/marketing_tools`),
      ]);
      // Commit the data to the store
      commit("SET_DATA", {
        hero_section,
        abouts,
        sliders,
        categories,
        services,
        offers,
        doctors,
        testimonials,
        blogs,
        custom_pages,
        contact_info,
        visions,
        values,
        messages,
        goals,
        products,
        settings,
        projects,
        active_site_models,
        // marketing_tools,
      });
      commit("SET_LOADING", false);
    } catch (error) {
      console.error("Error fetching home data:", error);
    }
  },
};

export const getters = {
  getIsLoading(state) {
    return state.loading;
  },
  getHomeData(state) {
    return state.homeData;
  },

  getSeoPages(state) {
    return function (pageName) {
      const currentLocale = this.$i18n.locale;
      const seoPages = state.homeData.seo_pages;
      const localizedData = seoPages.reduce((obj, page) => {
        const translations = page.translations[currentLocale];
        if (translations) {
          obj[page.page_name] = translations;
        }
        return obj;
      }, {});

      return localizedData[pageName] || null;
    };
  },
};
