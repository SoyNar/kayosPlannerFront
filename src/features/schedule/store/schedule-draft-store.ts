import { Injectable, signal } from "@angular/core";
import { Anchor, SlotDraft } from "../models/schedule-models";

@Injectable({providedIn:'root'})

export class ScheduleDraftStore {

 readonly draft = signal<SlotDraft | null>(null);
  readonly anchor = signal<Anchor>({ x: 0, y: 0 });
  readonly slotId = signal(0);
  

  open(draft: SlotDraft, anchor: Anchor) {
    this.draft.set(draft);
    this.anchor.set(anchor);
    this.slotId.update(n => n + 1);
  }

  update(draft: SlotDraft) {
    this.draft.set(draft);
  }

  close() {
    this.draft.set(null);
  }
}