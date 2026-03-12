const User = require('../models/User');
const OnboardingAnswers = require('../models/OnboardingAnswers');

// Get all students (admin only)
const getAllStudents = async (req, res) => {
  try {
    const { department, year, search } = req.query;
    
    let query = { role: 'student' };
    
    // Filter by department
    if (department) {
      query.department = department;
    }
    
    // Filter by year
    if (year) {
      query.year = parseInt(year);
    }
    
    // Search by name or email
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const students = await User.find(query)
      .select('-password')
      .sort({ created_at: -1 });

    res.json({ students });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get student by ID (admin only)
const getStudentById = async (req, res) => {
  try {
    const student = await User.findById(req.params.id)
      .select('-password')
      .where('role', 'student');

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ student });
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update student profile
const updateProfile = async (req, res) => {
  try {
    const { name, department, year } = req.body;
    
    const updates = {};
    if (name) updates.name = name;
    if (department) updates.department = department;
    if (year) updates.year = year;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updates,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        year: user.year,
        onboarding_completed: user.onboarding_completed
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get student statistics (admin only)
const getStudentStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const completedOnboarding = await User.countDocuments({ 
      role: 'student', 
      onboarding_completed: true 
    });
    const pendingOnboarding = totalStudents - completedOnboarding;

    // Department distribution
    const departmentStats = await User.aggregate([
      { $match: { role: 'student' } },
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Year distribution
    const yearStats = await User.aggregate([
      { $match: { role: 'student' } },
      { $group: { _id: '$year', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      totalStudents,
      completedOnboarding,
      pendingOnboarding,
      departmentStats,
      yearStats
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  updateProfile,
  getStudentStats
};
