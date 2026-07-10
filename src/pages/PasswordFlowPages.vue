<script setup lang="ts">
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import AuthLayout from "@/components/AuthLayout.vue";
import AppButton from "@/components/AppButton.vue";
import AlertMessage from "@/components/AlertMessage.vue";
import { api } from "@/services/api";
import { useSessionStore } from "@/stores/session";
const props = defineProps<{ mode: "change" | "request" | "sent" | "reset" | "done" }>();
const router = useRouter(),
  session = useSessionStore();
const email = ref(""),
  password = ref(""),
  confirmation = ref(""),
  error = ref(""),
  loading = ref(false);
const title = computed(
  () =>
    ({
      change: "Atualize sua senha",
      request: "Recupere seu acesso",
      sent: "Confira seu e-mail",
      reset: "Defina uma nova senha",
      done: "Senha atualizada",
    })[props.mode],
);
async function submit() {
  error.value = "";
  loading.value = true;
  try {
    if (props.mode === "change") {
      await session.changePassword(password.value, confirmation.value);
      await router.push("/reservas");
    }
    if (props.mode === "request") {
        await api.requestPasswordReset(email.value);
      await router.push("/recuperar-senha/enviado");
    }
    if (props.mode === "reset") {
        await api.resetPassword(String(router.currentRoute.value.params.token ?? ""), password.value, confirmation.value);
      await router.push("/senha-redefinida");
    }
  } catch (cause) {
    error.value =
      cause instanceof Error ? cause.message : "Não foi possível concluir a solicitação.";
  } finally {
    loading.value = false;
  }
}
</script>
<template>
  <AuthLayout>
    <section class="flow">
      <p class="eyebrow">{{ mode === "change" ? "Segurança da conta" : "Acesso do associado" }}</p>
      <h2>{{ title }}</h2>
      <template v-if="mode === 'sent'">
        <p>
          Se houver uma conta associada ao e-mail informado, você receberá um link de redefinição.
        </p>
        <RouterLink to="/login">
          <AppButton>Voltar ao login</AppButton>
        </RouterLink> </template
      ><template v-else-if="mode === 'done'">
        <p>Sua senha foi redefinida. Você já pode entrar novamente.</p>
        <RouterLink to="/login">
          <AppButton>Ir para o login</AppButton>
        </RouterLink>
      </template>
      <form v-else @submit.prevent="submit">
        <p class="description">
          {{
            mode === "request"
              ? "Informe seu e-mail cadastrado para receber o link de recuperação."
              : mode === "change"
                ? "Por segurança, escolha uma nova senha antes de continuar."
                : "Crie uma senha segura para concluir a recuperação."
          }}
        </p>
        <AlertMessage v-if="error" :message="error" /><label v-if="mode === 'request'"
          >E-mail<input v-model="email" type="email" autocomplete="email" required /></label
        ><template v-else
          ><label
            >Nova senha<input
              v-model="password"
              type="password"
              autocomplete="new-password"
              minlength="8"
              required /></label
          ><label
            >Confirme a senha<input
              v-model="confirmation"
              type="password"
              autocomplete="new-password"
              minlength="8"
              required /></label
        ></template>
        <AppButton type="submit" :loading="loading"
          >{{ mode === "request" ? "Enviar link" : "Salvar nova senha" }}
        </AppButton>
      </form>
      <RouterLink v-if="mode === 'request'" class="link" to="/login">Voltar ao login</RouterLink>
    </section>
  </AuthLayout>
</template>
<style scoped>
.flow,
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
  font: 2.2rem var(--display);
}

.description,
.flow > p:not(.eyebrow) {
  color: var(--muted);
  line-height: 1.55;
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
  text-align: center;
  font-size: 0.9rem;
}

.flow :deep(.button) {
  width: 100%;
}
</style>
