const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const { onboardingValidation } = require('../middleware/validation');
const {
  submitOnboarding,
  getMyOnboarding,
  getStudentOnboarding,
  getAllOnboarding,
  getOnboardingStats
} = require('../controllers/onboardingController');

// Student routes
router.post('/submit', auth, onboardingValidation, submitOnboarding);
router.get('/my-answers', auth, getMyOnboarding);

// Admin routes
router.get('/student/:studentId', auth, adminAuth, getStudentOnboarding);
router.get('/all', auth, adminAuth, getAllOnboarding);
router.get('/stats', auth, adminAuth, getOnboardingStats);

module.exports = router;
