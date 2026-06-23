import mongoose from 'mongoose';

export const PROPERTY_TYPES = ['Apartment', 'House', 'Studio'];
export const LISTING_TYPES = ['Rent', 'Sale'];
export const PROPERTY_STATUSES = ['Active', 'Pending', 'Sold'];

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title is too long'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [4000, 'Description is too long'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    listingType: {
      type: String,
      enum: { values: LISTING_TYPES, message: 'Invalid listing type' },
      default: 'Rent',
    },
    propertyType: {
      type: String,
      enum: { values: PROPERTY_TYPES, message: 'Invalid property type' },
      required: [true, 'Property type is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
    },
    bedrooms: { type: Number, min: 0, default: 0 },
    bathrooms: { type: Number, min: 0, default: 0 },
    area: { type: Number, min: 0, default: 0 }, // square feet
    status: {
      type: String,
      enum: { values: PROPERTY_STATUSES, message: 'Invalid status' },
      default: 'Active',
    },
    images: {
      type: [String],
      default: [],
    },
    views: { type: Number, default: 0 },
    // Reference linking a listing to its owning user account.
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

// Text index supporting keyword search on the public feed.
propertySchema.index({ title: 'text', description: 'text', city: 'text' });

export default mongoose.model('Property', propertySchema);
