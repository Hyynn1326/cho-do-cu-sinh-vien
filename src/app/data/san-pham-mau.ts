export interface SanPham {
    id: number;
    ten: string;
    gia: number;
    danhMuc: string;
    tinhTrang: string;
    diaDiem: string;
    thoiGianDang: string;
    moTa: string;
    hinhAnh: string;
    nguoiBan: string;
    soDienThoai: string;
    yeuThich?: boolean;
  }
  
  export const SAN_PHAM_MAU: SanPham[] = [
    {
      id: 1,
      ten: 'Giáo trình Lập trình Angular',
      gia: 85000,
      danhMuc: 'Sách giáo trình',
      tinhTrang: 'Còn tốt',
      diaDiem: 'KTX Đại học Cần Thơ',
      thoiGianDang: '2 giờ trước',
      moTa: 'Sách còn mới khoảng 85%, phù hợp cho sinh viên học môn Angular và Web Frontend.',
      hinhAnh: 'https://picsum.photos/400/300?random=1',
      nguoiBan: 'Nguyễn Văn An',
      soDienThoai: '0901234567',
      yeuThich: false
    },
    {
      id: 2,
      ten: 'Máy tính Casio fx-580VN X',
      gia: 420000,
      danhMuc: 'Đồ học tập',
      tinhTrang: 'Như mới',
      diaDiem: 'Đại học Bách Khoa',
      thoiGianDang: '5 giờ trước',
      moTa: 'Máy tính dùng tốt, còn hộp, phù hợp cho sinh viên kỹ thuật, kinh tế.',
      hinhAnh: 'https://picsum.photos/400/300?random=2',
      nguoiBan: 'Trần Minh Khoa',
      soDienThoai: '0912345678',
      yeuThich: false
    },
    {
      id: 3,
      ten: 'Laptop Dell Core i5 cũ',
      gia: 5200000,
      danhMuc: 'Đồ điện tử',
      tinhTrang: 'Đã sử dụng',
      diaDiem: 'Quận Ninh Kiều',
      thoiGianDang: '1 ngày trước',
      moTa: 'Laptop phù hợp học lập trình, làm bài tập, pin còn khoảng 2 tiếng.',
      hinhAnh: 'https://picsum.photos/400/300?random=3',
      nguoiBan: 'Lê Hoàng Nam',
      soDienThoai: '0923456789',
      yeuThich: false
    },
    {
      id: 4,
      ten: 'Xe đạp sinh viên',
      gia: 750000,
      danhMuc: 'Xe đạp',
      tinhTrang: 'Còn sử dụng tốt',
      diaDiem: 'Gần Đại học FPT',
      thoiGianDang: '3 ngày trước',
      moTa: 'Xe đạp phù hợp đi học, khung chắc, thắng còn tốt.',
      hinhAnh: 'https://picsum.photos/400/300?random=4',
      nguoiBan: 'Phạm Gia Huy',
      soDienThoai: '0934567890',
      yeuThich: false
    },
    {
      id: 5,
      ten: 'Bàn học gấp gọn',
      gia: 180000,
      danhMuc: 'Nội thất phòng trọ',
      tinhTrang: 'Còn tốt',
      diaDiem: 'Khu trọ sinh viên',
      thoiGianDang: '4 ngày trước',
      moTa: 'Bàn học nhỏ gọn, phù hợp phòng trọ sinh viên.',
      hinhAnh: 'https://picsum.photos/400/300?random=5',
      nguoiBan: 'Đỗ Thanh Tâm',
      soDienThoai: '0945678901',
      yeuThich: false
    },
    {
      id: 6,
      ten: 'Vợt cầu lông Yonex cũ',
      gia: 300000,
      danhMuc: 'Đồ thể thao',
      tinhTrang: 'Đã sử dụng',
      diaDiem: 'Nhà thi đấu sinh viên',
      thoiGianDang: '1 tuần trước',
      moTa: 'Vợt còn chắc, phù hợp sinh viên chơi thể thao sau giờ học.',
      hinhAnh: 'https://picsum.photos/400/300?random=6',
      nguoiBan: 'Bùi Quốc Việt',
      soDienThoai: '0956789012',
      yeuThich: false
    }
  ];