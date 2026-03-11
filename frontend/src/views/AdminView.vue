<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const navItems = [
  { label: '代码项目', to: '/admin/code' },
  { label: '游戏', to: '/admin/games' },
  { label: '视频', to: '/admin/videos' },
  { label: '小说', to: '/admin/novels' }
]

const userLabel = computed(() => userStore.userInfo?.username || '已登录管理员')

function isActive(path) {
  return route.path === path
}

function logout() {
  userStore.logout()
  router.push('/login')
}
</script>

<template>
  <main class="admin-page">
    <div class="container admin-layout">
      <aside class="admin-sidebar panel">
        <RouterLink class="admin-brand" to="/">
          <span>DG</span>
          <div>
            <strong>后台管理</strong>
            <p>{{ userLabel }}</p>
          </div>
        </RouterLink>

        <nav class="admin-nav">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="admin-link"
            :class="{ active: isActive(item.to) }"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <button type="button" class="pill-button secondary" @click="logout">退出登录</button>
      </aside>

      <section class="admin-main">
        <RouterView />
      </section>
    </div>
  </main>
</template>

<style scoped lang="scss">
@use '../assets/styles/variables' as *;

.admin-page {
  min-height: 100vh;
  padding: 24px 0;
}

.admin-layout {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: 24px;
}

.admin-sidebar {
  position: sticky;
  top: 24px;
  display: grid;
  gap: 20px;
  align-content: start;
  height: fit-content;
  padding: 22px;
}

.admin-brand {
  display: flex;
  gap: 14px;
  align-items: center;
}

.admin-brand span {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: linear-gradient(135deg, $primary, $primary-deep);
  color: #fff;
  font-weight: 800;
}

.admin-brand strong {
  display: block;
}

.admin-brand p {
  margin: 4px 0 0;
  color: $text-muted;
}

.admin-nav {
  display: grid;
  gap: 10px;
}

.admin-link {
  border-radius: 14px;
  padding: 12px 14px;
  background: #eef3f7;
  color: $text-main;
}

.admin-link.active {
  background: linear-gradient(135deg, $primary 0%, $primary-deep 100%);
  color: #fff;
}

@media (max-width: 900px) {
  .admin-layout {
    grid-template-columns: 1fr;
  }

  .admin-sidebar {
    position: static;
  }
}
</style>