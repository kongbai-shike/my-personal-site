<script setup>
import { onMounted, ref } from 'vue'
import { createVideo, fetchBilibiliInfo, getVideos } from '../api/videos'
import { getErrorMessage } from '../api/request'
import AppCard from '../components/AppCard.vue'
import BaseModal from '../components/BaseModal.vue'
import { useUserStore } from '../stores/user'

const userStore = useUserStore()
const videos = ref([])
const loading = ref(false)
const error = ref('')
const modalVisible = ref(false)
const bilibiliUrl = ref('')
const preview = ref(null)
const previewError = ref('')
const submitting = ref(false)

async function loadVideos() {
  loading.value = true
  error.value = ''

  try {
    videos.value = await getVideos()
  } catch (err) {
    error.value = getErrorMessage(err, '视频加载失败')
  } finally {
    loading.value = false
  }
}

function openModal() {
  bilibiliUrl.value = ''
  preview.value = null
  previewError.value = ''
  modalVisible.value = true
}

async function fetchPreview() {
  previewError.value = ''
  preview.value = null

  try {
    preview.value = await fetchBilibiliInfo({ url: bilibiliUrl.value })
  } catch (err) {
    previewError.value = getErrorMessage(err, '视频解析失败')
  }
}

async function saveVideo() {
  if (!preview.value) {
    return
  }

  submitting.value = true

  try {
    await createVideo(preview.value)
    modalVisible.value = false
    await loadVideos()
  } catch (err) {
    previewError.value = getErrorMessage(err, '保存视频失败')
  } finally {
    submitting.value = false
  }
}

onMounted(loadVideos)
</script>

<template>
  <main class="page-shell">
    <section class="container section-stack">
      <div class="page-header">
        <div>
          <h1 class="page-title">视频</h1>
          <p class="page-subtitle">保留原来的 B 站收藏逻辑，并在登录后支持通过链接解析快速新增视频。</p>
        </div>
        <button v-if="userStore.isLoggedIn" type="button" class="pill-button" @click="openModal">
          <i class="fa-solid fa-plus"></i>
          添加视频
        </button>
      </div>

      <div v-if="loading" class="panel status-card">正在加载视频...</div>
      <div v-else-if="error" class="panel status-card">{{ error }}</div>
      <div v-else-if="!videos.length" class="panel status-card">暂无视频</div>
      <div v-else class="content-grid">
        <AppCard
          v-for="video in videos"
          :key="video.id"
          :title="video.title"
          :description="video.author || '未知作者'"
          :to="video.bilibiliUrl"
          :meta="video.duration || ''"
          :cover-image="video.coverImage || ''"
          external
          badge="Bilibili"
          icon-class="fa-brands fa-bilibili"
        />
      </div>
    </section>

    <BaseModal v-if="modalVisible" title="添加 B 站视频" @close="modalVisible = false">
      <div class="form-grid">
        <div class="field">
          <label for="bili-url">B 站链接</label>
          <input id="bili-url" v-model="bilibiliUrl" type="text" placeholder="https://www.bilibili.com/video/...">
        </div>

        <div class="actions-row">
          <button type="button" class="pill-button" @click="fetchPreview">获取信息</button>
          <button type="button" class="pill-button secondary" @click="modalVisible = false">取消</button>
        </div>

        <div v-if="previewError" class="panel status-card">{{ previewError }}</div>

        <div v-if="preview" class="preview-box panel">
          <img v-if="preview.coverImage" :src="preview.coverImage" :alt="preview.title">
          <div>
            <h3>{{ preview.title }}</h3>
            <p class="muted">{{ preview.author || '未知作者' }}</p>
            <p class="muted">时长：{{ preview.duration || '未知' }}</p>
          </div>
          <button type="button" class="pill-button" :disabled="submitting" @click="saveVideo">
            {{ submitting ? '保存中...' : '保存到列表' }}
          </button>
        </div>
      </div>
    </BaseModal>
  </main>
</template>

<style scoped>
.preview-box {
  display: grid;
  gap: 16px;
  padding: 18px;
}

.preview-box img {
  width: 100%;
  border-radius: 14px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
</style>