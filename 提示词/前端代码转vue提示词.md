🌐 个人集成网站 - Vue 3 前端项目提示词
1. 项目概述
使用 Vue 3 + Vite + Pinia + Vue Router 构建一个个人数字花园网站，包含四个核心板块：代码、游戏、视频、小说。采用微博风格的卡片式布局，所有内容通过后端 API 动态获取，支持管理员后台管理。设计需响应式，在移动端和桌面端均有良好体验。

2. 技术栈要求
框架：Vue 3 (Composition API + <script setup>)

构建工具：Vite

路由：Vue Router 4

状态管理：Pinia

HTTP 请求：axios 或原生 fetch（封装统一请求函数）

CSS 预处理器：SCSS 或直接使用 CSS（推荐 SCSS 管理变量）

图标库：Font Awesome 6（或使用 unplugin-icons 按需加载）

代码风格：ESLint + Prettier（可选）

3. 设计风格指南（同前）
颜色：主背景 #f5f8fa，卡片白色，文字深灰 #14171a，次要信息 #657786，强调色 #1da1f2

字体：系统默认无衬线字体

布局：最大宽度 1200px，卡片网格（grid），卡片圆角 12px，间距 1.5rem

导航栏：固定在顶部，包含 Logo 和四个导航链接，当前路由高亮

卡片：白色背景，圆角阴影，悬停效果，包含封面、标题、描述、标签/元信息、操作链接

按钮/筛选栏：圆角标签按钮，激活态强调色背景

4. 项目结构
建议采用以下目录结构：

text
src/
├── assets/               # 静态资源（图片、全局样式）
│   └── styles/
│       ├── variables.scss  # 颜色、字体等变量
│       ├── mixins.scss     # 混入
│       └── global.scss     # 全局样式
├── components/           # 公共组件
│   ├── NavBar.vue        # 顶部导航栏
│   ├── Footer.vue        # 页脚
│   ├── Card.vue          # 通用卡片组件（可接收不同数据渲染）
│   ├── FilterBar.vue     # 筛选栏组件（接收选项列表，emit 事件）
│   └── ...
├── views/                # 页面视图组件
│   ├── HomeView.vue      # 首页
│   ├── CodeView.vue      # 代码板块
│   ├── GamesView.vue     # 游戏板块
│   ├── VideosView.vue    # 视频板块
│   ├── NovelsView.vue    # 小说板块
│   ├── NovelDetailView.vue   # 小说详情页
│   ├── NovelChapterView.vue  # 小说阅读页
│   ├── LoginView.vue     # 登录页
│   └── AdminView.vue     # 后台管理主页面（可包含子路由）
├── router/               # 路由配置
│   └── index.js
├── stores/               # Pinia 状态管理
│   ├── user.js           # 用户状态（token、登录信息）
│   └── ...
├── api/                  # API 请求模块
│   ├── request.js        # axios 封装（拦截器、基础URL）
│   ├── auth.js           # 认证相关接口
│   ├── code.js           # 代码项目接口
│   ├── games.js          # 游戏接口
│   ├── videos.js         # 视频接口
│   └── novels.js         # 小说接口
├── composables/          # 组合式函数（可选）
│   └── useAuth.js        # 认证相关逻辑
├── App.vue               # 根组件
└── main.js               # 入口文件
5. 核心功能与页面组件设计
5.1 路由配置 (router/index.js)
javascript
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/code', name: 'code', component: () => import('../views/CodeView.vue') },
  { path: '/games', name: 'games', component: () => import('../views/GamesView.vue') },
  { path: '/videos', name: 'videos', component: () => import('../views/VideosView.vue') },
  { path: '/novels', name: 'novels', component: () => import('../views/NovelsView.vue') },
  { path: '/novels/:id', name: 'novel-detail', component: () => import('../views/NovelDetailView.vue') },
  { path: '/novels/:novelId/chapters/:chapterId', name: 'novel-chapter', component: () => import('../views/NovelChapterView.vue') },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
  { 
    path: '/admin', 
    name: 'admin', 
    component: () => import('../views/AdminView.vue'),
    meta: { requiresAuth: true }, // 需要登录
    children: [ // 子路由对应不同管理页面
      { path: 'code', component: () => import('../views/admin/CodeManage.vue') },
      { path: 'games', component: () => import('../views/admin/GamesManage.vue') },
      { path: 'videos', component: () => import('../views/admin/VideosManage.vue') },
      { path: 'novels', component: () => import('../views/admin/NovelsManage.vue') },
      { path: '', redirect: 'code' }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫：检查登录状态
router.beforeEach((to, from, next) => {
  const userStore = useUserStore() // 需要引入 store
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router
5.2 状态管理 (Pinia) - stores/user.js
javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || 'null'))

  const isLoggedIn = computed(() => !!token.value)

  function setToken(newToken) {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  function setUserInfo(info) {
    userInfo.value = info
    localStorage.setItem('userInfo', JSON.stringify(info))
  }

  function logout() {
    token.value = ''
    userInfo.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  return { token, userInfo, isLoggedIn, setToken, setUserInfo, logout }
})
5.3 API 封装 (api/request.js)
javascript
import axios from 'axios'
import { useUserStore } from '../stores/user'
import router from '../router'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000
})

// 请求拦截器：添加 token
request.interceptors.request.use(config => {
  const userStore = useUserStore()
  if (userStore.token) {
    config.headers.Authorization = `Bearer ${userStore.token}`
  }
  return config
})

// 响应拦截器：处理错误（如 401 未授权）
request.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      const userStore = useUserStore()
      userStore.logout()
      router.push('/login')
    }
    return Promise.reject(error)
  }
)

export default request
5.4 公共组件示例
NavBar.vue
vue
<template>
  <header class="navbar">
    <div class="container">
      <div class="logo">我的个人空间</div>
      <nav>
        <router-link to="/" :class="{ active: $route.path === '/' }">首页</router-link>
        <router-link to="/code" :class="{ active: $route.path.startsWith('/code') }">代码</router-link>
        <router-link to="/games" :class="{ active: $route.path.startsWith('/games') }">游戏</router-link>
        <router-link to="/videos" :class="{ active: $route.path.startsWith('/videos') }">视频</router-link>
        <router-link to="/novels" :class="{ active: $route.path.startsWith('/novels') }">小说</router-link>
      </nav>
      <div class="user-area">
        <span v-if="!userStore.isLoggedIn" @click="goToLogin">登录</span>
        <img v-else src="avatar-placeholder.png" alt="avatar" class="avatar" @click="goToAdmin" />
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

const goToLogin = () => router.push('/login')
const goToAdmin = () => router.push('/admin')
</script>

<style scoped lang="scss">
// 样式略，按设计指南实现
</style>
Card.vue (通用卡片)
vue
<template>
  <div class="card" @click="handleClick">
    <div v-if="coverImage" class="card-cover">
      <img :src="coverImage" :alt="title">
    </div>
    <div class="card-content">
      <h3>{{ title }}</h3>
      <p class="description">{{ description }}</p>
      <div class="meta" v-if="meta">
        <slot name="meta">{{ meta }}</slot>
      </div>
      <div class="actions" @click.stop>
        <slot name="actions"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  coverImage: String,
  title: String,
  description: String,
  meta: String,
  to: [String, Object] // 点击跳转的路由
})

const router = useRouter()
const handleClick = () => {
  if (to) router.push(to)
}
</script>

<style scoped>
.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  overflow: hidden;
  transition: all 0.2s;
  cursor: pointer;
}
.card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transform: translateY(-2px);
}
.card-cover {
  height: 160px;
  overflow: hidden;
}
.card-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.card-content {
  padding: 1.5rem;
}
.card-content h3 {
  margin: 0 0 0.5rem;
  font-size: 1.125rem;
}
.description {
  color: #657786;
  font-size: 0.875rem;
  line-height: 1.4;
  margin: 0 0 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.meta {
  font-size: 0.75rem;
  color: #657786;
  margin-bottom: 0.5rem;
}
.actions {
  display: flex;
  gap: 1rem;
}
</style>
5.5 主要视图组件示例
HomeView.vue (首页)
vue
<template>
  <main class="home">
    <div class="container">
      <div class="grid">
        <Card
          v-for="section in sections"
          :key="section.path"
          :title="section.title"
          :description="section.description"
          :to="section.path"
        >
          <template #cover>
            <div class="icon-placeholder">
              <i :class="section.icon"></i>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </main>
</template>

<script setup>
import Card from '../components/Card.vue'

const sections = [
  { title: '代码', description: '我的项目与代码片段', path: '/code', icon: 'fas fa-code' },
  { title: '游戏', description: '游戏收藏与评测', path: '/games', icon: 'fas fa-gamepad' },
  { title: '视频', description: 'B站视频收藏', path: '/videos', icon: 'fas fa-video' },
  { title: '小说', description: '原创小说与分享', path: '/novels', icon: 'fas fa-book' }
]
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin: 2rem 0;
}
.icon-placeholder {
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e1e8ed;
  color: #657786;
  font-size: 3rem;
}
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
CodeView.vue (代码板块)
vue
<template>
  <main>
    <div class="container">
      <FilterBar :options="languageOptions" v-model="selectedLanguage" />
      <div class="grid">
        <Card
          v-for="project in projects"
          :key="project.id"
          :cover-image="project.coverImage"
          :title="project.name"
          :description="project.description"
          :meta="project.language"
        >
          <template #actions>
            <a :href="project.githubUrl" target="_blank"><i class="fab fa-github"></i></a>
            <a v-if="project.vercelUrl" :href="project.vercelUrl" target="_blank"><i class="fas fa-external-link-alt"></i></a>
          </template>
        </Card>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { getCodeProjects } from '../api/code'
import Card from '../components/Card.vue'
import FilterBar from '../components/FilterBar.vue'

const languageOptions = ['全部', 'Java', 'Python', 'JavaScript', '其他']
const selectedLanguage = ref('全部')
const projects = ref([])

const fetchProjects = async () => {
  const lang = selectedLanguage.value === '全部' ? '' : selectedLanguage.value
  const data = await getCodeProjects(lang)
  projects.value = data
}

watch(selectedLanguage, fetchProjects)
onMounted(fetchProjects)
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin: 2rem 0;
}
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
VideosView.vue (视频板块)
vue
<template>
  <main>
    <div class="container">
      <div v-if="userStore.isLoggedIn" class="admin-toolbar">
        <button @click="showAddModal = true">+ 添加视频</button>
      </div>
      <div class="grid">
        <Card
          v-for="video in videos"
          :key="video.id"
          :cover-image="video.coverImage"
          :title="video.title"
          :description="video.author"
          :meta="video.duration"
          :to="video.bilibiliUrl"
          external
        />
      </div>
    </div>

    <!-- 添加视频弹窗 -->
    <Modal v-if="showAddModal" @close="showAddModal = false">
      <h3>添加视频</h3>
      <input v-model="newVideoUrl" placeholder="B站视频链接" />
      <button @click="fetchVideoInfo">获取信息</button>
      <div v-if="videoPreview">
        <p>标题：{{ videoPreview.title }}</p>
        <p>作者：{{ videoPreview.author }}</p>
        <img :src="videoPreview.coverImage" width="100" />
        <p>时长：{{ videoPreview.duration }}</p>
        <button @click="saveVideo">保存</button>
      </div>
    </Modal>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getVideos, fetchBilibiliInfo, createVideo } from '../api/videos'
import { useUserStore } from '../stores/user'
import Card from '../components/Card.vue'
import Modal from '../components/Modal.vue'

const userStore = useUserStore()
const videos = ref([])
const showAddModal = ref(false)
const newVideoUrl = ref('')
const videoPreview = ref(null)

const loadVideos = async () => {
  videos.value = await getVideos()
}
onMounted(loadVideos)

const fetchVideoInfo = async () => {
  videoPreview.value = await fetchBilibiliInfo({ url: newVideoUrl.value })
}

const saveVideo = async () => {
  await createVideo(videoPreview.value)
  showAddModal.value = false
  loadVideos()
}
</script>
5.6 后台管理页面
后台管理采用嵌套路由，每个管理页面（如 CodeManage.vue）为一个表格管理界面。示例 CodeManage.vue：

vue
<template>
  <div>
    <button @click="showForm = true">新增项目</button>
    <table>
      <thead>
        <tr><th>ID</th><th>名称</th><th>语言</th><th>操作</th></tr>
      </thead>
      <tbody>
        <tr v-for="item in list" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.language }}</td>
          <td>
            <button @click="edit(item)">编辑</button>
            <button @click="remove(item.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 表单弹窗 -->
    <Modal v-if="showForm" @close="showForm = false">
      <h3>{{ formData.id ? '编辑' : '新增' }}项目</h3>
      <form @submit.prevent="save">
        <input v-model="formData.name" placeholder="项目名称" />
        <textarea v-model="formData.description" placeholder="描述"></textarea>
        <input v-model="formData.githubUrl" placeholder="GitHub链接" />
        <input v-model="formData.vercelUrl" placeholder="Vercel链接" />
        <input v-model="formData.language" placeholder="编程语言" />
        <input v-model="formData.coverImage" placeholder="封面图URL" />
        <button type="submit">保存</button>
      </form>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getCodeProjects, createCodeProject, updateCodeProject, deleteCodeProject } from '../../api/code'
import Modal from '../../components/Modal.vue'

const list = ref([])
const showForm = ref(false)
const formData = ref({})

const load = async () => {
  list.value = await getCodeProjects()
}
onMounted(load)

const edit = (item) => {
  formData.value = { ...item }
  showForm.value = true
}

const save = async () => {
  if (formData.value.id) {
    await updateCodeProject(formData.value.id, formData.value)
  } else {
    await createCodeProject(formData.value)
  }
  showForm.value = false
  load()
}

const remove = async (id) => {
  if (confirm('确定删除？')) {
    await deleteCodeProject(id)
    load()
  }
}
</script>
6. 环境变量与配置
在项目根目录创建 .env 文件：

text
VITE_API_BASE_URL=http://localhost:8080/api
生产环境可替换为实际域名。

7. 样式全局设置
在 src/assets/styles/global.scss 中定义全局样式：

scss
@import './variables';
@import './mixins';

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: $background;
  color: $text-primary;
  line-height: 1.5;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

a {
  color: $primary;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
}

button {
  cursor: pointer;
  border: none;
  background: none;
  font-family: inherit;
}
8. 开发步骤建议
初始化项目：使用 npm create vite@latest 选择 Vue 模板，安装依赖。

安装必要插件：vue-router, pinia, axios, sass。

配置路由和 store。

创建公共组件：NavBar, Footer, Card, FilterBar, Modal。

实现首页，测试路由跳转。

实现代码板块，接入 API，添加筛选功能。

实现游戏、视频、小说板块（视频板块先完成基础列表，后续实现 B 站解析）。

实现登录与认证，结合路由守卫。

实现后台管理页面（使用嵌套路由和表格）。

实现小说详情页和阅读页。

样式调整与响应式。

9. 注意事项
所有 API 请求需统一处理 loading 和错误提示（可封装在 composables 中）。

使用 v-if 控制管理员操作按钮的显示。

B站视频解析接口需要后端支持，前端只需调用即可。

部署时确保环境变量正确配置。