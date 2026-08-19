import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleFinder } from './vehicle-finder';

describe('VehicleFinder', () => {
  let component: VehicleFinder;
  let fixture: ComponentFixture<VehicleFinder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleFinder],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleFinder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
