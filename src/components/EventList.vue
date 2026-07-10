<script setup lang="ts">
import type { ClubEvent } from "@/types/domain";
import { formatShortDate } from "@/utils/date";
defineProps<{ events: ClubEvent[] }>();
</script>
<template>
  <section class="panel">
    <p class="eyebrow">No clube</p>
    <h2>Próximos eventos</h2>
    <p v-if="!events.length" class="empty">Nenhum evento programado.</p>
    <ul v-else>
      <li v-for="event in events" :key="event.id">
        <b>{{ event.name }}</b
        ><span>{{ formatShortDate(event.date) }}</span>
      </li>
    </ul>
  </section>
</template>
<style scoped>
.panel {
  padding: 1.3rem;
  background: var(--ink);
  color: white;
  border-radius: 1rem;
}
.eyebrow {
  margin: 0;
  color: #b4d6b7;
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
  color: #d1dbd2;
  font-size: 0.9rem;
}
.panel ul {
  display: grid;
  gap: 0.7rem;
  padding: 0;
  margin: 0;
  list-style: none;
}
.panel li {
  display: grid;
  gap: 0.2rem;
  padding-top: 0.7rem;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  font-size: 0.9rem;
}
.panel li span {
  color: #c9d8ca;
  font-size: 0.8rem;
  text-transform: capitalize;
}
</style>
