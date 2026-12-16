    import { CategoryColorKey } from "../../categories/models/color-category";
    import { ScheduleBlock } from "../models/schedule-models";

    const WORK = { name: 'Trabajo', color: 'purple' as CategoryColorKey };
    const STUDY = { name: 'Estudio', color: 'lime' as CategoryColorKey };
    const PERSONAL = { name: 'Personal', color: 'coral' as CategoryColorKey };

    export const MOCK_BLOCKS: ScheduleBlock[] = [
    ...[0, 1, 2, 3, 4].map(d => ({
        id: d + 1, name: 'Trabajo', day: d, start: '08:00', end: '12:00', category: WORK
    })),
    { id: 10, name: 'Gimnasio', day: 2, start: '14:00', end: '15:00', category: PERSONAL },
    { id: 11, name: 'Estudiar', day: 4, start: '14:00', end: '16:00', category: STUDY },
    { id: 12, name: 'Estudiar para el parcial', day: 5, start: '09:00', end: '12:00', category: STUDY },
    { id: 13, name: 'Tiempo libre', day: 5, start: '15:00', end: '17:00', category: PERSONAL },
    ];