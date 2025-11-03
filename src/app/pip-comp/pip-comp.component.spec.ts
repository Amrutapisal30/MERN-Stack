import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipCompComponent } from './pip-comp.component';

describe('PipCompComponent', () => {
  let component: PipCompComponent;
  let fixture: ComponentFixture<PipCompComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PipCompComponent]
    });
    fixture = TestBed.createComponent(PipCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
