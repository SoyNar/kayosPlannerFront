import { afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { SpaceStateService } from '../../../../../../../../features/tasks/services/space-state.service';
import { SpaceResponse } from '../../../../../../../models/space.models';
import { NewSpaceDialogComponent } from '../../../../../../../shared/new-space-dialog/new-space-dialog.component';

@Component({
  selector: 'app-space-selector',
  standalone: true,
  imports: [NewSpaceDialogComponent],
  template:  `
    <div class="sidebar-space">
      <span class="sidebar-space__label">MI ESPACIO</span>

      <button class="sidebar-space__btn" type="button" (click)="toggle()">
        <span>{{ spaceState.activateSpace()?.name || 'sin espacio' }}</span>
        <i class="bi" [class.bi-chevron-down]="!open()" [class.bi-chevron-up]="open()"></i>
      </button>

      @if (open()) {
        <ul class="sidebar-space__dropdown">
          @for (sp of spaceState.space(); track sp.id) {
            <li>
              @if (editingId() === sp.id) {
                <input
                  #renameInput
                  class="sidebar-space__input"
                  type="text"
                  [value]="editName()"
                  (input)="editName.set($any($event.target).value)"
                  (keydown.enter)="save(sp)"
                  (keydown.escape)="cancel()"
                  (blur)="save(sp)" />
              } @else {
                <div class="sidebar-space__row">
                  <button type="button" class="sidebar-space__option"
                          [class.active]="sp.id === spaceState.activeSpaceId()"
                          (click)="select(sp.id)">
                    {{ sp.name }}
                  </button>
                  <button type="button" class="sidebar-space__edit"
                          aria-label="Editar nombre"
                          (click)="startRename(sp, $event)">
                    <i class="bi bi-pencil"></i>
                  </button>
                </div>
              }
            </li>
          } @empty {
            <li class="sidebar-space__empty">No tienes espacios</li>
          }

          <li>
            <button type="button" class="sidebar-space__new" (click)="openNew()">
              <i class="bi bi-plus-lg"></i> Nuevo espacio
            </button>
          </li>
        </ul>
      }
    </div>

    <app-new-space-dialog
      [open]="newOpen()"
      (closed)="newOpen.set(false)"
      (created)="onCreate($event)" />
  `,
  styleUrl: './space-selector.component.scss'
})
export class SpaceSelectorComponent {

  spaceState = inject(SpaceStateService);
  private injector = inject(Injector);

  open = signal(false);
  newOpen = signal(false);
  editingId = signal<SpaceResponse['id'] | null>(null);
  editName = signal('');

  renameInput = viewChild<ElementRef<HTMLInputElement>>('renameInput');

  toggle() { this.open.update(v => !v); }

  select(id: SpaceResponse['id']) {
    this.spaceState.selectedSpace(id);
    console.log("espacio seleccionado", )
    this.open.set(false);
  }

  startRename(sp: SpaceResponse, ev: Event) {
    ev.stopPropagation();
    this.editName.set(sp.name);
    this.editingId.set(sp.id);
    afterNextRender(() => {
      const el = this.renameInput()?.nativeElement;
      el?.focus();
      el?.select();
    }, { injector: this.injector });
  }

  save(sp: SpaceResponse) {
    if (this.editingId() !== sp.id) return;
    const name = this.editName().trim();
    if (name && name !== sp.name) this.spaceState.rename(sp.id, name);
    this.editingId.set(null);
  }

  cancel() { this.editingId.set(null); }

  openNew() {
    this.open.set(false);
    this.newOpen.set(true);
  }

  onCreate(name: string) {
    this.spaceState.create(name);
    this.newOpen.set(false);
  }

}
