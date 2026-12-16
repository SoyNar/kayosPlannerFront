

export interface DragState {
  blockId: number;
  dayIndex: number;       // columna actual bajo el puntero
  startTime: string;      // hora propuesta, "HH:mm"
  endTime: string;
  pointerDy: number;      // desplazamiento vertical en px desde el inicio
  top: number;            // posición vertical propuesta en px
}


export interface DragPreview {
  blockId: number;
  title: string;
  color: string;
  dayIndex: number;
  startTime: string;
  endTime: string;
  top: number;
  height: number;
}