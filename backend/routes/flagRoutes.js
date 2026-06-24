const router = require('express').Router();
const {
  createFlag, getFlags, updateFlag, deleteFlag, checkFlag
} = require('../controllers/flagController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.post('/check', checkFlag); // public, no auth needed

router.use(verifyToken);
router.use(requireRole('org_admin'));

router.post('/', createFlag);
router.get('/', getFlags);
router.put('/:id', updateFlag);
router.delete('/:id', deleteFlag);

module.exports = router;