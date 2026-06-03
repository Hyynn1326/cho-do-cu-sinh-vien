import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TheSanPham } from '../the-san-pham/the-san-pham';
import { SanPhamApi, SanPhamApiService } from '../../services/san-pham-api';
import { DanhMucApi, DanhMucApiService } from '../../services/danh-muc-api';

@Component({
  selector: 'app-danh-sach-san-pham',
  imports: [CommonModule, FormsModule, TheSanPham],
  templateUrl: './danh-sach-san-pham.html',
  styleUrl: './danh-sach-san-pham.css'
})
export class DanhSachSanPham implements OnInit {
  danhSachSanPham: SanPhamApi[] = [];
  danhSachHienThi: SanPhamApi[] = [];

  dangTai = true;
  loi = '';

  tuKhoa = '';
  danhMucDangChon = '';
  tinhTrangDangChon = '';
  giaTu: number | null = null;
  giaDen: number | null = null;

  danhSachDanhMuc: DanhMucApi[] = [];

  danhSachTinhTrang: string[] = [
    'Như mới',
    'Còn tốt',
    'Đã sử dụng',
    'Cần sửa nhẹ'
  ];

  constructor(
    private sanPhamApiService: SanPhamApiService,
    private danhMucApiService: DanhMucApiService
  ) {}

  ngOnInit(): void {
    this.taiDanhMuc();
    this.taiSanPham();
  }

  taiSanPham(): void {
    this.dangTai = true;
    this.loi = '';

    this.sanPhamApiService.laySanPhamDaDuyet().subscribe({
      next: (data: SanPhamApi[]) => {
        this.danhSachSanPham = data;
        this.danhSachHienThi = data;
        this.dangTai = false;
      },
      error: (error: any) => {
        console.error('Lỗi lấy sản phẩm từ API:', error);
        this.loi = error.error?.message || 'Không thể tải sản phẩm từ SQL.';
        this.dangTai = false;
      }
    });
  }

  locSanPham(): void {
    const tuKhoaCanTim = this.tuKhoa.trim().toLowerCase();

    this.danhSachHienThi = this.danhSachSanPham.filter((sanPham) => {
      const ten = sanPham.ten?.toLowerCase() || '';
      const moTa = sanPham.moTa?.toLowerCase() || '';
      const danhMuc = sanPham.danhMuc?.toLowerCase() || '';
      const diaDiem = sanPham.diaDiem?.toLowerCase() || '';

      const dungTuKhoa =
        !tuKhoaCanTim ||
        ten.includes(tuKhoaCanTim) ||
        moTa.includes(tuKhoaCanTim) ||
        danhMuc.includes(tuKhoaCanTim) ||
        diaDiem.includes(tuKhoaCanTim);

      const dungDanhMuc =
        !this.danhMucDangChon ||
        sanPham.danhMuc === this.danhMucDangChon;

      const dungTinhTrang =
        !this.tinhTrangDangChon ||
        sanPham.tinhTrang === this.tinhTrangDangChon;

      const dungGiaTu =
        this.giaTu === null ||
        this.giaTu === undefined ||
        Number(sanPham.gia) >= Number(this.giaTu);

      const dungGiaDen =
        this.giaDen === null ||
        this.giaDen === undefined ||
        Number(sanPham.gia) <= Number(this.giaDen);

      return dungTuKhoa && dungDanhMuc && dungTinhTrang && dungGiaTu && dungGiaDen;
    });
  }

  xoaBoLoc(): void {
    this.tuKhoa = '';
    this.danhMucDangChon = '';
    this.tinhTrangDangChon = '';
    this.giaTu = null;
    this.giaDen = null;
    this.danhSachHienThi = this.danhSachSanPham;
  }

  taiDanhMuc(): void {
    this.danhMucApiService.layDanhMucDangDung().subscribe({
      next: (data: DanhMucApi[]) => {
        this.danhSachDanhMuc = data;
      },
      error: (error: any) => {
        console.error('Lỗi lấy danh mục:', error);
      }
    });
  }
}