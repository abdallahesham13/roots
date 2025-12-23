<template>
  <ul class="pagination flex items-center justify-center">
    <!-- Previous Button -->
    <li v-if="hasPrevious()">
      <button
        class="pagination-item"
        @click.prevent="changePage(pagination.current_page - 1)"
      >
        <span class="arrow_previous"></span>
      </button>
    </li>

    <li v-else>
      <button class="pagination-item disabled">
        <span class="arrow_previous"></span>
      </button>
    </li>

    <!-- First Page Button -->
    <li v-if="hasFirst()">
      <button class="pagination-item" @click.prevent="changePage(1)">1</button>
    </li>

    <!-- Ellipsis -->
    <li v-if="hasFirst()">. . .</li>

    <!-- Page Number Buttons -->
    <li v-for="page in pages" :key="page">
      <button
        class="pagination-item"
        :class="{ '!bg-primary !text-white': isActivePage(page) }"
        @click.prevent="changePage(page)"
      >
        {{ page }}
      </button>
    </li>

    <!-- Ellipsis -->
    <li v-if="hasLast()">. . .</li>

    <!-- Last Page Button -->
    <li v-if="hasLast()">
      <button class="pagination-item" @click.prevent="changePage(totalPages)">
        {{ totalPages }}
      </button>
    </li>

    <!-- Next Button -->
    <li v-if="hasNext()">
      <button
        class="pagination-item"
        @click.prevent="changePage(pagination.current_page + 1)"
      >
        <span class="arrow_next"></span>
      </button>
    </li>
    <li v-else>
      <button class="pagination-item disabled">
        <span class="arrow_next"></span>
      </button>
    </li>
  </ul>
</template>

<script>
export default {
  name: "Pagination",
  props: {
    pagination: {
      type: Object,
      default: () => ({
        current_page: 1,
        per_page: 0,
        total: 0,
      }),
    },
    pageRange: {
      type: Number,
      default: 2,
    },
  },
  computed: {
    totalPages() {
      return Math.ceil(this.pagination.total / this.pagination.per_page);
    },
    pages() {
      const start = Math.max(1, this.pagination.current_page - this.pageRange);
      const end = Math.min(
        this.totalPages,
        this.pagination.current_page + this.pageRange
      );
      return Array.from({ length: end - start + 1 }, (_, i) => start + i);
    },
  },
  methods: {
    hasFirst() {
      return this.pagination.current_page > this.pageRange + 1;
    },
    hasLast() {
      return this.pagination.current_page + this.pageRange < this.totalPages;
    },
    hasPrevious() {
      return this.pagination.current_page > 1;
    },
    hasNext() {
      return this.pagination.current_page < this.totalPages;
    },
    isActivePage(page) {
      return page === this.pagination.current_page;
    },
    changePage(page) {
      if (page !== this.pagination.current_page) {
        this.$emit("page-changed", page);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
  },
};
</script>

<style scoped lang="scss">
.pagination {
  display: flex;
  list-style: none;
  gap: 0.5rem;
  padding: 1rem;
  justify-content: center;
  background-color: var(--light);
}

.pagination-item {
  width: 40px;
  height: 40px;
  border: 1px solid var(--primary);
  border-radius: 50%;
  cursor: pointer;
  user-select: none;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1rem;
  font-weight: bold;
  position: relative;
  transition: background-color 0.3s, border-color 0.3s, opacity 0.3s ease;

  .arrow_previous,
  .arrow_next {
    filter: var(--primary-filter) !important;
    background: url("/img/slide_arrow.svg") center center / 40% 40% no-repeat !important;
    width: 100%;
    height: 100%;
    transition: filter 0.3s ease;
  }

  .arrow_previous {
    transform: rotate(180deg);
  }

  &.disabled {
    background-color: #f0f0f0;
    border-color: #ccc;
    color: #ccc;
    pointer-events: none;
    opacity: 0.6;

    .arrow_previous,
    .arrow_next {
      filter: grayscale(100%) opacity(0.5); /* Change arrow color to indicate disabled state */
    }

    &:hover {
      background-color: #f0f0f0; /* Prevent hover effect on disabled button */
    }
  }

  &:hover:not(.disabled) {
    background-color: #e9ecef; /* Hover effect on enabled button */
    border-color: #ddd;
  }
}

.pagination-item.active {
  background-color: var(--primary);
  color: white;
}
</style>
