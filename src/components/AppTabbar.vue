<script setup>
import { useRoute } from 'vue-router'
import { store } from '../store.js'

const route = useRoute()
</script>

<template>
  <nav class="tabbar" aria-label="Основная навигация">
    <router-link to="/" class="tab" :class="{ active: route.name === 'home' || route.name === 'resource' }">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
      <span>Каталог</span>
    </router-link>
    <router-link to="/bookings" class="tab" :class="{ active: route.name === 'bookings' }">
      <span class="icon-wrap">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M8 3v4M16 3v4M3 10h18" />
          <path d="m9 15 2 2 4-4" />
        </svg>
        <span v-if="store.bookings.length" class="dot">{{ store.bookings.length }}</span>
      </span>
      <span>Мои брони</span>
    </router-link>
    <router-link to="/profile" class="tab" :class="{ active: route.name === 'profile' || route.name === 'login' }">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
      <span>Профиль</span>
    </router-link>
  </nav>
</template>

<style scoped>
.tabbar {
  display: none;
}

@media (max-width: 640px) {
  .tabbar {
    position: fixed;
    left: 12px;
    right: 12px;
    bottom: 12px;
    z-index: 60;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
    padding: 6px;
    border-radius: 22px;
    background: rgba(23, 16, 38, 0.92);
    backdrop-filter: blur(18px);
    border: 1px solid var(--border-strong);
    box-shadow: var(--shadow);
  }

  .tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 8px 4px;
    border-radius: 16px;
    color: var(--text-dim);
    font-size: 11px;
    font-weight: 600;
    position: relative;
  }

  .tab.active {
    color: #fff;
    background: var(--accent-soft);
  }

  .icon-wrap {
    position: relative;
    display: inline-flex;
  }

  .dot {
    position: absolute;
    top: -4px;
    right: -8px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: 999px;
    background: var(--gradient);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
