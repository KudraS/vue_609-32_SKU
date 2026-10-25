<script setup>
import { useFavoritesStore } from "../stores/favorites";
import { useCartStore } from "../stores/cart";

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
    class="p-5 bg-slate-100 rounded-4xl flex items-start justify-between gap-10"
  >
    <div class="flex gap-4 flex-1">
      <div class="w-30 h-30 overflow-hidden">
        <img
          :src="product.imageUrl"
          :alt="product.title"
          class="w-full h-full object-contain"
        />
      </div>

      <div class="pt-2">
        <h3 class="text-xl font-semibold mb-3">
          {{ product.title }}
        </h3>

        <div class="flex gap-3 items-center">
          <button
            class="rounded-4xl bg-white shadow p-3 cursor-pointer hover:scale-110 transition"
            @click="favoritesStore.toggleFavorite(product)"
          >
            <img
              src="/like-outline.svg"
              alt="Добавить в избранное"
              class="w-5 h-5"
            />
          </button>

          <button
            class="rounded-4xl bg-white shadow p-3 cursor-pointer hover:scale-110 transition"
            @click="cartStore.removeFromCart(product.id)"
          >
            <img
              src="/trash-icon.svg"
              alt="Удалить из корзины"
              class="w-5 h-5"
            />
          </button>
        </div>
      </div>
    </div>

    <div class="pt-2">
      <b class="text-xl">
        {{ product.price.toLocaleString("ru-RU") }} ₽
      </b>
    </div>

    <div class="rounded-4xl bg-white p-1 flex items-center">
      <button
        class="cursor-pointer w-10 h-10 font-bold flex items-center justify-center rounded-4xl hover:bg-slate-200 transition"
        @click="cartStore.updateQuantity(product.id, -1)"
      >
        −
      </button>

      <span class="w-12 text-center">
        {{ product.quantity }}
      </span>

      <button
        class="cursor-pointer w-10 h-10 font-bold flex items-center justify-center rounded-4xl hover:bg-slate-200 transition"
        @click="cartStore.updateQuantity(product.id, 1)"
      >
        +
      </button>
    </div>
  </div>
</template>