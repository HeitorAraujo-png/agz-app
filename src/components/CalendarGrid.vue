<script setup lang="ts">
import type { CalendarCell } from "@/types/domain";
import { WEEKDAY_LABELS } from "@/utils/date";
defineProps<{ cells: CalendarCell[] }>();
const emit = defineEmits<{ select: [cell: CalendarCell] }>();
const labels: Record<CalendarCell["status"], string> = {
  available: "Disponível",
  partial: "Disponibilidade parcial",
  full: "Lotado",
  closed: "Fechado",
  event: "Evento",
  rental: "Locação",
  past: "Data passada",
};
function selectable(cell: CalendarCell) {
  return cell.inCurrentMonth && ["available", "partial"].includes(cell.status);
}
</script>
<template>
  <div class="weekdays" aria-hidden="true">
    <span v-for="day in WEEKDAY_LABELS" :key="day">{{ day }}</span>
  </div>
  <div class="calendar" aria-label="Calendário de reservas">
    <button
      v-for="cell in cells"
      :key="cell.date"
      :disabled="!selectable(cell)"
      :aria-label="`${cell.day}: ${labels[cell.status]}`"
      :class="['day', `day--${cell.status}`, { muted: !cell.inCurrentMonth }]"
      @click="emit('select', cell)"
    >
      <b>{{ cell.day }}</b
      ><small v-if="cell.inCurrentMonth && cell.reservations">{{ cell.reservations }}/5</small>
    </button>
  </div>
</template>
<style scoped>
.weekdays,
.calendar {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0.35rem;
}
.weekdays {
  margin-bottom: 0.35rem;
  color: var(--muted);
  font-size: 0.72rem;
  text-align: center;
}
.calendar {
  min-width: 0;
}
.day {
  aspect-ratio: 1;
  min-width: 0;
  border: 0;
  border-radius: 0.65rem;
  display: grid;
  place-content: center;
  gap: 0.05rem;
  background: #e7f2e9;
  color: var(--ink);
  cursor: pointer;
}
.day b {
  font-size: clamp(0.75rem, 2vw, 1rem);
}
.day small {
  font-size: 0.58rem;
}
.day--partial {
  background: #f8e8c6;
}
.day--full {
  background: #f8d8d5;
  color: #85342d;
}
.day--closed,
.day--event,
.day--rental,
.day--past {
  background: #eeeaf1;
  color: #81778c;
}
.day--event {
  background: #dfe6fb;
  color: #3e5790;
}
.day--rental {
  background: #eee2f3;
  color: #70437f;
}
.day.muted {
  opacity: 0.35;
}
.day:not(:disabled):hover {
  outline: 2px solid var(--green);
  outline-offset: 1px;
}
.day:disabled {
  cursor: not-allowed;
}
</style>
