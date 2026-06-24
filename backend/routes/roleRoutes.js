const router = require('express').Router();
const Role = require('../models/Role');

// GET /api/roles - list all system roles
router.get('/', async (req, res) => {
  try {
    const roles = await Role.find().sort({ createdAt: 1 });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
