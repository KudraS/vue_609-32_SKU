<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "Поиск товаров",
  },
});

const emit = defineEmits(["update:modelValue"]);

const inputQuery = ref(props.modelValue);

let debounceTimeout = null;

watch(inputQuery, (newValue) => {
  clearTimeout(debounceTimeout);

  if (!newValue.trim()) {
    emit("update:modelValue", "");
    return;
  }

  debounceTimeout = setTimeout(() => {
    emit("update:modelValue", newValue);
  }, 300);
});

watch(
  () => props.modelValue,
  (newValue) => {
    inputQuery.value = newValue;
  },
);

const clearSearch = () => {
  clearTimeout(debounceTimeout);
  inputQuery.value = "";
  emit("update:modelValue", "");
};
</script>

<template>
  <div
    class="flex items-center border px-3 gap-2 bg-white border-gray-500/30 h-[52px] rounded-md"
  >
    <img
      src="/search-icon.svg"
      alt="Поиск"
    />

    <input
      v-model="inputQuery"
      type="text"
      :placeholder="placeholder"
      class="w-full h-full outline-none text-gray-500 placeholder-gray-500 text-sm"
    />

    <button
      v-if="inputQuery"
      class="cursor-pointer text-xl"
      @click="clearSearch"
    >
      ×
    </button>
  </div>
</template>