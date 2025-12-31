import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import {
  generateAccessToken,
  generateRefreshToken,
} from '../services/token.service.js';

// User registration
export const register = async (req, res) => {
  const user = await User.create(req.body);

  res.status(201).json({
    success: true,
    message: 'User registered',
  });
};

// User login
export const login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) throw new ApiError(401, 'Invalid credentials');

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  res.json({ accessToken, refreshToken });
};
