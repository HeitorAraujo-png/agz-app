<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import AuthLayout from "@/components/AuthLayout.vue";
import AppButton from "@/components/AppButton.vue";
import AlertMessage from "@/components/AlertMessage.vue";
import { useSessionStore } from "@/stores/session";
const username = ref(""),
  memberId = ref(""),
  password = ref(""),
  error = ref(""),
  loading = ref(false);
const router = useRouter(),
  session = useSessionStore();
async function submit() {
  error.value = "";
  loading.value = true;
  try {
    await session.login(username.value, memberId.value, password.value);
    await router.push(session.member?.mustChangePassword ? "/trocar-senha" : "/reservas");
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : "Não foi possível entrar.";
  } finally {
    loading.value = false;
  }
}
</script>
<template>
  <AuthLayout>
    <form @submit.prevent="submit">
      <p class="eyebrow">Acesso do associado</p>
      <h2>Boas-vindas.</h2>
      <p class="description">Entre para organizar seu próximo momento na AGZ.</p>
      <AlertMessage v-if="error" :message="error" /><label
        >Nome de usuário<input v-model="username" autocomplete="username" required /></label
      ><label>Matrícula<input v-model="memberId" inputmode="numeric" required /></label
      ><label
        >Senha<input v-model="password" type="password" autocomplete="current-password" required
      /></label>
      <AppButton type="submit" :loading="loading">Entrar</AppButton>
      <RouterLink class="link" to="/recuperar-senha">Esqueci minha senha</RouterLink>
    </form>
  </AuthLayout>
</template>
<style scoped>
form {
  display: grid;
  gap: 1rem;
}

.eyebrow {
  margin: 0;
  color: var(--green-dark);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h2 {
  margin: -0.4rem 0 0;
  font: 2.3rem var(--display);
}

.description {
  margin: -0.5rem 0 0.5rem;
  color: var(--muted);
  line-height: 1.5;
}

label {
  display: grid;
  gap: 0.4rem;
  font-size: 0.86rem;
  font-weight: 700;
}

input {
  min-height: 2.8rem;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--line);
  border-radius: 0.65rem;
  font: inherit;
}

.link {
  color: var(--green-dark);
  font-size: 0.9rem;
  text-align: center;
}

</style>
