import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  BaoCaoViPhamApi,
  BaoCaoViPhamApiService
} from '../../services/bao-cao-vi-pham-api';

@Component({
  selector: 'app-bao-cao-vi-pham',
  imports: [CommonModule, FormsModule],
  templateUrl: './bao-cao-vi-pham.html',
  styleUrl: './bao-cao-vi-pham.css'
})
export class BaoCaoViPham implements OnInit {
  danhSachBaoCao: BaoCaoViPhamApi[] = [];
  danhSachHienThi: BaoCaoViPhamApi[] = [];

  boLocTrangThai = '';
  dangTai = true;
  loi = '';

  constructor(private baoCaoApiService: BaoCaoViPhamApiService) {}

  ngOnInit(): void {
    this.taiBaoCao();
  }

  taiBaoCao(): void {
    this.dangTai = true;
    this.loi = '';

    this.baoCaoApiService.layTatCaBaoCao().subscribe({
      next: (data: BaoCaoViPhamApi[]) => {
        this.danhSachBaoCao = data;
        this.locBaoCao();
        this.dangTai = false;
      },
      error: (error: any) => {
        console.error('Lỗi lấy báo cáo:', error);
        this.loi = error.error?.message || 'Không thể tải báo cáo vi phạm.';
        this.dangTai = false;
      }
    });
  }

  locBaoCao(): void {
    if (!this.boLocTrangThai) {
      this.danhSachHienThi = this.danhSachBaoCao;
      return;
    }

    this.danhSachHienThi = this.danhSachBaoCao.filter(
      (baoCao) => baoCao.trangThai === this.boLocTrangThai
    );
  }

  capNhatTrangThai(baoCao: BaoCaoViPhamApi, trangThai: string): void {
    this.baoCaoApiService.capNhatTrangThai(baoCao.id, trangThai).subscribe({
      next: (res: any) => {
        alert(res.message || 'Cập nhật báo cáo thành công.');
        this.taiBaoCao();
      },
      error: (error: any) => {
        console.error('Lỗi cập nhật báo cáo:', error);
        alert(error.error?.message || 'Cập nhật báo cáo thất bại.');
      }
    });
  }

  dinhDangNgay(ngay: string): string {
    if (!ngay) {
      return '';
    }

    return new Date(ngay).toLocaleString('vi-VN');
  }
}