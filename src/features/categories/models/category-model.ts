import { CategoryColorKey } from "./color-category"

export interface Category {
    id:number,
    name:string
    color: CategoryColorKey,

}

export interface CategoryRequest {
    name:string,
    color: string
}