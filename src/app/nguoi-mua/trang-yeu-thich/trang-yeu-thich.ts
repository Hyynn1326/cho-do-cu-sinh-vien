import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { SanPhamApi } from '../../services/san-pham-api';
import { YeuThichService } from '../../services/yeu-thich';
import { TheSanPham } from '../the-san-pham/the-san-pham';

@Component({
  selector: 'app-trang-yeu-thich',
  imports: [CommonModule, TheSanPham],
  templateUrl: './trang-yeu-thich.html',
  styleUrl: './trang-yeu-thich.css'
})
export class TrangYeuThich implements OnInit {
  danhSachYeuThich: SanPhamApi[] = [];

  constructor(
    private yeuThichService: YeuThichService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.taiDanhSachYeuThich();
  }

  taiDanhSachYeuThich(): void {
    this.danhSachYeuThich = this.yeuThichService.layDanhSachYeuThich();
  }

  xoaTatCa(): void {
    const dongY = confirm('Bạn có chắc muốn xóa toàn bộ danh sách yêu thích không?');

    if (!dongY) {
      return;
    }

    this.yeuThichService.xoaTatCa();
    this.taiDanhSachYeuThich();
  }

  quayLai(): void {
    this.location.back();
  }
}