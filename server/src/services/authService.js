import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import ApiError from '../utils/ApiError.js';
import userRepository from '../repositories/userRepository.js';

function signToken(user) {
  return jwt.sign({ sub: user._id.toString() }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

const authService = {
  /**
   * Register a new account. Password hashing/salting happens in the model hook.
   */
  async register({ username, email, password }) {
    const existing = await userRepository.existsByEmailOrUsername(email, username);
    if (existing) {
      throw ApiError.conflict('Email or username is already in use');
    }
    const user = await userRepository.create({ username, email, password });
    const token = signToken(user);
    return { user: user.toJSON(), token };
  },

  /**
   * Validate credentials and issue a JWT.
   */
  async login({ email, password }) {
    const user = await userRepository.findByEmail(email, { withPassword: true });
    if (!user) throw ApiError.unauthorized('Invalid email or password');

    const matches = await user.comparePassword(password);
    if (!matches) throw ApiError.unauthorized('Invalid email or password');

    const token = signToken(user);
    return { user: user.toJSON(), token };
  },

  /**
   * Resolve the user behind a token id (used by the auth middleware).
   */
  async getById(id) {
    const user = await userRepository.findById(id);
    if (!user) throw ApiError.unauthorized('Account no longer exists');
    return user;
  },
};

export default authService;
