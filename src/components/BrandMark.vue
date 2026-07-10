<template>
  <div class="brand" aria-label="AGZ Associação">
    <img src="/agz-logo.png" alt="" />
    <span><b>AGZ</b><small>Associação</small></span>
  </div>
</template>

<style scoped>
.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--ink);
  font-size: 1.1rem;
  letter-spacing: 0.04em;
}
img {
  width: 2.7rem;
  height: 2.7rem;
  object-fit: contain;
}
span {
  display: grid;
  line-height: 1;
}
b {
  font-family: var(--display);
  font-size: 1.35rem;
  letter-spacing: 0.12em;
}
small {
  margin-top: 0.25rem;
  color: var(--muted);
  font-size: 0.62rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
</style>
