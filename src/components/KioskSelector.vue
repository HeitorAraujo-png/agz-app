<script setup lang="ts">
defineProps<{ kiosks: number[]; modelValue: number | null }>();
const emit = defineEmits<{ "update:modelValue": [value: number] }>();
</script>
<template>
  <fieldset>
    <legend>Escolha seu quiosque</legend>
    <div class="options">
      <button
        v-for="kiosk in kiosks"
        :key="kiosk"
        type="button"
        :class="{ selected: modelValue === kiosk }"
        @click="emit('update:modelValue', kiosk)"
      >
        Quiosque <b>{{ kiosk }}</b>
      </button>
    </div>
  </fieldset>
</template>
<style scoped>
fieldset {
  border: 0;
  padding: 0;
  margin: 0;
}
legend {
  margin-bottom: 0.7rem;
  font-weight: 750;
}
.options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
  gap: 0.6rem;
}
.options button {
  padding: 0.8rem;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  background: white;
  color: var(--ink);
  cursor: pointer;
}
.options button.selected {
  color: white;
  background: var(--green);
  border-color: var(--green);
}
</style>
