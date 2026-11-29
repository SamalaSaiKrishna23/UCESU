const mysql = require('mysql2/promise');
// Works with your own DB_* variables and also with the MYSQL* variables that Railway's MySQL service provides
const e = process.env;
module.exports = mysql.createPool({
  host: e.MYSQLHOST || e.MYSQLHOST,
  port: Number(e.MYSQLPORT || e.MYSQLPORT || 3306),
  user: e.MYSQLUSER || e.MYSQLUSER,
  password: e.MYSQLPASSWORD || e.MYSQLPASSWORD,
  database: e.MYSQLDATABASE || e.MYSQLDATABASE,
  ssl: e.MYSQL_PUBLIC_URL === 'true' ? { rejectUnauthorized: false } : undefined,
  waitForConnections: true, connectionLimit: 10,
  dateStrings: true, decimalNumbers: true,
});
