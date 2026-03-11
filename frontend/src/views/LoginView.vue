<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { loginApi } from '../api/auth'
import { getErrorMessage } from '../api/request'
import { useUserStore } from '../stores/user'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const form = reactive({
  username: '',
  password: ''
})

const submitting = ref(false)
const error = ref('')

async function submit() {
  submitting.value = true
  error.value = ''

  try {
    const response = await loginApi(form)
    userStore.setToken(response.token)
    userStore.setUserInfo(response.user || { username: form.username })
    router.push(route.query.redirect || '/admin/code')
  } catch (err) {
    error.value = getErrorMessage(err, '登录失败')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <main class="page-shell">
    <section class="container login-wrap">
      <div class="login-card panel">
        <span class="hero-label">Admin Access</span>
        <h1>管理员登录</h1>
        <p class="page-subtitle">登录后可管理代码、游戏、视频和小说内容。若后端尚未初始化管理员，可先调用注册接口创建账号。</p>

        <form class="form-grid" @submit.prevent="submit">
          <div class="field">
            <label for="username">用户名</label>
            <input id="username" v-model="form.username" type="text" autocomplete="username" required>
          </div>

          <div class="field">
            <label for="password">密码</label>
            <input id="password" v-model="form.password" type="password" autocomplete="current-password" required>
          </div>

          <div v-if="error" class="panel status-card">{{ error }}</div>

          <button type="submit" class="pill-button" :disabled="submitting">
            {{ submitting ? '登录中...' : '登录后台' }}
          </button>
        </form>
      </div>
    </section>
  </main>
</template>

<style scoped>
.login-wrap {
  display: grid;
  place-items: center;
  min-height: calc(100vh - 176px);
}

.login-card {
  width: min(100%, 560px);
  padding: clamp(24px, 4vw, 40px);
}

.login-card h1 {
  margin: 0 0 12px;
  font-size: clamp(2rem, 4vw, 3rem);
}
</style>