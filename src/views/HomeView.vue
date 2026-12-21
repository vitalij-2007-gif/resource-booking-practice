<script setup>
import { computed, ref } from 'vue'
import { categories, timeSlots } from '../data/resources.js'
import { store } from '../store.js'
import ResourceCard from '../components/ResourceCard.vue'
import CalendarPicker from '../components/CalendarPicker.vue'

const activeCategory = ref('all')
const search = ref('')
const date = ref('')
const time = ref('')
const showFilters = ref(false)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return store.resources.filter((r) => {
    const byCategory = activeCategory.value === 'all' || r.category === activeCategory.value
    const bySearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.categoryName.toLowerCase().includes(q)
    return byCategory && bySearch
  })
})

const totalBookings = computed(() => store.bookings.length)

function applySearch() {
  showFilters.value = false
}
</script>

<template>
  <div class="page">
    <section class="hero">
      <div class="hero-content">
        <span class="hero-kicker">Сервис бронирования</span>
        <h1 class="hero-title">Бронирование<br /><span>общих ресурсов</span></h1>
        <p class="hero-text">
          Найдите переговорную, технику или пространство для работы и забронируйте его
          на нужное время в несколько кликов.
        </p>
        <div class="hero-actions">
          <a href="#catalog" class="btn btn-primary">Выбрать ресурс</a>
          <router-link to="/bookings" class="btn btn-ghost">
            Мои брони
            <span v-if="totalBookings" class="pill">{{ totalBookings }}</span>
          </router-link>
        </div>
        <div class="hero-stats">
          <div><strong>{{ store.resources.length }}</strong><span>ресурсов в каталоге</span></div>
          <div><strong>24/7</strong><span>онлайн-бронирование</span></div>
          <div><strong>4.8</strong><span>средняя оценка</span></div>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="orb orb-a"></div>
        <div class="orb orb-b"></div>
        <div class="hero-card">
          <div class="hc-head">
            <span class="hc-dot" style="background: #8b5cf6"></span>
            <span class="hc-dot" style="background: #d946ef"></span>
            <span class="hc-dot" style="background: #22c55e"></span>
          </div>
          <div class="hc-line w-70"></div>
          <div class="hc-line w-45"></div>
          <div class="hc-row">
            <div class="hc-block"></div>
            <div class="hc-block"></div>
            <div class="hc-block"></div>
          </div>
          <div class="hc-line w-60"></div>
          <div class="hc-btn"></div>
        </div>
      </div>
    </section>

    <section id="catalog" class="catalog">
      <div class="catalog-head">
        <div>
          <h2 class="section-title">Каталог ресурсов</h2>
          <p class="muted">Выберите подходящий ресурс и время</p>
        </div>
        <div class="search-box">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input v-model="search" class="field search-field" type="search" placeholder="Поиск по названию..." />
        </div>
      </div>

      <div class="cats" role="tablist">
        <button
          v-for="c in categories"
          :key="c.id"
          type="button"
          class="chip"
          :class="{ active: activeCategory === c.id }"
          role="tab"
          :aria-selected="activeCategory === c.id"
          @click="activeCategory = c.id"
        >
          <span>{{ c.icon }}</span>{{ c.name }}
        </button>
      </div>

      <div class="quick-filter card">
        <button type="button" class="qf-toggle" @click="showFilters = !showFilters">
          <span class="qf-icon">📅</span>
          <span class="qf-label">
            <small>Дата и время</small>
            <strong>{{ date || 'Любая дата' }} · {{ time || 'Любое время' }}</strong>
          </span>
          <span class="qf-arrow" :class="{ open: showFilters }">▾</span>
        </button>
        <transition name="filter">
          <div v-show="showFilters" class="qf-body">
            <CalendarPicker v-model="date" />
            <div class="qf-times">
              <p class="qf-title">Время начала</p>
              <div class="qf-chips">
                <button
                  v-for="t in timeSlots"
                  :key="t"
                  type="button"
                  class="chip"
                  :class="{ active: time === t }"
                  @click="time = time === t ? '' : t"
                >{{ t }}</button>
              </div>
              <div class="qf-actions">
                <button type="button" class="btn btn-primary" @click="applySearch">Применить</button>
                <button type="button" class="btn btn-ghost" @click="date = ''; time = ''">Сбросить</button>
              </div>
            </div>
          </div>
        </transition>
      </div>

      <div v-if="filtered.length" class="grid">
        <ResourceCard v-for="r in filtered" :key="r.id" :resource="r" />
      </div>
      <div v-else class="empty card">
        <span class="empty-icon">🔍</span>
        <h3>Ничего не найдено</h3>
        <p class="muted">Попробуйте изменить запрос или выбрать другую категорию.</p>
        <button type="button" class="btn btn-outline" @click="search = ''; activeCategory = 'all'">Сбросить фильтры</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 32px;
  align-items: center;
  padding: 44px 40px;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border);
  background:
    radial-gradient(500px 320px at 80% 15%, rgba(168, 85, 247, 0.4), transparent 65%),
    linear-gradient(135deg, rgba(124, 58, 237, 0.35), rgba(30, 20, 52, 0.6) 60%);
  overflow: hidden;
}

.hero-kicker {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #c4b5fd;
  margin-bottom: 14px;
}

.hero-title {
  font-size: clamp(32px, 4.6vw, 54px);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.03em;
}

.hero-title span {
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-text {
  margin-top: 16px;
  max-width: 460px;
  color: #c9c2dd;
  font-size: 15px;
}

.hero-actions {
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.pill {
  background: var(--gradient);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 8px;
  border-radius: 999px;
}

.hero-stats {
  margin-top: 30px;
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
}

.hero-stats div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.hero-stats strong {
  font-size: 22px;
  font-weight: 800;
}

.hero-stats span {
  font-size: 12px;
  color: var(--text-muted);
}

.hero-art {
  position: relative;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(10px);
}

.orb-a {
  width: 210px;
  height: 210px;
  background: radial-gradient(circle at 35% 30%, #a855f7, #4c1d95 70%);
  top: 0;
  right: 20px;
  opacity: 0.85;
  animation: float 7s ease-in-out infinite;
}

.orb-b {
  width: 130px;
  height: 130px;
  background: radial-gradient(circle at 35% 30%, #f0abfc, #a21caf 70%);
  bottom: 10px;
  left: 10px;
  opacity: 0.75;
  animation: float 9s ease-in-out infinite reverse;
}

.hero-card {
  position: relative;
  z-index: 2;
  width: 240px;
  padding: 18px;
  border-radius: 20px;
  background: rgba(21, 16, 33, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(14px);
  box-shadow: 0 24px 50px -20px rgba(0, 0, 0, 0.8);
  transform: rotate(-4deg);
}

.hc-head {
  display: flex;
  gap: 6px;
  margin-bottom: 16px;
}

.hc-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.hc-line {
  height: 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  margin-bottom: 9px;
}

.w-70 { width: 70%; }
.w-45 { width: 45%; }
.w-60 { width: 60%; }

.hc-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin: 14px 0;
}

.hc-block {
  height: 46px;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.7), rgba(217, 70, 239, 0.5));
}

.hc-btn {
  margin-top: 14px;
  height: 34px;
  border-radius: 999px;
  background: var(--gradient);
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}

.catalog {
  margin-top: 44px;
}

.catalog-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.catalog-head p {
  margin-top: 4px;
  font-size: 14px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  width: min(340px, 100%);
  border-radius: 999px;
  background: var(--bg-input);
  border: 1px solid var(--border);
  color: var(--text-muted);
}

.search-box:focus-within {
  border-color: rgba(168, 85, 247, 0.8);
  box-shadow: 0 0 0 4px rgba(168, 85, 247, 0.16);
}

.search-field {
  background: transparent;
  border: none;
  padding: 11px 0;
  box-shadow: none !important;
}

.cats {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 22px;
}

.quick-filter {
  margin-top: 16px;
  overflow: hidden;
}

.qf-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  background: transparent;
  border: none;
  color: var(--text);
  cursor: pointer;
  text-align: left;
}

.qf-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--accent-soft);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex: none;
}

.qf-label {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.qf-label small {
  font-size: 11px;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 600;
}

.qf-label strong {
  font-size: 14px;
}

.qf-arrow {
  margin-left: auto;
  color: var(--text-muted);
  transition: transform 0.2s ease;
}

.qf-arrow.open {
  transform: rotate(180deg);
}

.qf-body {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 20px;
  padding: 4px 18px 18px;
  border-top: 1px solid var(--border);
  padding-top: 18px;
}

.qf-title {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-dim);
  margin-bottom: 10px;
}

.qf-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.qf-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.filter-enter-active,
.filter-leave-active {
  transition: opacity 0.2s ease;
}

.filter-enter-from,
.filter-leave-to {
  opacity: 0;
}

.grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 18px;
}

.empty {
  margin-top: 22px;
  padding: 48px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.empty-icon {
  font-size: 40px;
}

.empty .btn {
  margin-top: 10px;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 30px 24px;
  }

  .hero-art {
    display: none;
  }

  .qf-body {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .hero {
    padding: 24px 18px;
    border-radius: var(--radius-lg);
  }

  .hero-stats {
    gap: 18px;
  }

  .search-box {
    width: 100%;
  }

  .catalog-head {
    align-items: stretch;
  }
}
</style>
