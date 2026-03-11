<script setup>
import AppCard from '../components/AppCard.vue'

const sections = [
  {
    title: '代码项目',
    description: '集中展示个人项目、仓库链接与技术栈，适合沉淀开发成果。',
    to: '/code',
    iconClass: 'fa-solid fa-code',
    badge: 'Projects'
  },
  {
    title: '游戏清单',
    description: '归档小游戏、试玩链接和设计想法，把交互作品放进同一个花园。',
    to: '/games',
    iconClass: 'fa-solid fa-gamepad',
    badge: 'Games'
  },
  {
    title: '视频收藏',
    description: '收集 B 站内容，支持管理员解析链接并快速沉淀视频卡片。',
    to: '/videos',
    iconClass: 'fa-solid fa-video',
    badge: 'Videos'
  },
  {
    title: '小说阅读',
    description: '提供小说列表、详情页与章节阅读页，为长文本内容预留完整结构。',
    to: '/novels',
    iconClass: 'fa-solid fa-book-open',
    badge: 'Stories'
  }
]
</script>

<template>
  <main class="page-shell">
    <section class="container section-stack">
      <div class="hero panel">
        <div class="hero-copy">
          <span class="hero-label">Digital Garden</span>
          <h1>把个人内容站升级成统一的 Vue 前端。</h1>
          <p>
            这里保留原来站点的四个内容板块，同时补上路由、状态管理、接口封装和后台管理能力。
          </p>
        </div>
        <div class="hero-stats">
          <div>
            <strong>4</strong>
            <span>内容板块</span>
          </div>
          <div>
            <strong>Vue 3</strong>
            <span>组合式架构</span>
          </div>
          <div>
            <strong>Pinia</strong>
            <span>认证状态</span>
          </div>
        </div>
      </div>

      <div class="content-grid">
        <AppCard
          v-for="section in sections"
          :key="section.to"
          class="stagger-item"
          :title="section.title"
          :description="section.description"
          :to="section.to"
          :icon-class="section.iconClass"
          :badge="section.badge"
        />
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(280px, 0.9fr);
  gap: 24px;
  padding: clamp(24px, 4vw, 40px);
}

.hero-label {
  display: inline-flex;
  margin-bottom: 18px;
  border-radius: 999px;
  padding: 8px 14px;
  background: rgba(29, 161, 242, 0.12);
  color: #0f7dc2;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero-copy h1 {
  margin: 0;
  font-size: clamp(2.6rem, 6vw, 4.8rem);
  line-height: 0.96;
}

.hero-copy p {
  max-width: 620px;
  margin: 18px 0 0;
  color: #657786;
  font-size: 1.05rem;
}

.hero-stats {
  display: grid;
  gap: 14px;
}

.hero-stats div {
  display: grid;
  gap: 6px;
  align-content: start;
  border-radius: 20px;
  padding: 20px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(235, 246, 255, 0.92));
}

.hero-stats strong {
  font-size: 1.8rem;
}

.hero-stats span {
  color: #657786;
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
  }
}
</style>