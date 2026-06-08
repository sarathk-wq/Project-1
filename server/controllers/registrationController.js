import { createRegistration } from '../models/registrationModel.js';

export const submitRegistration = async (req, res) => {
  try {
    const { name, email, phoneNumber, hostelName } = req.validatedData;
    const registration = await createRegistration({
      userId: req.userId,
      name,
      email,
      phoneNumber,
      hostelName,
    });

    return res.status(201).json({
      success: true,
      message: 'Registration submitted successfully',
      data: registration,
    });
  } catch (error) {
    console.error('submitRegistration error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not save registration',
    });
  }
};
