import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import CalendarGrid from "./CalendarGrid.vue";
import type { CalendarCell } from "@/types/domain";

const cells: CalendarCell[] = Array.from({ length: 42 }, (_, index) => ({
  date: `2026-07-${String(index + 1).padStart(2, "0")}`,
  day: index + 1,
  inCurrentMonth: index === 0,
  status: index === 0 ? "available" : "closed",
  reservations: 0,
}));

describe("CalendarGrid", () => {
  it("emits a selectable day and disables unavailable days", async () => {
    const wrapper = mount(CalendarGrid, { props: { cells } });
    const buttons = wrapper.findAll("button");
    await buttons[0]?.trigger("click");
    expect(wrapper.emitted("select")?.[0]?.[0]).toEqual(cells[0]);
    expect(buttons[1]?.attributes("disabled")).toBeDefined();
  });
});
