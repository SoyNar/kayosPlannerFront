import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KayosAsideComponent } from './kayos-aside.component';

describe('KayosAsideComponent', () => {
  let component: KayosAsideComponent;
  let fixture: ComponentFixture<KayosAsideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KayosAsideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KayosAsideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
