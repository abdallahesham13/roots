export default (context) => {
  return new Promise(function (resolve) {
    resolve({
      app: {
        title: `جذور الجمال`,
        description: "",
        dir: `rtl`,
        ar: `عربي`,
        en: `English`,
        copyright: `جميع الحقوق محفوظة موقع`,
        cayan: `صُنع في`,
        services: `الخدمات `,
        offers: `العروض`,
        blog: `المدونة`,
        contact: `حجز موعد`,
        category: `الاقسام`,
        gallery: `صور وفيديوهات`,
        partners: `عملاؤنا`,
        testimonials: `آراء العملاء`,
        doctors: `فريقنا الطبي`,
        aboutUS: `من نحن`
      },

      input: {
        gender: `اللقب`,
        mr: `السيد`,
        ms: `السيدة`,
        name: `الاسم`,
        mobile: `رقم الجوال`,
        email: `( اختياري ) البريد الالكتروني`,
        country: `الدولة`,
        city: `المدينة`,
        code: `الكود`,
        desc: `وصف مُختصر`,
        service: `الصف الدراسي`,
        register: `اشترك الآن`,
        subTitle: "سارع الآن بالاشتراك في رود رانرز",
        category: `اختر الخدمة`,
        branch: `اختر الفرع`,
        done: "تم التسجيل، سوف يتواصل معك فريقنا قريبًا.",
        send_successfully: "تم الارسال بنجاح",
      },
      placeholders: {
        name: `الاسم`,
        phone: `رقم الجوال`,
        email: `الايميل `,
        category: `اختر التخصص`,
      },
      labels: {
        name: `الاسم`,
        phone: `رقم الجوال`,
        email: `البريد الالكتروني`,
        category: `اختر الخدمة`,

      },
      doctors_lounge_clinics: "جذور الجمال",
      v: {
        notvalid: `غير صحيح.`,
        required: `حقل إلزامي.`,
        email: `الإيميل غير صحيح.`,
        number: `رقم صحيح فقط.`,
      },

      home: {
        title: `الرئيسية`,
      },
      blogs: {
        blog:`المدونة`
      },
      services: {
        service:`الخدمات`
      },
      reviews: {
        reviews:`أراء العملاء`
      },
      doctors: {
        doctors:`فريقنا الطبي`
      },
      Contact: {
        contact:`حجز موعد`
      },
    });
  });
};
