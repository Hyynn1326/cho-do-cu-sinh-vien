import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChiTietSanPham } from './chi-tiet-san-pham';

describe('ChiTietSanPham', () => {
  let component: ChiTietSanPham;
  let fixture: ComponentFixture<ChiTietSanPham>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChiTietSanPham],
    }).compileComponents();

    fixture = TestBed.createComponent(ChiTietSanPham);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
