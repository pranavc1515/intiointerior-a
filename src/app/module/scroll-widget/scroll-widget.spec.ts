import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrollWidget } from './scroll-widget';

describe('ScrollWidget', () => {
  let component: ScrollWidget;
  let fixture: ComponentFixture<ScrollWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrollWidget]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScrollWidget);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
