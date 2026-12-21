<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from '../store.js'

const router = useRouter()
const email = ref('')
const password = ref('')

function submit() {
  if (!email.value || !password.value) return
  showToast('Добро пожаловать!')
  router.push('/')
}
</script>

<template>
  <div class="page auth">
    <div class="auth-card card">
      <div class="auth-brand">
        <span class="logo">▣</span>
      </div>
      <h1>Авторизация</h1>
      <p class="muted">Войдите, чтобы управлять бронированиями</p>
      <form class="form" @submit.prevent="submit">
        <label class="label">
          Email
          <input v-model="email" class="field" type="email" placeholder="you@example.com" autocomplete="email" />
        </label>
        <label class="label">
          Пароль
          <input v-model="password" class="field" type="password" placeholder="••••••••" autocomplete="current-password" />
        </label>
        <button type="submit" class="btn btn-primary submit" :disabled="!email || !password">Войти</button>
      </form>
      <div class="divider"><span>или</span></div>
      <div class="socials">
        <button type="button" class="social" aria-label="VK">VK</button>
        <button type="button" class="social" aria-label="Google">G</button>
        <button type="button" class="social" aria-label="Telegram">TG</button>
      </div>
      <p class="muted small">Нет аккаунта? <a href="#" @click.prevent="router.push('/')">Зарегистрироваться</a></p>
    </div>
  </div>
</template>

<style scoped>
.auth {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 60px;
}

.auth-card {
  width: min(400px, 100%);
  padding: 30px;
  text-align: center;
}

.logo {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: var(--gradient);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #fff;
  margin-bottom: 16px;
  box-shadow: var(--shadow-accent);
}

.auth-card h1 {
  font-size: 24px;
  font-weight: 800;
  background: linear-gradient(135deg, #c4b5fd, #f0abfc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.auth-card > p {
  margin-top: 6px;
  font-size: 13px;
}

.form {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  text-align: left;
}

.label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
}

.submit {
  margin-top: 6px;
  width: 100%;
  padding: 13px;
}

.divider {
  margin: 20px 0;
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--text-dim);
  font-size: 12px;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

.socials {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.social {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: 0.2s ease;
}

.social:hover {
  background: var(--accent-soft);
  border-color: rgba(168, 85, 247, 0.5);
}

.small {
  margin-top: 18px;
  font-size: 12.5px;
}

.small a {
  color: #c4b5fd;
}
</style>
