<script setup>
import { useRoute } from 'vue-router'
import { store } from '../store.js'

const route = useRoute()
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <router-link to="/" class="brand">
        <span class="logo">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="4" />
            <path d="M8 12h8M12 8v8" />
          </svg>
        </span>
        <span class="brand-text">Бронирование<small>общих ресурсов</small></span>
      </router-link>
      <nav class="nav">
        <router-link to="/" class="nav-link" :class="{ active: route.name === 'home' }">Каталог</router-link>
        <router-link to="/bookings" class="nav-link" :class="{ active: route.name === 'bookings' }">
          Мои брони
          <span v-if="store.bookings.length" class="count">{{ store.bookings.length }}</span>
        </router-link>
      </nav>
      <router-link to="/profile" class="avatar" :title="store.user.name">
        {{ store.user.name.split(' ').map((p) => p[0]).join('') }}
      </router-link>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(18px);
  background: rgba(13, 9, 23, 0.78);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: auto;
}

.logo {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--gradient);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: var(--shadow-accent);
  flex: none;
}

.brand-text {
  display: flex;
  flex-direction: column;
  font-weight: 800;
  font-size: 15px;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.brand-text small {
  font-weight: 500;
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0;
}

.nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
  transition: 0.2s ease;
}

.nav-link:hover {
  color: #fff;
}

.nav-link.active {
  color: #fff;
  background: var(--accent-soft);
  border: 1px solid rgba(168, 85, 247, 0.35);
}

.count {
  background: var(--gradient);
  color: #fff;
  border-radius: 999px;
  font-size: 11px;
  padding: 1px 7px;
  font-weight: 700;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(168, 85, 247, 0.5);
  background: var(--accent-soft);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 13px;
  color: #d8ccff;
  flex: none;
}

@media (max-width: 640px) {
  .header-inner {
    padding: 12px 16px;
  }

  .nav {
    display: none;
  }

  .brand-text small {
    display: none;
  }
}
</style>
