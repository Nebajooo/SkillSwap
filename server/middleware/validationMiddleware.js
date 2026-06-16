const { body, validationResult } = require("express-validator");

// Validation rules for user registration
const validateRegister = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

// Validation rules for skill creation
const validateSkill = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 100 })
    .withMessage("Title cannot exceed 100 characters"),

  body("category")
    .isIn([
      "Programming",
      "Design",
      "Language",
      "Music",
      "Cooking",
      "Marketing",
      "Writing",
      "Photography",
      "Fitness",
      "Other",
    ])
    .withMessage("Invalid category"),

  body("description")
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ max: 1000 })
    .withMessage("Description cannot exceed 1000 characters"),

  body("type")
    .isIn(["offer", "request"])
    .withMessage("Type must be offer or request"),
];

// Validation rules for swap proposal
const validateSwap = [
  body("requesterSkill")
    .notEmpty()
    .withMessage("Requester skill ID is required")
    .isMongoId()
    .withMessage("Invalid skill ID"),

  body("receiverSkill")
    .notEmpty()
    .withMessage("Receiver skill ID is required")
    .isMongoId()
    .withMessage("Invalid skill ID"),

  body("receiverId")
    .notEmpty()
    .withMessage("Receiver ID is required")
    .isMongoId()
    .withMessage("Invalid user ID"),
];

// Middleware to check validation results
const checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }
  next();
};

module.exports = {
  validateRegister,
  validateSkill,
  validateSwap,
  checkValidation,
};
