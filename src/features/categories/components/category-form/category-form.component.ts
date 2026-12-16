import { Component, computed, effect, ElementRef, inject, input, OnDestroy, OnInit, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OutletContext } from '@angular/router';
import { Category, CategoryRequest } from '../../models/category-model';
import { HttpClient } from '@angular/common/http';
import { CategoryColorKey } from '../../models/color-category';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss'
})
export class CategoryFormComponent  implements OnInit, OnDestroy{

    private host = inject<ElementRef<HTMLElement>>(ElementRef);

    ngOnInit(): void {
    document.body.appendChild(this.host.nativeElement);
      const current = this.category();
  this.form.reset({ name: current?.name ?? '' });
  this.selectedColor.set(current?.color ?? 'purple');
  }

  ngOnDestroy(): void {
    this.host.nativeElement.remove();
  }

  private fb = inject(FormBuilder);

  saved = output<CategoryRequest>();
  closed = output<void>();
  category = input<Category | null>(null);


  // constructor(){
  //   effect(() => {
  //     const current = this.category();
  //     if(current){
  //     this.form.reset({name:current?.name})
  //     this.selectedColor.set(current.color);
  //     } else{
  //       this.form.reset({name:''});
  //       this.selectedColor.set('purple');
  //     }
   
  //   }
  
  // )
  // }
  


  readonly colors : {value: CategoryColorKey; label: string}[] = [
   { value: 'purple', label: 'Lavanda' },
    { value: 'blue', label: 'Azul' },
    { value: 'lime', label: 'Verde' },
    { value: 'coral', label: 'Durazno' }
  ]

  form =  this.fb.nonNullable.group({
    name:['',[Validators.required,Validators.minLength(2),Validators.maxLength(30)]]
  })

  readonly selectedColor = signal<CategoryColorKey>('purple');

  private readonly nameValue = toSignal(this.form.controls.name.valueChanges,{initialValue:''});

  readonly previewName= computed(() => this.nameValue().trim() || 'Nueva categoria');

  hasError(error:string):boolean{
    const controls = this.form.controls.name;
    return controls.touched && controls.hasError(error);
  }

  pickColor(color:CategoryColorKey)
  {
    this.selectedColor.set(color);
  }

  onSubmit(){
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }

    this.saved.emit({
      name: this.form.controls.name.value.trim(),
      color:this.selectedColor()
    })
  }

}
