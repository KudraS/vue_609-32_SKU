<script setup>
import { onMounted } from "vue";

import { useOrdersStore } from "@/stores/orders";
import OrderCard from "@/components/cards/OrderCard.vue";
import OrderCardSkeletonLoader from "@/components/skeletons/OrderCardSkeletonLoader.vue";

const ordersStore = useOrdersStore();

onMounted(() => {
  ordersStore.fetchOrders();
});
</script>

<template>
  <main class="pt-10">
    <h1 class="mb-5 text-[40px] font-bold">
      Заказы
    </h1>

    <div
      v-if="ordersStore.isLoading"
      class="space-y-6"
    >
      <OrderCardSkeletonLoader
        v-for="value in 3"
        :key="value"
      />
    </div>

    <div
      v-else-if="ordersStore.orders.length === 0"
      class="flex flex-col gap-5"
    >
      <p>У вас пока нет оформленных заказов</p>

      <RouterLink
        :to="{ name: 'catalog' }"
        class="underline"
      >
        Перейти в каталог
      </RouterLink>
    </div>

    <div
      v-else
      class="space-y-6"
    >
      <OrderCard
        v-for="order in ordersStore.orders"
        :key="order.id"
        :order="order"
      />
    </div>
  </main>
</template>