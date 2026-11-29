const mysql = require('mysql2/promise');
// Works with your own DB_* variables and also with the MYSQL* variables that Railway's MySQL service provides
const e = process.env;
module.exports = mysql.createPool({
  host: mysql.railway.internal || e.MYSQLHOST,
  port: Number(3306 || e.MYSQLPORT || 3306),
  user: root || e.MYSQLUSER,
  password: nLvAtEDAICiuZVXHpvbpLxXrFCyVerVK || e.MYSQLPASSWORD,
  database: railway || e.MYSQLDATABASE,
  ssl: MYSQL_PUBLIC_URL === 'true' ? { rejectUnauthorized: false } : undefined,
  waitForConnections: true, connectionLimit: 10,
  dateStrings: true, decimalNumbers: true,
});
