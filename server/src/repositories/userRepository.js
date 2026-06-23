import User from '../models/User.js';

/**
 * Data Repository Layer — the only layer that talks to the User model directly.
 */
const userRepository = {
  create(data) {
    return User.create(data);
  },

  findById(id) {
    return User.findById(id);
  },

  findByEmail(email, { withPassword = false } = {}) {
    const query = User.findOne({ email: email.toLowerCase() });
    return withPassword ? query.select('+password') : query;
  },

  // Used for login: we need the hashed password to compare.
  findByIdWithPassword(id) {
    return User.findById(id).select('+password');
  },

  existsByEmailOrUsername(email, username) {
    return User.findOne({ $or: [{ email: email.toLowerCase() }, { username }] });
  },
};

export default userRepository;
