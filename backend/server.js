const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const sql = require('mssql/msnodesqlv8');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

console.log('SERVER_JS_VERSION: AUTH-SAN-PHAM-FULL');

const JWT_SECRET = 'CHO_DO_CU_SINH_VIEN_SECRET';

// ===============================
// KẾT NỐI SQL SERVER
// ===============================

const connectionString =
  `Driver={SQL Server};` +
  `Server=${process.env.DB_SERVER};` +
  `Database=${process.env.DB_DATABASE};` +
  `Trusted_Connection=Yes;` +
  `TrustServerCertificate=Yes;`;

console.log('DB_SERVER =', process.env.DB_SERVER);
console.log('DB_DATABASE =', process.env.DB_DATABASE);

const poolPromise = new sql.ConnectionPool({
  connectionString
})
  .connect()
  .then((pool) => {
    console.log('Đã kết nối SQL Server bằng Windows Authentication');
    return pool;
  })
  .catch((error) => {
    console.error('Lỗi kết nối SQL Server:', error);
    throw error;
  });

// ===============================
// UPLOAD ẢNH
// ===============================

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },

  filename: function (req, file, cb) {
    const phanMoRong = path.extname(file.originalname);
    const tenFileMoi =
      Date.now() + '-' + Math.round(Math.random() * 1000000000) + phanMoRong;

    cb(null, tenFileMoi);
  }
});

const upload = multer({
  storage: storage
});

// ===============================
// MIDDLEWARE ĐĂNG NHẬP + PHÂN QUYỀN
// ===============================

async function kiemTraDangNhap(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: 'Bạn chưa đăng nhập'
    });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      message: 'Token không hợp lệ'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    const pool = await poolPromise;

    const result = await pool.request()
      .input('id', sql.Int, decoded.id)
      .query(`
        SELECT 
          id,
          email,
          vai_tro AS vaiTro,
          trang_thai AS trangThai
        FROM NguoiDung
        WHERE id = @id
      `);

    if (result.recordset.length === 0) {
      return res.status(401).json({
        message: 'Tài khoản không tồn tại'
      });
    }

    const nguoiDung = result.recordset[0];

    if (nguoiDung.trangThai === 'Đã khóa') {
      return res.status(403).json({
        message: 'Tài khoản của bạn đã bị khóa'
      });
    }

    req.nguoiDung = {
      id: nguoiDung.id,
      email: nguoiDung.email,
      vaiTro: nguoiDung.vaiTro,
      trangThai: nguoiDung.trangThai
    };

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token không hợp lệ hoặc đã hết hạn'
    });
  }
}

  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      message: 'Token không hợp lệ'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.nguoiDung = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token không hợp lệ hoặc đã hết hạn'
    });
  }


function phanQuyen(...vaiTroChoPhep) {
  return function (req, res, next) {
    if (!req.nguoiDung) {
      return res.status(401).json({
        message: 'Bạn chưa đăng nhập'
      });
    }

    if (!vaiTroChoPhep.includes(req.nguoiDung.vaiTro)) {
      return res.status(403).json({
        message: 'Bạn không có quyền truy cập chức năng này'
      });
    }

    next();
  };
}

// ===============================
// API TEST
// ===============================

app.get('/', (req, res) => {
  res.send('API chợ đồ cũ sinh viên đang chạy');
});

// ===============================
// API ĐĂNG KÝ
// ===============================

app.post('/api/auth/dang-ky', async (req, res) => {
  try {
    const {
      hoTen,
      email,
      matKhau,
      vaiTro,
      soDienThoai
    } = req.body;

    if (!hoTen || !email || !matKhau || !vaiTro) {
      return res.status(400).json({
        message: 'Vui lòng nhập đầy đủ họ tên, email, mật khẩu và vai trò'
      });
    }

    if (!['NGUOI_MUA', 'NGUOI_BAN'].includes(vaiTro)) {
      return res.status(400).json({
        message: 'Vai trò đăng ký không hợp lệ'
      });
    }

    const pool = await poolPromise;

    const kiemTraEmail = await pool.request()
      .input('email', sql.NVarChar, email)
      .query(`
        SELECT id
        FROM NguoiDung
        WHERE email = @email
      `);

    if (kiemTraEmail.recordset.length > 0) {
      return res.status(409).json({
        message: 'Email này đã được sử dụng'
      });
    }

    await pool.request()
      .input('hoTen', sql.NVarChar, hoTen)
      .input('email', sql.NVarChar, email)
      .input('matKhau', sql.NVarChar, matKhau)
      .input('vaiTro', sql.NVarChar, vaiTro)
      .input('soDienThoai', sql.NVarChar, soDienThoai || '')
      .query(`
        INSERT INTO NguoiDung
        (
          ho_ten,
          email,
          mat_khau,
          vai_tro,
          so_dien_thoai
        )
        VALUES
        (
          @hoTen,
          @email,
          @matKhau,
          @vaiTro,
          @soDienThoai
        )
      `);

    res.status(201).json({
      message: 'Đăng ký tài khoản thành công'
    });
  } catch (error) {
    console.error('Lỗi đăng ký:', error);

    res.status(500).json({
      message: 'Lỗi server khi đăng ký',
      error: error.message
    });
  }
});

// ===============================
// API ĐĂNG NHẬP
// ===============================

app.post('/api/auth/dang-nhap', async (req, res) => {
  try {
    const { email, matKhau } = req.body;

    if (!email || !matKhau) {
      return res.status(400).json({
        message: 'Vui lòng nhập email và mật khẩu'
      });
    }

    const pool = await poolPromise;

    const result = await pool.request()
      .input('email', sql.NVarChar, email)
      .input('matKhau', sql.NVarChar, matKhau)
      .query(`
        SELECT 
          id,
          ho_ten AS hoTen,
          email,
          vai_tro AS vaiTro,
          so_dien_thoai AS soDienThoai
        FROM NguoiDung
        WHERE email = @email AND mat_khau = @matKhau
      `);

    if (result.recordset.length === 0) {
      return res.status(401).json({
        message: 'Email hoặc mật khẩu không đúng'
      });
    }

    const nguoiDung = result.recordset[0];
    if (nguoiDung.trangThai === 'Đã khóa') {
      return res.status(403).json({
        message: 'Tài khoản của bạn đã bị khóa'
      });
    }
    const token = jwt.sign(
      {
        id: nguoiDung.id,
        email: nguoiDung.email,
        vaiTro: nguoiDung.vaiTro
      },
      JWT_SECRET,
      {
        expiresIn: '1d'
      }
    );

    res.json({
      message: 'Đăng nhập thành công',
      token,
      nguoiDung
    });
  } catch (error) {
    console.error('Lỗi đăng nhập:', error);

    res.status(500).json({
      message: 'Lỗi server khi đăng nhập',
      error: error.message
    });
  }
});

// ===============================
// NGƯỜI MUA: LẤY SẢN PHẨM ĐÃ DUYỆT
// ===============================

app.get('/api/san-pham', async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT 
        id,
        ten,
        gia,
        danh_muc AS danhMuc,
        tinh_trang AS tinhTrang,
        dia_diem AS diaDiem,
        thoi_gian_dang AS thoiGianDang,
        mo_ta AS moTa,
        hinh_anh AS hinhAnh,
        nguoi_ban AS nguoiBan,
        so_dien_thoai AS soDienThoai,
        trang_thai AS trangThai,
        nguoi_ban_id AS nguoiBanId
      FROM SanPham
      WHERE trang_thai = N'Đã duyệt'
      ORDER BY id DESC
    `);

    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy sản phẩm:', error);

    res.status(500).json({
      message: 'Lỗi server khi lấy sản phẩm',
      error: error.message
    });
  }
});

// ===============================
// LẤY CHI TIẾT SẢN PHẨM
// ===============================

app.get('/api/san-pham/:id', async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request()
      .input('id', sql.Int, Number(req.params.id))
      .query(`
        SELECT 
          id,
          ten,
          gia,
          danh_muc AS danhMuc,
          tinh_trang AS tinhTrang,
          dia_diem AS diaDiem,
          thoi_gian_dang AS thoiGianDang,
          mo_ta AS moTa,
          hinh_anh AS hinhAnh,
          nguoi_ban AS nguoiBan,
          so_dien_thoai AS soDienThoai,
          trang_thai AS trangThai,
          nguoi_ban_id AS nguoiBanId
        FROM SanPham
        WHERE id = @id
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({
        message: 'Không tìm thấy sản phẩm'
      });
    }

    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Lỗi lấy chi tiết sản phẩm:', error);

    res.status(500).json({
      message: 'Lỗi server khi lấy chi tiết sản phẩm',
      error: error.message
    });
  }
});

// ===============================
// ADMIN: LẤY TẤT CẢ SẢN PHẨM
// ===============================

app.get(
  '/api/admin/san-pham',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const pool = await poolPromise;

      const result = await pool.request().query(`
        SELECT 
          id,
          ten,
          gia,
          danh_muc AS danhMuc,
          tinh_trang AS tinhTrang,
          dia_diem AS diaDiem,
          thoi_gian_dang AS thoiGianDang,
          mo_ta AS moTa,
          hinh_anh AS hinhAnh,
          nguoi_ban AS nguoiBan,
          so_dien_thoai AS soDienThoai,
          trang_thai AS trangThai,
          nguoi_ban_id AS nguoiBanId
        FROM SanPham
        ORDER BY id DESC
      `);

      res.json(result.recordset);
    } catch (error) {
      console.error('Lỗi admin lấy sản phẩm:', error);

      res.status(500).json({
        message: 'Lỗi server admin',
        error: error.message
      });
    }
  }
);

// ===============================
// NGƯỜI BÁN: LẤY TIN CỦA TÔI
// ===============================

app.get(
  '/api/nguoi-ban/san-pham-cua-toi',
  kiemTraDangNhap,
  phanQuyen('NGUOI_BAN', 'ADMIN'),
  async (req, res) => {
    try {
      const pool = await poolPromise;

      if (req.nguoiDung.vaiTro === 'ADMIN') {
        const resultAdmin = await pool.request().query(`
          SELECT 
            id,
            ten,
            gia,
            danh_muc AS danhMuc,
            tinh_trang AS tinhTrang,
            dia_diem AS diaDiem,
            thoi_gian_dang AS thoiGianDang,
            mo_ta AS moTa,
            hinh_anh AS hinhAnh,
            nguoi_ban AS nguoiBan,
            so_dien_thoai AS soDienThoai,
            trang_thai AS trangThai,
            nguoi_ban_id AS nguoiBanId
          FROM SanPham
          ORDER BY id DESC
        `);

        return res.json(resultAdmin.recordset);
      }

      const result = await pool.request()
        .input('nguoiBanId', sql.Int, req.nguoiDung.id)
        .query(`
          SELECT 
            id,
            ten,
            gia,
            danh_muc AS danhMuc,
            tinh_trang AS tinhTrang,
            dia_diem AS diaDiem,
            thoi_gian_dang AS thoiGianDang,
            mo_ta AS moTa,
            hinh_anh AS hinhAnh,
            nguoi_ban AS nguoiBan,
            so_dien_thoai AS soDienThoai,
            trang_thai AS trangThai,
            nguoi_ban_id AS nguoiBanId
          FROM SanPham
          WHERE nguoi_ban_id = @nguoiBanId
          ORDER BY id DESC
        `);

      res.json(result.recordset);
    } catch (error) {
      console.error('Lỗi lấy tin của tôi:', error);

      res.status(500).json({
        message: 'Lỗi server khi lấy tin của tôi',
        error: error.message
      });
    }
  }
);

// ===============================
// NGƯỜI BÁN: ĐĂNG SẢN PHẨM
// ===============================

app.post(
  '/api/san-pham',
  kiemTraDangNhap,
  phanQuyen('NGUOI_BAN', 'ADMIN'),
  upload.single('hinhAnh'),
  async (req, res) => {
    try {
      const {
        ten,
        gia,
        danhMuc,
        tinhTrang,
        diaDiem,
        moTa,
        nguoiBan,
        soDienThoai
      } = req.body;

      if (!ten || !gia || !danhMuc) {
        return res.status(400).json({
          message: 'Vui lòng nhập tên sản phẩm, giá và danh mục'
        });
      }

      let duongDanAnh = null;

      if (req.file) {
        duongDanAnh = `/uploads/${req.file.filename}`;
      }

      const pool = await poolPromise;

      await pool.request()
        .input('ten', sql.NVarChar, ten)
        .input('gia', sql.Decimal(18, 0), Number(gia))
        .input('danhMuc', sql.NVarChar, danhMuc)
        .input('tinhTrang', sql.NVarChar, tinhTrang || '')
        .input('diaDiem', sql.NVarChar, diaDiem || '')
        .input('moTa', sql.NVarChar, moTa || '')
        .input('hinhAnh', sql.NVarChar, duongDanAnh)
        .input('nguoiBan', sql.NVarChar, nguoiBan || '')
        .input('soDienThoai', sql.NVarChar, soDienThoai || '')
        .input('nguoiBanId', sql.Int, req.nguoiDung.id)
        .query(`
          INSERT INTO SanPham
          (
            ten,
            gia,
            danh_muc,
            tinh_trang,
            dia_diem,
            thoi_gian_dang,
            mo_ta,
            hinh_anh,
            nguoi_ban,
            so_dien_thoai,
            trang_thai,
            nguoi_ban_id
          )
          VALUES
          (
            @ten,
            @gia,
            @danhMuc,
            @tinhTrang,
            @diaDiem,
            N'Vừa đăng',
            @moTa,
            @hinhAnh,
            @nguoiBan,
            @soDienThoai,
            N'Chờ duyệt',
            @nguoiBanId
          )
        `);

      res.status(201).json({
        message: 'Đăng tin thành công, đang chờ duyệt',
        hinhAnh: duongDanAnh
      });
    } catch (error) {
      console.error('Lỗi đăng tin:', error);

      res.status(500).json({
        message: 'Lỗi server khi đăng tin',
        error: error.message
      });
    }
  }
);

// ===============================
// SỬA SẢN PHẨM
// ===============================

app.put(
  '/api/san-pham/:id',
  kiemTraDangNhap,
  phanQuyen('NGUOI_BAN', 'ADMIN'),
  upload.single('hinhAnh'),
  async (req, res) => {
    try {
      const { id } = req.params;

      const {
        ten,
        gia,
        danhMuc,
        tinhTrang,
        diaDiem,
        moTa,
        nguoiBan,
        soDienThoai,
        hinhAnhCu
      } = req.body;

      if (!ten || !gia || !danhMuc) {
        return res.status(400).json({
          message: 'Vui lòng nhập tên sản phẩm, giá và danh mục'
        });
      }

      let duongDanAnh = hinhAnhCu || null;

      if (req.file) {
        duongDanAnh = `/uploads/${req.file.filename}`;
      }

      const pool = await poolPromise;

      let query = `
        UPDATE SanPham
        SET 
          ten = @ten,
          gia = @gia,
          danh_muc = @danhMuc,
          tinh_trang = @tinhTrang,
          dia_diem = @diaDiem,
          mo_ta = @moTa,
          hinh_anh = @hinhAnh,
          nguoi_ban = @nguoiBan,
          so_dien_thoai = @soDienThoai
        WHERE id = @id
      `;

      const request = pool.request()
        .input('id', sql.Int, Number(id))
        .input('ten', sql.NVarChar, ten)
        .input('gia', sql.Decimal(18, 0), Number(gia))
        .input('danhMuc', sql.NVarChar, danhMuc)
        .input('tinhTrang', sql.NVarChar, tinhTrang || '')
        .input('diaDiem', sql.NVarChar, diaDiem || '')
        .input('moTa', sql.NVarChar, moTa || '')
        .input('hinhAnh', sql.NVarChar, duongDanAnh)
        .input('nguoiBan', sql.NVarChar, nguoiBan || '')
        .input('soDienThoai', sql.NVarChar, soDienThoai || '');

      if (req.nguoiDung.vaiTro === 'NGUOI_BAN') {
        query += ` AND nguoi_ban_id = @nguoiBanId`;
        request.input('nguoiBanId', sql.Int, req.nguoiDung.id);
      }

      const result = await request.query(query);

      if (result.rowsAffected[0] === 0) {
        return res.status(404).json({
          message: 'Không tìm thấy tin hoặc bạn không có quyền sửa tin này'
        });
      }

      res.json({
        message: 'Cập nhật sản phẩm thành công'
      });
    } catch (error) {
      console.error('Lỗi sửa sản phẩm:', error);

      res.status(500).json({
        message: 'Lỗi server khi sửa sản phẩm',
        error: error.message
      });
    }
  }
);

// ===============================
// XÓA SẢN PHẨM
// ===============================

app.delete(
  '/api/san-pham/:id',
  kiemTraDangNhap,
  phanQuyen('NGUOI_BAN', 'ADMIN'),
  async (req, res) => {
    try {
      const { id } = req.params;

      const pool = await poolPromise;

      let query = `
        DELETE FROM SanPham
        WHERE id = @id
      `;

      const request = pool.request()
        .input('id', sql.Int, Number(id));

      if (req.nguoiDung.vaiTro === 'NGUOI_BAN') {
        query += ` AND nguoi_ban_id = @nguoiBanId`;
        request.input('nguoiBanId', sql.Int, req.nguoiDung.id);
      }

      const result = await request.query(query);

      if (result.rowsAffected[0] === 0) {
        return res.status(404).json({
          message: 'Không tìm thấy tin hoặc bạn không có quyền xóa tin này'
        });
      }

      res.json({
        message: 'Xóa sản phẩm thành công'
      });
    } catch (error) {
      console.error('Lỗi xóa sản phẩm:', error);

      res.status(500).json({
        message: 'Lỗi server khi xóa sản phẩm',
        error: error.message
      });
    }
  }
);

// ===============================
// CẬP NHẬT TRẠNG THÁI SẢN PHẨM
// ===============================

app.put(
  '/api/san-pham/:id/trang-thai',
  kiemTraDangNhap,
  phanQuyen('NGUOI_BAN', 'ADMIN'),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { trangThai } = req.body;

      const trangThaiHopLe = ['Chờ duyệt', 'Đã duyệt', 'Từ chối', 'Đã bán', 'Tạm ẩn'];

      if (!trangThaiHopLe.includes(trangThai)) {
        return res.status(400).json({
          message: 'Trạng thái không hợp lệ'
        });
      }

      const pool = await poolPromise;

      let query = `
        UPDATE SanPham
        SET trang_thai = @trangThai
        WHERE id = @id
      `;

      const request = pool.request()
        .input('id', sql.Int, Number(id))
        .input('trangThai', sql.NVarChar, trangThai);

      if (req.nguoiDung.vaiTro === 'NGUOI_BAN') {
        query += ` AND nguoi_ban_id = @nguoiBanId`;
        request.input('nguoiBanId', sql.Int, req.nguoiDung.id);
      }

      const result = await request.query(query);

      if (result.rowsAffected[0] === 0) {
        return res.status(404).json({
          message: 'Không tìm thấy tin hoặc bạn không có quyền cập nhật tin này'
        });
      }

      res.json({
        message: 'Cập nhật trạng thái thành công'
      });
    } catch (error) {
      console.error('Lỗi cập nhật trạng thái:', error);

      res.status(500).json({
        message: 'Lỗi server khi cập nhật trạng thái',
        error: error.message
      });
    }
  }
);

// ===============================
// ADMIN: DUYỆT TIN
// ===============================

app.put(
  '/api/admin/san-pham/:id/duyet',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const { id } = req.params;

      const pool = await poolPromise;

      await pool.request()
        .input('id', sql.Int, Number(id))
        .query(`
          UPDATE SanPham
          SET trang_thai = N'Đã duyệt'
          WHERE id = @id
        `);

      res.json({
        message: 'Đã duyệt tin'
      });
    } catch (error) {
      console.error('Lỗi duyệt tin:', error);

      res.status(500).json({
        message: 'Lỗi server khi duyệt tin',
        error: error.message
      });
    }
  }
);

// ===============================
// ADMIN: TỪ CHỐI TIN
// ===============================

app.put(
  '/api/admin/san-pham/:id/tu-choi',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const { id } = req.params;

      const pool = await poolPromise;

      await pool.request()
        .input('id', sql.Int, Number(id))
        .query(`
          UPDATE SanPham
          SET trang_thai = N'Từ chối'
          WHERE id = @id
        `);

      res.json({
        message: 'Đã từ chối tin'
      });
    } catch (error) {
      console.error('Lỗi từ chối tin:', error);

      res.status(500).json({
        message: 'Lỗi server khi từ chối tin',
        error: error.message
      });
    }
  }
);

// ===============================
// CHẠY SERVER
// ===============================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Backend đang chạy tại http://localhost:${PORT}`);
});

// ===============================
// DANH MỤC: LẤY DANH MỤC ĐANG DÙNG
// Dùng cho người mua/người bán
// ===============================

app.get('/api/danh-muc', async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT
        id,
        ten,
        trang_thai AS trangThai,
        ngay_tao AS ngayTao
      FROM DanhMuc
      WHERE trang_thai = N'Đang dùng'
      ORDER BY ten ASC
    `);

    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy danh mục:', error);

    res.status(500).json({
      message: 'Lỗi server khi lấy danh mục',
      error: error.message
    });
  }
});


// ===============================
// ADMIN: LẤY TOÀN BỘ DANH MỤC
// ===============================

app.get(
  '/api/admin/danh-muc',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const pool = await poolPromise;

      const result = await pool.request().query(`
        SELECT
          dm.id,
          dm.ten,
          dm.trang_thai AS trangThai,
          dm.ngay_tao AS ngayTao,
          COUNT(sp.id) AS soTin
        FROM DanhMuc dm
        LEFT JOIN SanPham sp ON sp.danh_muc = dm.ten
        GROUP BY dm.id, dm.ten, dm.trang_thai, dm.ngay_tao
        ORDER BY dm.id DESC
      `);

      res.json(result.recordset);
    } catch (error) {
      console.error('Lỗi admin lấy danh mục:', error);

      res.status(500).json({
        message: 'Lỗi server khi lấy danh mục admin',
        error: error.message
      });
    }
  }
);


// ===============================
// ADMIN: THÊM DANH MỤC
// ===============================

app.post(
  '/api/admin/danh-muc',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const { ten } = req.body;

      if (!ten || !ten.trim()) {
        return res.status(400).json({
          message: 'Vui lòng nhập tên danh mục'
        });
      }

      const pool = await poolPromise;

      const kiemTra = await pool.request()
        .input('ten', sql.NVarChar, ten.trim())
        .query(`
          SELECT id
          FROM DanhMuc
          WHERE ten = @ten
        `);

      if (kiemTra.recordset.length > 0) {
        return res.status(409).json({
          message: 'Danh mục này đã tồn tại'
        });
      }

      await pool.request()
        .input('ten', sql.NVarChar, ten.trim())
        .query(`
          INSERT INTO DanhMuc (ten, trang_thai)
          VALUES (@ten, N'Đang dùng')
        `);

      res.status(201).json({
        message: 'Thêm danh mục thành công'
      });
    } catch (error) {
      console.error('Lỗi thêm danh mục:', error);

      res.status(500).json({
        message: 'Lỗi server khi thêm danh mục',
        error: error.message
      });
    }
  }
);


// ===============================
// ADMIN: ẨN / HIỆN DANH MỤC
// ===============================

app.put(
  '/api/admin/danh-muc/:id/trang-thai',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { trangThai } = req.body;

      if (!['Đang dùng', 'Tạm ẩn'].includes(trangThai)) {
        return res.status(400).json({
          message: 'Trạng thái danh mục không hợp lệ'
        });
      }

      const pool = await poolPromise;

      const result = await pool.request()
        .input('id', sql.Int, Number(id))
        .input('trangThai', sql.NVarChar, trangThai)
        .query(`
          UPDATE DanhMuc
          SET trang_thai = @trangThai
          WHERE id = @id
        `);

      if (result.rowsAffected[0] === 0) {
        return res.status(404).json({
          message: 'Không tìm thấy danh mục'
        });
      }

      res.json({
        message: 'Cập nhật trạng thái danh mục thành công'
      });
    } catch (error) {
      console.error('Lỗi cập nhật danh mục:', error);

      res.status(500).json({
        message: 'Lỗi server khi cập nhật danh mục',
        error: error.message
      });
    }
  }
);// ===============================
// NGƯỜI DÙNG: BÁO CÁO VI PHẠM SẢN PHẨM
// ===============================

app.post(
  '/api/bao-cao-vi-pham',
  kiemTraDangNhap,
  phanQuyen('NGUOI_MUA', 'NGUOI_BAN', 'ADMIN'),
  async (req, res) => {
    try {
      const { sanPhamId, lyDo, mucDo } = req.body;

      if (!sanPhamId || !lyDo || !lyDo.trim()) {
        return res.status(400).json({
          message: 'Vui lòng nhập lý do báo cáo'
        });
      }

      const pool = await poolPromise;

      const kiemTraSanPham = await pool.request()
        .input('sanPhamId', sql.Int, Number(sanPhamId))
        .query(`
          SELECT id
          FROM SanPham
          WHERE id = @sanPhamId
        `);

      if (kiemTraSanPham.recordset.length === 0) {
        return res.status(404).json({
          message: 'Không tìm thấy sản phẩm cần báo cáo'
        });
      }

      await pool.request()
        .input('sanPhamId', sql.Int, Number(sanPhamId))
        .input('nguoiBaoCaoId', sql.Int, req.nguoiDung.id)
        .input('lyDo', sql.NVarChar, lyDo.trim())
        .input('mucDo', sql.NVarChar, mucDo || 'Trung bình')
        .query(`
          INSERT INTO BaoCaoViPham
          (
            san_pham_id,
            nguoi_bao_cao_id,
            ly_do,
            muc_do,
            trang_thai
          )
          VALUES
          (
            @sanPhamId,
            @nguoiBaoCaoId,
            @lyDo,
            @mucDo,
            N'Chưa xử lý'
          )
        `);

      res.status(201).json({
        message: 'Đã gửi báo cáo vi phạm'
      });
    } catch (error) {
      console.error('Lỗi gửi báo cáo vi phạm:', error);

      res.status(500).json({
        message: 'Lỗi server khi gửi báo cáo vi phạm',
        error: error.message
      });
    }
  }
);


// ===============================
// ADMIN: LẤY DANH SÁCH BÁO CÁO VI PHẠM
// ===============================

app.get(
  '/api/admin/bao-cao-vi-pham',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const pool = await poolPromise;

      const result = await pool.request().query(`
        SELECT
          bc.id,
          bc.san_pham_id AS sanPhamId,
          sp.ten AS tieuDeTin,
          sp.hinh_anh AS hinhAnh,
          sp.nguoi_ban AS nguoiBan,
          nd.ho_ten AS nguoiBaoCao,
          nd.email AS emailNguoiBaoCao,
          bc.ly_do AS lyDo,
          bc.muc_do AS mucDo,
          bc.trang_thai AS trangThai,
          bc.ngay_bao_cao AS ngayBaoCao
        FROM BaoCaoViPham bc
        LEFT JOIN SanPham sp ON sp.id = bc.san_pham_id
        LEFT JOIN NguoiDung nd ON nd.id = bc.nguoi_bao_cao_id
        ORDER BY bc.id DESC
      `);

      res.json(result.recordset);
    } catch (error) {
      console.error('Lỗi lấy báo cáo vi phạm:', error);

      res.status(500).json({
        message: 'Lỗi server khi lấy báo cáo vi phạm',
        error: error.message
      });
    }
  }
);


// ===============================
// ADMIN: CẬP NHẬT TRẠNG THÁI BÁO CÁO
// ===============================

app.put(
  '/api/admin/bao-cao-vi-pham/:id/trang-thai',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { trangThai } = req.body;

      if (!['Chưa xử lý', 'Đang xử lý', 'Đã xử lý'].includes(trangThai)) {
        return res.status(400).json({
          message: 'Trạng thái báo cáo không hợp lệ'
        });
      }

      const pool = await poolPromise;

      const result = await pool.request()
        .input('id', sql.Int, Number(id))
        .input('trangThai', sql.NVarChar, trangThai)
        .query(`
          UPDATE BaoCaoViPham
          SET trang_thai = @trangThai
          WHERE id = @id
        `);

      if (result.rowsAffected[0] === 0) {
        return res.status(404).json({
          message: 'Không tìm thấy báo cáo'
        });
      }

      res.json({
        message: 'Cập nhật trạng thái báo cáo thành công'
      });
    } catch (error) {
      console.error('Lỗi cập nhật báo cáo:', error);

      res.status(500).json({
        message: 'Lỗi server khi cập nhật báo cáo',
        error: error.message
      });
    }
  }
  
);
// ===============================
// ADMIN: THỐNG KÊ TỔNG QUAN
// ===============================

app.get(
  '/api/admin/thong-ke',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const pool = await poolPromise;

      const result = await pool.request().query(`
        SELECT
          (SELECT COUNT(*) FROM SanPham WHERE trang_thai = N'Chờ duyệt') AS tinChoDuyet,
          (SELECT COUNT(*) FROM SanPham) AS tongTinDang,
          (SELECT COUNT(*) FROM DanhMuc) AS tongDanhMuc,
          (SELECT COUNT(*) FROM BaoCaoViPham WHERE trang_thai = N'Chưa xử lý') AS baoCaoMoi,
          (SELECT COUNT(*) FROM NguoiDung WHERE vai_tro = N'NGUOI_MUA') AS tongNguoiMua,
          (SELECT COUNT(*) FROM NguoiDung WHERE vai_tro = N'NGUOI_BAN') AS tongNguoiBan
      `);

      res.json(result.recordset[0]);
    } catch (error) {
      console.error('Lỗi lấy thống kê admin:', error);

      res.status(500).json({
        message: 'Lỗi server khi lấy thống kê admin',
        error: error.message
      });
    }
  }
);
// ===============================
// ADMIN: LẤY DANH SÁCH NGƯỜI DÙNG
// ===============================

app.get(
  '/api/admin/nguoi-dung',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const pool = await poolPromise;

      const result = await pool.request().query(`
        SELECT
          nd.id,
          nd.ho_ten AS hoTen,
          nd.email,
          nd.vai_tro AS vaiTro,
          nd.so_dien_thoai AS soDienThoai,
          nd.trang_thai AS trangThai,
          nd.ngay_tao AS ngayTao,
          COUNT(sp.id) AS soTinDang
        FROM NguoiDung nd
        LEFT JOIN SanPham sp ON sp.nguoi_ban_id = nd.id
        GROUP BY
          nd.id,
          nd.ho_ten,
          nd.email,
          nd.vai_tro,
          nd.so_dien_thoai,
          nd.trang_thai,
          nd.ngay_tao
        ORDER BY nd.id DESC
      `);

      res.json(result.recordset);
    } catch (error) {
      console.error('Lỗi lấy danh sách người dùng:', error);

      res.status(500).json({
        message: 'Lỗi server khi lấy danh sách người dùng',
        error: error.message
      });
    }
  }
);


// ===============================
// ADMIN: KHÓA / MỞ TÀI KHOẢN
// ===============================

app.put(
  '/api/admin/nguoi-dung/:id/trang-thai',
  kiemTraDangNhap,
  phanQuyen('ADMIN'),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { trangThai } = req.body;

      if (!['Đang hoạt động', 'Đã khóa'].includes(trangThai)) {
        return res.status(400).json({
          message: 'Trạng thái tài khoản không hợp lệ'
        });
      }

      if (Number(id) === req.nguoiDung.id) {
        return res.status(400).json({
          message: 'Admin không thể tự khóa chính tài khoản đang đăng nhập'
        });
      }

      const pool = await poolPromise;

      const result = await pool.request()
        .input('id', sql.Int, Number(id))
        .input('trangThai', sql.NVarChar, trangThai)
        .query(`
          UPDATE NguoiDung
          SET trang_thai = @trangThai
          WHERE id = @id
        `);

      if (result.rowsAffected[0] === 0) {
        return res.status(404).json({
          message: 'Không tìm thấy người dùng'
        });
      }

      res.json({
        message: 'Cập nhật trạng thái tài khoản thành công'
      });
    } catch (error) {
      console.error('Lỗi cập nhật tài khoản:', error);

      res.status(500).json({
        message: 'Lỗi server khi cập nhật tài khoản',
        error: error.message
      });
    }
  }
);