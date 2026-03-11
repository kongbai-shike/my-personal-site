<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  badge: {
    type: String,
    default: ''
  },
  meta: {
    type: String,
    default: ''
  },
  coverImage: {
    type: String,
    default: ''
  },
  to: {
    type: [String, Object],
    default: ''
  },
  external: {
    type: Boolean,
    default: false
  },
  iconClass: {
    type: String,
    default: ''
  }
})

const router = useRouter()

function handleClick() {
  if (!props.to) {
    return
  }

  if (props.external && typeof props.to === 'string') {
    window.open(props.to, '_blank', 'noopener,noreferrer')
    return
  }

  router.push(props.to)
}
</script>

<template>
  <article class="app-card panel" :class="{ clickable: to }" @click="handleClick">
    <div v-if="coverImage || iconClass || $slots.cover" class="card-cover">
      <slot name="cover">
        <img v-if="coverImage" :src="coverImage" :alt="title">
        <div v-else class="icon-cover">
          <i :class="iconClass"></i>
        </div>
      </slot>
    </div>

    <div class="card-content">
      <div class="card-topline">
        <span v-if="badge" class="card-badge">{{ badge }}</span>
        <span v-if="meta" class="card-meta">{{ meta }}</span>
      </div>

      <h3>{{ title }}</h3>
      <p>{{ description || '暂无描述' }}</p>

      <div v-if="$slots.actions" class="card-actions" @click.stop>
        <slot name="actions"></slot>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
@use '../assets/styles/variables' as *;

.app-card {
  overflow: hidden;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.app-card.clickable {
  cursor: pointer;
}

.app-card:hover {
  transform: translateY(-4px);
  box-shadow: $shadow-hover;
}

.card-cover {
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, rgba(29, 161, 242, 0.2), rgba(15, 125, 194, 0.45));
}

.card-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.icon-cover {
  display: grid;
  place-items: center;
  height: 100%;
  color: #fff;
  font-size: 3rem;
}

.card-content {
  padding: 22px;
}

.card-topline {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.card-badge,
.card-meta {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  border-radius: 999px;
  padding: 0 10px;
  background: #edf6ff;
  color: $primary-deep;
  font-size: 0.82rem;
  font-weight: 700;
}

.card-content h3 {
  margin: 0;
  font-size: 1.2rem;
}

.card-content p {
  margin: 12px 0 0;
  color: $text-muted;
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 18px;
}
</style>