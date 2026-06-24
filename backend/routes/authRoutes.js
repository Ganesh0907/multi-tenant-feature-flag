const router = require('express').Router();
const { superAdminLogin, signup, login } = require('../controllers/authController');

router.post('/super-admin/login', superAdminLogin);
router.post('/signup', signup);
router.post('/login', login);

module.exports = router;