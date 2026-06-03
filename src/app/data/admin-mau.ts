export interface DanhMuc {
  id: number;
  ten: string;
  soTin: number;
  trangThai: 'Đang dùng' | 'Tạm ẩn';
}

export interface BaoCaoViPham {
  id: number;
  tieuDeTin: string;
  nguoiBaoCao: string;
  lyDo: string;
  mucDo: 'Thấp' | 'Trung bình' | 'Cao';
  trangThai: 'Chưa xử lý' | 'Đang xử lý' | 'Đã xử lý';
  ngayBaoCao: string;
}

export const DANH_MUC_MAU: DanhMuc[] = [
  { id: 1, ten: 'Sách giáo trình', soTin: 18, trangThai: 'Đang dùng' },
  { id: 2, ten: 'Đồ điện tử', soTin: 12, trangThai: 'Đang dùng' },
  { id: 3, ten: 'Đồ học tập', soTin: 9, trangThai: 'Đang dùng' },
  { id: 4, ten: 'Xe đạp', soTin: 6, trangThai: 'Đang dùng' },
  { id: 5, ten: 'Nội thất phòng trọ', soTin: 7, trangThai: 'Đang dùng' },
  { id: 6, ten: 'Đồ thể thao', soTin: 3, trangThai: 'Tạm ẩn' }
];

export const BAO_CAO_VI_PHAM_MAU: BaoCaoViPham[] = [
  {
    id: 1,
    tieuDeTin: 'Laptop giá rẻ bất thường',
    nguoiBaoCao: 'Nguyễn Minh Anh',
    lyDo: 'Người bán yêu cầu chuyển cọc trước và không cho xem máy trực tiếp.',
    mucDo: 'Cao',
    trangThai: 'Chưa xử lý',
    ngayBaoCao: 'Hôm nay'
  },
  {
    id: 2,
    tieuDeTin: 'Giáo trình không đúng mô tả',
    nguoiBaoCao: 'Trần Quốc Bảo',
    lyDo: 'Ảnh đăng khác sản phẩm thực tế.',
    mucDo: 'Trung bình',
    trangThai: 'Đang xử lý',
    ngayBaoCao: '1 ngày trước'
  }
];
