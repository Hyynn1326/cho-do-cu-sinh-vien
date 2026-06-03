import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  NguoiDungApi,
  NguoiDungApiService
} from '../../services/nguoi-dung-api';

@Component({
  selector: 'app-quan-ly-nguoi-dung',
  imports: [CommonModule, FormsModule],
  templateUrl: './quan-ly-nguoi-dung.html',
  styleUrl: './quan-ly-nguoi-dung.css'
})
export class QuanLyNguoiDung implements OnInit {
  danhSachNguoiDung: NguoiDungApi[] = [];
  danhSachHienThi: NguoiDungApi[] = [];

  tuKhoa = '';
  vaiTroDangChon = '';
  trangThaiDangChon = '';

  dangTai = true;
  loi = '';

  constructor(private nguoiDungApiService: NguoiDungApiService) {}

  ngOnInit(): void {
    this.taiNguoiDung();
  }

  taiNguoiDung(): void {
    this.dangTai = true;
    this.loi = '';

    this.nguoiDungApiService.layDanhSachNguoiDung().subscribe({
      next: (data: NguoiDungApi[]) => {
        this.danhSachNguoiDung = data;
        this.locNguoiDung();
        this.dangTai = false;
      },
      error: (error: any) => {
        console.error('Lỗi lấy người dùng:', error);
        this.loi = error.error?.message || 'Không thể tải danh sách người dùng.';
        this.dangTai = false;
      }
    });
  }

  locNguoiDung(): void {
    const tuKhoaCanTim = this.tuKhoa.trim().toLowerCase();

    this.danhSachHienThi = this.danhSachNguoiDung.filter((nguoiDung) => {
      const dungTuKhoa =
        !tuKhoaCanTim ||
        nguoiDung.hoTen?.toLowerCase().includes(tuKhoaCanTim) ||
        nguoiDung.email?.toLowerCase().includes(tuKhoaCanTim) ||
        nguoiDung.soDienThoai?.toLowerCase().includes(tuKhoaCanTim);

      const dungVaiTro =
        !this.vaiTroDangChon ||
        nguoiDung.vaiTro === this.vaiTroDangChon;

      const dungTrangThai =
        !this.trangThaiDangChon ||
        nguoiDung.trangThai === this.trangThaiDangChon;

      return dungTuKhoa && dungVaiTro && dungTrangThai;
    });
  }

  doiTrangThai(nguoiDung: NguoiDungApi): void {
    const trangThaiMoi =
      nguoiDung.trangThai === 'Đang hoạt động' ? 'Đã khóa' : 'Đang hoạt động';

    const dongY = confirm(
      `Bạn có chắc muốn chuyển tài khoản "${nguoiDung.email}" sang trạng thái "${trangThaiMoi}" không?`
    );

    if (!dongY) {
      return;
    }

    this.nguoiDungApiService.capNhatTrangThai(nguoiDung.id, trangThaiMoi).subscribe({
      next: (res: any) => {
        alert(res.message || 'Cập nhật tài khoản thành công.');
        this.taiNguoiDung();
      },
      error: (error: any) => {
        console.error('Lỗi cập nhật tài khoản:', error);
        alert(error.error?.message || 'Cập nhật tài khoản thất bại.');
      }
    });
  }

  dinhDangVaiTro(vaiTro: string): string {
    if (vaiTro === 'ADMIN') {
      return 'Admin';
    }

    if (vaiTro === 'NGUOI_BAN') {
      return 'Người bán';
    }

    return 'Người mua';
  }

  dinhDangNgay(ngay: string): string {
    if (!ngay) {
      return '';
    }

    return new Date(ngay).toLocaleString('vi-VN');
  }
}