<script setup>
import { onMounted, ref } from "vue";

import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";
import { useFavoritesStore } from "@/stores/favorites";

import LoginModal from "@/components/modals/LoginModal.vue";
import RegisterModal from "@/components/modals/RegisterModal.vue";

const authStore = useAuthStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();

const isMenuOpen = ref(false);

const closeMobileMenu = () => {
  isMenuOpen.value = false;
};

const openLogin = () => {
  closeMobileMenu();
  authStore.activeModal = "login";
};

const openRegister = () => {
  closeMobileMenu();
  authStore.activeModal = "register";
};

const closeModal = () => {
  authStore.activeModal = null;
};

const logout = () => {
  closeMobileMenu();
  authStore.logout();
};

onMounted(() => {
  authStore.checkAuth();
});
</script>

<template>
  <div class="flex min-h-dvh flex-col justify-between">
    <div
      class="mx-auto mb-25 w-full max-w-[1440px] px-4"
    >
      <nav class="border-b border-b-slate-200 py-3">
        <div
          class="flex flex-wrap items-center justify-between gap-4"
        >
          <div class="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Логотип"
            />

            <p class="text-sm">
              Лучшие цены <br />
              в интернет-магазинах
            </p>
          </div>

          <button
            type="button"
            class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-slate-100 transition hover:bg-slate-200 md:hidden"
            aria-label="Открыть меню"
            :aria-expanded="isMenuOpen"
            @click="isMenuOpen = !isMenuOpen"
          >
            <svg
              v-if="!isMenuOpen"
              class="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>

            <svg
              v-else
              class="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                d="M6 6l12 12M18 6 6 18"
              />
            </svg>
          </button>

          <ul
            class="w-full flex-col items-stretch gap-3 border-t border-slate-200 pt-4 md:flex md:w-auto md:flex-row md:items-center md:gap-5 md:border-0 md:pt-0"
            :class="isMenuOpen ? 'flex' : 'hidden'"
          >
            <li>
              <RouterLink
                :to="{ name: 'catalog' }"
                class="flex items-center gap-3"
                @click="closeMobileMenu"
              >
                <span
                  class="rounded-xl bg-slate-100 p-3.5 transition hover:bg-slate-200"
                >
                  <img
                    src="/catalog-icon.svg"
                    alt=""
                  />
                </span>

                Каталог
              </RouterLink>
            </li>

            <li>
              <RouterLink
                :to="{ name: 'cart' }"
                class="flex items-center gap-3"
                @click="closeMobileMenu"
              >
                <span
                  class="relative rounded-xl bg-slate-100 p-3.5 transition hover:bg-slate-200"
                >
                  <img
                    src="/cart-icon.svg"
                    alt=""
                  />

                  <span
                    v-if="cartStore.totalItems > 0"
                    class="absolute -top-2 -right-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white"
                  >
                    {{ cartStore.totalItems }}
                  </span>
                </span>

                Корзина
              </RouterLink>
            </li>

            <li>
              <RouterLink
                :to="{ name: 'favorites' }"
                class="flex items-center gap-3"
                @click="closeMobileMenu"
              >
                <span
                  class="relative rounded-xl bg-slate-100 p-3.5 transition hover:bg-slate-200"
                >
                  <img
                    src="/like-outline.svg"
                    alt=""
                  />

                  <span
                    v-if="favoritesStore.items.length > 0"
                    class="absolute -top-2 -right-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white"
                  >
                    {{ favoritesStore.items.length }}
                  </span>
                </span>

                Избранное
              </RouterLink>
            </li>

            <li v-if="authStore.isAuthenticated">
              <RouterLink
                :to="{ name: 'orders' }"
                class="flex items-center gap-3"
                @click="closeMobileMenu"
              >
                <span
                  class="rounded-xl bg-slate-100 p-3.5 transition hover:bg-slate-200"
                >
                  <img
                    src="/orders-icon.svg"
                    alt=""
                  />
                </span>

                Заказы
              </RouterLink>
            </li>

            <li
              v-if="authStore.isAuthenticated"
              class="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <span class="font-medium">
                {{ authStore.user?.fullName }}
              </span>

              <button
                type="button"
                class="cursor-pointer rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-400"
                @click="logout"
              >
                Выйти
              </button>
            </li>

            <li
              v-else
              class="flex flex-col gap-2 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                class="cursor-pointer rounded-lg border border-red-500 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
                @click="openLogin"
              >
                Войти
              </button>

              <button
                type="button"
                class="cursor-pointer rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-400"
                @click="openRegister"
              >
                Регистрация
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <RouterView />
    </div>

    <footer class="bg-slate-100 p-6">
      <div class="text-center text-slate-500">
        Copyright © 2023 Behoof, Inc. Все права
        защищены
      </div>
    </footer>

    <LoginModal
      :is-open="authStore.activeModal === 'login'"
      @close="closeModal"
      @switch-to-register="openRegister"
    />

    <RegisterModal
      :is-open="
        authStore.activeModal === 'register'
      "
      @close="closeModal"
      @switch-to-login="openLogin"
    />
  </div>
</template>