import { afterNextRender, afterRender, Component, ElementRef, inject, Injector, input, OnInit, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Category } from '../../../features/categories/models/category-model';
import { SpaceStateService } from '../../../features/tasks/services/space-state.service';
import { SpaceService } from '../../services/spaces.service';
import { SpaceResponse } from '../../models/space.models';
import { NewSpaceDialogComponent } from '../../shared/new-space-dialog/new-space-dialog.component';
import { SpaceSelectorComponent } from './components/layout/sidebar/components/space-selector/space-selector.component';
import { SidebarNavComponent } from './components/layout/sidebar/components/sidebar-nav/sidebar-nav.component';
import { SidebarCategoriesComponent } from './components/layout/sidebar/components/sidebar-categories/sidebar-categories.component';
import { SidebarPromoComponent } from './components/layout/sidebar/components/sidebar-promo/sidebar-promo.component';
import { SidebarFooterComponent } from './components/layout/sidebar/components/sidebar-footer/sidebar-footer.component';
import { CategoryListComponent } from '../../../features/categories/pages/category-list/category-list.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink,RouterLinkActive,NewSpaceDialogComponent,
    SpaceSelectorComponent,SidebarNavComponent,CategoryListComponent,SidebarPromoComponent,
    SidebarFooterComponent
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {

  private injector = inject(Injector);

  editingId = signal<SpaceResponse['id'] | null>(null);
  editName = signal('');
  newSpaceOpen = signal(false);

  renameInput = viewChild<ElementRef<HTMLInputElement>>('renameInput');

  categories =  input <Category[]>([]);
  spaceState = inject(SpaceStateService);

  isSpaceDropdownOpen = signal(false);


 startRename(sp: SpaceResponse, ev: Event) {
    ev.stopPropagation();
    this.editName.set(sp.name);
    this.editingId.set(sp.id);
    afterNextRender(() => {
      const el = this.renameInput()?.nativeElement;
      el?.focus();
      el?.select();
    }, { injector: this.injector });
  }

  saveRename(sp:SpaceResponse){
    if(this.editingId() !== sp.id) return;
    const name = this.editName().trim();
    if(name && name !== sp.name) this.spaceState.rename(sp.id, name);
    this.editingId.set(null);
  }

  cancelRename(){
    this.editingId.set(null);
  }


    openNewSpace() {
    if (this.isSpaceDropdownOpen()) this.toggleSpaceDropdown();
    this.newSpaceOpen.set(true);
  }

  onCreateSpace(name:string){
    this.spaceState.create(name);
    this.newSpaceOpen.set(false);

  }


  ngOnInit(){
    this.spaceState.init();
  }
  toggleSpaceDropdown():void{
    this.isSpaceDropdownOpen.update(open => !open);
  }

  onSelectSpace(spaceId:number):void{
    this.spaceState.selectedSpace(spaceId);
    this.isSpaceDropdownOpen.set(false);
  }






}
