const router = require('express').Router();
const { createOrg, getOrgs } = require('../controllers/orgController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

// Super admin only — but we handle static token differently
router.post('/', createOrg);
router.get('/', getOrgs);

module.exports = router;