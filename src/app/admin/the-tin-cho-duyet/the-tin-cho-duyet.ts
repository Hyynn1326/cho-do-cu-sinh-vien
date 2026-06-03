import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SanPhamApi, SanPhamApiService } from '../../services/san-pham-api';

@Component({
  selector: 'app-the-tin-cho-duyet',
  imports: [CommonModule],
  templateUrl: './the-tin-cho-duyet.html',
  styleUrl: './the-tin-cho-duyet.css'
})
export class TheTinChoDuyet {
  @Input() tin!: SanPhamApi;
  @Output() daXuLy = new EventEmitter<void>();

  constructor(private sanPhamApiService: SanPhamApiService) {}

  dinhDangGia(gia: number): string {
    return Number(gia).toLocaleString('vi-VN') + ' đ';
  }

  layAnh(hinhAnh: string): string {
    return this.sanPhamApiService.layDuongDanAnh(hinhAnh);
  }

  duyetTin(): void {
    this.sanPhamApiService.duyetTin(this.tin.id).subscribe({
      next: () => {
        alert('Đã duyệt tin');
        this.daXuLy.emit();
      },
      error: (error: any) => {
        console.error('Lỗi duyệt tin:', error);
        alert('Duyệt tin thất bại');
      }
    });
  }

  tuChoiTin(): void {
    this.sanPhamApiService.tuChoiTin(this.tin.id).subscribe({
      next: () => {
        alert('Đã từ chối tin');
        this.daXuLy.emit();
      },
      error: (error: any) => {
        console.error('Lỗi từ chối tin:', error);
        alert('Từ chối tin thất bại');
      }
    });
  }
}
