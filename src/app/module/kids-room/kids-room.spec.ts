import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KidsRoom } from './kids-room';

describe('KidsRoom', () => {
  let component: KidsRoom;
  let fixture: ComponentFixture<KidsRoom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KidsRoom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KidsRoom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
