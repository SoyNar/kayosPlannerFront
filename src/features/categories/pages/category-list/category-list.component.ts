import { Component, inject, input, OnInit, signal } from '@angular/core';
import { Category, CategoryRequest } from '../../models/category-model';
import { CategoryFormComponent } from '../../components/category-form/category-form.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryState } from '../../state/category-state.service';
import { CategoryService } from '../../services/category.service';
import { N } from '@angular/cdk/keycodes';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CategoryFormComponent,CommonModule,FormsModule],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss'
})
export class CategoryListComponent implements OnInit {

    private categoryApi = inject(CategoryService);



  ngOnInit(): void {
   this.categoryState.load();
  }


  categoryState = inject(CategoryState);

  readonly categories = this.categoryState.categories
  selected = signal<Category | null>(null);


    showCategoryForm = signal(false);


    openModal(){
        this.selected.set(null);
      this.showCategoryForm.set(true);
    }

    onCategorySaved(payload: CategoryRequest){
      console.log("imprimiendo payload: ",payload);
      this.categoryApi.create(payload).subscribe(cat => {
        this.categoryState.add(cat);
          this.selected.set(null);
        this.showCategoryForm.set(false);
      })
    }

    openEdit(category:Category){
      this.selected.set(category);
      this.showCategoryForm.set(true);
    }
  

}
