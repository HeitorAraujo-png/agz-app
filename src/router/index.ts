import { createRouter, createWebHistory } from "vue-router";
import { api } from "@/services/api";
import LoginPage from "@/pages/LoginPage.vue";
import DashboardPage from "@/pages/DashboardPage.vue";
import ReservationPage from "@/pages/ReservationPage.vue";
import PasswordFlowPages from "@/pages/PasswordFlowPages.vue";
import DependentsPage from "@/pages/DependentsPage.vue";
import EventsPage from "@/pages/EventsPage.vue";
import AdminDashboardPage from "@/pages/AdminDashboardPage.vue";
import MembersPage from "@/pages/MembersPage.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/login" },
    { path: "/login", component: LoginPage, meta: { public: true } },
    {
      path: "/recuperar-senha",
      component: PasswordFlowPages,
      props: { mode: "request" },
      meta: { public: true },
    },
    {
      path: "/recuperar-senha/enviado",
      component: PasswordFlowPages,
      props: { mode: "sent" },
      meta: { public: true },
    },
    {
      path: "/redefinir-senha/:token",
      component: PasswordFlowPages,
      props: { mode: "reset" },
      meta: { public: true },
    },
    {
      path: "/senha-redefinida",
      component: PasswordFlowPages,
      props: { mode: "done" },
      meta: { public: true },
    },
    { path: "/trocar-senha", component: PasswordFlowPages, props: { mode: "change" } },
    { path: "/reservas", component: DashboardPage },
    { path: "/reservas/:date", component: ReservationPage },
    { path: "/dependentes", component: DependentsPage, meta: { organizer: true } },
    { path: "/eventos", component: EventsPage, meta: { organizer: true } },
    { path: "/dashboard", component: AdminDashboardPage, meta: { organizer: true } },
    { path: "/usuarios", component: MembersPage, meta: { administrator: true } },
    { path: "/:pathMatch(.*)*", redirect: "/login" },
  ],
});

router.beforeEach(async (to) => {
  const session = await api.getSession();
  if (!to.meta.public && !session) return "/login";
  if (to.meta.public && session && to.path === "/login")
    return session.member.mustChangePassword ? "/trocar-senha" : "/reservas";
  if (session?.member.mustChangePassword && to.path !== "/trocar-senha") return "/trocar-senha";
  if (to.meta.organizer && session?.member.level === "Usuário") return "/reservas";
  if (
    to.meta.administrator &&
    !["Administrador", "Presidente", "Super Administrador"].includes(session?.member.level ?? "")
  )
    return "/reservas";
  return true;
});
export default router;
