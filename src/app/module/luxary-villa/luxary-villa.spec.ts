import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LuxaryVilla } from './luxary-villa';

describe('LuxaryVilla', () => {
  let component: LuxaryVilla;
  let fixture: ComponentFixture<LuxaryVilla>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LuxaryVilla]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LuxaryVilla);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
