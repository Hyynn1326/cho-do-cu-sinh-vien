import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SanPhamApi, SanPhamApiService } from '../../services/san-pham-api';
import { YeuThichService } from '../../services/yeu-thich';

@Component({
  selector: 'app-the-san-pham',
  imports: [CommonModule],
  templateUrl: './the-san-pham.html',
  styleUrl: './the-san-pham.css'
})
export class TheSanPham implements OnInit {
  @Input() sanPham!: SanPhamApi;

  yeuThich = false;

  constructor(
    private sanPhamApiService: SanPhamApiService,
    private yeuThichService: YeuThichService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.yeuThich = this.yeuThichService.daYeuThich(this.sanPham.id);
  }

  dinhDangGia(gia: number): string {
    return Number(gia).toLocaleString('vi-VN') + ' đ';
  }

  layAnh(hinhAnh: string): string {
    return this.sanPhamApiService.layDuongDanAnh(hinhAnh);
  }

  xemChiTiet(): void {
    this.router.navigate(['/san-pham', this.sanPham.id]);
  }

  doiTrangThaiYeuThich(event: Event): void {
    event.stopPropagation();
    this.yeuThich = this.yeuThichService.doiTrangThaiYeuThich(this.sanPham);
  }
}