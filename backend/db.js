const sql = require('mssql/msnodesqlv8');
require('dotenv').config();

const connectionString =
  `Driver={SQL Server};` +
  `Server=${process.env.DB_SERVER};` +
  `Database=${process.env.DB_DATABASE};` +
  `Trusted_Connection=Yes;` +
  `TrustServerCertificate=Yes;`;

const poolPromise = new sql.ConnectionPool({
  connectionString
})
  .connect()
  .then(pool => {
    console.log('Đã kết nối SQL Server bằng Windows Authentication');
    return pool;
  })
  .catch(error => {
    console.error('Lỗi kết nối SQL Server:', error);
  });

module.exports = {
  sql,
  poolPromise
};