import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IslandKitchen } from './island-kitchen';

describe('IslandKitchen', () => {
  let component: IslandKitchen;
  let fixture: ComponentFixture<IslandKitchen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IslandKitchen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IslandKitchen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
