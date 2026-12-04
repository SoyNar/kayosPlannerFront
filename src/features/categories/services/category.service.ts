import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Category, CategoryRequest } from "../models/category-model";

@Injectable({providedIn:'root'})


export class CategoryService {

    private http = inject(HttpClient);
    private baseUrl = "/api/planner/categories";


    getAll():Observable<Category[]>{
       return this.http.get<Category[]>(this.baseUrl);
    }

    create(category: CategoryRequest):Observable<Category>{
        return this.http.post<Category>(this.baseUrl,category);
    }
}