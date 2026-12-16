import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ScheduleBlockDTO, ScheduleBlockRequest } from "../models/schedule-models";

@Injectable({providedIn:'root'})


export class BlockScheduleService{


    private BASE_URL = '/api/planner/schedule-block'
    private http = inject(HttpClient);

    create(request: any):Observable<any>{
        return this.http.post<any>(this.BASE_URL,request);

    }

    getMySchedule(spaceId:number):Observable<ScheduleBlockDTO[]>{
        return this.http.get<ScheduleBlockDTO[]>(`${this.BASE_URL}/${spaceId}`);
    }

    update(id: number, request: ScheduleBlockRequest): Observable<ScheduleBlockDTO> {
  return this.http.put<ScheduleBlockDTO>(`${this.BASE_URL}/${id}`, request);
}


}