import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import authService from '../services/authService.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Verifies the Bearer token at the server level and attaches req.user.
 * Token validation happens here BEFORE any protected handler runs.
 */
export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) throw ApiError.unauthorized('Authentication token missing');

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret);
  } catch {
    throw ApiError.unauthorized('Invalid or expired token');
  }

  req.user = await authService.getById(payload.sub);
  next();
});

export default protect;
