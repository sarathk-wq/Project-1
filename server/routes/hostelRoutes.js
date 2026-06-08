import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validationMiddleware.js';
import {
  registerHostel,
  getAllHostelsHandler,
  getHostelByIdHandler,
  getUserHostels,
  updateHostelHandler,
  deleteHostelHandler,
  searchHostelsHandler,
  filterHostelsHandler,
} from '../controllers/hostelController.js';

const router = express.Router();

// POST /api/hostel/register - Create hostel (protected)
router.post('/register', verifyToken, validateRequest('hostelRegistration'), registerHostel);

// GET /api/hostel/all - Get all hostels
router.get('/all', getAllHostelsHandler);

// GET /api/hostel/user - Get user's hostels (protected)
router.get('/user', verifyToken, getUserHostels);

// GET /api/hostel/search - Search hostels
router.get('/search', searchHostelsHandler);

// GET /api/hostel/filter - Filter hostels
router.get('/filter', filterHostelsHandler);

// GET /api/hostel/:id - Get hostel by ID
router.get('/:id', getHostelByIdHandler);

// PUT /api/hostel/:id - Update hostel (protected)
router.put('/:id', verifyToken, validateRequest('hostelRegistration'), updateHostelHandler);

// DELETE /api/hostel/:id - Delete hostel (protected)
router.delete('/:id', verifyToken, deleteHostelHandler);

export default router;
