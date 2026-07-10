<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import AppHeader from "@/components/AppHeader.vue";
import MonthNavigator from "@/components/MonthNavigator.vue";
import CalendarGrid from "@/components/CalendarGrid.vue";
import AvailabilityLegend from "@/components/AvailabilityLegend.vue";
import ReservationList from "@/components/ReservationList.vue";
import EventList from "@/components/EventList.vue";
import { useReservationsStore } from "@/stores/reservations";
import { useSessionStore } from "@/stores/session";
import type { CalendarCell } from "@/types/domain";
const session = useSessionStore(),
  store = useReservationsStore(),
  router = useRouter();
const now = new Date();
const year = ref(now.getFullYear()),
  month = ref(now.getMonth()),
  loading = ref(true);
async function load() {
  if (!session.member) return;
  loading.value = true;
  await store.loadDashboard(session.member.id, year.value, month.value);
  loading.value = false;
}
async function changeMonth(nextYear: number, nextMonth: number) {
  year.value = nextYear;
  month.value = nextMonth;
  await load();
}
function select(cell: CalendarCell) {
  router.push(`/reservas/${cell.date}`);
}
onMounted(load);
</script>
<template>
  <AppHeader />
  <main class="dashboard">
    <section class="hero">
      <p class="eyebrow">Reservas de quiosque</p>
      <h1>Olá, {{ session.member?.name.split(" ")[0] }}.</h1>
      <p>Escolha um dia disponível para reservar seu espaço.</p>
    </section>
    <div class="layout">
      <section class="calendar-card">
        <MonthNavigator :year="year" :month="month" @change="changeMonth" />
        <div v-if="loading" class="loading">Carregando calendário…</div>
        <CalendarGrid v-else :cells="store.calendar" @select="select" />
        <AvailabilityLegend />
      </section>
      <aside>
        <ReservationList :reservations="store.reservations" />
        <EventList :events="store.events" />
      </aside>
    </div>
  </main>
</template>
<style scoped>
.dashboard {
  width: min(100% - 2rem, 76rem);
  margin: 1.5rem auto 4rem;
}

.hero {
  margin-bottom: 1.8rem;
}

.eyebrow {
  margin: 0;
  color: var(--green-dark);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.hero h1 {
  margin: 0.35rem 0;
  font: clamp(2.2rem, 5vw, 4rem) var(--display);
}

.hero p:last-child {
  margin: 0;
  color: var(--muted);
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(15rem, 0.75fr);
  gap: 1.2rem;
}

.calendar-card {
  padding: clamp(1rem, 3vw, 1.6rem);
  background: white;
  border: 1px solid var(--line);
  border-radius: 1rem;
  box-shadow: var(--shadow);
}

.calendar-card :deep(.navigator) {
  margin-bottom: 1.2rem;
}

.loading {
  min-height: 18rem;
  display: grid;
  place-items: center;
  color: var(--muted);
}

aside {
  display: grid;
  align-content: start;
  gap: 1.2rem;
}

@media (max-width: 780px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
