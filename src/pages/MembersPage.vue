<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import AppButton from '@/components/AppButton.vue'
import AlertMessage from '@/components/AlertMessage.vue'
import AppToast from '@/components/AppToast.vue'
import { api } from '@/services/api'

const username = ref('')
const memberId = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const level = ref<'USER' | 'ORGANIZER'>('USER')
const error = ref('')
const success = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    const { member } = await api.createMember({
      username: username.value,
      memberId: memberId.value,
      email: email.value,
      password: password.value,
      level: level.value,
      phone: phone.value || undefined,
    })
    username.value = ''
    memberId.value = ''
    email.value = ''
    phone.value = ''
    password.value = ''
    level.value = 'USER'
    success.value = `${member.name} foi cadastrado e deverá trocar a senha no primeiro acesso.`
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Não foi possível cadastrar o usuário.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AppHeader />
  <main class="page">
    <RouterLink to="/dashboard" class="back">← Voltar ao dashboard</RouterLink>
    <section class="card">
      <p class="eyebrow">Administração</p>
      <h1>Novo usuário</h1>
      <p class="description">Crie associados com acesso de usuário ou organizador.</p>
      <form @submit.prevent="submit">
        <AlertMessage v-if="error" :message="error" />
        <div class="grid">
          <label>Nome de usuário<input v-model="username" autocomplete="username" minlength="3" maxlength="80" required /></label>
          <label>Matrícula<input v-model="memberId" maxlength="10" required /></label>
          <label class="wide">E-mail<input v-model="email" type="email" autocomplete="email" required /></label>
          <label>Telefone <small>Opcional</small><input v-model="phone" inputmode="tel" maxlength="15" /></label>
          <label>Nível<select v-model="level"><option value="USER">Usuário</option><option value="ORGANIZER">Organizador</option></select></label>
          <label class="wide">Senha inicial<input v-model="password" type="password" autocomplete="new-password" minlength="8" required /></label>
        </div>
        <p class="hint">A senha precisa conter ao menos 8 caracteres, uma letra maiúscula, minúscula e um número.</p>
        <AppButton type="submit" :loading="loading">Criar usuário</AppButton>
      </form>
    </section>
  </main>
  <AppToast v-if="success" :message="success" @close="success = ''" />
</template>

<style scoped>
.page { width: min(100% - 2rem, 48rem); margin: 1.5rem auto 4rem; }.back { color: var(--green-dark); font-size: .9rem; }.card { margin-top: 1rem; padding: clamp(1.2rem, 4vw, 2.2rem); background: white; border: 1px solid var(--line); border-radius: 1.2rem; box-shadow: var(--shadow); }.eyebrow { margin: 0; color: var(--green-dark); font-size: .72rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; } h1 { margin: .35rem 0; font: clamp(2rem, 6vw, 3.25rem) var(--display); }.description { margin: 0 0 1.5rem; color: var(--muted); } form { display: grid; gap: 1rem; }.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }.wide { grid-column: 1 / -1; } label { display: grid; gap: .4rem; font-size: .86rem; font-weight: 700; } label small { color: var(--muted); font-weight: 400; } input,select { min-height: 2.8rem; padding: .6rem .75rem; border: 1px solid var(--line); border-radius: .65rem; background: white; font: inherit; }.hint { margin: 0; color: var(--muted); font-size: .8rem; line-height: 1.45; } @media (max-width: 550px) { .grid { grid-template-columns: 1fr; }.wide { grid-column: auto; } }
</style>
