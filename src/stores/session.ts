import { defineStore } from "pinia";
import { api } from "@/services/api";
import type { MemberProfile } from "@/types/domain";

export const useSessionStore = defineStore("session", {
  state: () => ({ member: null as MemberProfile | null }),
  getters: { isAuthenticated: (state) => state.member !== null },
  actions: {
    async hydrate() {
      this.member = (await api.getSession())?.member ?? null;
    },
    async login(username: string, memberId: string, password: string) {
      this.member = (await api.login(username, memberId, password)).member;
    },
    async changePassword(password: string, confirmation: string) {
      this.member = (await api.changePassword(password, confirmation)).member;
    },
    logout() {
      void api.logout();
      this.member = null;
    },
  },
});
