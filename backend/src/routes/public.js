const router = require('express').Router();
const db = require('../db');
const { wrap } = require('../middleware');

// No login needed: only safe, public details (no IDs, emails or passwords)
router.get('/faculty', wrap(async (req, res) => {
  const [rows] = await db.query(`SELECT u.name, f.designation, d.name department
    FROM faculty f JOIN users u ON u.id=f.user_id JOIN departments d ON d.id=f.department_id
    WHERE u.is_active ORDER BY d.name, u.name`);
  res.json(rows);
}));
module.exports = router;
