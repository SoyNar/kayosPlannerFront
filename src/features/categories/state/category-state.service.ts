import { computed, inject, Injectable, signal } from "@angular/core";
import { CategoryService } from "../services/category.service";
import { Category } from "../models/category-model";

@Injectable({providedIn:'root'})

export class CategoryState {

    private api = inject(CategoryService);


    //signals

    private readonly _categories = signal<Category[]>([]);
    private readonly _loading = signal(false);
    private readonly _loaded = signal(false);

    readonly categories = this._categories.asReadonly();
    readonly loading = this._loading.asReadonly();
    readonly count = computed(() => this.categories().length)


    load(force = false): void{
        if(this._loaded()  && !force) return;

        this._loading.set(true);
        this.api.getAll().subscribe({
            next: list => {
                this._categories.set(list);
                this._loaded.set(true);
                this._loading.set(false);
            },
            error:() => this._loading.set(false)
        })
    }

    add(category:Category):void{
        this._categories.update(list => [...list,category]);
    }

    update(category:Category):void{
        this._categories.update(list=> list.map(c => (c.id === category.id ? category: c )))
    }

    remove(id:number){
        this._categories.update(list => list.filter(c => c.id !== id));
    }

    reser(){
        this._categories.set([]);
        this._loaded.set(false);    
    }






}