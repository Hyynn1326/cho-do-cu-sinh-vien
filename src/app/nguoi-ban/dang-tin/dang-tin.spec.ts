import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DangTin } from './dang-tin';

describe('DangTin', () => {
  let component: DangTin;
  let fixture: ComponentFixture<DangTin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DangTin],
    }).compileComponents();

    fixture = TestBed.createComponent(DangTin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
