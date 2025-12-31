import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { validateObjectId } from '../utils/validateObjectId.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * @desc    Get logged-in user's profile
 * @route   GET /api/v1/users/me
 * @access  Private (User/Admin)
 */
export const getMyProfile = asyncHandler(async (req, res) => {
  // req.user is attached by auth.middleware after JWT verification
  const user = await User.findById(req.user.id).select('-password').lean();

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  res.json({
    success: true,
    data: user,
  });
});

/**
 * @desc    Get all users (with pagination)
 * @route   GET /api/v1/users
 * @access  Private (Admin only)
 */
export const getAllUsers = asyncHandler(async (req, res) => {
  // Pagination values from query params
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const users = await User.find()
    .select('-password')
    .lean()
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalUsers = await User.countDocuments();

  res.json({
    success: true,
    page,
    totalPages: Math.ceil(totalUsers / limit),
    totalUsers,
    data: users,
  });
});

/**
 * @desc    Get user by ID
 * @route   GET /api/v1/users/:id
 * @access  Private (Admin only)
 */
export const getUserById = asyncHandler(async (req, res) => {
  // Validate ID first
  validateObjectId(req.params.id);

  const user = await User.findById(req.params.id).select('-password').lean();

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  res.json({ success: true, data: user });
});

/**
 * @desc    Update user role
 * @route   PUT /api/v1/users/:id/role
 * @access  Private (Admin only)
 */
export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;

  if (!['user', 'admin'].includes(role)) {
    throw new ApiError(400, 'Invalid role');
  }

  validateObjectId(req.params.id);

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true }
  )
    .select('-password')
    .lean();

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  res.json({
    success: true,
    message: 'User role updated',
    data: user,
  });
});

/**
 * @desc    Delete user
 * @route   DELETE /api/v1/users/:id
 * @access  Private (Admin only)
 */
export const deleteUser = asyncHandler(async (req, res) => {
  validateObjectId(req.params.id);

  if (req.user.id === req.params.id) {
    throw new ApiError(400, 'Admin cannot delete own account');
  }

  const user = await User.findById(req.params.id);

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  await user.deleteOne();

  res.json({
    success: true,
    message: 'User deleted successfully',
  });
});
