<script setup>
import { onMounted, ref } from 'vue'
import { getGames } from '../api/games'
import { getErrorMessage } from '../api/request'
import AppCard from '../components/AppCard.vue'

const games = ref([])
const loading = ref(false)
const error = ref('')

async function fetchGames() {
  loading.value = true
  error.value = ''

  try {
    games.value = await getGames()
  } catch (err) {
    error.value = getErrorMessage(err, '游戏加载失败')
  } finally {
    loading.value = false
  }
}

onMounted(fetchGames)
</script>

<template>
  <main class="page-shell">
    <section class="container section-stack">
      <div class="page-header">
        <div>
          <h1 class="page-title">游戏</h1>
          <p class="page-subtitle">展示自制小游戏或试玩作品，点击卡片后直接跳转到外部链接。</p>
        </div>
      </div>

      <div v-if="loading" class="panel status-card">正在加载游戏...</div>
      <div v-else-if="error" class="panel status-card">{{ error }}</div>
      <div v-else-if="!games.length" class="panel status-card">暂无游戏</div>
      <div v-else class="content-grid">
        <AppCard
          v-for="game in games"
          :key="game.id"
          :title="game.name"
          :description="game.description"
          :to="game.gameUrl"
          external
          badge="Play"
          icon-class="fa-solid fa-gamepad"
        />
      </div>
    </section>
  </main>
</template>