import Joi from 'joi';

// Validation schemas
const schemas = {
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  }),

  register: Joi.object({
    name: Joi.string().min(3).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    confirmPassword: Joi.string().valid(Joi.ref('password')).required(),
  }),

  hostelRegistration: Joi.object({
    hostelName: Joi.string().min(3).max(200).required(),
    hostelType: Joi.string().valid('Boys', 'Girls', 'Co-Living').required(),
    ownerName: Joi.string().min(3).max(100).required(),
    contactNumber: Joi.string().pattern(/^[0-9]{10}$/).required(),
    email: Joi.string().email().required(),
    address: Joi.string().min(5).max(500).required(),
    city: Joi.string().min(3).max(100).required(),
    state: Joi.string().min(3).max(100).required(),
    pincode: Joi.string().pattern(/^[0-9]{6}$/).required(),
    totalRooms: Joi.number().integer().min(1).required(),
    availableRooms: Joi.number().integer().min(0).required(),
    roomType: Joi.string().required(),
    rentAmount: Joi.number().min(0).required(),
    securityDeposit: Joi.number().min(0).required(),
    wifi: Joi.boolean(),
    foodAvailable: Joi.boolean(),
    parking: Joi.boolean(),
    laundry: Joi.boolean(),
    powerBackup: Joi.boolean(),
    cctv: Joi.boolean(),
    security: Joi.boolean(),
    description: Joi.string().max(1000),
    imagePath: Joi.string().allow(''),
  }),

  registrationForm: Joi.object({
    name: Joi.string().min(3).max(100).required(),
    email: Joi.string().email().required(),
    phoneNumber: Joi.string().pattern(/^[0-9]{10}$/).required(),
    hostelName: Joi.string().min(2).max(200).required(),
  }),
};

// Validation middleware
export const validateRequest = (schemaName) => {
  return (req, res, next) => {
    const { error, value } = schemas[schemaName].validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const messages = error.details.map((detail) => detail.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages,
      });
    }

    req.validatedData = value;
    next();
  };
};
