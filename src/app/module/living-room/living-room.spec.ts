import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LivingRoom } from './living-room';

describe('LivingRoom', () => {
  let component: LivingRoom;
  let fixture: ComponentFixture<LivingRoom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivingRoom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LivingRoom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
