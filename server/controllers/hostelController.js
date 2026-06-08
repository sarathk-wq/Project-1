import {
  createHostelRegistration,
  getAllHostels,
  getHostelById,
  getHostelsByUser,
  updateHostel,
  deleteHostel,
  getTotalHostelCount,
  searchHostels,
  filterHostels,
} from '../models/hostelModel.js';

export const registerHostel = async (req, res) => {
  try {
    const userId = req.userId;
    const hostelData = {
      ...req.validatedData,
      userId,
      imagePath: req.body.imagePath || null,
    };

    const hostel = await createHostelRegistration(hostelData);

    res.status(201).json({
      success: true,
      message: 'Hostel registered successfully',
      hostel,
    });
  } catch (error) {
    console.error('Hostel registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Error registering hostel',
    });
  }
};

export const getAllHostelsHandler = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const hostels = await getAllHostels(limit, offset);
    const totalCount = await getTotalHostelCount();
    const totalPages = Math.ceil(totalCount / limit);

    res.status(200).json({
      success: true,
      data: hostels,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages,
      },
    });
  } catch (error) {
    console.error('Error fetching hostels:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hostels',
    });
  }
};

export const getHostelByIdHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const hostel = await getHostelById(id);

    if (!hostel) {
      return res.status(404).json({
        success: false,
        message: 'Hostel not found',
      });
    }

    res.status(200).json({
      success: true,
      hostel,
    });
  } catch (error) {
    console.error('Error fetching hostel:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hostel',
    });
  }
};

export const getUserHostels = async (req, res) => {
  try {
    const userId = req.userId;
    const hostels = await getHostelsByUser(userId);

    res.status(200).json({
      success: true,
      hostels,
    });
  } catch (error) {
    console.error('Error fetching user hostels:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching hostels',
    });
  }
};

export const updateHostelHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    // Check if hostel exists and belongs to user
    const hostel = await getHostelById(id);
    if (!hostel) {
      return res.status(404).json({
        success: false,
        message: 'Hostel not found',
      });
    }

    if (hostel.user_id !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this hostel',
      });
    }

    const hostelData = {
      ...req.validatedData,
      imagePath: req.body.imagePath || hostel.image_path,
    };

    const updatedHostel = await updateHostel(id, hostelData);

    res.status(200).json({
      success: true,
      message: 'Hostel updated successfully',
      hostel: updatedHostel,
    });
  } catch (error) {
    console.error('Error updating hostel:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating hostel',
    });
  }
};

export const deleteHostelHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    // Check if hostel exists and belongs to user
    const hostel = await getHostelById(id);
    if (!hostel) {
      return res.status(404).json({
        success: false,
        message: 'Hostel not found',
      });
    }

    if (hostel.user_id !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this hostel',
      });
    }

    await deleteHostel(id);

    res.status(200).json({
      success: true,
      message: 'Hostel deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting hostel:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting hostel',
    });
  }
};

export const searchHostelsHandler = async (req, res) => {
  try {
    const { q } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }

    const hostels = await searchHostels(q, limit, offset);

    res.status(200).json({
      success: true,
      data: hostels,
    });
  } catch (error) {
    console.error('Error searching hostels:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching hostels',
    });
  }
};

export const filterHostelsHandler = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const filters = {
      city: req.query.city,
      hostelType: req.query.hostelType,
      minRent: req.query.minRent ? parseInt(req.query.minRent) : null,
      maxRent: req.query.maxRent ? parseInt(req.query.maxRent) : null,
      wifi: req.query.wifi === 'true',
      parking: req.query.parking === 'true',
      foodAvailable: req.query.foodAvailable === 'true',
    };

    const hostels = await filterHostels(filters, limit, offset);

    res.status(200).json({
      success: true,
      data: hostels,
    });
  } catch (error) {
    console.error('Error filtering hostels:', error);
    res.status(500).json({
      success: false,
      message: 'Error filtering hostels',
    });
  }
};
