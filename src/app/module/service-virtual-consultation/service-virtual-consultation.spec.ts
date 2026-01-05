import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceVirtualConsultation } from './service-virtual-consultation';

describe('ServiceVirtualConsultation', () => {
  let component: ServiceVirtualConsultation;
  let fixture: ComponentFixture<ServiceVirtualConsultation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceVirtualConsultation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceVirtualConsultation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
