
// const config = require('../app/config'); // Import config
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const { Pool } = require("pg");
dotenv.config();
// const connection = mysql.createConnection({
//   host: process.env.HOST,
//   user: process.env.USER,
//   password: process.env.PASSWORD,
//   database: process.env.DATABASE,
//   multipleStatements: true,
// });
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // CockroachDB yêu cầu SSL
});
// const pool = mysql.createPool({

//     // host: process.env.HOST,
//     // user: process.env.USER,
//     // password: process.env.PASSWORD,
//     database: process.env.DATABASE_URL,
//     multipleStatements: true,
//     typeCast(field, next) {
//         if (field.type === 'JSON') {
//             const jsonStr = field.string('utf8');
//             if (jsonStr == null || jsonStr === '') return null;
//             try {
//                 return JSON.parse(jsonStr);
//             } catch {
//                 return null;
//             }
//         }
//         return next();
//     },
//     waitForConnections: true,
//     connectionLimit: 10,
//     queueLimit: 0
// });

// Test kết nối
(async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Kết nối thành công đến CockroachDB");
    const res = await client.query('SELECT now()');
    console.log("⏰ Thời gian server:", res.rows[0]);
    client.release();
  } catch (err) {
    console.error("❌ Lỗi kết nối:", err.message);
    process.exit(1);
  }
})();

module.exports = pool;