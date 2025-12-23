<template>
  <button
    v-bind="$attrs"
    :type="`${type}`"
    v-on="$listeners"
    :class="`${className} btn-shape lg:w-[160px] w-[150px] h-[50px] relative z-10 overflow-hidden flex items-center content-center gap-2 justify-center border`"
  >
    <span class="text-sm font-bold"> {{ content }}</span>
    <img
      v-if="img"
      :src="img"
      loading="lazy"
      class="w-6 h-6 object-contain object-center"
      :alt="$t(`app.title`)"
    />
  </button>
</template>

<script>
export default {
  props: {
    img: {
      typeof: String,
      required: false,
    },
    className: {
      typeof: String,
      required: false,
    },
    contain: {
      typeof: String,
      required: false,
    },
    content: {
      typeof: String,
      required: false,
    },
    type: {
      typeof: String,
      required: false,
    },
  },
};
</script>

<style lang="scss">
.btn-shape {
  // @media (max-width: 992px) {
  //   width: calc(50% - 6px);
  // }
  border-radius: 32px;
  &::after,
  &::before {
    content: "";
    position: absolute;
    width: 50%;
    height: 100%;
    top: 0;
    z-index: -1;
    transition: all 0.3s linear;
  }

  &::after {
    left: 0;
  }

  &::before {
    right: 0;
  }

  &.primary-btn {
    background-color: transparent;
    &::after,
    &::before {
      background-color: var(--primary-gradient);
    }

    span {
      color: var(--light);
      font-size: 18px;
      font-weight: normal;
    }

    img {
      filter: var(--light-filter);
    }

    &:hover {
      span {
        color: var(--light);
        animation: storm 0.5s linear both;
      }

      img {
        filter: var(--primary-filter);
      }
    }
  }

  &.light-btn {
    border-color: var(--primary);
    background-color: var(--primary-gradient);
    border-radius: 50px;

    &::after,
    &::before {
      background-color: #f5f3f0;
    }

    span {
      color: var(--primary);
    }

    img {
      filter: var(--primary-filter);
    }

    &:hover {
      span {
        color: var(--light);
      }

      img {
        filter: var(--light-filter);
      }
    }
  }

  &.light-border {
    border-color: var(--light);
    background-color: var(--light);

    &::after,
    &::before {
      background-color: var(--primary);
    }

    span {
      color: var(--light);
    }

    img {
      filter: var(--light-filter);
    }

    &:hover {
      span {
        color: var(--primary);
      }

      img {
        filter: var(--primary-filter);
      }
    }
  }

  &.primary-border {
    border-color: var(--primary);
    background-color: var(--light);

    &::after,
    &::before {
      background-color: var(--primary-gradient);
    }

    span {
      color: var(--light);
    }

    img {
      filter: var(--light-filter);
    }

    &:hover {
      span {
        color: var(--primary);
      }

      img {
        filter: var(--primary-filter);
      }
    }
  }
  &.secondary-border {
    border-color: var(--light);
    background-color: transparent;

    span {
      color: var(--light);
      font-size: 18px;
      font-weight: normal;
    }

    img {
      filter: var(--light-filter);
    }
  }
  &.section-btn {
    border-color: var(--dark);
    background-color: transparent;

    span {
      color: var(--primary);
      font-size: 18px;
      font-weight: normal;
    }

    img {
      filter: var(--light-filter);
    }
  }

  &:hover {
    &::after,
    &::before {
      width: 0px;
    }

    img {
      animation: storm 0.5s linear both;
    }
  }
}
</style>
