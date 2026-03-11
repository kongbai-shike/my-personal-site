<script setup>
defineProps({
  title: {
    type: String,
    default: ''
  },
  width: {
    type: String,
    default: '560px'
  }
})

const emit = defineEmits(['close'])
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <div class="modal-card panel" :style="{ maxWidth: width }">
      <div class="modal-head">
        <h3>{{ title }}</h3>
        <button type="button" class="modal-close" @click="emit('close')">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="modal-body">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '../assets/styles/variables' as *;

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(12, 22, 34, 0.42);
}

.modal-card {
  width: min(100%, v-bind(width));
  padding: 22px;
}

.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.modal-head h3 {
  margin: 0;
}

.modal-close {
  width: 38px;
  height: 38px;
  border: none;
  border-radius: 50%;
  background: #eef3f7;
}
</style>