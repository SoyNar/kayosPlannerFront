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

export const PRIORITIES = [
  {value: 'low',label:'Baja',css:'low'},
  {value: 'medium',label:'Media',css:'medium'},
  {value: 'high',label:'Alta',css:'high'},
]