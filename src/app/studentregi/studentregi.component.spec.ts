import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentregiComponent } from './studentregi.component';

describe('StudentregiComponent', () => {
  let component: StudentregiComponent;
  let fixture: ComponentFixture<StudentregiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StudentregiComponent]
    });
    fixture = TestBed.createComponent(StudentregiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
