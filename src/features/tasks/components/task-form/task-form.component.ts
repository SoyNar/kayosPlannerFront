import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TaskStatus, TaskyosPriority } from '../../../../app/models/task-models';
import { TaskFormPayload } from '../../models/task-form.model';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule,DatePipe, UpperCasePipe],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {
 private fb = inject(FormBuilder);

  task = input<Task | null>(null);
  categories = input<{ id: number; name: string; color?: string }[]>([]);

  saved = output<TaskFormPayload>();
  closed = output<void>();

  readonly priorities: { value: TaskyosPriority; label: string; css: string }[] = [
  { value: 'LOW', label: 'Baja', css: 'low' },
  { value: 'NORMAL', label: 'Normal', css: 'normal' },
  { value: 'HIGTH', label: 'Alta', css: 'high' }
];

  readonly statuses: { value: TaskStatus; label: string; css: string }[] = [
    { value: 'pending', label: 'Pendiente', css: 'pending' },
    { value: 'in-progress', label: 'En progreso', css: 'progress' },
    { value: 'completed', label: 'Completada', css: 'done' }
  ];

  // Calendario: semana visible (empieza en lunes)
  readonly weekStart = signal(this.startOfWeek(new Date()));

  readonly weekDays = computed(() =>
    Array.from({ length: 7 }, (_, i) => {
      const d = new Date(this.weekStart());
      d.setDate(d.getDate() + i);
      return d;
    })
  );

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
    dueDate: ['', Validators.required],
    status: ['pending' as TaskStatus, Validators.required],
    priority: ['NORMAL' as TaskyosPriority, Validators.required],
    categoryId: [null as number | null]
  });

  constructor() {
    effect(() => {
      const current = this.task();
      if (current) {
        this.form.reset({
          name: current.name,
          description: current.description ?? '',
          dueDate: current.dueDate,
          status: current.status,
          priority: current.priority ?? 'NORMAL',
          categoryId: current.categoryId ?? null
        });
        this.weekStart.set(this.startOfWeek(new Date(current.dueDate)));
      } else {
        this.form.reset({
          name: '',
          description: '',
          dueDate: '',
          status: 'pending',
          priority: 'NORMAL',
          categoryId: null
        });
      }
    });
  }

  hasError(field: keyof TaskFormPayload, error: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.touched && control.hasError(error));
  }

pick<K extends 'status' | 'categoryId' | 'dueDate' | 'priority'>(
  control: K,
  value: (typeof this.form.controls)[K]['value']
) {
  this.form.controls[control].setValue(value as never);
  this.form.controls[control].markAsTouched();
}

  moveWeek(delta: number) {
    const d = new Date(this.weekStart());
    d.setDate(d.getDate() + delta * 7);
    this.weekStart.set(d);
  }

  toISO(d: Date): string {
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  }

  private startOfWeek(d: Date): Date {
    const r = new Date(d);
    r.setHours(0, 0, 0, 0);
    r.setDate(r.getDate() - ((r.getDay() + 6) % 7)); // lunes
    return r;
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.saved.emit({
      ...raw,
      name: raw.name.trim(),
      description: raw.description.trim()
    });
  }

}
