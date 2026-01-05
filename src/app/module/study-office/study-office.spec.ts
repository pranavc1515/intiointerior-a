import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudyOffice } from './study-office';

describe('StudyOffice', () => {
  let component: StudyOffice;
  let fixture: ComponentFixture<StudyOffice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudyOffice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudyOffice);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
