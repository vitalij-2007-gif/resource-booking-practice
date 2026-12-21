<script setup>
import { computed } from 'vue'
import { store, isFavorite } from '../store.js'
import ResourceCard from '../components/ResourceCard.vue'

const initials = computed(() => store.user.name.split(' ').map((p) => p[0]).join(''))
const favorites = computed(() => store.resources.filter((r) => isFavorite(r.id)))
</script>

<template>
  <div class="page">
    <section class="profile card">
      <div class="avatar">{{ initials }}</div>
      <div class="profile-info">
        <h1>{{ store.user.name }}</h1>
        <p class="muted">{{ store.user.email }}</p>
        <div class="stats">
          <div class="stat">
            <strong>{{ store.bookings.length }}</strong>
            <span>активных броней</span>
          </div>
          <div class="stat">
            <strong>{{ favorites.length }}</strong>
            <span>в избранном</span>
          </div>
        </div>
      </div>
    </section>

    <section class="favs">
      <h2 class="section-title">Избранное</h2>
      <div v-if="favorites.length" class="grid">
        <ResourceCard v-for="r in favorites" :key="r.id" :resource="r" />
      </div>
      <div v-else class="empty card">
        <p class="muted">Пока нет избранных ресурсов. Отметьте ♡ понравившиеся в каталоге.</p>
        <router-link to="/" class="btn btn-outline">В каталог</router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.profile {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 26px;
}

.avatar {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: var(--gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 800;
  color: #fff;
  box-shadow: var(--shadow-accent);
  flex: none;
}

.profile-info h1 {
  font-size: 24px;
  font-weight: 800;
}

.stats {
  margin-top: 14px;
  display: flex;
  gap: 28px;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat strong {
  font-size: 20px;
  font-weight: 800;
}

.stat span {
  font-size: 12px;
  color: var(--text-muted);
}

.favs {
  margin-top: 32px;
}

.grid {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 18px;
}

.empty {
  margin-top: 18px;
  padding: 40px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

@media (max-width: 560px) {
  .profile {
    flex-direction: column;
    text-align: center;
  }

  .stats {
    justify-content: center;
  }
}
</style>
