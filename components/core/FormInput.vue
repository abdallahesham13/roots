<template>
  <div class="form-group w-full relative z-10 mb-8">
    <label
      v-if="label"
      :for="name"
      class="lg:text-[20px] text-[14px] font-bold text-primary block"
      >{{ $t(`labels.${label}`) }}</label
    >
    <div class="input-with-icon relative h-[50px]">
      <img
        :src="`/img/contact/${icon}.svg`"
        class="w-6 h-6 object-contain absolute z-10 pointer-events-none rtl:right-5 ltr:left-5 top-[13px]"
        loading="lazy"
        :alt="$t(`app.title`)"
      />

      <input
        :type="type"
        class="w-full h-full px-[54px] text-semiDark font-normal text-base border border-[#D4D4D4] rounded-[84px]"
        :id="name"
        @input="$emit('input', $event.target.value)"
        :placeholder="$t(`placeholders.${placeholder}`)"
        :class="{
          '!border-red-700': serverErrors && serverErrors[$attrs.errorName],
        }"
        :value="value"
      />
    </div>
    <span
      v-if="serverErrors && serverErrors[$attrs.errorName]"
      class="block text-red-500 text-[10px] mt-1 text-right"
      style="position: absolute; bottom: -15px; right: 23px"
    >
      {{ serverErrors[$attrs.errorName] && serverErrors[$attrs.errorName][0] }}
    </span>
  </div>
</template>

<script>
export default {
  name: "FormInput",

  props: [
    "name",
    "label",
    "icon",
    "placeholder",
    "type",
    "value",
    "lock",
    "error",
  ],
};
</script>
<style lang="scss">
.ltr {
  .contact-us {
    .form-contain {
      input[type="tel"] {
        direction: ltr !important;
      }
    }
  }
}
.disabledBranch {
  opacity: 0.5;
}
.dark {
  input {
    &::placeholder {
      color: var(--semiDark) !important;
    }
  }
  select {
    color: var(--semiDark) !important;
  }
}
.contact-us {
  position: relative;

  .form-contain {
    box-shadow: 0px 6px 24px 0px rgba(192, 160, 112, 0.16);
    .form-group {
      label{
        margin-bottom: 10px;
        color: var(--dark);
      }
      input {
        background: rgba($color: #fff, $alpha: 0);
        &::placeholder {
          color: var(--light);
          font-size: 1rem;
          font-weight: 500;
        }
      }
      img {
        filter: var(--light-filter);
      }
      select {
        background: rgba($color: #fff, $alpha: 0);
      }
      &:hover {
        // img {
        //   filter: var(--secondary-filter);
        // }

        select,
        input {
          border-color: #D4D4D4;
        }
      }
    }
  }
}

@media (max-width: 999px) {
  .contain {
    display: none;
  }
}
</style>
