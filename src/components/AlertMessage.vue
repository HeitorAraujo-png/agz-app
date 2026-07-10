<script setup lang="ts">
defineProps<{ message: string; kind?: "error" | "success" }>();
</script>
<template>
  <p class="alert" :class="`alert--${kind ?? 'error'}`" role="alert">{{ message }}</p>
</template>
<style scoped>
.alert {
  margin: 0;
  padding: 0.75rem 0.9rem;
  border-radius: 0.65rem;
  font-size: 0.9rem;
}
.alert--error {
  color: #8c2638;
  background: #fff0f2;
}
.alert--success {
  color: #16633d;
  background: #e6f7ed;
}
</style>
