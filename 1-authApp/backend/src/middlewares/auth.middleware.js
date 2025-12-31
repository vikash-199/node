// 401 means - you are not authenticated in a simple lang server doesn't know who you are
//👉 decoded is user info that is coming from the TOKEN, not from the database.
import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/ApiError.js';

// Protect routes using JWT
export const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) throw new ApiError(401, 'Token missing');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next();
  } catch {
    throw new ApiError(401, 'Invalid token');
  }
};
