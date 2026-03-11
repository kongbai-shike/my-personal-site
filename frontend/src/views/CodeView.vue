<script setup>
import { onMounted, ref, watch } from 'vue'
import { getCodeProjects } from '../api/code'
import { getErrorMessage } from '../api/request'
import AppCard from '../components/AppCard.vue'
import FilterBar from '../components/FilterBar.vue'

const languageOptions = ['全部', 'Java', 'Python', 'JavaScript', 'TypeScript']
const selectedLanguage = ref('全部')
const projects = ref([])
const loading = ref(false)
const error = ref('')

async function fetchProjects() {
  loading.value = true
  error.value = ''

  try {
    const language = selectedLanguage.value === '全部' ? '' : selectedLanguage.value
    projects.value = await getCodeProjects(language)
  } catch (err) {
    error.value = getErrorMessage(err, '项目加载失败')
  } finally {
    loading.value = false
  }
}

watch(selectedLanguage, fetchProjects)
onMounted(fetchProjects)
</script>

<template>
  <main class="page-shell">
    <section class="container section-stack">
      <div class="page-header">
        <div>
          <h1 class="page-title">代码项目</h1>
          <p class="page-subtitle">按语言筛选项目列表，保留原站点的 GitHub 与部署链接展示方式。</p>
        </div>
      </div>

      <FilterBar v-model="selectedLanguage" :options="languageOptions" />

      <div v-if="loading" class="panel status-card">正在加载项目...</div>
      <div v-else-if="error" class="panel status-card">{{ error }}</div>
      <div v-else-if="!projects.length" class="panel status-card">暂无项目</div>
      <div v-else class="content-grid">
        <AppCard
          v-for="project in projects"
          :key="project.id"
          :title="project.name"
          :description="project.description"
          :badge="project.language || '未分类'"
          :cover-image="project.coverImage || ''"
        >
          <template #actions>
            <a v-if="project.githubUrl" class="link-button" :href="project.githubUrl" target="_blank" rel="noreferrer">GitHub</a>
            <a v-if="project.vercelUrl" class="link-button" :href="project.vercelUrl" target="_blank" rel="noreferrer">在线预览</a>
          </template>
        </AppCard>
      </div>
    </section>
  </main>
</template>