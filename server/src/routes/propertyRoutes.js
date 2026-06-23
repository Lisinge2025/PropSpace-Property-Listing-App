import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';
import { PROPERTY_TYPES, LISTING_TYPES, PROPERTY_STATUSES } from '../models/Property.js';
import {
  listProperties,
  listMyProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
} from '../controllers/propertyController.js';

const router = Router();

const propertyValidators = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('country').trim().notEmpty().withMessage('Country is required'),
  body('propertyType').isIn(PROPERTY_TYPES).withMessage('Invalid property type'),
  body('listingType').optional().isIn(LISTING_TYPES).withMessage('Invalid listing type'),
  body('status').optional().isIn(PROPERTY_STATUSES).withMessage('Invalid status'),
  body('bedrooms').optional().isInt({ min: 0 }),
  body('bathrooms').optional().isFloat({ min: 0 }),
  body('area').optional().isFloat({ min: 0 }),
  body('images').optional().isArray().withMessage('Images must be an array of URLs'),
  body('images.*').optional().isURL().withMessage('Each image must be a valid URL'),
];

// Private feed must be declared before "/:id" so it isn't treated as an id.
router.get('/mine', protect, listMyProperties);

router
  .route('/')
  .get(listProperties)
  .post(protect, propertyValidators, validate, createProperty);

router
  .route('/:id')
  .get(getProperty)
  .put(protect, propertyValidators, validate, updateProperty)
  .delete(protect, deleteProperty);

export default router;
