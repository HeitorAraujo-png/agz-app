import type { CalendarCell, DayStatus } from "@/types/domain";

export const WEEKDAY_LABELS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function fromIsoDate(value: string): Date {
  return new Date(`${value}T12:00:00`);
}

export function addDays(date: Date, amount: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

export function formatLongDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "full" }).format(fromIsoDate(value));
}

export function formatShortDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(
    fromIsoDate(value),
  );
}

export function monthLabel(year: number, month: number): string {
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(
    new Date(year, month, 1),
  );
}

export function getCalendarCells(
  year: number,
  month: number,
  getStatus: (date: string) => { status: DayStatus; reservations: number },
): CalendarCell[] {
  const firstDay = new Date(year, month, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const start = addDays(firstDay, -mondayOffset);

  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(start, index);
    const iso = toIsoDate(date);
    const state = getStatus(iso);
    return {
      date: iso,
      day: date.getDate(),
      inCurrentMonth: date.getMonth() === month,
      ...state,
    };
  });
}
