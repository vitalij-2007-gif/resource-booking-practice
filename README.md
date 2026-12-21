# Сервис бронирования общих ресурсов

Вёрстка по макету Figma — **«Сервис бронирования ресурсов (вариант 2)»**
(тёмная тема, фиолетовые акценты).

- Макет: https://www.figma.com/design/N7y6vprM04PvIQ657aCFI1/
- Демо (GitHub Pages): https://vitalij-2007-gif.github.io/resource-booking-practice/
- Репозиторий: https://github.com/vitalij-2007-gif/resource-booking-practice

## Стек

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
- [Vue Router 4](https://router.vuejs.org/) (hash-режим — стабильно работает на GitHub Pages)
- [Vite 6](https://vite.dev/) — сборка

## Экраны

| Экран | Маршрут | Описание |
| --- | --- | --- |
| Каталог | `#/` | Hero-блок, поиск, фильтр по категориям, выбор даты и времени, сетка ресурсов |
| Карточка ресурса | `#/resource/:id` | Описание, характеристики, календарь, выбор времени и длительности, итог и бронирование |
| Мои брони | `#/bookings` | Список активных броней, переход к ресурсу, отмена |
| Профиль | `#/profile` | Данные пользователя, избранные ресурсы |
| Авторизация | `#/login` | Форма входа (визуальная часть) |

## Реализовано

- Адаптивная вёрстка (desktop + mobile, нижняя таб-панель на мобильных)
- Поиск и фильтрация по категориям
- Календарь с выбором даты, слоты времени, длительность (1–6 ч), расчёт стоимости
- Создание и отмена брони, сохранение в `localStorage`
- Избранное
- Моковые данные (бэкенд в задании не требовался — только вёрстка)

## Запуск

```bash
npm install
npm run dev      # локальная разработка
npm run build    # production-сборка в dist/
npm run preview  # предпросмотр сборки
```

## Деплой

Проект собирается в папку `docs/`, и GitHub Pages настроен на публикацию
из ветки `main`, каталог `/docs`:

```bash
npm run build -- --outDir docs --emptyOutDir
```

Затем изменения из `docs/` коммитятся в `main` — Pages обновляется автоматически.
Альтернатива: GitHub Actions (`.github/workflows/deploy.yml`), если в репозитории
включён Source = GitHub Actions.

## Структура

```
src/
  components/    AppHeader, AppTabbar, ResourceCard, CalendarPicker
  data/          ресурсы, категории, временные слоты
  views/         HomeView, ResourceView, BookingsView, ProfileView, LoginView
  store.js       реактивное состояние (брони, избранное)
  router.js      маршруты
  style.css      дизайн-токены и общие стили
docs/            собранная версия для GitHub Pages
```
