import { Component, ElementRef, effect, input, output, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-new-space-dialog',
  standalone: true,
  template: `
    <dialog #dlg class="ns-dialog"
            (close)="closed.emit()"
            (click)="onBackdropClick($event)">
      <div class="ns-dialog__content">
        <header class="ns-dialog__head">
          <div>
            <small class="ns-dialog__eyebrow">Mi espacio</small>
            <h2>Nuevo espacio</h2>
          </div>
          <button type="button" class="ns-dialog__x" aria-label="Cerrar" (click)="close()">
            <i class="bi bi-x-lg"></i>
          </button>
        </header>

        <p class="ns-dialog__desc">Separa las tareas y horarios de un nuevo semestre o proyecto.</p>

        <label class="ns-dialog__label" for="ns-name">Nombre del espacio</label>
        <input id="ns-name" class="ns-dialog__input" type="text"
               placeholder="Ej. Próximo semestre"
               [value]="name()"
               (input)="name.set($any($event.target).value)"
               (keydown.enter)="submit()" />

        <footer class="ns-dialog__actions">
          <button type="button" class="btn btn-outline-primary" (click)="close()">Cancelar</button>
          <button type="button" class="btn btn-primary"
                  [disabled]="!name().trim()" (click)="submit()">
            Crear espacio
          </button>
        </footer>
      </div>
    </dialog>
  `,
  styles: [`
    .ns-dialog {
      width: min(440px, calc(100vw - 32px));
      padding: 0;
      border: 0;
      border-radius: 20px;
      background: var(--paper);
      box-shadow: var(--shadow-lg);
    }

    .ns-dialog::backdrop {
      background: rgba(45, 36, 59, 0.35);
    }

    .ns-dialog__content {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 24px;
    }

    .ns-dialog__head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .ns-dialog__eyebrow {
      color: var(--accent);
      font-weight: 600;
      font-size: 0.8rem;
    }

    .ns-dialog h2 {
      margin: 0;
      font-family: var(--font-head);
      font-size: 1.6rem;
      font-weight: 700;
      color: var(--ink);
    }

    .ns-dialog__x {
      width: 40px;
      height: 40px;
      display: grid;
      place-items: center;
      border: 1px solid var(--line);
      border-radius: 12px;
      background: var(--paper);
      color: var(--ink);
    }

    .ns-dialog__desc {
      margin: 0;
      color: var(--muted);
      font-size: 0.95rem;
    }

    .ns-dialog__label {
      font-size: 0.85rem;
      color: var(--muted);
    }

    .ns-dialog__input {
      padding: 8px 0;
      border: 0;
      border-bottom: 1px solid var(--line);
      background: transparent;
      font-size: 1.1rem;
      color: var(--ink);
      outline: none;
    }

    .ns-dialog__input:focus {
      border-bottom-color: var(--accent);
    }

    .ns-dialog__actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 12px;
    }
  `],
})
export class NewSpaceDialogComponent {
  open = input(false);
  closed = output<void>();
  created = output<string>();

  dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');
  name = signal('');

  constructor() {
    effect(() => {
      const el = this.dlg().nativeElement;
      if (this.open()) {
        if (!el.open) el.showModal();
      } else if (el.open) {
        el.close();
      }
    });
  }

  close() {
    this.name.set('');
    this.dlg().nativeElement.close(); // dispara (close) y emite closed
  }

  submit() {
    const value = this.name().trim();
    if (!value) return;
    this.created.emit(value);
    this.name.set('');
  }

  // Cierra al hacer clic fuera del contenido (en el fondo)
  onBackdropClick(ev: MouseEvent) {
    if (ev.target === this.dlg().nativeElement) this.close();
  }
}