<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppButton from '@/components/AppButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import AppToast from '@/components/AppToast.vue'
import { api } from '@/services/api'
import { formatShortDate } from '@/utils/date'
import type { ClubEvent } from '@/types/domain'

const name = ref('')
const date = ref('')
const events = ref<ClubEvent[]>([])
const error = ref('')
const success = ref('')
const loading = ref(false)

async function load() { events.value = await api.getEvents() }
async function submit() {
  error.value = ''
  loading.value = true
  try {
    const event = await api.createEvent(name.value, date.value)
    events.value.push(event)
    events.value.sort((a, b) => a.date.localeCompare(b.date))
    name.value = ''
    date.value = ''
    success.value = 'Evento cadastrado com sucesso.'
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Não foi possível cadastrar o evento.'
  } finally {
    loading.value = false
  }
}
onMounted(load)
</script>

<template>
  <AppHeader />
  <main class="page">
    <RouterLink to="/reservas" class="back">← Voltar às reservas</RouterLink>
    <section class="card">
      <p class="eyebrow">Organização</p>
      <h1>Eventos</h1>
      <p class="description">Eventos bloqueiam a data selecionada para novas reservas.</p>
      <form @submit.prevent="submit">
        <AlertMessage v-if="error" :message="error" />
        <label>Nome do evento<input v-model="name" maxlength="70" required /></label>
        <label>Data<input v-model="date" type="date" required /></label>
        <AppButton type="submit" :loading="loading">Cadastrar evento</AppButton>
      </form>
      <section class="list">
        <h2>Próximos eventos</h2>
        <p v-if="!events.length">Nenhum evento cadastrado.</p>
        <ul v-else><li v-for="event in events" :key="event.id"><b>{{ event.name }}</b><span>{{ formatShortDate(event.date) }}</span></li></ul>
      </section>
    </section>
  </main>
  <AppToast v-if="success" :message="success" @close="success = ''" />
</template>

<style scoped>
.page { width: min(100% - 2rem, 44rem); margin: 1.5rem auto 4rem; }.back { color: var(--green-dark); font-size: .9rem; }.card { margin-top: 1rem; padding: clamp(1.2rem, 4vw, 2.2rem); background: white; border: 1px solid var(--line); border-radius: 1.2rem; box-shadow: var(--shadow); }.eyebrow { margin: 0; color: var(--green-dark); font-size: .72rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; } h1 { margin: .35rem 0; font: clamp(2rem, 6vw, 3.25rem) var(--display); }.description { margin: 0 0 1.5rem; color: var(--muted); } form { display: grid; gap: 1rem; } label { display: grid; gap: .4rem; font-size: .86rem; font-weight: 700; } input { min-height: 2.8rem; padding: .6rem .75rem; border: 1px solid var(--line); border-radius: .65rem; font: inherit; }.list { margin-top: 2rem; padding-top: 1.4rem; border-top: 1px solid var(--line); }.list h2 { margin: 0; font: 1.45rem var(--display); }.list p { color: var(--muted); }.list ul { display: grid; gap: .55rem; padding: 0; list-style: none; }.list li { display: flex; justify-content: space-between; gap: 1rem; padding: .75rem; background: var(--cream); border-radius: .65rem; }.list span { color: var(--muted); font-size: .85rem; text-transform: capitalize; }
</style>
