<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue'])

const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
]
const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const today = new Date()
today.setHours(0, 0, 0, 0)

const viewYear = ref(today.getFullYear())
const viewMonth = ref(today.getMonth())

watch(
  () => props.modelValue,
  () => {
    if (!props.modelValue) return
    const [y, m] = props.modelValue.split('-').map(Number)
    if (y && m) {
      viewYear.value = y
      viewMonth.value = m - 1
    }
  },
  { immediate: true },
)

const monthLabel = computed(() => `${MONTHS[viewMonth.value]} ${viewYear.value}`)

const days = computed(() => {
  const first = new Date(viewYear.value, viewMonth.value, 1)
  const startOffset = (first.getDay() + 6) % 7
  const daysInMonth = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(viewYear.value, viewMonth.value, d)
    cells.push({
      d,
      value: `${viewYear.value}-${String(viewMonth.value + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
      past: date < today,
      isToday: date.getTime() === today.getTime(),
    })
  }
  return cells
})

const canGoPrev = computed(() => {
  return new Date(viewYear.value, viewMonth.value, 1) > new Date(today.getFullYear(), today.getMonth(), 1)
})

function shift(delta) {
  let m = viewMonth.value + delta
  let y = viewYear.value
  if (m < 0) {
    m = 11
    y -= 1
  } else if (m > 11) {
    m = 0
    y += 1
  }
  viewMonth.value = m
  viewYear.value = y
}

function select(cell) {
  if (!cell || cell.past) return
  emit('update:modelValue', cell.value)
}
</script>

<template>
  <div class="cal card">
    <div class="cal-head">
      <button type="button" class="cal-nav" :disabled="!canGoPrev" aria-label="Предыдущий месяц" @click="shift(-1)">‹</button>
      <span class="cal-month">{{ monthLabel }}</span>
      <button type="button" class="cal-nav" aria-label="Следующий месяц" @click="shift(1)">›</button>
    </div>
    <div class="cal-grid cal-weekdays">
      <span v-for="w in WEEKDAYS" :key="w">{{ w }}</span>
    </div>
    <div class="cal-grid">
      <template v-for="(cell, i) in days" :key="i">
        <span v-if="!cell" class="cal-day empty" />
        <button
          v-else
          type="button"
          class="cal-day"
          :class="{ selected: cell.value === modelValue, today: cell.isToday, disabled: cell.past }"
          :disabled="cell.past"
          @click="select(cell)"
        >
          {{ cell.d }}
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.cal {
  padding: 16px;
}

.cal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.cal-month {
  font-weight: 700;
  font-size: 15px;
}

.cal-nav {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  transition: 0.2s ease;
}

.cal-nav:hover:not(:disabled) {
  background: var(--accent-soft);
  border-color: rgba(168, 85, 247, 0.5);
}

.cal-nav:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.cal-weekdays {
  margin-bottom: 6px;
}

.cal-weekdays span {
  text-align: center;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-dim);
  padding: 4px 0;
}

.cal-day {
  aspect-ratio: 1;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.15s ease;
}

.cal-day:hover:not(.disabled):not(.selected) {
  background: rgba(255, 255, 255, 0.08);
}

.cal-day.today {
  border: 1px solid rgba(168, 85, 247, 0.6);
}

.cal-day.selected {
  background: var(--gradient);
  color: #fff;
  box-shadow: var(--shadow-accent);
}

.cal-day.disabled {
  color: var(--text-dim);
  opacity: 0.45;
  cursor: not-allowed;
}

.cal-day.empty {
  cursor: default;
}
</style>
