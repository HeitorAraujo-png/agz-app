<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppButton from '@/components/AppButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import { api } from '@/services/api'
import { monthLabel } from '@/utils/date'
import type { DashboardMetrics } from '@/types/domain'

const now = new Date()
const year = ref(now.getFullYear())
const month = ref(now.getMonth() + 1)
const metrics = ref<DashboardMetrics | null>(null)
const error = ref('')
const loading = ref(false)
const selectedMonth = computed(() => monthLabel(year.value, month.value - 1))
const months = Array.from({ length: 12 }, (_, index) => ({ value: index + 1, label: monthLabel(2026, index).replace(' de 2026', '') }))
const years = Array.from({ length: 6 }, (_, index) => now.getFullYear() - 2 + index)

async function load() {
  error.value = ''
  loading.value = true
  try {
    metrics.value = await api.getDashboard(year.value, month.value)
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Não foi possível carregar as métricas.'
  } finally {
    loading.value = false
  }
}
onMounted(load)
</script>

<template>
  <AppHeader />
  <main class="dashboard">
    <section class="heading">
      <p class="eyebrow">Visão administrativa</p>
      <h1>Dashboard</h1>
      <p>Acompanhe a ocupação e a agenda da AGZ em {{ selectedMonth }}.</p>
    </section>
    <section class="filters" aria-label="Filtros do dashboard">
      <label>Mês<select v-model.number="month"><option v-for="item in months" :key="item.value" :value="item.value">{{ item.label }}</option></select></label>
      <label>Ano<select v-model.number="year"><option v-for="item in years" :key="item" :value="item">{{ item }}</option></select></label>
      <AppButton :loading="loading" @click="load">Atualizar</AppButton>
    </section>
    <AlertMessage v-if="error" :message="error" />
    <section v-if="metrics" class="metrics" aria-label="Métricas do período">
      <article><span>Reservas</span><strong>{{ metrics.reservations }}</strong><small>No mês selecionado</small></article>
      <article><span>Ocupação</span><strong>{{ metrics.occupancyRate }}%</strong><small>Dos espaços reserváveis</small></article>
      <article><span>Vagas livres</span><strong>{{ metrics.availableSlots }}</strong><small>Quiosques ainda disponíveis</small></article>
      <article><span>Eventos</span><strong>{{ metrics.events }}</strong><small>No mês selecionado</small></article>
      <article class="members"><span>Associados ativos</span><strong>{{ metrics.activeMembers }}</strong><small>Total cadastrado</small></article>
    </section>
    <div v-else-if="loading" class="loading">Carregando métricas…</div>
  </main>
</template>

<style scoped>
.dashboard { width: min(100% - 2rem, 76rem); margin: 1.5rem auto 4rem; }.heading { margin-bottom: 1.5rem; }.eyebrow { margin: 0; color: var(--green-dark); font-size: .72rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }.heading h1 { margin: .35rem 0; font: clamp(2.2rem, 5vw, 4rem) var(--display); }.heading p:last-child { margin: 0; color: var(--muted); text-transform: capitalize; }.filters { display: flex; flex-wrap: wrap; align-items: end; gap: .85rem; padding: 1rem; margin-bottom: 1.25rem; background: white; border: 1px solid var(--line); border-radius: 1rem; }.filters label { display: grid; gap: .35rem; min-width: 10rem; font-size: .8rem; font-weight: 800; }.filters select { min-height: 2.75rem; padding: .5rem .65rem; border: 1px solid var(--line); border-radius: .65rem; background: white; font: inherit; }.metrics { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 1rem; }.metrics article { grid-column: span 3; min-height: 10rem; display: grid; align-content: space-between; padding: 1.25rem; background: white; border: 1px solid var(--line); border-radius: 1rem; box-shadow: var(--shadow); }.metrics article:first-child { background: var(--ink); color: white; }.metrics .members { grid-column: span 4; }.metrics span { color: var(--muted); font-size: .8rem; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; }.metrics article:first-child span,.metrics article:first-child small { color: #c3d9c6; }.metrics strong { font: clamp(2.3rem, 5vw, 3.6rem) var(--display); }.metrics small { color: var(--muted); }.loading { padding: 4rem; color: var(--muted); text-align: center; } @media (max-width: 800px) { .metrics article,.metrics .members { grid-column: span 6; } } @media (max-width: 520px) { .filters label,.filters :deep(.button) { width: 100%; }.metrics article,.metrics .members { grid-column: span 12; } }
</style>
