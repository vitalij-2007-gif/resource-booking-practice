<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { timeSlots } from '../data/resources.js'
import { addBooking, getResource, isFavorite, showToast, store, toggleFavorite } from '../store.js'
import CalendarPicker from '../components/CalendarPicker.vue'

const route = useRoute()
const router = useRouter()

const resource = computed(() => getResource(route.params.id))

const date = ref('')
const time = ref('')
const hours = ref(1)
const comment = ref('')

watch(
  () => route.params.id,
  () => {
    date.value = ''
    time.value = ''
    hours.value = 1
    comment.value = ''
  },
)

const total = computed(() => (resource.value ? resource.value.price * hours.value : 0))
const canBook = computed(() => Boolean(date.value && time.value))

const formattedDate = computed(() => {
  if (!date.value) return ''
  const [y, m, d] = date.value.split('-').map(Number)
  const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
  return `${d} ${months[m - 1]} ${y}`
})

function book() {
  if (!resource.value || !canBook.value) return
  addBooking({
    resourceId: resource.value.id,
    title: resource.value.title,
    icon: resource.value.icon,
    gradient: resource.value.gradient,
    date: date.value,
    time: time.value,
    hours: hours.value,
    total: total.value,
    status: 'active',
  })
  showToast(`Бронь на «${resource.value.title}» создана`)
  router.push('/bookings')
}
</script>

<template>
  <div class="page">
    <div v-if="!resource" class="empty card">
      <h3>Ресурс не найден</h3>
      <router-link to="/" class="btn btn-primary">Вернуться в каталог</router-link>
    </div>
    <template v-else>
      <router-link to="/" class="back">← Каталог</router-link>

      <section class="head" :style="{ background: `linear-gradient(135deg, ${resource.gradient[0]}22, ${resource.gradient[1]}22)` }">
        <div class="head-art" :style="{ background: `linear-gradient(135deg, ${resource.gradient[0]}, ${resource.gradient[1]})` }">
          {{ resource.icon }}
        </div>
        <div class="head-info">
          <div class="head-tags">
            <span class="chip" style="cursor: default">{{ resource.categoryName }}</span>
            <span class="badge" :class="resource.status === 'available' ? 'badge-available' : 'badge-busy'">
              {{ resource.status === 'available' ? 'Свободно' : 'Занято' }}
            </span>
          </div>
          <h1>{{ resource.title }}</h1>
          <p class="muted">{{ resource.description }}</p>
          <div class="head-meta">
            <span>★ {{ resource.rating.toFixed(1) }} ({{ resource.reviews }} отзывов)</span>
            <span>👥 до {{ resource.capacity }} чел.</span>
            <span>📍 {{ resource.address }}</span>
          </div>
          <div class="head-actions">
            <button type="button" class="btn btn-ghost" @click="toggleFavorite(resource.id)">
              {{ isFavorite(resource.id) ? '♥ В избранном' : '♡ В избранное' }}
            </button>
          </div>
        </div>
      </section>

      <div class="layout">
        <div class="main-col">
          <section class="card block">
            <h2>О ресурсе</h2>
            <p class="muted">{{ resource.description }}</p>
            <div class="features">
              <span v-for="f in resource.features" :key="f" class="feature">✓ {{ f }}</span>
            </div>
          </section>

          <section class="block">
            <h2>Выберите дату</h2>
            <CalendarPicker v-model="date" />
          </section>

          <section class="block">
            <h2>Выберите время</h2>
            <div class="slots">
              <button
                v-for="t in timeSlots"
                :key="t"
                type="button"
                class="slot"
                :class="{ active: time === t }"
                @click="time = time === t ? '' : t"
              >
                {{ t }}
              </button>
            </div>
            <div class="hours-row">
              <label class="hours-label">Длительность</label>
              <div class="stepper">
                <button type="button" aria-label="Меньше" @click="hours = Math.max(1, hours - 1)">−</button>
                <span>{{ hours }} ч</span>
                <button type="button" aria-label="Больше" @click="hours = Math.min(6, hours + 1)">+</button>
              </div>
            </div>
          </section>
        </div>

        <aside class="side">
          <div class="summary card">
            <h3>Ваша бронь</h3>
            <div class="sum-row">
              <span class="muted">Дата</span>
              <strong>{{ formattedDate || 'не выбрана' }}</strong>
            </div>
            <div class="sum-row">
              <span class="muted">Время</span>
              <strong>{{ time ? `${time} · ${hours} ч` : 'не выбрано' }}</strong>
            </div>
            <div class="sum-row">
              <span class="muted">Стоимость</span>
              <strong class="price">{{ total.toLocaleString('ru-RU') }} ₽</strong>
            </div>
            <label class="comment-label" for="comment">Комментарий <small>(необязательно)</small></label>
            <textarea id="comment" v-model="comment" class="field" rows="2" placeholder="Например, нужен проектор" />
            <button type="button" class="btn btn-primary book-btn" :disabled="!canBook" @click="book">
              Забронировать
            </button>
            <p v-if="!canBook" class="hint">Выберите дату и время, чтобы продолжить</p>
          </div>
        </aside>
      </div>
    </template>
  </div>
</template>

<style scoped>
.back {
  display: inline-flex;
  margin-bottom: 16px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-muted);
}

.back:hover {
  color: #fff;
}

.head {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 26px;
  padding: 24px;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border);
  align-items: center;
}

.head-art {
  height: 170px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 78px;
  box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.25);
}

.head-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.head-info h1 {
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.head-info > p {
  margin-top: 10px;
  max-width: 640px;
  font-size: 14px;
}

.head-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-top: 14px;
  font-size: 13px;
  color: var(--text-muted);
}

.head-actions {
  margin-top: 16px;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 24px;
  margin-top: 28px;
  align-items: start;
}

.main-col {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.block h2 {
  font-size: 18px;
  font-weight: 800;
  margin-bottom: 12px;
}

.block {
  padding: 20px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.015));
}

.block :deep(.cal) {
  background: transparent;
  border: none;
  padding: 0;
}

.features {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.feature {
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: #d8ccff;
  font-weight: 600;
}

.slots {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(74px, 1fr));
  gap: 8px;
}

.slot {
  padding: 10px 0;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.slot:hover {
  border-color: var(--border-strong);
}

.slot.active {
  background: var(--gradient);
  border-color: transparent;
  color: #fff;
  box-shadow: var(--shadow-accent);
}

.hours-row {
  margin-top: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.hours-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
}

.stepper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.04);
}

.stepper button {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: #fff;
  font-size: 18px;
  cursor: pointer;
}

.stepper button:hover {
  background: var(--accent-soft);
}

.stepper span {
  min-width: 40px;
  text-align: center;
  font-size: 14px;
  font-weight: 700;
}

.side {
  position: sticky;
  top: 84px;
}

.summary {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.summary h3 {
  font-size: 17px;
  font-weight: 800;
}

.sum-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
}

.sum-row strong {
  text-align: right;
}

.price {
  font-size: 18px;
  font-weight: 800;
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.comment-label {
  margin-top: 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
}

.comment-label small {
  color: var(--text-dim);
  font-weight: 500;
}

.book-btn {
  margin-top: 4px;
  width: 100%;
  padding: 13px;
}

.hint {
  font-size: 12px;
  color: var(--text-dim);
  text-align: center;
}

.empty {
  padding: 54px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

@media (max-width: 920px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .side {
    position: static;
  }
}

@media (max-width: 600px) {
  .head {
    grid-template-columns: 1fr;
    padding: 16px;
  }

  .head-art {
    height: 120px;
    font-size: 56px;
  }
}
</style>
