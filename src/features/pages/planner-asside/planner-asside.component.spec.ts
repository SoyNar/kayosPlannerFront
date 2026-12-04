import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlannerAssideComponent } from './planner-asside.component';

describe('PlannerAssideComponent', () => {
  let component: PlannerAssideComponent;
  let fixture: ComponentFixture<PlannerAssideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlannerAssideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlannerAssideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
