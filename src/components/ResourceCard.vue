<script setup>
import { computed } from 'vue'
import { store, toggleFavorite, isFavorite } from '../store.js'

const props = defineProps({
  resource: { type: Object, required: true },
})

const fav = computed(() => isFavorite(props.resource.id))
</script>

<template>
  <article class="rcard">
    <router-link :to="`/resource/${resource.id}`" class="rcard-cover" :style="{ background: `linear-gradient(135deg, ${resource.gradient[0]}, ${resource.gradient[1]})` }">
      <span class="rcard-icon">{{ resource.icon }}</span>
      <span class="badge" :class="resource.status === 'available' ? 'badge-available' : 'badge-busy'">
        {{ resource.status === 'available' ? 'Свободно' : 'Занято' }}
      </span>
      <button
        class="fav"
        :class="{ active: fav }"
        type="button"
        :aria-label="fav ? 'Убрать из избранного' : 'В избранное'"
        @click.prevent="toggleFavorite(resource.id)"
      >
        <svg viewBox="0 0 24 24" width="17" height="17" :fill="fav ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
      </button>
    </router-link>
    <div class="rcard-body">
      <div class="rcard-top">
        <router-link :to="`/resource/${resource.id}`" class="rcard-title">{{ resource.title }}</router-link>
        <span class="rating">★ {{ resource.rating.toFixed(1) }}</span>
      </div>
      <p class="rcard-meta">
        {{ resource.categoryName }} · до {{ resource.capacity }} чел.
      </p>
      <div class="rcard-foot">
        <span class="price">{{ resource.price.toLocaleString('ru-RU') }} ₽<small>/час</small></span>
        <router-link :to="`/resource/${resource.id}`" class="go">Подробнее →</router-link>
      </div>
    </div>
  </article>
</template>

<style scoped>
.rcard {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--border);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.rcard:hover {
  transform: translateY(-4px);
  border-color: rgba(168, 85, 247, 0.45);
  box-shadow: var(--shadow);
}

.rcard-cover {
  position: relative;
  height: 132px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.rcard-cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(240px 140px at 50% 40%, rgba(255, 255, 255, 0.28), transparent 70%);
  pointer-events: none;
}

.rcard-icon {
  font-size: 54px;
  filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.35));
  transition: transform 0.3s ease;
}

.rcard:hover .rcard-icon {
  transform: scale(1.08) rotate(-4deg);
}

.rcard-cover .badge {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 2;
  background: rgba(13, 9, 23, 0.72);
  backdrop-filter: blur(8px);
}

.fav {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 2;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(13, 9, 23, 0.55);
  backdrop-filter: blur(8px);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: 0.2s ease;
}

.fav:hover {
  transform: scale(1.08);
}

.fav.active {
  color: #fb7185;
  border-color: rgba(251, 113, 133, 0.6);
}

.rcard-body {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.rcard-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.rcard-title {
  font-weight: 700;
  font-size: 15px;
  line-height: 1.3;
}

.rcard-title:hover {
  color: #c4b5fd;
}

.rating {
  color: #fbbf24;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.rcard-meta {
  font-size: 12.5px;
  color: var(--text-muted);
}

.rcard-foot {
  margin-top: auto;
  padding-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.price {
  font-weight: 800;
  font-size: 15px;
}

.price small {
  font-weight: 500;
  font-size: 11px;
  color: var(--text-dim);
}

.go {
  font-size: 12.5px;
  font-weight: 600;
  color: #c4b5fd;
}

.go:hover {
  color: #fff;
}
</style>
