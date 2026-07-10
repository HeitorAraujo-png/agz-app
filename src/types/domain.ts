export type DayStatus = "available" | "partial" | "full" | "closed" | "event" | "rental" | "past";

export interface MemberProfile {
  id: string;
  name: string;
  email: string;
  level: "Usuário" | "Organizador";
  mustChangePassword: boolean;
}

export interface Session {
  member: MemberProfile;
}

export interface Dependent {
  id: number;
  name: string;
}

export interface Reservation {
  id: string;
  memberId: string;
  date: string;
  kioskNumber: number;
  dependentIds: number[];
  active: boolean;
}

export interface ClubEvent {
  id: string;
  name: string;
  date: string;
}

export interface Rental {
  id: string;
  name: string;
  dates: string[];
}

export interface CalendarCell {
  date: string;
  day: number;
  inCurrentMonth: boolean;
  status: DayStatus;
  reservations: number;
}

export interface DemoDatabase {
  reservations: Reservation[];
  dependents: Dependent[];
  events: ClubEvent[];
  rentals: Rental[];
}
