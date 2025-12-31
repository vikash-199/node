import mongoose from 'mongoose';
import { ApiError } from './ApiError.js';

/**
 * Validate MongoDB ObjectId
 * Throws ApiError if invalid
 * @param {string} id
 */
export const validateObjectId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, 'Invalid ID format');
  }
};
