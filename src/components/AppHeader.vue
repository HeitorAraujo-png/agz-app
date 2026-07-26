<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import BrandMark from "./BrandMark.vue";
import AppButton from "./AppButton.vue";
import { useSessionStore } from "@/stores/session";
const store = useSessionStore();
const router = useRouter();
const canManage = computed(() => store.member?.level !== "Usuário");
const canManageUsers = computed(() =>
  ["Administrador", "Presidente", "Super Administrador"].includes(store.member?.level ?? ""),
);
function logout() {
  store.logout();
  router.push("/login");
}
</script>
<template>
  <header>
    <RouterLink to="/reservas"><BrandMark /></RouterLink>
    <nav v-if="canManage" aria-label="Administração">
      <RouterLink to="/dashboard">Dashboard</RouterLink>
      <RouterLink to="/dependentes">Dependentes</RouterLink>
      <RouterLink to="/eventos">Eventos</RouterLink>
      <RouterLink v-if="canManageUsers" to="/usuarios">Usuários</RouterLink>
    </nav>
    <div class="member" v-if="store.member">
      <span
        ><b>{{ store.member.name }}</b
        ><small>{{ store.member.level }}</small></span
      ><AppButton variant="secondary" @click="logout">Sair</AppButton>
    </div>
  </header>
</template>
<style scoped>
header {
  width: min(100% - 2rem, 76rem);
  margin: 0 auto;
  min-height: 5.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
nav {
  display: flex;
  gap: 1rem;
  margin-left: auto;
}
nav a {
  color: var(--muted);
  font-size: 0.85rem;
  font-weight: 700;
}
nav a.router-link-active {
  color: var(--green-dark);
}
.member {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.member span {
  display: grid;
  text-align: right;
}
.member b {
  font-size: 0.9rem;
}
.member small {
  color: var(--muted);
  font-size: 0.75rem;
}
a {
  color: inherit;
  text-decoration: none;
}
@media (max-width: 480px) {
  .member span {
    display: none;
  }
  nav {
    gap: 0.6rem;
  }
  nav a {
    font-size: 0.75rem;
  }
}
</style>
