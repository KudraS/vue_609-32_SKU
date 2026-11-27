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

const toggleCart = (product) => {
  if (cartStore.isAdded(product.id)) {
    cartStore.removeFromCart(product.id);
  } else {
    cartStore.addToCart(product);
  }
};
</script>

<template>
  <div
    class="flex flex-col justify-between gap-2 rounded-xl bg-slate-100 p-5"
  >
    <div>
      <img
        :src="product.imageUrl"
        :alt="product.title"
        class="mb-4 h-52 w-full object-contain"
      />

      <h3 class="text-xl font-semibold">
        {{ product.title }}
      </h3>
    </div>

    <div class="flex items-center justify-between gap-2">
      <div>
        <p class="text-slate-500">
          Цена
        </p>

        <b class="text-xl">
          {{ product.price.toLocaleString("ru-RU") }} ₽
        </b>
      </div>

      <div class="flex items-center gap-3">
        <button
          class="cursor-pointer rounded-4xl p-3 shadow transition hover:scale-110"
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
            alt="Избранное"
            class="h-5 w-5"
          />
        </button>

        <button
          class="cursor-pointer rounded-4xl p-3 shadow transition hover:scale-110"
          :class="
            cartStore.isAdded(product.id)
              ? 'bg-red-500'
              : 'bg-white'
          "
          @click="toggleCart(product)"
        >
          <img
            :src="
              cartStore.isAdded(product.id)
                ? '/trash-icon.svg'
                : '/cart-icon.svg'
            "
            alt="Корзина"
            class="h-5 w-5"
          />
        </button>
      </div>
    </div>
  </div>
</template>