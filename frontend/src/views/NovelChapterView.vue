<script setup>
import { onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { getNovelChapter } from '../api/novels'
import { getErrorMessage } from '../api/request'

const props = defineProps({
  novelId: {
    type: [String, Number],
    required: true
  },
  chapterId: {
    type: [String, Number],
    required: true
  }
})

const chapter = ref(null)
const loading = ref(false)
const error = ref('')

async function fetchChapter() {
  loading.value = true
  error.value = ''

  try {
    chapter.value = await getNovelChapter(props.novelId, props.chapterId)
  } catch (err) {
    error.value = getErrorMessage(err, '章节加载失败，当前接口可能尚未开放')
  } finally {
    loading.value = false
  }
}

onMounted(fetchChapter)
watch(() => [props.novelId, props.chapterId], fetchChapter)
</script>

<template>
  <main class="page-shell">
    <section class="container section-stack">
      <div class="actions-row">
        <RouterLink class="pill-button secondary" :to="`/novels/${novelId}`">返回小说详情</RouterLink>
      </div>

      <div v-if="loading" class="panel status-card">正在加载章节...</div>
      <div v-else-if="error" class="panel status-card">{{ error }}</div>
      <article v-else-if="chapter" class="chapter-reader panel">
        <h1>{{ chapter.title || `章节 ${chapterId}` }}</h1>
        <p class="muted">小说 ID：{{ novelId }}</p>
        <div class="chapter-content">{{ chapter.content || chapter.text || '章节内容为空。' }}</div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.chapter-reader {
  padding: clamp(24px, 4vw, 40px);
}

.chapter-reader h1 {
  margin: 0;
}

.chapter-content {
  margin-top: 22px;
  color: #37424d;
  line-height: 1.95;
  white-space: pre-wrap;
}
</style>