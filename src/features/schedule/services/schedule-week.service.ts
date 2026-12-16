import { computed, Inject, Injectable, signal } from "@angular/core";
import { isoWeek, mondayOf, sameDay, toIsoDate } from "../utils/schedule-date.utils";
import { DAYS, MON, MONTHS } from "../const/schedule-const";
import { ScheduleBlockDTO } from "../models/schedule-models";

@Injectable({providedIn:'root'})

export class ScheduleWeekService {

      readonly weekStart = signal(mondayOf(new Date()));

      readonly monthLabel = computed(() =>
    `${MONTHS[this.weekStart().getMonth()]} ${this.weekStart().getFullYear()}`);

        readonly weekNumber = computed(() => isoWeek(this.weekStart()));

        readonly days = computed(() => {
    const start = this.weekStart();
    return DAYS.map((label, i) => {
      const date = this.addDays(start, i);
      return { label, num: date.getDate(), isToday: sameDay(date, new Date()) };
    });
});

dateOfDay(dayIndex: number): string {
    return toIsoDate(this.addDays(this.weekStart(), dayIndex));
  }

  /** 0 = lunes … 6 = domingo, o null si el bloque cae fuera de la semana. */
  dayIndexOf(b: ScheduleBlockDTO): number | null {
    if (b.weekday !== null) return b.weekday;
    if (!b.blockDate) return null;
    const [y, m, d] = b.blockDate.split('-').map(Number);
    const diff = Math.round(
      (new Date(y, m - 1, d).getTime() - this.weekStart().getTime()) / 86_400_000);
    return diff >= 0 && diff <= 6 ? diff : null;
  }

  private addDays(date: Date, n: number): Date {
    const d = new Date(date);
    d.setDate(d.getDate() + n);
    return d;
  }

  readonly rangeLabel = computed(() => {
  const start = this.weekStart();
  const end = this.addDays(start, 6);
  return `${start.getDate()}–${end.getDate()} ${MON[end.getMonth()]}`;
});

}