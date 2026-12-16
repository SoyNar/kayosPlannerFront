import { computed, Injectable, signal } from "@angular/core";
import { DragState } from "../models/drag.models";

@Injectable({providedIn:'root'})

export class BlockDragService {

    readonly state = signal<DragState | null>(null);
  readonly active = computed(() => this.state() !== null);
  /** Hasta cuánto hay que mover antes de considerarlo arrastre (px). */
  readonly THRESHOLD = 5;

  start(s: DragState) { this.state.set(s); }
  update(patch: Partial<DragState>) {
    this.state.update(cur => (cur ? { ...cur, ...patch } : cur));
  }
  end(): DragState | null {
    const cur = this.state();
    this.state.set(null);
    return cur;
  }
}