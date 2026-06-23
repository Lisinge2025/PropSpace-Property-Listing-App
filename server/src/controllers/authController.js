import asyncHandler from '../utils/asyncHandler.js';
import authService from '../services/authService.js';

/**
 * Controllers handle HTTP shaping only — parse input, call services, map status.
 */
export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const result = await authService.register({ username, email, password });
  res.status(201).json({ success: true, ...result });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login({ email, password });
  res.status(200).json({ success: true, ...result });
});

export const me = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, user: req.user.toJSON() });
});
