import { Anchor } from "../models/schedule-models";



export const POPOVER_W = 340;
export const POPOVER_H = 420;

/** Coloca el popover junto al puntero, dentro del contenedor. */
export function anchorNear(clientX: number, clientY: number, container: DOMRect): Anchor {
  const rawX = clientX - container.left;
  const rawY = clientY - container.top;
  const fitsRight = rawX + POPOVER_W + 16 <= container.width;
  const x = fitsRight ? rawX + 16 : rawX - POPOVER_W - 16;
  const y = Math.max(8, Math.min(rawY - 40, container.height - POPOVER_H - 8));
  return { x: Math.max(8, x), y };
}