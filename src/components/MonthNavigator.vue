<script setup lang="ts">
import { computed } from "vue";
import { monthLabel } from "@/utils/date";
const props = defineProps<{ year: number; month: number }>();
const emit = defineEmits<{ change: [year: number, month: number] }>();
const label = computed(() => monthLabel(props.year, props.month));
function move(amount: number) {
  const date = new Date(props.year, props.month + amount, 1);
  emit("change", date.getFullYear(), date.getMonth());
}
</script>
<template>
  <div class="navigator">
    <button aria-label="Mês anterior" @click="move(-1)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
    </button>
    <strong>{{ label }}</strong>
    <button aria-label="Próximo mês" @click="move(1)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg>
    </button>
  </div>
</template>
<style scoped>
.navigator {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr) 2.5rem;
  align-items: center;
  gap: 1rem;
  text-transform: capitalize;
}

.navigator strong {
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.navigator button {
  width: 2.5rem;
  height: 2.5rem;
  display: grid;
  place-items: center;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: white;
  color: var(--ink);
  cursor: pointer;
}

.navigator svg {
  width: 1.2rem;
  height: 1.2rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}
.navigator button:hover {
  background: var(--cream);
}
</style>
