import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiningRoom } from './dining-room';

describe('DiningRoom', () => {
  let component: DiningRoom;
  let fixture: ComponentFixture<DiningRoom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiningRoom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiningRoom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
