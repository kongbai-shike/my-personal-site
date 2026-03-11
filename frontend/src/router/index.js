import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/code',
      name: 'code',
      component: () => import('../views/CodeView.vue')
    },
    {
      path: '/games',
      name: 'games',
      component: () => import('../views/GamesView.vue')
    },
    {
      path: '/videos',
      name: 'videos',
      component: () => import('../views/VideosView.vue')
    },
    {
      path: '/novels',
      name: 'novels',
      component: () => import('../views/NovelsView.vue')
    },
    {
      path: '/novels/:id',
      name: 'novel-detail',
      component: () => import('../views/NovelDetailView.vue'),
      props: true
    },
    {
      path: '/novels/:novelId/chapters/:chapterId',
      name: 'novel-chapter',
      component: () => import('../views/NovelChapterView.vue'),
      props: true
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue')
    },
    {
      path: '/admin',
      component: () => import('../views/AdminView.vue'),
      meta: {
        requiresAuth: true,
        layout: 'admin'
      },
      children: [
        {
          path: '',
          redirect: '/admin/code'
        },
        {
          path: 'code',
          name: 'admin-code',
          component: () => import('../views/admin/CodeManage.vue')
        },
        {
          path: 'games',
          name: 'admin-games',
          component: () => import('../views/admin/GamesManage.vue')
        },
        {
          path: 'videos',
          name: 'admin-videos',
          component: () => import('../views/admin/VideosManage.vue')
        },
        {
          path: 'novels',
          name: 'admin-novels',
          component: () => import('../views/admin/NovelsManage.vue')
        }
      ]
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  const userStore = useUserStore()

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    return {
      name: 'login',
      query: { redirect: to.fullPath }
    }
  }

  if (to.name === 'login' && userStore.isLoggedIn) {
    return { name: 'admin-code' }
  }

  return true
})

export default router