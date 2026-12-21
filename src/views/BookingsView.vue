<script setup>
import { computed } from 'vue'
import { cancelBooking, showToast, store } from '../store.js'

const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']

const bookings = computed(() => store.bookings)

function formatDate(value) {
  if (!value) return ''
  const [y, m, d] = value.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

function remove(id) {
  cancelBooking(id)
  showToast('Бронь отменена')
}
</script>

<template>
  <div class="page">
    <div class="head">
      <div>
        <h1 class="section-title">Мои брони</h1>
        <p class="muted">Все ваши активные бронирования в одном месте</p>
      </div>
      <router-link to="/" class="btn btn-primary">+ Новая бронь</router-link>
    </div>

    <div v-if="bookings.length" class="list">
      <article v-for="b in bookings" :key="b.id" class="booking card">
        <div class="b-art" :style="{ background: `linear-gradient(135deg, ${b.gradient[0]}, ${b.gradient[1]})` }">
          {{ b.icon }}
        </div>
        <div class="b-info">
          <div class="b-top">
            <h3>{{ b.title }}</h3>
            <span class="badge badge-available">Активна</span>
          </div>
          <div class="b-meta">
            <span>📅 {{ formatDate(b.date) }}</span>
            <span>🕒 {{ b.time }} · {{ b.hours }} ч</span>
            <span class="b-price">{{ b.total.toLocaleString('ru-RU') }} ₽</span>
          </div>
        </div>
        <div class="b-actions">
          <router-link :to="`/resource/${b.resourceId}`" class="btn btn-ghost">К ресурсу</router-link>
          <button type="button" class="btn btn-danger" @click="remove(b.id)">Отменить</button>
        </div>
      </article>
    </div>

    <div v-else class="empty card">
      <span class="empty-icon">🗓</span>
      <h3>Броней пока нет</h3>
      <p class="muted">Выберите ресурс в каталоге и забронируйте его на удобное время.</p>
      <router-link to="/" class="btn btn-primary">Перейти в каталог</router-link>
    </div>
  </div>
</template>

<style scoped>
.head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.head p {
  margin-top: 4px;
  font-size: 14px;
}

.list {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.booking {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 16px;
}

.b-art {
  width: 72px;
  height: 72px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  flex: none;
}

.b-info {
  flex: 1;
  min-width: 0;
}

.b-top {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.b-top h3 {
  font-size: 16px;
  font-weight: 700;
}

.b-meta {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  font-size: 13px;
  color: var(--text-muted);
}

.b-price {
  font-weight: 700;
  color: #c4b5fd;
}

.b-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.empty {
  margin-top: 24px;
  padding: 60px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.empty-icon {
  font-size: 44px;
}

@media (max-width: 720px) {
  .booking {
    flex-wrap: wrap;
  }

  .b-actions {
    width: 100%;
    justify-content: stretch;
  }

  .b-actions .btn {
    flex: 1;
  }
}
</style>
