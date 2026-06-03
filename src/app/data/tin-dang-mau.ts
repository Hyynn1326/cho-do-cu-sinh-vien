export interface TinDang {
    id: number;
    ten: string;
    gia: number;
    danhMuc: string;
    tinhTrang: string;
    trangThai: 'Đang bán' | 'Đã bán' | 'Tạm ẩn' | 'Chờ duyệt';
    diaDiem: string;
    ngayDang: string;
    luotXem: number;
    luotYeuThich: number;
    hinhAnh: string;
  }
  
  export const TIN_DANG_MAU: TinDang[] = [
    {
      id: 1,
      ten: 'Giáo trình Angular cơ bản',
      gia: 85000,
      danhMuc: 'Sách giáo trình',
      tinhTrang: 'Còn tốt',
      trangThai: 'Đang bán',
      diaDiem: 'KTX Đại học Cần Thơ',
      ngayDang: '02/06/2026',
      luotXem: 124,
      luotYeuThich: 9,
      hinhAnh: 'https://picsum.photos/400/300?random=11'
    },
    {
      id: 2,
      ten: 'Máy tính Casio fx-580VN X',
      gia: 420000,
      danhMuc: 'Đồ học tập',
      tinhTrang: 'Như mới',
      trangThai: 'Chờ duyệt',
      diaDiem: 'Đại học Bách Khoa',
      ngayDang: '01/06/2026',
      luotXem: 47,
      luotYeuThich: 3,
      hinhAnh: 'https://picsum.photos/400/300?random=12'
    },
    {
      id: 3,
      ten: 'Bàn học gấp gọn cho phòng trọ',
      gia: 180000,
      danhMuc: 'Nội thất phòng trọ',
      tinhTrang: 'Đã sử dụng',
      trangThai: 'Tạm ẩn',
      diaDiem: 'Khu trọ sinh viên',
      ngayDang: '29/05/2026',
      luotXem: 89,
      luotYeuThich: 5,
      hinhAnh: 'https://picsum.photos/400/300?random=13'
    }
  ];