<script setup>
import {
  computed,
  onMounted,
  ref,
  watch,
} from "vue";

import VProduct from "@/components/cards/VProduct.vue";
import SearchInput from "@/components/form/SearchInput.vue";
import SortSelect from "@/components/form/SortSelect.vue";
import ProductSkeletonLoader from "@/components/skeletons/ProductSkeletonLoader.vue";

import { itemsApi } from "@/api/items";

const showSkeletonLoader = ref(true);
const items = ref([]);
const searchQuery = ref("");

const sortOptions = [
  {
    value: "default",
    label: "По умолчанию",
  },
  {
    value: "price-asc",
    label: "Сначала дешевые",
  },
  {
    value: "price-desc",
    label: "Сначала дорогие",
  },
  {
    value: "name-asc",
    label: "Название (А-Я)",
  },
  {
    value: "name-desc",
    label: "Название (Я-А)",
  },
];

const sortBy = ref(
  localStorage.getItem("shop_sort_by") || "default",
);

watch(sortBy, (newValue) => {
  localStorage.setItem("shop_sort_by", newValue);
});

const fetchItems = async () => {
  try {
    items.value = await itemsApi.getAll();
  } catch (error) {
    console.error(
      "Ошибка загрузки товаров:",
      error.message,
    );
  } finally {
    showSkeletonLoader.value = false;
  }
};

const filteredProducts = computed(() => {
  let result = [...items.value];

  if (searchQuery.value.trim() !== "") {
    const query = searchQuery.value.toLowerCase();

    result = result.filter((product) =>
      product.title.toLowerCase().includes(query),
    );
  }

  if (sortBy.value === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy.value === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortBy.value === "name-asc") {
    result.sort((a, b) =>
      a.title.localeCompare(b.title, ["ru", "en"], {
        sensitivity: "base",
      }),
    );
  } else if (sortBy.value === "name-desc") {
    result.sort((a, b) =>
      b.title.localeCompare(a.title, ["ru", "en"], {
        sensitivity: "base",
      }),
    );
  }

  return result;
});

onMounted(fetchItems);
</script>

<template>
  <main class="pt-10">
    <div
      class="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center"
    >
      <h1 class="text-[40px] font-bold">
        Каталог
      </h1>

      <div
        class="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
      >
        <SearchInput
          v-model="searchQuery"
          placeholder="Поиск по названию..."
        />

        <SortSelect
          v-model="sortBy"
          :options="sortOptions"
        />
      </div>
    </div>

    <div
      class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      <template v-if="showSkeletonLoader">
        <ProductSkeletonLoader
          v-for="value in 10"
          :key="value"
        />
      </template>

      <template v-else>
        <VProduct
          v-for="item in filteredProducts"
          :key="item.id"
          :product="item"
        />

        <p v-if="filteredProducts.length === 0">
          Товары не найдены
        </p>
      </template>
    </div>
  </main>
</template>