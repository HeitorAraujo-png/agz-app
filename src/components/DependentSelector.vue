<script setup lang="ts">
import type { Dependent } from "@/types/domain";
defineProps<{ dependents: Dependent[]; modelValue: number[] }>();
const emit = defineEmits<{ "update:modelValue": [value: number[]] }>();
</script>
<template>
  <fieldset>
    <legend>Quem vai com você? <small>Até 9 dependentes</small></legend>
    <div class="dependents">
      <label v-for="dependent in dependents" :key="dependent.id"
        ><input
          type="checkbox"
          :value="dependent.id"
          :checked="modelValue.includes(dependent.id)"
          @change="
            emit(
              'update:modelValue',
              ($event.target as HTMLInputElement).checked
                ? [...modelValue, dependent.id]
                : modelValue.filter((id) => id !== dependent.id),
            )
          "
        /><span>{{ dependent.name }}</span></label
      >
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
small {
  color: var(--muted);
  font-weight: 400;
}
.dependents {
  display: grid;
  gap: 0.55rem;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
}
.dependents label {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.7rem;
  border: 1px solid var(--line);
  border-radius: 0.7rem;
  cursor: pointer;
}
.dependents input {
  accent-color: var(--green);
}
</style>
