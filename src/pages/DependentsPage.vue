<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppButton from '@/components/AppButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import AppToast from '@/components/AppToast.vue'
import { api } from '@/services/api'
import type { Dependent } from '@/types/domain'

const name = ref('')
const dependents = ref<Dependent[]>([])
const error = ref('')
const success = ref('')
const loading = ref(false)

async function load() {
  dependents.value = await api.getDependents()
}
async function submit() {
  error.value = ''
  loading.value = true
  try {
    const dependent = await api.createDependent(name.value)
    dependents.value.push(dependent)
    name.value = ''
    success.value = 'Dependente cadastrado com sucesso.'
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Não foi possível cadastrar o dependente.'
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
      <h1>Dependentes</h1>
      <p class="description">Cadastre as pessoas que podem ser incluídas nas reservas.</p>
      <form @submit.prevent="submit">
        <AlertMessage v-if="error" :message="error" />
        <label>Nome completo<input v-model="name" autocomplete="name" maxlength="255" required /></label>
        <AppButton type="submit" :loading="loading">Cadastrar dependente</AppButton>
      </form>
      <section class="list">
        <h2>Dependentes cadastrados</h2>
        <p v-if="!dependents.length">Nenhum dependente cadastrado.</p>
        <ul v-else><li v-for="dependent in dependents" :key="dependent.id">{{ dependent.name }}</li></ul>
      </section>
    </section>
  </main>
  <AppToast v-if="success" :message="success" @close="success = ''" />
</template>

<style scoped>
.page { width: min(100% - 2rem, 44rem); margin: 1.5rem auto 4rem; }.back { color: var(--green-dark); font-size: .9rem; }.card { margin-top: 1rem; padding: clamp(1.2rem, 4vw, 2.2rem); background: white; border: 1px solid var(--line); border-radius: 1.2rem; box-shadow: var(--shadow); }.eyebrow { margin: 0; color: var(--green-dark); font-size: .72rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; } h1 { margin: .35rem 0; font: clamp(2rem, 6vw, 3.25rem) var(--display); }.description { margin: 0 0 1.5rem; color: var(--muted); } form { display: grid; gap: 1rem; } label { display: grid; gap: .4rem; font-size: .86rem; font-weight: 700; } input { min-height: 2.8rem; padding: .6rem .75rem; border: 1px solid var(--line); border-radius: .65rem; font: inherit; }.list { margin-top: 2rem; padding-top: 1.4rem; border-top: 1px solid var(--line); }.list h2 { margin: 0; font: 1.45rem var(--display); }.list p { color: var(--muted); }.list ul { display: grid; gap: .55rem; padding: 0; list-style: none; }.list li { padding: .75rem; background: var(--cream); border-radius: .65rem; }
</style>
