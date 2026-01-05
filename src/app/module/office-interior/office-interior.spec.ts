import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfficeInterior } from './office-interior';

describe('OfficeInterior', () => {
  let component: OfficeInterior;
  let fixture: ComponentFixture<OfficeInterior>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfficeInterior]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfficeInterior);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
