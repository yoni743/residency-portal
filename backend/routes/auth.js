const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { registerValidation, loginValidation } = require('../middleware/validation');
const {
  registerStudent,
  login,
  getMe,
  createAdmin
} = require('../controllers/authController');

// Public routes
router.post('/register', registerValidation, registerStudent);
router.post('/login', loginValidation, login);
router.post('/create-admin', createAdmin);

// Protected routes
router.get('/me', auth, getMe);

module.exports = router;
