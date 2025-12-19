const { body, validationResult } = require('express-validator');

const validateTrackFields = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('artist').trim().notEmpty().withMessage('Artist is required'),
  body('duration').notEmpty().withMessage('Duration is required').bail()
    .isFloat({ gt: 0 }).withMessage('Duration must be a positive number')
];

const runValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  validateTrackFields,
  runValidation
};
