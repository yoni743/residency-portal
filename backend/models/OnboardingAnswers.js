const mongoose = require('mongoose');

const onboardingAnswersSchema = new mongoose.Schema({
  student_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Basic Information
  undergraduate_school: {
    type: String,
    required: true,
    trim: true
  },
  hospital_from: {
    type: String,
    required: true,
    trim: true
  },
  
  // Challenges
  financial_challenge: {
    type: Boolean,
    required: true
  },
  financial_challenge_text: {
    type: String,
    trim: true
  },
  language_barrier: {
    type: Boolean,
    required: true
  },
  working_environment: {
    type: Boolean,
    required: true
  },
  
  // Learning Experience
  learning_process_appropriate: {
    type: Boolean,
    required: true
  },
  prior_information_problem: {
    type: Boolean,
    required: true
  },
  prior_information_explanation: {
    type: String,
    trim: true
  },
  
  // Housing
  housing_issue: {
    type: Boolean,
    required: true
  },
  housing_preference: {
    type: String,
    enum: ['look_by_myself', 'need_assistance'],
    required: function() {
      return this.housing_issue;
    }
  },
  
  // Suggestions
  suggestions: {
    type: String,
    required: true,
    trim: true
  },
  
  created_at: {
    type: Date,
    default: Date.now
  }
});

// Ensure one onboarding per student
onboardingAnswersSchema.index({ student_id: 1 }, { unique: true });

module.exports = mongoose.model('OnboardingAnswers', onboardingAnswersSchema);
