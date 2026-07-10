<script setup lang="ts">
import { onBeforeUnmount, onMounted } from "vue";

const props = withDefaults(defineProps<{ message: string; duration?: number }>(), {
  duration: 4000,
});
const emit = defineEmits<{ close: [] }>();

let timer: ReturnType<typeof setTimeout> | undefined;

onMounted(() => {
  timer = setTimeout(() => emit("close"), props.duration);
});

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <Teleport to="body">
    <aside class="toast" role="status" aria-live="polite">
      <span class="icon" aria-hidden="true">✓</span>
      <p>{{ message }}</p>
      <button type="button" aria-label="Fechar notificação" @click="emit('close')">×</button>
    </aside>
  </Teleport>
</template>

<style scoped>
.toast {
  position: fixed;
  z-index: 10;
  right: 1rem;
  bottom: 1rem;
  width: min(calc(100% - 2rem), 23rem);
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.7rem;
  padding: 0.9rem;
  color: #edf8ef;
  background: var(--ink);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 0.85rem;
  box-shadow: 0 16px 32px rgba(24, 45, 31, 0.26);
  animation: enter 0.22s ease-out;
}

.toast p {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 700;
}
.icon {
  display: grid;
  width: 1.45rem;
  height: 1.45rem;
  place-items: center;
  color: var(--ink);
  background: #a9d9ad;
  border-radius: 50%;
  font-weight: 900;
}
.toast button {
  width: 2rem;
  height: 2rem;
  border: 0;
  border-radius: 0.45rem;
  color: inherit;
  background: transparent;
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
}
.toast button:hover {
  background: rgba(255, 255, 255, 0.12);
}
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(0.75rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
