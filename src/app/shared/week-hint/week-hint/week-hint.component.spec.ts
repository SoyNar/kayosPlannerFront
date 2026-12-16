import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeekHintComponent } from './week-hint.component';

describe('WeekHintComponent', () => {
  let component: WeekHintComponent;
  let fixture: ComponentFixture<WeekHintComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeekHintComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeekHintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
