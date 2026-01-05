import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModularKitchen } from './modular-kitchen';

describe('ModularKitchen', () => {
  let component: ModularKitchen;
  let fixture: ComponentFixture<ModularKitchen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModularKitchen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModularKitchen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
