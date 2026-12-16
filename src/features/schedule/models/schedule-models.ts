import { Category } from "../../categories/models/category-model";
import { CategoryColorKey } from "../../categories/models/color-category";

export interface ScheduleBlock {
  id: number;
  name: string;
  day: number;        // 0 = lunes ... 6 = domingo
  start: string;      // 'HH:mm'
  end: string;
  category: { name: string; color: CategoryColorKey };
}

export interface ScheduleBlockDTO {
  id:number,
  title:string,
  startTime : string,
  endTime: string,
  weekday: number | null,
  blockDate: string | null,
  note?:string,
  category: { id: number,name:string, color: CategoryColorKey}

}


export interface SlotDraft {
  id?:number;
  dayIndex: number;        // 0 = lunes, para la columna del fantasma
  blockDate: string;       // "2026-12-14"
  startTime: string;       // "09:00"
  endTime: string;         // "10:00"
  title: string;
  categoryId: number | null;
  mode: 'date' | 'weekday';
  note: string;
}

export interface CategoryOption {
  id: number;
  name: string;
  color: CategoryColorKey;
}

export interface Anchor { x: number; y: number; }

export interface ScheduleBlockRequest {
  title: string;
  startTime: string;          // "08:00"
  endTime: string;            // "12:00"
  weekday: number | null;     // 0 = lunes
  blockDate: string | null;   // "2026-12-14"
  note?: string;
  spaceId: number;
  categoryId: number;
}