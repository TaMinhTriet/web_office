const app = require("./app");
// const config = require("./app/config");
const pool = require("./database/connect"); 
require('dotenv').config();

app.get('/tonu', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM chuc_vu');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}.`);
});