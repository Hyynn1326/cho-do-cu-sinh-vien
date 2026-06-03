import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SanPhamApi, SanPhamApiService } from '../../services/san-pham-api';
import { TheTinChoDuyet } from '../the-tin-cho-duyet/the-tin-cho-duyet';

@Component({
  selector: 'app-phe-duyet-tin',
  imports: [CommonModule, TheTinChoDuyet],
  templateUrl: './phe-duyet-tin.html',
  styleUrl: './phe-duyet-tin.css'
})
export class PheDuyetTin implements OnInit {
  danhSachTinChoDuyet: SanPhamApi[] = [];
  dangTai = true;

  constructor(private sanPhamApiService: SanPhamApiService) {}

  ngOnInit(): void {
    this.taiTinChoDuyet();
  }

  taiTinChoDuyet(): void {
    this.dangTai = true;
    this.sanPhamApiService.layTatCaSanPham().subscribe({
      next: (data: SanPhamApi[]) => {
        this.danhSachTinChoDuyet = data.filter((tin) => tin.trangThai === 'Chờ duyệt');
        this.dangTai = false;
      },
      error: (error: any) => {
        console.error('Lỗi lấy tin chờ duyệt:', error);
        this.dangTai = false;
      }
    });
  }

  sauKhiXuLy(): void {
    this.taiTinChoDuyet();
  }
}
