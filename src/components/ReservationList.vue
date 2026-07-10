<script setup lang="ts">
import type { Reservation } from "@/types/domain";
import { formatShortDate } from "@/utils/date";
defineProps<{ reservations: Reservation[] }>();
</script>
<template>
  <section class="panel">
    <p class="eyebrow">Sua agenda</p>
    <h2>Próximas reservas</h2>
    <p v-if="!reservations.length" class="empty">Você ainda não tem reservas futuras.</p>
    <ul v-else>
      <li v-for="reservation in reservations" :key="reservation.id">
        <span>{{ formatShortDate(reservation.date) }}</span
        ><b>Quiosque {{ reservation.kioskNumber }}</b>
      </li>
    </ul>
  </section>
</template>
<style scoped>
.panel {
  padding: 1.3rem;
  background: white;
  border: 1px solid var(--line);
  border-radius: 1rem;
}
.eyebrow {
  margin: 0;
  color: var(--green-dark);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.panel h2 {
  margin: 0.4rem 0 1rem;
  font: 1.35rem var(--display);
}
.empty {
  color: var(--muted);
  font-size: 0.9rem;
}
.panel ul {
  display: grid;
  gap: 0.65rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.panel li {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--line);
  font-size: 0.9rem;
}
.panel li span {
  color: var(--muted);
  text-transform: capitalize;
}
</style>
