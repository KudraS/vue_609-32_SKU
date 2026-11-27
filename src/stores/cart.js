import { computed, ref } from "vue";
import { defineStore } from "pinia";

import { cartApi } from "@/api/cart";
import { useAuthStore } from "./auth";

export const useCartStore = defineStore(
  "cart",
  () => {
    const items = ref([]);
    const serverId = ref(null);
    let isSyncing = false;

    const totalItems = computed(() =>
      items.value.reduce(
        (sum, item) => sum + item.quantity,
        0,
      ),
    );

    const totalPrice = computed(() =>
      items.value.reduce(
        (sum, item) =>
          sum + item.price * item.quantity,
        0,
      ),
    );

    const isAdded = (id) =>
      items.value.some((item) => item.id === id);

    const saveToServer = async () => {
      const authStore = useAuthStore();

      if (!authStore.isAuthenticated) return;

      if (serverId.value) {
        await cartApi.update(
          serverId.value,
          items.value,
        );
      } else {
        const created = await cartApi.create(
          authStore.user.id,
          items.value,
        );

        serverId.value = created.id;
      }
    };

    const addToCart = async (product) => {
      const existing = items.value.find(
        (item) => item.id === product.id,
      );

      if (existing) {
        existing.quantity++;
      } else {
        items.value.push({
          ...product,
          quantity: 1,
        });
      }

      await saveToServer();
    };

    const updateQuantity = async (id, delta) => {
      const item = items.value.find(
        (item) => item.id === id,
      );

      if (!item) return;

      item.quantity += delta;

      if (item.quantity <= 0) {
        items.value = items.value.filter(
          (item) => item.id !== id,
        );
      }

      await saveToServer();
    };

    const removeFromCart = async (id) => {
      items.value = items.value.filter(
        (item) => item.id !== id,
      );

      await saveToServer();
    };

    const syncWithServer = async () => {
      const authStore = useAuthStore();

      if (
        !authStore.isAuthenticated ||
        isSyncing
      ) {
        return;
      }

      isSyncing = true;

      try {
        const serverCart =
          await cartApi.getByUser(
            authStore.user.id,
          );

        if (serverCart) {
          serverId.value = serverCart.id;

          const merged = [
            ...(serverCart.items || []),
          ];

          for (const localItem of items.value) {
            if (
              !merged.some(
                (serverItem) =>
                  serverItem.id === localItem.id,
              )
            ) {
              merged.push(localItem);
            }
          }

          items.value = merged;

          await cartApi.update(
            serverId.value,
            items.value,
          );
        } else {
          const created = await cartApi.create(
            authStore.user.id,
            items.value,
          );

          serverId.value = created.id;
        }
      } finally {
        isSyncing = false;
      }
    };

    const clearCart = async (
      syncServer = false,
    ) => {
      items.value = [];

      if (syncServer) {
        await saveToServer();
      } else {
        serverId.value = null;
      }
    };

    return {
      items,
      totalItems,
      totalPrice,
      isAdded,
      addToCart,
      updateQuantity,
      removeFromCart,
      syncWithServer,
      clearCart,
    };
  },
  {
    persist: {
      paths: ["items"],
    },
  },
);