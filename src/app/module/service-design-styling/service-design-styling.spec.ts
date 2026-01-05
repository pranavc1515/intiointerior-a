import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceDesignStyling } from './service-design-styling';

describe('ServiceDesignStyling', () => {
  let component: ServiceDesignStyling;
  let fixture: ComponentFixture<ServiceDesignStyling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceDesignStyling]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceDesignStyling);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
