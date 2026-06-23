import ApiError from '../utils/ApiError.js';
import userRepository from '../repositories/userRepository.js';

const userService = {
  async getProfile(userId) {
    const user = await userRepository.findById(userId);
    if (!user) throw ApiError.notFound('User not found');
    return user.toJSON();
  },

  /**
   * Update editable profile fields (name, phone, avatar). Email/username/password
   * are intentionally NOT mutable here.
   */
  async updateProfile(userId, { username, phone, avatarUrl }) {
    const user = await userRepository.findById(userId);
    if (!user) throw ApiError.notFound('User not found');

    if (username !== undefined) user.username = username;
    if (phone !== undefined) user.phone = phone;
    if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;

    await user.save();
    return user.toJSON();
  },

  /**
   * Change password after verifying the current one.
   */
  async changePassword(userId, { currentPassword, newPassword }) {
    const user = await userRepository.findByIdWithPassword(userId);
    if (!user) throw ApiError.notFound('User not found');

    const matches = await user.comparePassword(currentPassword);
    if (!matches) throw ApiError.badRequest('Current password is incorrect');

    user.password = newPassword; // re-hashed by the pre-save hook
    await user.save();
    return { message: 'Password updated successfully' };
  },
};

export default userService;
