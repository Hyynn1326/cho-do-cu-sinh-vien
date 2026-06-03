
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SanPhamApiService } from '../../services/san-pham-api';
import { DanhMucApi, DanhMucApiService } from '../../services/danh-muc-api';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dang-tin',
  imports: [CommonModule, FormsModule],
  templateUrl: './dang-tin.html',
  styleUrl: './dang-tin.css'
})
export class DangTin {
  ten = '';
  danhMuc = '';
  gia: number | null = null;
  tinhTrang = 'Như mới';
  moTa = '';
  diaDiem = '';
  nguoiBan = '';
  soDienThoai = '';
  fileAnh: File | null = null;
  anhXemTruoc = '';
  dangGui = false;
  danhSachDanhMuc: DanhMucApi[] = [];
  
  constructor(
    private sanPhamApiService: SanPhamApiService,
    private danhMucApiService: DanhMucApiService
  ) {}

  chonAnh(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.fileAnh = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.anhXemTruoc = reader.result as string;
      };
      reader.readAsDataURL(this.fileAnh);
    }
  }

  dangTin(): void {
    if (!this.ten || !this.danhMuc || !this.gia) {
      alert('Vui lòng nhập tiêu đề, danh mục và giá bán.');
      return;
    }

    const formData = new FormData();
    formData.append('ten', this.ten);
    formData.append('gia', String(this.gia));
    formData.append('danhMuc', this.danhMuc);
    formData.append('tinhTrang', this.tinhTrang);
    formData.append('diaDiem', this.diaDiem);
    formData.append('moTa', this.moTa);
    formData.append('nguoiBan', this.nguoiBan);
    formData.append('soDienThoai', this.soDienThoai);

    if (this.fileAnh) {
      formData.append('hinhAnh', this.fileAnh);
    }

    this.dangGui = true;

    this.sanPhamApiService.themSanPham(formData).subscribe({
      next: (res: any) => {
        alert(res.message || 'Đăng tin thành công, đang chờ duyệt.');
        this.resetForm();
        this.dangGui = false;
      },
      error: (error: any) => {
        console.error('Lỗi đăng tin:', error);
        alert(error.error?.message || 'Đăng tin thất bại.');
        this.dangGui = false;
      }
    });
  }

  resetForm(): void {
    this.ten = '';
    this.danhMuc = '';
    this.gia = null;
    this.tinhTrang = 'Như mới';
    this.moTa = '';
    this.diaDiem = '';
    this.nguoiBan = '';
    this.soDienThoai = '';
    this.fileAnh = null;
    this.anhXemTruoc = '';
  }

  ngOnInit(): void {
    this.taiDanhMuc();
  }
  
  taiDanhMuc(): void {
    this.danhMucApiService.layDanhMucDangDung().subscribe({
      next: (data: DanhMucApi[]) => {
        this.danhSachDanhMuc = data;
      },
      error: (error: any) => {
        console.error('Lỗi lấy danh mục:', error);
      }
    });
  }
}
