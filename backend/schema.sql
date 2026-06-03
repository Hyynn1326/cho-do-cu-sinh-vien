CREATE DATABASE ChoDoCuSinhVien;
GO

USE ChoDoCuSinhVien;
GO

IF OBJECT_ID('SanPham', 'U') IS NULL
BEGIN
    CREATE TABLE SanPham (
        id INT IDENTITY(1,1) PRIMARY KEY,
        ten NVARCHAR(255) NOT NULL,
        gia DECIMAL(18, 0) NOT NULL,
        danh_muc NVARCHAR(100) NOT NULL,
        tinh_trang NVARCHAR(100) NOT NULL,
        dia_diem NVARCHAR(255) NOT NULL,
        thoi_gian_dang NVARCHAR(100),
        mo_ta NVARCHAR(MAX),
        hinh_anh NVARCHAR(500),
        nguoi_ban NVARCHAR(100),
        so_dien_thoai NVARCHAR(20),
        trang_thai NVARCHAR(50) DEFAULT N'Chờ duyệt',
        ngay_tao DATETIME DEFAULT GETDATE()
    );
END
GO

IF NOT EXISTS (SELECT 1 FROM SanPham)
BEGIN
    INSERT INTO SanPham
    (ten, gia, danh_muc, tinh_trang, dia_diem, thoi_gian_dang, mo_ta, hinh_anh, nguoi_ban, so_dien_thoai, trang_thai)
    VALUES
    (N'Giáo trình Angular cơ bản', 85000, N'Sách giáo trình', N'Còn tốt', N'KTX Đại học Cần Thơ', N'2 giờ trước', N'Sách còn mới, phù hợp sinh viên học Angular.', N'https://picsum.photos/400/300?random=1', N'Nguyễn Văn An', N'0901234567', N'Đã duyệt'),
    (N'Máy tính Casio fx-580VN X', 420000, N'Đồ học tập', N'Như mới', N'Đại học Bách Khoa', N'5 giờ trước', N'Máy tính còn tốt, còn hộp.', N'https://picsum.photos/400/300?random=2', N'Trần Minh Khoa', N'0912345678', N'Đã duyệt'),
    (N'Laptop Dell Core i5 cũ', 5200000, N'Đồ điện tử', N'Đã sử dụng', N'Quận Ninh Kiều', N'1 ngày trước', N'Laptop phù hợp học lập trình, pin còn khoảng 2 tiếng.', N'https://picsum.photos/400/300?random=3', N'Lê Hoàng Nam', N'0923456789', N'Chờ duyệt');
END
GO
