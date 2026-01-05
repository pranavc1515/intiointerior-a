import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceTurnkeySolutions } from './service-turnkey-solutions';

describe('ServiceTurnkeySolutions', () => {
  let component: ServiceTurnkeySolutions;
  let fixture: ComponentFixture<ServiceTurnkeySolutions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceTurnkeySolutions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceTurnkeySolutions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
