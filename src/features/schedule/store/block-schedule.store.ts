import { inject, Injectable, signal } from "@angular/core";
import { BlockScheduleService } from "../services/block-schedule.service";
import { ScheduleBlockDTO, ScheduleBlockRequest } from "../models/schedule-models";
import { Observable, tap } from "rxjs";

@Injectable({providedIn:'root'})

export class BlockScheduleStore{



    private api = inject(BlockScheduleService);

     private readonly _blocks = signal<ScheduleBlockDTO[]>([])
     private readonly _loading = signal(false);
     private readonly _error = signal<string | null>(null);

    readonly blocks = this._blocks.asReadonly();
    readonly loading = this._loading.asReadonly();
    readonly error = this._error.asReadonly();



    load(spaceId:number){

        this._loading.set(true);
        this._error.set(null);

       return this.api.getMySchedule(spaceId).pipe(
      tap({
        next: list => {
          this._blocks.set(list);
          this._loading.set(false);
        },
        error: err => {
          this._error.set(err.error?.error ?? 'No se pudo cargar el horario');
          this._loading.set(false);
        }
      })
    );
  }

  add(request:any):Observable<ScheduleBlockDTO>{
    console.log("enviado al backend:", request);
    return this.api.create(request).pipe(
        tap(block => this._blocks.update(list => [...list,block]))
    );
  }

  update(id: number, request: ScheduleBlockRequest): Observable<ScheduleBlockDTO> {
  return this.api.update(id, request).pipe(
    tap(updated => this._blocks.update(list =>
      list.map(b => (b.id === id ? updated : b))))
  );
}
    


}



    
