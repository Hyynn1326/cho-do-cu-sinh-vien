import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { PheDuyetTin } from '../phe-duyet-tin/phe-duyet-tin';
import { QuanLyDanhMuc } from '../quan-ly-danh-muc/quan-ly-danh-muc';
import { BaoCaoViPham } from '../bao-cao-vi-pham/bao-cao-vi-pham';
import { QuanLyNguoiDung } from '../quan-ly-nguoi-dung/quan-ly-nguoi-dung';

import {
  AdminThongKe,
  AdminThongKeApiService
} from '../../services/admin-thong-ke-api';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-trang-admin',
  imports: [CommonModule, RouterLink, PheDuyetTin, QuanLyDanhMuc, BaoCaoViPham, QuanLyNguoiDung],
  templateUrl: './trang-admin.html',
  styleUrl: './trang-admin.css'
})
export class TrangAdmin implements OnInit {
  mucDangChon: string = 'tong-quan';

  thongKe: AdminThongKe = {
    tinChoDuyet: 0,
    tongTinDang: 0,
    tongDanhMuc: 0,
    baoCaoMoi: 0,
    tongNguoiMua: 0,
    tongNguoiBan: 0
  };

  dangTaiThongKe = true;

  constructor(
    private adminThongKeApiService: AdminThongKeApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.taiThongKe();
  }

  chonMuc(muc: string): void {
    this.mucDangChon = muc;
    this.taiThongKe();
  }

  taiThongKe(): void {
    this.dangTaiThongKe = true;

    this.adminThongKeApiService.layThongKe().subscribe({
      next: (data: AdminThongKe) => {
        this.thongKe = data;
        this.dangTaiThongKe = false;
      },
      error: (error: any) => {
        console.error('Lỗi tải thống kê admin:', error);
        this.dangTaiThongKe = false;
      }
    });
  }

  dangXuat(): void {
    this.authService.dangXuat();
    this.router.navigate(['/dang-nhap']);
  }
}