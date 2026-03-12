const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const { messageValidation } = require('../middleware/validation');
const {
  sendMessage,
  getConversations,
  getMessages,
  getMessagingUsers,
  getUnreadCount
} = require('../controllers/messageController');

// All authenticated users
router.post('/send', auth, messageValidation, sendMessage);
router.get('/conversations', auth, getConversations);
router.get('/unread-count', auth, getUnreadCount);
router.get('/:userId', auth, getMessages);

// Admin only
router.get('/users', auth, adminAuth, getMessagingUsers);

module.exports = router;
