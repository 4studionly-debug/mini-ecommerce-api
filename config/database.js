const mysql = require("mysql2/promise");

const port = Number.parseInt(process.env.DB_PORT || "", 10);

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number.isInteger(port) && port > 0 && port <= 65535 ? port : 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "abc@123",
  database: process.env.DB_NAME || "miniecomerce",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
module.exports = pool;
