<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { getNovelDetail } from '../api/novels'
import { getErrorMessage } from '../api/request'

const props = defineProps({
  id: {
    type: [String, Number],
    required: true
  }
})

const novel = ref(null)
const loading = ref(false)
const error = ref('')

const firstChapterLink = computed(() => {
  const chapter = novel.value?.chapters?.[0]

  if (!chapter) {
    return ''
  }

  const chapterId = chapter.id || chapter.chapterId || chapter.number
  return `/novels/${props.id}/chapters/${chapterId}`
})

async function fetchDetail() {
  loading.value = true
  error.value = ''

  try {
    novel.value = await getNovelDetail(props.id)
  } catch (err) {
    error.value = getErrorMessage(err, '小说详情加载失败')
  } finally {
    loading.value = false
  }
}

onMounted(fetchDetail)
watch(() => props.id, fetchDetail)
</script>

<template>
  <main class="page-shell">
    <section class="container section-stack">
      <div v-if="loading" class="panel status-card">正在加载详情...</div>
      <div v-else-if="error" class="panel status-card">{{ error }}</div>
      <article v-else-if="novel" class="novel-detail panel">
        <div class="detail-head">
          <div>
            <span class="detail-kicker">Novel Detail</span>
            <h1>{{ novel.title }}</h1>
            <p class="muted">作者：{{ novel.author || '未知作者' }}</p>
          </div>

          <div class="actions-row">
            <RouterLink class="pill-button secondary" to="/novels">返回列表</RouterLink>
            <a v-if="novel.downloadUrl" class="pill-button" :href="novel.downloadUrl" target="_blank" rel="noreferrer">下载小说</a>
            <RouterLink v-if="firstChapterLink" class="pill-button" :to="firstChapterLink">开始阅读</RouterLink>
          </div>
        </div>

        <div class="detail-copy">
          <h2>简介</h2>
          <p>{{ novel.description || '暂无简介' }}</p>
        </div>

        <div class="detail-copy">
          <h2>章节</h2>
          <div v-if="novel.chapters?.length" class="chapter-list">
            <RouterLink
              v-for="chapter in novel.chapters"
              :key="chapter.id || chapter.chapterId || chapter.number"
              class="chapter-link"
              :to="`/novels/${id}/chapters/${chapter.id || chapter.chapterId || chapter.number}`"
            >
              {{ chapter.title || `第 ${chapter.number || chapter.id} 章` }}
            </RouterLink>
          </div>
          <p v-else class="muted">后端章节接口已预留，当前可以继续通过该结构扩展在线阅读页。</p>
        </div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.novel-detail {
  padding: clamp(24px, 4vw, 40px);
}

.detail-head {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
}

.detail-kicker {
  display: inline-block;
  margin-bottom: 12px;
  color: #0f7dc2;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.detail-head h1 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.2rem);
}

.detail-copy {
  margin-top: 30px;
}

.detail-copy p {
  color: #51606e;
  line-height: 1.8;
  white-space: pre-wrap;
}

.chapter-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.chapter-link {
  border-radius: 999px;
  padding: 10px 16px;
  background: #eff6fb;
  color: #0f7dc2;
}

@media (max-width: 800px) {
  .detail-head {
    flex-direction: column;
  }
}
</style>