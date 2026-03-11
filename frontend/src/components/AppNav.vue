<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const mobileMenuOpen = ref(false)

const navItems = [
  { label: '首页', to: '/' },
  { label: '代码', to: '/code' },
  { label: '游戏', to: '/games' },
  { label: '视频', to: '/videos' },
  { label: '小说', to: '/novels' }
]

const userLabel = computed(() => userStore.userInfo?.username || '管理员')

function isActive(path) {
  return path === '/' ? route.path === '/' : route.path.startsWith(path)
}

function goToAdmin() {
  mobileMenuOpen.value = false
  router.push('/admin')
}

function goToLogin() {
  mobileMenuOpen.value = false
  router.push('/login')
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  }
)
</script>

<template>
  <header class="site-nav-wrap">
    <div class="container">
      <div class="site-nav panel">
        <RouterLink class="brand" to="/">
          <span class="brand-mark">DG</span>
          <div>
            <strong>个人数字花园</strong>
            <p>代码、游戏、视频、小说</p>
          </div>
        </RouterLink>

        <button
          type="button"
          class="nav-toggle"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-nav"
          @click="toggleMobileMenu"
        >
          <i class="fa-solid" :class="mobileMenuOpen ? 'fa-xmark' : 'fa-bars'"></i>
          <span>{{ mobileMenuOpen ? '关闭' : '菜单' }}</span>
        </button>

        <nav id="mobile-nav" class="site-links" :class="{ open: mobileMenuOpen }">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="site-link"
            :class="{ active: isActive(item.to) }"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <div class="nav-actions">
          <button v-if="userStore.isLoggedIn" class="nav-user" type="button" @click="goToAdmin">
            <span class="nav-user-avatar">{{ userLabel.slice(0, 1).toUpperCase() }}</span>
            <span>{{ userLabel }}</span>
          </button>
          <button v-else class="pill-button secondary" type="button" @click="goToLogin">
            登录后台
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
@use '../assets/styles/variables' as *;

.site-nav-wrap {
  position: fixed;
  inset: 18px 0 auto;
  z-index: 40;
}

.site-nav {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 20px;
  padding: 14px 18px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  color: $text-main;
}

.brand strong {
  display: block;
  font-size: 1rem;
}

.brand p {
  margin: 2px 0 0;
  color: $text-muted;
  font-size: 0.85rem;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 16px;
  background: linear-gradient(135deg, #0f7dc2, #3fc2ff);
  color: #fff;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.site-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.site-link {
  padding: 10px 14px;
  border-radius: 999px;
  color: $text-muted;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.site-link.active,
.site-link:hover {
  background: $bg-accent;
  color: $primary-deep;
}

.nav-actions {
  display: flex;
  justify-content: flex-end;
}

.nav-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 999px;
  padding: 10px 14px;
  background: #eef6ff;
  color: $primary-deep;
  font-weight: 600;
}

.nav-user {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: none;
  border-radius: 999px;
  padding: 8px 12px 8px 8px;
  background: #eef6ff;
  color: $text-main;
}

.nav-user-avatar {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, $primary 0%, $primary-deep 100%);
  color: #fff;
  font-weight: 700;
}

@media (max-width: 920px) {
  .site-nav {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .brand {
    justify-self: start;
  }

  .nav-toggle {
    display: inline-flex;
    justify-self: end;
    margin-top: -56px;
  }

  .site-links {
    display: none;
    width: 100%;
    justify-content: flex-start;
    border-top: 1px solid rgba(20, 23, 26, 0.08);
    padding-top: 12px;
  }

  .site-links.open {
    display: flex;
  }

  .nav-actions {
    justify-self: center;
    width: 100%;
    justify-content: flex-start;
  }
}
</style>