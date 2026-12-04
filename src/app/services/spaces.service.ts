import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Space, SpaceResponse } from "../models/space.models";

@Injectable({providedIn: 'root'})

export class SpaceService {

    private http = inject(HttpClient);
    private baseUrl = '/api/planner/space'


    getAllByUserId():Observable<SpaceResponse[]>{
      return this.http.get<SpaceResponse[]>(`${this.baseUrl}`)
    }

    create(space: Space):Observable<SpaceResponse>{
        return this.http.post<SpaceResponse>(`${this.baseUrl}`,space);

    }

   rename(spaceId: number, name: string): Observable<SpaceResponse> {
  return this.http.patch<SpaceResponse>(`${this.baseUrl}/${spaceId}`, { name });
}
}