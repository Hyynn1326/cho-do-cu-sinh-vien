import { Injectable } from '@angular/core';
import { SanPhamApi } from './san-pham-api';

@Injectable({
  providedIn: 'root'
})
export class YeuThichService {
  private storageKey = 'danhSachYeuThich';

  layDanhSachYeuThich(): SanPhamApi[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  daYeuThich(id: number): boolean {
    return this.layDanhSachYeuThich().some((sanPham) => sanPham.id === id);
  }

  themYeuThich(sanPham: SanPhamApi): void {
    const danhSach = this.layDanhSachYeuThich();

    const daTonTai = danhSach.some((item) => item.id === sanPham.id);

    if (!daTonTai) {
      danhSach.push(sanPham);
      localStorage.setItem(this.storageKey, JSON.stringify(danhSach));
    }
  }

  xoaYeuThich(id: number): void {
    const danhSachMoi = this.layDanhSachYeuThich().filter((sanPham) => sanPham.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(danhSachMoi));
  }

  doiTrangThaiYeuThich(sanPham: SanPhamApi): boolean {
    if (this.daYeuThich(sanPham.id)) {
      this.xoaYeuThich(sanPham.id);
      return false;
    }

    this.themYeuThich(sanPham);
    return true;
  }

  xoaTatCa(): void {
    localStorage.removeItem(this.storageKey);
  }
}