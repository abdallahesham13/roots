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

      <select
        class="w-full h-full px-[54px] text-semiDark font-normal text-base  border border-[#D4D4D4] rounded-[84px]"
        :class="{
          '!border-red-700': serverErrors && serverErrors[$attrs.errorName],
        }"
        :id="name"
        :disabled="disabled"
        @input="$emit('input', $event.target.value)"
        :value="value"
      >
        <!-- @change="onChange && onChange()" -->
        <option hidden value="" selected class="text-sm font-normal text-gray">
          {{ $t(`placeholders.${placeholder}`) }}
        </option>

        <option
          v-for="(item, index) in items"
          :key="index"
          :value="item.id"
          class="text-dark text-sm font-semibold"
        >
          {{ item.name || item.branch_name }}
        </option>
      </select>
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
  name: "FormSelect",

  props: [
    "name",
    "label",
    "icon",
    "placeholder",
    "value",
    "error",
    "items",
    "disabled",
    "onChange",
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
      .form-group {

        &.select {
          &::before {
            left: initial;
            right: 12px;
          }
        }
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
    background: rgba($color: #fff, $alpha: 0);
  }
}
.contact-us {
  position: relative;
  .form-contain {
    box-shadow: 0px 6px 24px 0px rgba(192, 160, 112, 0.16);
    .form-group {
      &.select {
        background: rgba($color: #fff, $alpha: 0);
        &::before {
          content: "";
          position: absolute;
          width: 15px;
          height: 15px;
          background: url("/img/contact/arrow.svg") center / contain no-repeat;
          top: 20px;
          filter: var(--light-filter);
          left: 12px;
          z-index: 9;
          transition: all 0.3s linear;
          pointer-events: none;
        }
        &:hover {
          &::before {
            transform: rotate(180deg);
          }
        }

        select {
          appearance: none;
          background: transparent !important;
          color: var(--semiDark);
        }
      }

      input {
        &::placeholder {
          color: var(--semiDark);
          font-size: 1rem;
          font-weight: 500;
        }
      }
      img {
        filter: var(--light-filter);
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
