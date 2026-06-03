import { Routes } from '@angular/router';

import { TrangNguoiMua } from './nguoi-mua/trang-nguoi-mua/trang-nguoi-mua';
import { TrangNguoiBan } from './nguoi-ban/trang-nguoi-ban/trang-nguoi-ban';
import { TrangAdmin } from './admin/trang-admin/trang-admin';
import { TrangYeuThich } from './nguoi-mua/trang-yeu-thich/trang-yeu-thich';
import { DangNhap } from './auth/dang-nhap/dang-nhap';
import { DangKy } from './auth/dang-ky/dang-ky';
import { KhongCoQuyen } from './auth/khong-co-quyen/khong-co-quyen';

import { roleGuard } from './guards/role.guard';
import { ChiTietSanPham } from './nguoi-mua/chi-tiet-san-pham/chi-tiet-san-pham';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dang-nhap',
    pathMatch: 'full'
  },
  {
    path: 'dang-nhap',
    component: DangNhap
  },
  {
    path: 'dang-ky',
    component: DangKy
  },
  {
    path: 'khong-co-quyen',
    component: KhongCoQuyen
  },
  {
    path: 'nguoi-mua',
    component: TrangNguoiMua,
    canActivate: [roleGuard(['NGUOI_MUA', 'NGUOI_BAN', 'ADMIN'])]
  },
  {
    path: 'nguoi-ban',
    component: TrangNguoiBan,
    canActivate: [roleGuard(['NGUOI_BAN', 'ADMIN'])]
  },
  {
    path: 'admin',
    component: TrangAdmin,
    canActivate: [roleGuard(['ADMIN'])]
  },
  {
    path: 'san-pham/:id',
    component: ChiTietSanPham,
    canActivate: [roleGuard(['NGUOI_MUA', 'NGUOI_BAN', 'ADMIN'])]
  },
  {
    path: 'yeu-thich',
    component: TrangYeuThich,
    canActivate: [roleGuard(['NGUOI_MUA', 'NGUOI_BAN', 'ADMIN'])]
  },
  {
    path: '**',
    redirectTo: 'dang-nhap'
  }
];