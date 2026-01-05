import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceRenders } from './service-renders';

describe('ServiceRenders', () => {
  let component: ServiceRenders;
  let fixture: ComponentFixture<ServiceRenders>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceRenders]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceRenders);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
