import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataBindcompComponent } from './data-bindcomp.component';

describe('DataBindcompComponent', () => {
  let component: DataBindcompComponent;
  let fixture: ComponentFixture<DataBindcompComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DataBindcompComponent]
    });
    fixture = TestBed.createComponent(DataBindcompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
