import asyncHandler from '../utils/asyncHandler.js';
import userService from '../services/userService.js';

export const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user._id);
  res.status(200).json({ success: true, user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { username, phone, avatarUrl } = req.body;
  const user = await userService.updateProfile(req.user._id, { username, phone, avatarUrl });
  res.status(200).json({ success: true, user });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const result = await userService.changePassword(req.user._id, { currentPassword, newPassword });
  res.status(200).json({ success: true, ...result });
});
