import { Component, effect, HostListener, inject, input, output, signal, untracked } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BlockScheduleStore } from '../../../../store/block-schedule.store';
import { ScheduleDraftStore } from '../../../../store/schedule-draft-store';
import { SpaceStateService } from '../../../../../tasks/services/space-state.service';
import { CategoryOption, ScheduleBlockRequest, SlotDraft } from '../../../../models/schedule-models';
import { DAYS, HOUR_H } from '../../../../const/schedule-const';
import { CategoryState } from '../../../../../categories/state/category-state.service';

@Component({
  selector: 'app-schedule-block-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './schedule-block-form.component.html',
  styleUrl: './schedule-block-form.component.scss'
})
export class ScheduleBlockFormComponent {
  private fb = inject(FormBuilder);
  private store = inject(BlockScheduleStore);
  private draftStore = inject(ScheduleDraftStore);
  private stateSpace = inject(SpaceStateService);
  private stateCategories   = inject(CategoryState)

  categories = input.required<CategoryOption[]>();

  draftChange = output<SlotDraft>();
  saved = output<void>();
  cancelled = output<void>();
  showNote = signal(false);

  readonly days = DAYS;
    readonly hourH = HOUR_H;
  saving = signal(false);
  serverError = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    categoryId: [null as number | null, Validators.required],
    mode: ['date' as 'date' | 'weekday'],
    blockDate: [''],
    weekday: [0],
    startTime: ['09:00', Validators.required],
    endTime: ['10:00', Validators.required],
    note: ['']
  });

  constructor() {
    // Reinicia el formulario solo al abrir un hueco nuevo
    effect(() => {
      this.draftStore.slotId();
      untracked(() => {
        const d = this.draftStore.draft();
        if (!d) return;
        this.form.reset({
          title: d.title,
          categoryId: d.categoryId,
          mode: d.mode,
          blockDate: d.blockDate,
          weekday: d.dayIndex,
          startTime: d.startTime,
          endTime: d.endTime,
          note: d.note
        }, { emitEvent: false });
        this.serverError.set(null);
         this.showNote.set(!!d.note);
      });
    });
   

    this.form.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.emitDraft());
  }

  timeError(): string | null {
    const { startTime, endTime } = this.form.getRawValue();
    return endTime > startTime ? null : 'La hora de fin debe ser posterior a la de inicio';
  }

 private emitDraft() {
  const base = this.draftStore.draft();
  if (!base) return;
  const v = this.form.getRawValue();
  this.draftChange.emit({
    id: base.id,
    dayIndex: base.dayIndex,
    blockDate: v.blockDate || base.blockDate,
    startTime: v.startTime,
    endTime: v.endTime,
    title: v.title,
    categoryId: v.categoryId,
    mode: v.mode,
    note: v.note
  });
}

 submit() {
  const v = this.form.getRawValue();
  const spaceId = this.stateSpace.activeSpaceId();
  const id = this.draftStore.draft()?.id;

  if (this.form.invalid || this.timeError() || spaceId === null || v.categoryId === null) {
    this.form.markAllAsTouched();
    return;
  }

  const req: ScheduleBlockRequest = {
    title: v.title,
    startTime: v.startTime,
    endTime: v.endTime,
    weekday: v.mode === 'weekday' ? v.weekday : null,
    blockDate: v.mode === 'date' ? v.blockDate : null,
    note: v.note || undefined,
    spaceId,
    categoryId: v.categoryId
  };

  this.saving.set(true);
  this.serverError.set(null);

  const call = id !== undefined
    ? this.store.update(id, req)
    : this.store.add(req);

  call.subscribe({
    next: () => {
      this.saving.set(false);
      this.saved.emit();
    },
    error: err => {
      this.saving.set(false);
      this.serverError.set(err.error?.error ?? 'No se pudo guardar el bloque');
    }
  });
}

  @HostListener('document:keydown.escape')
  onEscape() {
    this.cancelled.emit();
  }
}