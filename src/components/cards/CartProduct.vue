<script setup>
import { useFavoritesStore } from "@/stores/favorites";
import { useCartStore } from "@/stores/cart";

const favoritesStore = useFavoritesStore();
const cartStore = useCartStore();

defineProps({
  product: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <div
    class="flex flex-col gap-4 rounded-3xl bg-slate-100 p-4 md:flex-row md:items-start md:justify-between md:gap-8 md:p-5"
  >
    <div class="flex min-w-0 flex-1 gap-3 md:gap-4">
      <div
        class="h-24 w-24 shrink-0 overflow-hidden md:h-30 md:w-30"
      >
        <img
          :src="product.imageUrl"
          :alt="product.title"
          class="h-full w-full object-contain"
        />
      </div>

      <div class="min-w-0 pt-1 md:pt-2">
        <h3
          class="mb-3 text-base font-semibold break-words sm:text-lg md:text-xl"
        >
          {{ product.title }}
        </h3>

        <div class="flex items-center gap-3">
          <button
            type="button"
            class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full shadow transition hover:scale-105"
            :class="
              favoritesStore.isFavorite(product.id)
                ? 'bg-red-500'
                : 'bg-white'
            "
            @click="
              favoritesStore.toggleFavorite(product)
            "
          >
            <img
              src="/like-outline.svg"
              alt="Добавить в избранное"
              class="h-5 w-5"
            />
          </button>

          <button
            type="button"
            class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-slate-700 shadow transition hover:scale-105"
            aria-label="Удалить из корзины"
            @click="
              cartStore.removeFromCart(product.id)
            "
          >
            <svg
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div
      class="flex w-full items-center justify-between gap-3 border-t border-slate-200 pt-4 md:w-auto md:flex-col md:items-end md:border-0 md:pt-2"
    >
      <b class="whitespace-nowrap text-lg md:text-xl">
        {{ product.price.toLocaleString("ru-RU") }} ₽
      </b>

      <div
        class="flex items-center rounded-full bg-white p-1"
      >
        <button
          type="button"
          class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full font-bold transition hover:bg-slate-200"
          @click="
            cartStore.updateQuantity(product.id, -1)
          "
        >
          −
        </button>

        <span class="w-10 text-center">
          {{ product.quantity }}
        </span>

        <button
          type="button"
          class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full font-bold transition hover:bg-slate-200"
          @click="
            cartStore.updateQuantity(product.id, 1)
          "
        >
          +
        </button>
      </div>
    </div>
  </div>
</template>