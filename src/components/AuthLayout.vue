<template>
  <main class="auth-layout">
    <section class="intro">
      <BrandMark />
      <div>
        <p class="eyebrow">Espaço de convivência</p>
        <h1>Seu tempo de descanso começa aqui.</h1>
        <p>Organize reservas, acompanhe eventos e aproveite a AGZ com tranquilidade.</p>
      </div>
    </section>
    <section class="auth-card"><slot /></section>
  </main>
</template>
<script setup lang="ts">
import BrandMark from "./BrandMark.vue";
</script>
<style scoped>
.auth-layout {
  min-height: 100svh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(22rem, 0.8fr);
  background: var(--cream);
}
.intro {
  padding: clamp(2rem, 7vw, 7rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: linear-gradient(140deg, #d6ead7, #f4ead8);
}
.intro > div {
  max-width: 38rem;
}
.eyebrow {
  color: var(--green-dark);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font-size: 0.72rem;
}
.intro h1 {
  max-width: 11ch;
  margin: 0.4rem 0 1.2rem;
  font-family: var(--display);
  font-size: clamp(2.8rem, 6vw, 5.2rem);
  line-height: 0.96;
}
.intro p:last-child {
  max-width: 32rem;
  color: var(--muted);
  font-size: 1.1rem;
  line-height: 1.6;
}
.auth-card {
  align-self: center;
  width: min(100% - 2rem, 28rem);
  margin: 2rem auto;
  padding: clamp(1.5rem, 5vw, 3rem);
  background: white;
  border: 1px solid rgba(56, 83, 63, 0.1);
  border-radius: 1.35rem;
  box-shadow: var(--shadow);
}
@media (max-width: 760px) {
  .auth-layout {
    display: block;
  }
  .intro {
    min-height: 13rem;
    padding: 1.5rem;
  }
  .intro > div {
    margin-top: 2rem;
  }
  .intro h1 {
    font-size: 2.25rem;
  }
  .intro p:last-child {
    display: none;
  }
  .auth-card {
    margin: -1.2rem auto 2rem;
    position: relative;
  }
}
</style>
