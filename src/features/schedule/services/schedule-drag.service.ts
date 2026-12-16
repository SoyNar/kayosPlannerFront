import { inject, Injectable, signal } from '@angular/core';
import { ScheduleGeometryService } from './schedule-geometry.service';
import { ScheduleBlockActions } from './schedule-block-actions.service';
import { DragPreview } from '../models/drag.models';
import { ScheduleBlockDTO } from '../models/schedule-models';
import { toHHmm, toMin } from '../utils/schedule-date.utils';

const THRESHOLD_PX = 5;

@Injectable({ providedIn: 'root' })
export class ScheduleDragService {
  private geo = inject(ScheduleGeometryService);
  private actions = inject(ScheduleBlockActions);

  /** Posición provisional del bloque mientras se arrastra. */
  readonly preview = signal<DragPreview | null>(null);

  private origin?: {
    block: ScheduleBlockDTO;
    x0: number;
    y0: number;
    top0: number;
    dayIndex: number;
    moved: boolean;
  };

  private dragged = false;

  /** true si el último gesto fue un arrastre. */
  didDrag(): boolean {
    return this.dragged;
  }

  /** Llamar desde (pointerdown) del bloque. */
  start(e: PointerEvent, block: ScheduleBlockDTO, dayIndex: number) {
    if (e.button !== 0) return;

    this.dragged = false;
    this.origin = {
      block,
      x0: e.clientX,
      y0: e.clientY,
      top0: this.geo.topOf(block.startTime),
      dayIndex,
      moved: false
    };

    document.addEventListener('pointermove', this.onMove);
    document.addEventListener('pointerup', this.onUp);
    document.addEventListener('pointercancel', this.onUp);
  }

  private onMove = (e: PointerEvent) => {
    const o = this.origin;
    if (!o) return;

    const dx = e.clientX - o.x0;
    const dy = e.clientY - o.y0;

    if (!o.moved && Math.hypot(dx, dy) < THRESHOLD_PX) return;
    o.moved = true;

    const col = this.columnAt(e.clientX);
    const dayIndex = col >= 0 ? col : o.dayIndex;
    const startTime = this.geo.timeFromY(o.top0 + dy);

    const duration = toMin(o.block.endTime) - toMin(o.block.startTime);
    const endTime = toHHmm(toMin(startTime) + duration);

    this.preview.set({
      blockId: o.block.id,
      title: o.block.title,
      color: o.block.category.color,
      dayIndex,
      startTime,
      endTime,
      top: this.geo.topOf(startTime),
      height: this.geo.heightOf(startTime, endTime)
    });
  };

  private onUp = () => {
    const o = this.origin;
    const p = this.preview();
    this.cleanUp();

    if (!o) return;
    this.dragged = o.moved;

    if (!o.moved || !p) {
      this.preview.set(null);
      return;
    }

    const save$ = this.actions.move(o.block, p.startTime, p.dayIndex);
    if (!save$) {
      console.warn('No se pudo mover: falta espacio activo o día válido');
      this.preview.set(null);
      return;
    }

    save$.subscribe({
      complete: () => this.preview.set(null),
      error: err => {
        console.error('Error al mover el bloque', err);
        this.preview.set(null);
      }
    });
  };

  private cleanUp() {
    document.removeEventListener('pointermove', this.onMove);
    document.removeEventListener('pointerup', this.onUp);
    document.removeEventListener('pointercancel', this.onUp);
    this.origin = undefined;
  }

  /** Índice de columna bajo la coordenada X, o -1 si está fuera del calendario. */
  private columnAt(x: number): number {
    const cols = Array.from(document.querySelectorAll('.cal__col')) as HTMLElement[];
    return cols.findIndex(c => {
      const r = c.getBoundingClientRect();
      return x >= r.left && x < r.right;
    });
  }
}