<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppFooter from './components/AppFooter.vue'
import AppNav from './components/AppNav.vue'

const route = useRoute()
const showChrome = computed(() => route.meta.layout !== 'admin')
</script>

<template>
  <div class="app-shell">
    <AppNav v-if="showChrome" />
    <RouterView v-slot="{ Component }">
      <Transition name="page-fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
    <AppFooter v-if="showChrome" />
  </div>
</template>