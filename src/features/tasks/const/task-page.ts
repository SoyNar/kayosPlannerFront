import { PageHeader } from "../../../app/models/header-model";

export const PAGE_HEADER = (onNewTask: () => void): PageHeader => ({
  eyebrow: 'MENOS PENDIENTES, MÁS CALMA',
  title: 'Mis tareas',
  subtitle: 'Todo lo que tienes entre manos, en un solo lugar.',
  action: {
    label: 'Nueva tarea',
    icon: 'bi-plus',
    run: onNewTask,
  },
});