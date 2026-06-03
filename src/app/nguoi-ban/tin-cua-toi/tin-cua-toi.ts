import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SanPhamApi, SanPhamApiService } from '../../services/san-pham-api';

@Component({
  selector: 'app-tin-cua-toi',
  imports: [CommonModule, FormsModule],
  templateUrl: './tin-cua-toi.html',
  styleUrl: './tin-cua-toi.css'
})
export class TinCuaToi implements OnInit {
  danhSachTin: SanPhamApi[] = [];
  dangTai = true;
  loi = '';

  dangSua = false;
  tinDangSua: SanPhamApi | null = null;

  ten = '';
  danhMuc = '';
  gia: number | null = null;
  tinhTrang = '';
  moTa = '';
  diaDiem = '';
  nguoiBan = '';
  soDienThoai = '';
  hinhAnhCu = '';

  fileAnh: File | null = null;
  anhXemTruoc = '';

  constructor(private sanPhamApiService: SanPhamApiService) {}

  ngOnInit(): void {
    this.taiDanhSachTin();
  }

  taiDanhSachTin(): void {
    this.dangTai = true;
    this.loi = '';

    this.sanPhamApiService.laySanPhamCuaToi().subscribe({
      next: (data: SanPhamApi[]) => {
        this.danhSachTin = data;
        this.dangTai = false;
      },
      error: (error: any) => {
        console.error('Lỗi lấy tin của tôi:', error);
        this.loi = error.error?.message || 'Không thể tải tin của tôi.';
        this.dangTai = false;
      }
    });
  }

  batDauSua(tin: SanPhamApi): void {
    this.dangSua = true;
    this.tinDangSua = tin;

    this.ten = tin.ten;
    this.danhMuc = tin.danhMuc;
    this.gia = tin.gia;
    this.tinhTrang = tin.tinhTrang;
    this.moTa = tin.moTa;
    this.diaDiem = tin.diaDiem;
    this.nguoiBan = tin.nguoiBan;
    this.soDienThoai = tin.soDienThoai;
    this.hinhAnhCu = tin.hinhAnh;

    this.fileAnh = null;
    this.anhXemTruoc = this.layAnh(tin.hinhAnh);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  huySua(): void {
    this.dangSua = false;
    this.tinDangSua = null;

    this.ten = '';
    this.danhMuc = '';
    this.gia = null;
    this.tinhTrang = '';
    this.moTa = '';
    this.diaDiem = '';
    this.nguoiBan = '';
    this.soDienThoai = '';
    this.hinhAnhCu = '';
    this.fileAnh = null;
    this.anhXemTruoc = '';
  }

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

  capNhatTin(): void {
    if (!this.tinDangSua) {
      return;
    }

    if (!this.ten || !this.gia || !this.danhMuc) {
      alert('Vui lòng nhập tên sản phẩm, giá và danh mục.');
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
    formData.append('hinhAnhCu', this.hinhAnhCu);

    if (this.fileAnh) {
      formData.append('hinhAnh', this.fileAnh);
    }

    this.sanPhamApiService.suaSanPham(this.tinDangSua.id, formData).subscribe({
      next: (res: any) => {
        alert(res.message || 'Cập nhật tin thành công.');
        this.huySua();
        this.taiDanhSachTin();
      },
      error: (error: any) => {
        console.error('Lỗi cập nhật tin:', error);
        alert(error.error?.message || 'Cập nhật tin thất bại.');
      }
    });
  }

  xoaTin(id: number): void {
    const dongY = confirm('Bạn có chắc muốn xóa tin này không?');

    if (!dongY) {
      return;
    }

    this.sanPhamApiService.xoaSanPham(id).subscribe({
      next: (res: any) => {
        alert(res.message || 'Xóa tin thành công');
        this.taiDanhSachTin();
      },
      error: (error: any) => {
        console.error('Lỗi xóa tin:', error);
        alert(error.error?.message || 'Xóa tin thất bại');
      }
    });
  }

  doiTrangThai(id: number, trangThai: string): void {
    this.sanPhamApiService.capNhatTrangThai(id, trangThai).subscribe({
      next: (res: any) => {
        alert(res.message || 'Cập nhật trạng thái thành công');
        this.taiDanhSachTin();
      },
      error: (error: any) => {
        console.error('Lỗi cập nhật trạng thái:', error);
        alert(error.error?.message || 'Cập nhật trạng thái thất bại');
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