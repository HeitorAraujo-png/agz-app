<template>
  <ul class="legend">
    <li><i class="available" />Livre</li>
    <li><i class="partial" />Parcial</li>
    <li><i class="full" />Lotado</li>
    <li><i class="blocked" />Indisponível</li>
  </ul>
</template>
<style scoped>
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem 1rem;
  padding: 0;
  margin: 1rem 0 0;
  list-style: none;
  color: var(--muted);
  font-size: 0.78rem;
}
.legend li {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}
.legend i {
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 50%;
}
.available {
  background: #86b794;
}
.partial {
  background: #e0ae4f;
}
.full {
  background: #d76257;
}
.blocked {
  background: #7b718c;
}
</style>
