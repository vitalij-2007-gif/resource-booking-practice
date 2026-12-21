<script setup>
import { store } from './store.js'
import AppHeader from './components/AppHeader.vue'
import AppTabbar from './components/AppTabbar.vue'
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <main class="app-main">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <AppTabbar />
    <transition name="toast">
      <div v-if="store.toast" class="toast" role="status">{{ store.toast }}</div>
    </transition>
  </div>
</template>

<style scoped>
.app-main {
  flex: 1;
}

.toast {
  position: fixed;
  left: 50%;
  bottom: 96px;
  transform: translateX(-50%);
  background: #251a3d;
  border: 1px solid rgba(168, 85, 247, 0.5);
  color: #f5f3ff;
  padding: 12px 20px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: var(--shadow);
  z-index: 100;
  max-width: calc(100vw - 32px);
  text-align: center;
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(10px);
}
</style>
