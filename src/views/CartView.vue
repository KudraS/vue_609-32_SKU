<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";

import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";
import { useOrdersStore } from "@/stores/orders";

import CartProduct from "@/components/cards/CartProduct.vue";
import RadioCard from "@/components/form/RadioCard.vue";
import VInput from "@/components/form/VInput.vue";

const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();
const ordersStore = useOrdersStore();

const deliveryMethod = ref("pickup");

const address = reactive({
  city: "",
  street: "",
  apartment: "",
  comment: "",
});

const validationError = ref("");
const isSubmitting = ref(false);

const validateForm = () => {
  validationError.value = "";

  if (deliveryMethod.value === "courier") {
    if (
      !address.city.trim() ||
      !address.street.trim()
    ) {
      validationError.value =
        "Пожалуйста, укажите город и улицу для доставки курьером";

      return false;
    }
  }

  return true;
};

const processOrderCreation = async () => {
  if (!validateForm()) return;

  isSubmitting.value = true;

  try {
    const deliveryDetails = {
      delivery: {
        method: deliveryMethod.value,

        methodLabel:
          deliveryMethod.value === "pickup"
            ? "Самовывоз из магазина"
            : "Доставка курьером",

        fullAddress:
          deliveryMethod.value === "courier"
            ? `${address.city}, ${address.street}${
                address.apartment
                  ? ", кв. " + address.apartment
                  : ""
              }${
                address.comment
                  ? " (" + address.comment + ")"
                  : ""
              }`
            : "Пункт самовывоза",
      },
    };

    await ordersStore.createOrder(deliveryDetails);

    router.push({
      name: "orders",
    });
  } catch (error) {
    validationError.value = error.message;
  } finally {
    isSubmitting.value = false;
  }
};

const handleOrderClick = () => {
  if (!validateForm()) return;

  if (authStore.isAuthenticated) {
    processOrderCreation();
  } else {
    authStore.activeModal = "register";
  }
};
</script>

<template>
  <main class="pt-10">
    <h1 class="mb-5 text-[40px] font-bold">
      Корзина
    </h1>

    <div
      v-if="cartStore.items.length === 0"
      class="flex flex-col gap-5"
    >
      <p>Корзина пуста 🛒</p>

      <RouterLink
        :to="{ name: 'catalog' }"
        class="underline"
      >
        Перейти к покупкам
      </RouterLink>
    </div>

    <div
      v-else
      class="flex flex-col items-start gap-5 lg:flex-row"
    >
      <div
        class="flex w-full flex-2 flex-col gap-5"
      >
        <CartProduct
          v-for="item in cartStore.items"
          :key="item.id"
          :product="item"
        />
      </div>

      <div
        class="flex w-full flex-1 flex-col gap-3 rounded-4xl bg-slate-100 p-5"
      >
        <h2
          class="text-lg font-bold text-slate-800"
        >
          Способ получения
        </h2>

        <div
          class="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <RadioCard
            v-model="deliveryMethod"
            label-text="Самовывоз из магазина"
            description="Бесплатно, сегодня"
            value="pickup"
          />

          <RadioCard
            v-model="deliveryMethod"
            label-text="Доставка курьером"
            description="По указанному адресу"
            value="courier"
          />
        </div>

        <div
          v-if="deliveryMethod === 'courier'"
          class="space-y-4 border-t border-slate-200 pt-4"
        >
          <div
            class="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <VInput
              v-model="address.city"
              label-text="Город *"
              type="text"
              placeholder="Например, Сургут"
            />

            <VInput
              v-model="address.street"
              label-text="Улица и дом *"
              type="text"
              placeholder="ул. Ленина, д. 10"
            />
          </div>

          <div
            class="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <VInput
              v-model="address.apartment"
              label-text="Квартира / Офис"
              type="text"
              placeholder="кв. 42"
            />

            <VInput
              v-model="address.comment"
              label-text="Комментарий курьеру"
              type="text"
              placeholder="Код домофона, подъезд"
            />
          </div>
        </div>

        <p
          v-if="validationError"
          class="mb-2 text-xs text-red-600"
        >
          {{ validationError }}
        </p>

        <button
          type="button"
          :disabled="isSubmitting"
          class="cursor-pointer rounded-2xl bg-red-500 p-4 font-medium text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:bg-red-200"
          @click="handleOrderClick"
        >
          {{
            isSubmitting
              ? "Оформление..."
              : "Оформить заказ"
          }}
        </button>

        <div
          class="flex items-end justify-between"
        >
          <div>
            <h4 class="font-bold">
              Итого:
            </h4>

            <p>
              Товаров ({{ cartStore.totalItems }})
            </p>
          </div>

          <b class="text-xl">
            {{
              cartStore.totalPrice.toLocaleString(
                "ru-RU",
              )
            }}
            ₽
          </b>
        </div>
      </div>
    </div>
  </main>
</template>