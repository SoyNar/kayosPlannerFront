import { inject, Injectable } from "@angular/core";
import { ScheduleDraftStore } from "../store/schedule-draft-store";
import { BlockScheduleStore } from "../store/block-schedule.store";
import { SpaceStateService } from "../../tasks/services/space-state.service";
import { ScheduleWeekService } from "./schedule-week.service";
import { ScheduleGeometryService } from "./schedule-geometry.service";
import { Anchor, ScheduleBlockDTO } from "../models/schedule-models";
import { Observable } from "rxjs";
import { toHHmm, toMin } from "../utils/schedule-date.utils";

@Injectable ({providedIn:'root'})

export class ScheduleBlockActions {

    private store = inject(BlockScheduleStore);
  private draftStore = inject(ScheduleDraftStore);
  private spaces = inject(SpaceStateService);
  private week = inject(ScheduleWeekService);
  private geo = inject(ScheduleGeometryService);

  openNew(dayIndex: number, startTime: string, anchor: Anchor) {
    this.draftStore.open({
      dayIndex,
      blockDate: this.week.dateOfDay(dayIndex),
      startTime,
      endTime: this.geo.defaultEnd(startTime),
      title: '',
      categoryId: null,
      mode: 'date',
      note: ''
    }, anchor);
  }

  openExisting(b: ScheduleBlockDTO, dayIndex: number, anchor: Anchor) {
    this.draftStore.open({
      id: b.id,
      dayIndex,
      blockDate: b.blockDate ?? this.week.dateOfDay(dayIndex),
      startTime: b.startTime.slice(0, 5),
      endTime: b.endTime.slice(0, 5),
      title: b.title,
      categoryId: b.category.id,
      mode: b.weekday !== null ? 'weekday' : 'date',
      note: b.note ?? ''
    }, anchor);
  }

  /** Mueve un bloque manteniendo su duración. */
  move(b: ScheduleBlockDTO, newStartTime: string, newDayIndex: number): Observable<ScheduleBlockDTO> | null {
    const spaceId = this.spaces.activeSpaceId();
    if (spaceId === null || newDayIndex < 0) return null;

    const duration = toMin(b.endTime) - toMin(b.startTime);
    const isWeekday = b.weekday !== null;

    return this.store.update(b.id, {
      title: b.title,
      startTime: newStartTime,
      endTime: toHHmm(toMin(newStartTime) + duration),
      weekday: isWeekday ? newDayIndex : null,
      blockDate: isWeekday ? null : this.week.dateOfDay(newDayIndex),
      note: b.note,
      spaceId,
      categoryId: b.category.id
    });
  }
}