import { CategoryColorKey } from "../../categories/models/color-category";
import { ScheduleBlockDTO } from "../models/schedule-models";
import { toMin } from "./schedule-date.utils";


export interface CategoryTotal { name: string; color: CategoryColorKey; hours: number; }

export function categoryTotals(blocks: ScheduleBlockDTO[]): CategoryTotal[] {
  const map = new Map<string, { name: string; color: CategoryColorKey; minutes: number }>();
  for (const b of blocks) {
    const prev = map.get(b.category.name)
      ?? { name: b.category.name, color: b.category.color, minutes: 0 };
    prev.minutes += toMin(b.endTime) - toMin(b.startTime);
    map.set(b.category.name, prev);
  }
  return [...map.values()].map(t => ({
    name: t.name, color: t.color, hours: Math.round(t.minutes / 60 * 10) / 10
  }));
}