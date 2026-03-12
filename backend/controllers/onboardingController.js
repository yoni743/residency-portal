const OnboardingAnswers = require('../models/OnboardingAnswers');
const User = require('../models/User');

// Submit onboarding answers
const submitOnboarding = async (req, res) => {
  try {
    const studentId = req.user.id;
    
    // Check if user has already completed onboarding
    const existingAnswers = await OnboardingAnswers.findOne({ student_id: studentId });
    if (existingAnswers) {
      return res.status(400).json({ message: 'Onboarding already completed' });
    }

    const {
      undergraduate_school,
      hospital_from,
      financial_challenge,
      financial_challenge_text,
      language_barrier,
      working_environment,
      learning_process_appropriate,
      prior_information_problem,
      prior_information_explanation,
      housing_issue,
      housing_preference,
      suggestions
    } = req.body;

    // Create onboarding answers
    const onboardingAnswers = new OnboardingAnswers({
      student_id: studentId,
      undergraduate_school,
      hospital_from,
      financial_challenge,
      financial_challenge_text: financial_challenge ? financial_challenge_text : '',
      language_barrier,
      working_environment,
      learning_process_appropriate,
      prior_information_problem,
      prior_information_explanation: prior_information_problem ? prior_information_explanation : '',
      housing_issue,
      housing_preference: housing_issue ? housing_preference : '',
      suggestions
    });

    await onboardingAnswers.save();

    // Update user's onboarding status
    await User.findByIdAndUpdate(studentId, { onboarding_completed: true });

    res.status(201).json({
      message: 'Onboarding submitted successfully',
      onboarding: onboardingAnswers
    });
  } catch (error) {
    console.error('Submit onboarding error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get user's onboarding answers
const getMyOnboarding = async (req, res) => {
  try {
    const onboardingAnswers = await OnboardingAnswers.findOne({ 
      student_id: req.user.id 
    }).populate('student_id', 'name email department year');

    if (!onboardingAnswers) {
      return res.status(404).json({ message: 'Onboarding not found' });
    }

    res.json({ onboarding: onboardingAnswers });
  } catch (error) {
    console.error('Get onboarding error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get student's onboarding answers (admin only)
const getStudentOnboarding = async (req, res) => {
  try {
    const onboardingAnswers = await OnboardingAnswers.findOne({ 
      student_id: req.params.studentId 
    }).populate('student_id', 'name email department year');

    if (!onboardingAnswers) {
      return res.status(404).json({ message: 'Onboarding not found' });
    }

    res.json({ onboarding: onboardingAnswers });
  } catch (error) {
    console.error('Get student onboarding error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all onboarding answers (admin only)
const getAllOnboarding = async (req, res) => {
  try {
    const { department, year } = req.query;
    
    let matchStage = {};
    
    if (department || year) {
      const userMatch = {};
      if (department) userMatch.department = department;
      if (year) userMatch.year = parseInt(year);
      
      const users = await User.find(userMatch).select('_id');
      matchStage.student_id = { $in: users.map(u => u._id) };
    }

    const onboardingAnswers = await OnboardingAnswers.find(matchStage)
      .populate('student_id', 'name email department year')
      .sort({ created_at: -1 });

    res.json({ onboarding: onboardingAnswers });
  } catch (error) {
    console.error('Get all onboarding error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get onboarding statistics (admin only)
const getOnboardingStats = async (req, res) => {
  try {
    const total = await OnboardingAnswers.countDocuments();
    
    // Challenge statistics
    const financialChallengeCount = await OnboardingAnswers.countDocuments({ 
      financial_challenge: true 
    });
    const languageBarrierCount = await OnboardingAnswers.countDocuments({ 
      language_barrier: true 
    });
    const workingEnvironmentCount = await OnboardingAnswers.countDocuments({ 
      working_environment: true 
    });
    const housingIssueCount = await OnboardingAnswers.countDocuments({ 
      housing_issue: true 
    });
    
    // Learning experience statistics
    const learningAppropriateCount = await OnboardingAnswers.countDocuments({ 
      learning_process_appropriate: true 
    });
    const priorInfoProblemCount = await OnboardingAnswers.countDocuments({ 
      prior_information_problem: true 
    });

    // Housing preference statistics
    const housingStats = await OnboardingAnswers.aggregate([
      { $match: { housing_issue: true } },
      { $group: { _id: '$housing_preference', count: { $sum: 1 } } }
    ]);

    res.json({
      total,
      challenges: {
        financial: financialChallengeCount,
        language: languageBarrierCount,
        working_environment: workingEnvironmentCount,
        housing: housingIssueCount
      },
      learning: {
        appropriate: learningAppropriateCount,
        prior_info_problem: priorInfoProblemCount
      },
      housing_preferences: housingStats
    });
  } catch (error) {
    console.error('Get onboarding stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  submitOnboarding,
  getMyOnboarding,
  getStudentOnboarding,
  getAllOnboarding,
  getOnboardingStats
};
