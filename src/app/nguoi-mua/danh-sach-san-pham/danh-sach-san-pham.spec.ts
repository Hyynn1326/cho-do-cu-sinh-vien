import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DanhSachSanPham } from './danh-sach-san-pham';

describe('DanhSachSanPham', () => {
  let component: DanhSachSanPham;
  let fixture: ComponentFixture<DanhSachSanPham>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DanhSachSanPham],
    }).compileComponents();

    fixture = TestBed.createComponent(DanhSachSanPham);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
