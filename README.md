# Chợ đồ cũ sinh viên

Dự án gồm Angular frontend và NodeJS backend kết nối SQL Server.

## Chạy backend

```bash
cd backend
npm install
node server.js
```

Mặc định backend chạy tại `http://localhost:3000`.

## Chạy Angular

```bash
npm install
ng serve -o
```

## Luồng demo

1. Người bán vào `/nguoi-ban` để đăng sản phẩm và upload ảnh.
2. Backend lưu ảnh trong `backend/uploads`, SQL chỉ lưu đường dẫn `/uploads/...`.
3. Tin mới có trạng thái `Chờ duyệt`.
4. Admin vào `/admin`, bấm duyệt tin.
5. Người mua vào `/nguoi-mua`, chỉ thấy sản phẩm `Đã duyệt`.
