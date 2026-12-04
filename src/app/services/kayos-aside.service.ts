import { Injectable, signal } from "@angular/core";
import { AsideData } from "../models/planner-aside-moda";
import { DEFAULT_ASIDE_DATA } from "../models/kayos-aside";

@Injectable({providedIn: 'root'})

 export class KayosAsideService { 


    private readonly _data = signal<AsideData>(DEFAULT_ASIDE_DATA);
    readonly data = this._data.asReadonly();

    set(data:Partial<AsideData>) {
        this._data.set({...DEFAULT_ASIDE_DATA, ...data});
    }

    reset(){
        this._data.set(DEFAULT_ASIDE_DATA);
    }
}