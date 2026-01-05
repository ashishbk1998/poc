import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DygraphChart } from './dygraph-chart';

describe('DygraphChart', () => {
  let component: DygraphChart;
  let fixture: ComponentFixture<DygraphChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DygraphChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DygraphChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
