const Message = require('../models/Message');
const User = require('../models/User');

// Send message
const sendMessage = async (req, res) => {
  try {
    const { receiver_id, message } = req.body;
    const sender_id = req.user.id;

    // Check if receiver exists
    const receiver = await User.findById(receiver_id);
    if (!receiver) {
      return res.status(404).json({ message: 'Receiver not found' });
    }

    // Students can only send to admin
    if (req.user.role === 'student' && receiver.role !== 'admin') {
      return res.status(403).json({ message: 'Students can only send messages to admin' });
    }

    // Create message
    const newMessage = new Message({
      sender_id,
      receiver_id,
      message
    });

    await newMessage.save();
    await newMessage.populate([
      { path: 'sender_id', select: 'name email role' },
      { path: 'receiver_id', select: 'name email role' }
    ]);

    res.status(201).json({
      message: 'Message sent successfully',
      data: newMessage
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get conversations for current user
const getConversations = async (req, res) => {
  try {
    const userId = req.user.id;
    
    let conversations;
    
    if (req.user.role === 'admin') {
      // Admin sees all conversations
      conversations = await Message.aggregate([
        {
          $match: {
            $or: [{ sender_id: userId }, { receiver_id: userId }]
          }
        },
        {
          $group: {
            _id: {
              $cond: {
                if: { $eq: ['$sender_id', userId] },
                then: '$receiver_id',
                else: '$sender_id'
              }
            },
            lastMessage: { $last: '$message' },
            lastMessageTime: { $last: '$timestamp' },
            unreadCount: {
              $sum: {
                $cond: [
                  { and: [{ $eq: ['$receiver_id', userId] }, { $eq: ['$read', false] }] },
                  1,
                  0
                ]
              }
            }
          }
        },
        {
          $lookup: {
            from: 'users',
            localField: '_id',
            foreignField: '_id',
            as: 'user'
          }
        },
        { $unwind: '$user' },
        {
          $project: {
            _id: 1,
            user: {
              id: '$user._id',
              name: '$user.name',
              email: '$user.email',
              department: '$user.department',
              year: '$user.year'
            },
            lastMessage: 1,
            lastMessageTime: 1,
            unreadCount: 1
          }
        },
        { $sort: { lastMessageTime: -1 } }
      ]);
    } else {
      // Student sees conversation with admin
      conversations = await Message.aggregate([
        {
          $match: {
            $or: [
              { sender_id: userId, receiver_id: { $ne: userId } },
              { receiver_id: userId, sender_id: { $ne: userId } }
            ]
          }
        },
        {
          $group: {
            _id: {
              $cond: {
                if: { $eq: ['$sender_id', userId] },
                then: '$receiver_id',
                else: '$sender_id'
              }
            },
            lastMessage: { $last: '$message' },
            lastMessageTime: { $last: '$timestamp' },
            unreadCount: {
              $sum: {
                $cond: [
                  { and: [{ $eq: ['$receiver_id', userId] }, { $eq: ['$read', false] }] },
                  1,
                  0
                ]
              }
            }
          }
        },
        {
          $lookup: {
            from: 'users',
            localField: '_id',
            foreignField: '_id',
            as: 'user'
          }
        },
        { $unwind: '$user' },
        {
          $project: {
            _id: 1,
            user: {
              id: '$user._id',
              name: '$user.name',
              email: '$user.email',
              role: '$user.role'
            },
            lastMessage: 1,
            lastMessageTime: 1,
            unreadCount: 1
          }
        },
        { $sort: { lastMessageTime: -1 } }
      ]);
    }

    res.json({ conversations });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get messages between current user and another user
const getMessages = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user.id;

    // Verify the other user exists
    const otherUser = await User.findById(userId);
    if (!otherUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Students can only view messages with admin
    if (req.user.role === 'student' && otherUser.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Get messages between the two users
    const messages = await Message.find({
      $or: [
        { sender_id: currentUserId, receiver_id: userId },
        { sender_id: userId, receiver_id: currentUserId }
      ]
    })
    .populate('sender_id', 'name email role')
    .populate('receiver_id', 'name email role')
    .sort({ timestamp: 1 });

    // Mark messages as read
    await Message.updateMany(
      {
        sender_id: userId,
        receiver_id: currentUserId,
        read: false
      },
      { read: true }
    );

    res.json({ messages });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all users for messaging (admin only)
const getMessagingUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'student' })
      .select('id name email department year')
      .sort({ name: 1 });

    res.json({ users });
  } catch (error) {
    console.error('Get messaging users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get unread message count
const getUnreadCount = async (req, res) => {
  try {
    const unreadCount = await Message.countDocuments({
      receiver_id: req.user.id,
      read: false
    });

    res.json({ unreadCount });
  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  sendMessage,
  getConversations,
  getMessages,
  getMessagingUsers,
  getUnreadCount
};
