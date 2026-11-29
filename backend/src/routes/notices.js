const router = require('express').Router();
const db = require('../db');
const { wrap, auth, role } = require('../middleware');

// Students and faculty read the notices meant for everyone or for their own role
router.get('/', auth, role('student', 'faculty'), wrap(async (req, res) => {
  const [rows] = await db.query(`SELECT id, title, body, audience, created_at createdAt FROM notices
    WHERE audience IN ('all', ?) ORDER BY created_at DESC LIMIT 20`, [req.user.role]);
  res.json(rows);
}));
module.exports = router;
