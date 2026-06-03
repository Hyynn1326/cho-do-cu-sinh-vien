import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PheDuyetTin } from './phe-duyet-tin';

describe('PheDuyetTin', () => {
  let component: PheDuyetTin;
  let fixture: ComponentFixture<PheDuyetTin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PheDuyetTin],
    }).compileComponents();

    fixture = TestBed.createComponent(PheDuyetTin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
