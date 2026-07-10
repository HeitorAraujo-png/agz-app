<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "danger";
    type?: "button" | "submit";
    loading?: boolean;
  }>(),
  {
    variant: "primary",
    type: "button",
    loading: false,
  },
);
</script>
<template>
  <button :type="type" class="button" :class="`button--${variant}`" :disabled="loading">
    <span v-if="loading" class="spinner" aria-hidden="true" /><slot />
  </button>
</template>
<style scoped>
.button {
  min-height: 2.85rem;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  border: 1px solid transparent;
  border-radius: 0.75rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 0.15s,
    background 0.15s;
}
.button:hover:not(:disabled) {
  transform: translateY(-1px);
}
.button:disabled {
  opacity: 0.7;
  cursor: wait;
}
.button--primary {
  background: var(--green);
  color: white;
}
.button--primary:hover {
  background: var(--green-dark);
}
.button--secondary {
  background: transparent;
  border-color: var(--line);
  color: var(--ink);
}
.button--secondary:hover {
  background: var(--cream);
}
.button--danger {
  background: var(--danger-bg);
  color: var(--danger);
}
.spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
