import { describe, expect, it } from "vitest";
import { getCalendarCells } from "./date";

describe("getCalendarCells", () => {
  it("always renders six complete weeks beginning on Monday", () => {
    const cells = getCalendarCells(2026, 6, () => ({ status: "available", reservations: 0 }));
    expect(cells).toHaveLength(42);
    expect(cells[0]?.date).toBe("2026-06-29");
    expect(cells[41]?.date).toBe("2026-08-09");
  });
});
