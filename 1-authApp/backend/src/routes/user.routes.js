import express from 'express';
import {
  getMyProfile,
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
} from '../controllers/user.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

/**
 * Role-based access middleware
 * Only allow admins to access certain routes
 */
const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    throw new ApiError(403, 'Admin access required');
  }
  next();
};

/**
 * Get logged-in user's profile
 * GET /api/v1/users/me
 */
router.get('/me', authenticate, asyncHandler(getMyProfile));

/**
 * Get all users (Admin only)
 * GET /api/v1/users
 */
router.get('/', authenticate, authorizeAdmin, asyncHandler(getAllUsers));

/**
 * Get user by ID (Admin only)
 * GET /api/v1/users/:id
 */
router.get('/:id', authenticate, authorizeAdmin, asyncHandler(getUserById));

/**
 * Update user role (Admin only)
 * PUT /api/v1/users/:id/role
 */
router.put(
  '/:id/role',
  authenticate,
  authorizeAdmin,
  asyncHandler(updateUserRole)
);

/**
 * Delete user (Admin only)
 * DELETE /api/v1/users/:id
 */
router.delete('/:id', authenticate, authorizeAdmin, asyncHandler(deleteUser));

export default router;
