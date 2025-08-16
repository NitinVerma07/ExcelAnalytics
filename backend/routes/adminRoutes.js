const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  promoteToAdmin,
  demoteAdmin,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.use(protect);
router.use(admin);

router.get('/users', getAllUsers);
router.put('/promote/:userId', promoteToAdmin);
router.put('/demote/:userId', demoteAdmin);

module.exports = router;
