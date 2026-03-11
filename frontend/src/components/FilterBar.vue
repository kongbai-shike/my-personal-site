<script setup>
defineProps({
  options: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="filter-bar panel">
    <button
      v-for="option in options"
      :key="option"
      type="button"
      class="filter-chip"
      :class="{ active: option === modelValue }"
      @click="emit('update:modelValue', option)"
    >
      {{ option }}
    </button>
  </div>
</template>

<style scoped lang="scss">
@use '../assets/styles/variables' as *;

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 14px;
}

.filter-chip {
  border: none;
  border-radius: 999px;
  padding: 10px 16px;
  background: #edf3f8;
  color: $text-muted;
  transition: all 0.2s ease;
}

.filter-chip.active {
  background: linear-gradient(135deg, $primary 0%, $primary-deep 100%);
  color: #fff;
}
</style>