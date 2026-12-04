import { Injectable, signal } from '@angular/core';
import { PageHeader } from '../models/header-model';

@Injectable({
  providedIn: 'root'
})
export class PageHeaderService {

  private readonly _header = signal<PageHeader | null>(null);
  readonly header = this._header.asReadonly();

  set(header: PageHeader | null) {
    this._header.set(header);
  }

  reset() {
    this._header.set(null);
  }

  constructor() { }
}
