import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DanhMucApi, DanhMucApiService } from '../../services/danh-muc-api';

@Component({
  selector: 'app-quan-ly-danh-muc',
  imports: [CommonModule, FormsModule],
  templateUrl: './quan-ly-danh-muc.html',
  styleUrl: './quan-ly-danh-muc.css'
})
export class QuanLyDanhMuc implements OnInit {
  danhSachDanhMuc: DanhMucApi[] = [];
  tenDanhMucMoi = '';
  dangTai = true;
  loi = '';

  constructor(private danhMucApiService: DanhMucApiService) {}

  ngOnInit(): void {
    this.taiDanhMuc();
  }

  taiDanhMuc(): void {
    this.dangTai = true;
    this.loi = '';

    this.danhMucApiService.layTatCaDanhMuc().subscribe({
      next: (data: DanhMucApi[]) => {
        this.danhSachDanhMuc = data;
        this.dangTai = false;
      },
      error: (error: any) => {
        console.error('Lỗi lấy danh mục:', error);
        this.loi = error.error?.message || 'Không thể tải danh mục.';
        this.dangTai = false;
      }
    });
  }

  themDanhMuc(): void {
    const ten = this.tenDanhMucMoi.trim();

    if (!ten) {
      alert('Vui lòng nhập tên danh mục.');
      return;
    }

    this.danhMucApiService.themDanhMuc(ten).subscribe({
      next: (res: any) => {
        alert(res.message || 'Thêm danh mục thành công.');
        this.tenDanhMucMoi = '';
        this.taiDanhMuc();
      },
      error: (error: any) => {
        console.error('Lỗi thêm danh mục:', error);
        alert(error.error?.message || 'Thêm danh mục thất bại.');
      }
    });
  }

  anHienDanhMuc(danhMuc: DanhMucApi): void {
    const trangThaiMoi = danhMuc.trangThai === 'Đang dùng' ? 'Tạm ẩn' : 'Đang dùng';

    this.danhMucApiService.capNhatTrangThai(danhMuc.id, trangThaiMoi).subscribe({
      next: (res: any) => {
        alert(res.message || 'Cập nhật danh mục thành công.');
        this.taiDanhMuc();
      },
      error: (error: any) => {
        console.error('Lỗi cập nhật danh mục:', error);
        alert(error.error?.message || 'Cập nhật danh mục thất bại.');
      }
    });
  }
}