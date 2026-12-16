import { Injectable, signal } from "@angular/core";

@Injectable({providedIn:'root'})

export class LayoutStateService {

    readonly asideOpen = signal(true);
  toggleAside() { this.asideOpen.update(v => !v)
}

}