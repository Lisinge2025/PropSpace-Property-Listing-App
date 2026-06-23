import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
import { getProfile, updateProfile, changePassword } from '../controllers/userController.js';

const router = Router();

// All profile routes require a valid token.
router.use(protect);

router.get('/me', getProfile);

router.put(
  '/me',
  [
    body('username').optional().trim().isLength({ min: 2 }).withMessage('Username too short'),
    body('phone').optional().trim().isLength({ max: 30 }).withMessage('Phone too long'),
    body('avatarUrl').optional({ values: 'falsy' }).isURL().withMessage('Avatar must be a valid URL'),
  ],
  validate,
  updateProfile
);

router.put(
  '/me/password',
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  ],
  validate,
  changePassword
);

export default router;
