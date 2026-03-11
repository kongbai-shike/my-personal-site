import { computed } from 'vue'
import { useUserStore } from '../stores/user'

export function useAuth() {
  const userStore = useUserStore()

  return {
    token: computed(() => userStore.token),
    userInfo: computed(() => userStore.userInfo),
    isLoggedIn: computed(() => userStore.isLoggedIn),
    logout: userStore.logout
  }
}