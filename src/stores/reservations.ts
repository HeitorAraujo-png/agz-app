import { defineStore } from "pinia";
import { api } from "@/services/api";
import type { CalendarCell, ClubEvent, Dependent, Reservation } from "@/types/domain";

export const useReservationsStore = defineStore("reservations", {
  state: () => ({
    calendar: [] as CalendarCell[],
    reservations: [] as Reservation[],
    dependents: [] as Dependent[],
    events: [] as ClubEvent[],
  }),
  actions: {
    async loadDashboard(memberId: string, year: number, month: number) {
      const [calendar, reservations, dependents, events] = await Promise.all([
        api.getCalendar(year, month + 1),
        api.getReservations(memberId),
        api.getDependents(),
        api.getEvents(),
      ]);
      this.calendar = calendar;
      this.reservations = reservations;
      this.dependents = dependents;
      this.events = events;
    },
    async refreshCalendar(year: number, month: number) {
      this.calendar = await api.getCalendar(year, month + 1);
    },
    async reserve(memberId: string, date: string, kioskNumber: number, dependentIds: number[]) {
      await api.createReservation(memberId, date, kioskNumber, dependentIds);
      this.reservations = await api.getReservations(memberId);
    },
    async cancel(memberId: string, id: string) {
      await api.cancelReservation(id);
      this.reservations = await api.getReservations(memberId);
    },
  },
});
