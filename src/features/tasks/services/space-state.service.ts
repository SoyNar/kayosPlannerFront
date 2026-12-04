import { computed, inject, Injectable, signal } from "@angular/core";
import { Space, SpaceResponse } from "../../../app/models/space.models";
import { SpaceService } from "../../../app/services/spaces.service";
import { CategoryService } from "../../categories/services/category.service";
import { Category } from "../../categories/models/category-model";

@Injectable({providedIn:'root'})


export class SpaceStateService {

    private spaceApi = inject(SpaceService);

    private categoryApi = inject(CategoryService);

    space = signal<SpaceResponse[]>([]);
    activeSpaceId = signal<number | null>(null);
    categories = signal<Category[]>([]);
    activateSpace = computed(() => this.space().find( s => s.id === this.activeSpaceId())?? null);

    init(){
        this.spaceApi.getAllByUserId().subscribe(list => {
            this.space.set(list);
            if(!this.activeSpaceId() && list.length > 0){
            this.activeSpaceId.set(list[0]?.id ?? null)}
        })
        this.categoryApi.getAll().subscribe(cats => this.categories.set(cats))
    }

    selectedSpace(id:number){
        this.activeSpaceId.set(id);
    }


    create(name:string){
        this.spaceApi.create({name}).subscribe(space => {
            this.space.update(list => [...list,space]);
            this.activeSpaceId.set(space.id);
        })
    }

    rename(id:SpaceResponse['id'],name:string){
        const previous = this.space().find(s => s.id === id)?.name;
        this.space.update(list => list.map(s => (s.id === id ? {...s,name} : s)))

          this.spaceApi.rename(id, name).subscribe({
    next: updated =>
      this.space.update(list => list.map(s => (s.id === id ? { ...s, ...updated } : s))),
    error: err => {
      console.error('Error al renombrar el espacio:', err);
      // Revierte si el servidor falla
      if (previous !== undefined) {
        this.space.update(list => list.map(s => (s.id === id ? { ...s, name: previous } : s)));
      }
    }
  });
    }
}