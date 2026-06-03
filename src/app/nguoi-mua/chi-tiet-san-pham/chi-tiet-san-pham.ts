import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SanPhamApi, SanPhamApiService } from '../../services/san-pham-api';
import { BaoCaoViPhamApiService } from '../../services/bao-cao-vi-pham-api';

@Component({
  selector: 'app-chi-tiet-san-pham',
  imports: [CommonModule, FormsModule],
  templateUrl: './chi-tiet-san-pham.html',
  styleUrl: './chi-tiet-san-pham.css'
})
export class ChiTietSanPham implements OnInit {
  sanPham: SanPhamApi | null = null;
  dangTai = true;
  loi = '';

  hienFormBaoCao = false;
  lyDoBaoCao = '';
  mucDoBaoCao = 'Trung bình';
  dangGuiBaoCao = false;

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private sanPhamApiService: SanPhamApiService,
    private baoCaoApiService: BaoCaoViPhamApiService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      this.loi = 'Không tìm thấy mã sản phẩm.';
      this.dangTai = false;
      return;
    }

    this.sanPhamApiService.layChiTietSanPham(id).subscribe({
      next: (data: SanPhamApi) => {
        this.sanPham = data;
        this.dangTai = false;
      },
      error: (error: any) => {
        console.error('Lỗi lấy chi tiết sản phẩm:', error);
        this.loi = error.error?.message || 'Không thể tải chi tiết sản phẩm.';
        this.dangTai = false;
      }
    });
  }

  quayLai(): void {
    this.location.back();
  }

  batTatFormBaoCao(): void {
    this.hienFormBaoCao = !this.hienFormBaoCao;
  }

  guiBaoCao(): void {
    if (!this.sanPham) {
      return;
    }

    if (!this.lyDoBaoCao.trim()) {
      alert('Vui lòng nhập lý do báo cáo.');
      return;
    }

    this.dangGuiBaoCao = true;

    this.baoCaoApiService.guiBaoCao({
      sanPhamId: this.sanPham.id,
      lyDo: this.lyDoBaoCao,
      mucDo: this.mucDoBaoCao
    }).subscribe({
      next: (res: any) => {
        alert(res.message || 'Đã gửi báo cáo vi phạm.');
        this.lyDoBaoCao = '';
        this.mucDoBaoCao = 'Trung bình';
        this.hienFormBaoCao = false;
        this.dangGuiBaoCao = false;
      },
      error: (error: any) => {
        console.error('Lỗi gửi báo cáo:', error);
        alert(error.error?.message || 'Gửi báo cáo thất bại.');
        this.dangGuiBaoCao = false;
      }
    });
  }

  dinhDangGia(gia: number): string {
    return Number(gia).toLocaleString('vi-VN') + ' đ';
  }

  layAnh(hinhAnh: string): string {
    return this.sanPhamApiService.layDuongDanAnh(hinhAnh);
  }
}