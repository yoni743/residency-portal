const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('department').trim().notEmpty().withMessage('Department is required'),
  body('year').isInt({ min: 1, max: 7 }).withMessage('Year must be between 1 and 7'),
  handleValidationErrors
];

const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

const onboardingValidation = [
  body('undergraduate_school').trim().notEmpty().withMessage('Undergraduate school is required'),
  body('hospital_from').trim().notEmpty().withMessage('Previous hospital is required'),
  body('financial_challenge').isBoolean().withMessage('Financial challenge must be boolean'),
  body('language_barrier').isBoolean().withMessage('Language barrier must be boolean'),
  body('working_environment').isBoolean().withMessage('Working environment must be boolean'),
  body('learning_process_appropriate').isBoolean().withMessage('Learning process must be boolean'),
  body('prior_information_problem').isBoolean().withMessage('Prior information problem must be boolean'),
  body('housing_issue').isBoolean().withMessage('Housing issue must be boolean'),
  body('suggestions').trim().notEmpty().withMessage('Suggestions are required'),
  handleValidationErrors
];

const messageValidation = [
  body('receiver_id').isMongoId().withMessage('Valid receiver ID is required'),
  body('message').trim().notEmpty().isLength({ max: 1000 }).withMessage('Message is required and must be less than 1000 characters'),
  handleValidationErrors
];

module.exports = {
  registerValidation,
  loginValidation,
  onboardingValidation,
  messageValidation
};
