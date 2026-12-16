import { Component, computed, DestroyRef, effect, inject, signal, untracked } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { Anchor, ScheduleBlockDTO, SlotDraft } from '../../models/schedule-models';
import { END_HOUR, START_HOUR } from '../../const/schedule-const';
import { SpaceStateService } from '../../../tasks/services/space-state.service';
import { BlockScheduleStore } from '../../store/block-schedule.store';
import { ScheduleGeometryService } from '../../services/schedule-geometry.service';
import { ScheduleBlockFormComponent } from './components/schedule-block-form/schedule-block-form.component';
import { ScheduleDraftStore } from '../../store/schedule-draft-store';
import { LayoutStateService } from '../../services/layout-state.service';
import { CategoryState } from '../../../categories/state/category-state.service';
import { ScheduleWeekService } from '../../services/schedule-week.service';
import { ScheduleBlockActions } from '../../services/schedule-block-actions.service';
import { categoryTotals } from '../../utils/schedule-totals';
import { anchorNear } from '../../utils/popover-position';
import { PageHeaderService } from '../../../../app/services/page-header.service';
import { ScheduleDragService } from '../../services/schedule-drag.service';
import { WeekHintComponent } from '../../../../app/shared/week-hint/week-hint/week-hint.component';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [ScheduleBlockFormComponent, DecimalPipe, WeekHintComponent],
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.scss'
})
export class ScheduleComponent {

  //servicios

  private spaces = inject(SpaceStateService);
  private store = inject(BlockScheduleStore);
  private stateCategories = inject(CategoryState);
  private geo = inject(ScheduleGeometryService);
  private week = inject(ScheduleWeekService);
  private actions = inject(ScheduleBlockActions);
  private draftStore = inject(ScheduleDraftStore);
  private pageHeader = inject(PageHeaderService);
  layout = inject(LayoutStateService);
  readonly drag = inject(ScheduleDragService);
  
  readonly pendingTasks = signal(3);

  readonly hours = Array.from({ length: END_HOUR - START_HOUR },
    (_, i) => `${String(START_HOUR + i).padStart(2, '0')}:00`);

  readonly monthLabel = this.week.monthLabel;
  readonly rangeLabel = this.week.rangeLabel;
  readonly weekNumber = this.week.weekNumber;
  readonly days = this.week.days;
  readonly categories = this.stateCategories.categories

  readonly blocks = this.store.blocks;
  readonly draft = this.draftStore.draft;
  readonly anchor = this.draftStore.anchor;

  readonly ghostTop = computed(() => {
    const d = this.draft();
    return d ? this.geo.topOf(d.startTime) : 0;
  });

  readonly ghostHeight = computed(() => {
    const d = this.draft();
    return d ? this.geo.heightOf(d.startTime, d.endTime) : 0;
  });

  readonly totals = computed(() => categoryTotals(this.weekBlocks()));

  readonly columns = computed(() => this.week.days().map((d, i) => ({
    ...d,
    weekend: i >= 5,
    blocks: this.weekBlocks()
      .filter(b => this.week.dayIndexOf(b) === i)
      .map(b => ({
        ...b,
        top: this.geo.topOf(b.startTime),
        height: this.geo.heightOf(b.startTime, b.endTime)
      }))
  })));

  private readonly weekBlocks = computed(() =>
    this.blocks().filter(b => this.week.dayIndexOf(b) !== null));

  private sub?: Subscription;

  constructor() {
    this.pageHeader.set({
      title: 'Mi horario',
      subtitle: 'Una semana clara para lo que importa',
      action: { label: '+ Nuevo bloque', run: (e?: MouseEvent) => this.newBlock(e) }
    });

    effect(() => {
      const spaceId = this.spaces.activeSpaceId();
      if (spaceId === null) return;
      untracked(() => {
        this.sub?.unsubscribe();
        this.sub = this.store.load(spaceId).subscribe();
      });
    });

    inject(DestroyRef).onDestroy(() => this.sub?.unsubscribe());
  }

  newBlock(e?: MouseEvent) {
    const wrap = document.querySelector('.cal-wrap') as HTMLElement | null;
    if (!wrap) return;
    const todayIdx = Math.max(0, this.days().findIndex(d => d.isToday));
    const anchor = e
      ? anchorNear(e.clientX, e.clientY, wrap.getBoundingClientRect())
      : { x: 16, y: 16 };
    this.actions.openNew(todayIdx, '09:00', anchor);
  }

onSlotClick(event: MouseEvent, dayIndex: number) {
  if (this.drag.didDrag()) return;
  if ((event.target as HTMLElement).closest('.block, .ghost, .popover')) return;
  const col = event.currentTarget as HTMLElement;
  const startTime = this.geo.timeFromY(event.clientY - col.getBoundingClientRect().top);
  this.actions.openNew(dayIndex, startTime, this.anchorFor(event));
}

  onBlockClick(event: MouseEvent, b: ScheduleBlockDTO, dayIndex: number) {
    event.stopPropagation();
    if(this.drag.didDrag()) return;
    this.actions.openExisting(b, dayIndex, this.anchorFor(event));
  }

  onDraftChange(next: SlotDraft) {
    this.draftStore.update({ ...next, dayIndex: this.draft()?.dayIndex ?? next.dayIndex });
  }

  closeDraft() {
    this.draftStore.close();
  }

  private anchorFor(event: MouseEvent): Anchor {
    const wrap = (event.currentTarget as HTMLElement).closest('.cal-wrap') as HTMLElement;
    return anchorNear(event.clientX, event.clientY, wrap.getBoundingClientRect());
  }
}