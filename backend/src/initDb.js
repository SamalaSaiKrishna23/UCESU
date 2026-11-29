const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('./db');

// Runs every time the server starts:
//  1. creates any missing tables (existing data is never touched)
//  2. if there are no users at all, creates the first admin account ADMIN001
module.exports = async function initDb() {
  const sql = fs.readFileSync(path.join(__dirname, '../sql/railway_setup.sql'), 'utf8');
  for (const part of sql.split(/;\s*(?:\r?\n|$)/)) {
    const stmt = part.replace(/^\s*--.*$/gm, '').trim();
    if (stmt) await db.query(stmt);
  }
  const [[{ c }]] = await db.query('SELECT COUNT(*) c FROM users');
  if (!c) {
    const pw = process.env.SEED_ADMIN_PASSWORD || 'Admin@123';
    await db.query("INSERT INTO users(user_id,name,password_hash,role) VALUES('ADMIN001','System Admin',?,'admin')", [await bcrypt.hash(pw, 10)]);
    console.log('First admin created: ADMIN001 (you must change the password at first login)');
  }
};
