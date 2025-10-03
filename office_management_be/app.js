const express = require("express");
const cors = require("cors");
const db = require("./database/connect"); // Thêm dòng này để import database
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({message: "tùng nú và mai"});
});

// Thêm route test database
// Sửa lại route test database cho đúng với 'pg'
app.get("/test-db", async (req, res) => {
    try {
        // Dùng db.query() và lấy ra thuộc tính 'rows' từ kết quả
        const { rows } = await db.query('SELECT * FROM phong_ban');
        res.json({ 
            message: "Database connected successfully", 
            data: rows 
        });
    } catch (error) {
        res.status(500).json({ 
            error: "Database connection failed", 
            details: error.message 
        });
    }
});

module.exports = app;
// app.get("/test-db", async (req, res) => {
//     try {
//         const [rows] = await db.execute('SELECT 1 as test');
//         res.json({ 
//             message: "Database connected successfully", 
//             data: rows 
//         });
//     } catch (error) {
//         res.status(500).json({ 
//             error: "Database connection failed", 
//             details: error.message 
//         });
//     }
// });



// const express = require("express");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.get("/", (req, res) => {
//     res.json({message: "tùng nú và mai"});
// });

// module.exports = app;