<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import AppHeader from "@/components/AppHeader.vue";
import AppButton from "@/components/AppButton.vue";
import AlertMessage from "@/components/AlertMessage.vue";
import AppToast from "@/components/AppToast.vue";
import KioskSelector from "@/components/KioskSelector.vue";
import DependentSelector from "@/components/DependentSelector.vue";
import { api } from "@/services/api";
import { useReservationsStore } from "@/stores/reservations";
import { useSessionStore } from "@/stores/session";
import { formatLongDate } from "@/utils/date";
import type { Reservation } from "@/types/domain";
const route = useRoute(),
  router = useRouter(),
  session = useSessionStore(),
  store = useReservationsStore();
const date = computed(() => String(route.params.date));
const kiosks = ref<number[]>([]),
  existing = ref<Reservation | null>(null),
  selectedKiosk = ref<number | null>(null),
  selectedDependents = ref<number[]>([]),
  error = ref(""),
  success = ref(""),
  loading = ref(true),
  saving = ref(false);
async function load() {
  if (!session.member || !/^\d{4}-\d{2}-\d{2}$/.test(date.value))
    return router.replace("/reservas");
  loading.value = true;
  existing.value = await api.getReservationForDate(session.member.id, date.value);
  kiosks.value = existing.value ? [] : await api.getAvailableKiosks(date.value);
  if (existing.value) selectedDependents.value = existing.value.dependentIds;
  if (!store.dependents.length) store.dependents = await api.getDependents();
  loading.value = false;
}
async function reserve() {
  if (!session.member || selectedKiosk.value === null) {
    error.value = "Escolha um quiosque para continuar.";
    return;
  }
  error.value = "";
  saving.value = true;
  try {
    await store.reserve(
      session.member.id,
      date.value,
      selectedKiosk.value,
      selectedDependents.value,
    );
    success.value = "Reserva confirmada!";
    await load();
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : "Não foi possível confirmar a reserva.";
  } finally {
    saving.value = false;
  }
}
async function cancel() {
  if (!session.member || !existing.value || !confirm("Deseja cancelar esta reserva?")) return;
  saving.value = true;
  try {
    await store.cancel(session.member.id, existing.value.id);
    success.value = "Reserva cancelada com sucesso.";
    await load();
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : "Não foi possível cancelar.";
  } finally {
    saving.value = false;
  }
}
onMounted(load);
</script>
<template>
  <AppHeader />
  <main class="reservation-page">
    <RouterLink class="back" to="/reservas">← Voltar ao calendário</RouterLink>
    <section class="card">
      <p class="eyebrow">Reserva de quiosque</p>
      <h1>{{ formatLongDate(date) }}</h1>
      <p class="description">A reserva inclui você e até nove dependentes cadastrados.</p>
      <div v-if="loading" class="loading">Verificando disponibilidade…</div>
      <template v-else>
        <AlertMessage v-if="error" :message="error" />
        <section v-if="existing" class="existing">
          <p class="eyebrow">Reserva confirmada</p>
          <h2>Quiosque {{ existing.kioskNumber }}</h2>
          <p v-if="existing.dependentIds.length">
            {{ existing.dependentIds.length }} dependente(s) incluído(s).
          </p>
          <p v-else>Você reservou este espaço apenas para si.</p>
          <AppButton variant="danger" :loading="saving" @click="cancel">Cancelar reserva</AppButton>
        </section>
        <section v-else-if="!kiosks.length" class="unavailable">
          <h2>Data indisponível</h2>
          <p>Este dia está fechado, reservado para um evento ou já não tem quiosques livres.</p>
        </section>
        <form v-else @submit.prevent="reserve">
          <KioskSelector v-model="selectedKiosk" :kiosks="kiosks" />
          <DependentSelector v-model="selectedDependents" :dependents="store.dependents" />
          <aside class="notice">
            Convidados que não são dependentes devem ser combinados com a administração da AGZ.
          </aside>
          <AppButton type="submit" :loading="saving">Confirmar reserva</AppButton>
        </form>
      </template>
    </section>
  </main>
  <AppToast v-if="success" :message="success" @close="success = ''" />
</template>
<style scoped>
.reservation-page {
  width: min(100% - 2rem, 48rem);
  margin: 1.5rem auto 4rem;
}

.back {
  color: var(--green-dark);
  font-size: 0.9rem;
  text-decoration: none;
}

.card {
  margin-top: 1rem;
  padding: clamp(1.2rem, 4vw, 2.2rem);
  background: white;
  border: 1px solid var(--line);
  border-radius: 1.2rem;
  box-shadow: var(--shadow);
}

.eyebrow {
  margin: 0;
  color: var(--green-dark);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h1 {
  margin: 0.4rem 0;
  font: clamp(2rem, 6vw, 3.4rem)/1 var(--display);
  text-transform: capitalize;
}

.description {
  margin: 0 0 1.5rem;
  color: var(--muted);
}

.loading {
  padding: 3rem;
  text-align: center;
  color: var(--muted);
}

form {
  display: grid;
  gap: 1.5rem;
}

.notice {
  padding: 0.9rem;
  border-radius: 0.7rem;
  background: var(--cream);
  color: var(--muted);
  font-size: 0.86rem;
  line-height: 1.5;
}

.existing,
.unavailable {
  padding: 1.25rem;
  border-radius: 0.8rem;
  background: #edf6ee;
}

.unavailable {
  background: #f4eff5;
}

.existing h2,
.unavailable h2 {
  margin: 0.35rem 0;
  font: 1.7rem var(--display);
}

.existing p,
.unavailable p {
  color: var(--muted);
}

.existing :deep(.button) {
  margin-top: 0.5rem;
}
</style>
