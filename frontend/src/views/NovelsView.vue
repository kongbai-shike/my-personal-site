<script setup>
import { onMounted, ref } from 'vue'
import { getNovels } from '../api/novels'
import { getErrorMessage } from '../api/request'
import AppCard from '../components/AppCard.vue'

const novels = ref([])
const loading = ref(false)
const error = ref('')

async function fetchNovels() {
  loading.value = true
  error.value = ''

  try {
    novels.value = await getNovels()
  } catch (err) {
    error.value = getErrorMessage(err, '小说加载失败')
  } finally {
    loading.value = false
  }
}

function buildDescription(novel) {
  if (!novel.description) {
    return '暂无简介'
  }

  return novel.description.length > 120 ? `${novel.description.slice(0, 120)}...` : novel.description
}

onMounted(fetchNovels)
</script>

<template>
  <main class="page-shell">
    <section class="container section-stack">
      <div class="page-header">
        <div>
          <h1 class="page-title">小说</h1>
          <p class="page-subtitle">列表页支持跳转详情，也保留下载链接入口，便于继续扩展章节阅读。</p>
        </div>
      </div>

      <div v-if="loading" class="panel status-card">正在加载小说...</div>
      <div v-else-if="error" class="panel status-card">{{ error }}</div>
      <div v-else-if="!novels.length" class="panel status-card">暂无小说</div>
      <div v-else class="content-grid">
        <AppCard
          v-for="novel in novels"
          :key="novel.id"
          :title="novel.title"
          :description="buildDescription(novel)"
          :to="`/novels/${novel.id}`"
          :badge="novel.author || '未署名'"
          icon-class="fa-solid fa-book"
        >
          <template #actions>
            <RouterLink class="link-button" :to="`/novels/${novel.id}`">阅读详情</RouterLink>
            <a v-if="novel.downloadUrl" class="link-button" :href="novel.downloadUrl" target="_blank" rel="noreferrer">下载</a>
          </template>
        </AppCard>
      </div>
    </section>
  </main>
</template>