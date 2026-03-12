const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const {
  getAllStudents,
  getStudentById,
  updateProfile,
  getStudentStats
} = require('../controllers/userController');

// Admin routes
router.get('/students', auth, adminAuth, getAllStudents);
router.get('/students/:id', auth, adminAuth, getStudentById);
router.get('/stats', auth, adminAuth, getStudentStats);

// User routes (both student and admin)
router.put('/profile', auth, updateProfile);

module.exports = router;
