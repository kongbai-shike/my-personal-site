<template>
  <footer class="site-footer">
    <div class="container">
      <div class="site-footer-inner panel">
        <p>© {{ new Date().getFullYear() }} 个人数字花园</p>
        <span>基于 Vue 3、Vite、Pinia、Vue Router 构建</span>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
@use '../assets/styles/variables' as *;

.site-footer {
  padding: 0 0 32px;
}

.site-footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 22px;
  color: $text-muted;
}

.site-footer-inner p {
  margin: 0;
}

@media (max-width: 640px) {
  .site-footer-inner {
    flex-direction: column;
  }
}
</style>