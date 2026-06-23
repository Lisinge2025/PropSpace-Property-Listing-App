import ApiError from '../utils/ApiError.js';
import propertyRepository from '../repositories/propertyRepository.js';

/**
 * Builds a Mongo filter from public query params (city + price range + type).
 */
function buildFilter(query) {
  const filter = {};
  if (query.city) filter.city = new RegExp(`^${escapeRegex(query.city)}`, 'i');
  if (query.propertyType) filter.propertyType = query.propertyType;
  if (query.listingType) filter.listingType = query.listingType;

  const min = Number(query.minPrice);
  const max = Number(query.maxPrice);
  if (!Number.isNaN(min) || !Number.isNaN(max)) {
    filter.price = {};
    if (!Number.isNaN(min)) filter.price.$gte = min;
    if (!Number.isNaN(max)) filter.price.$lte = max;
  }

  if (query.q) {
    filter.$or = [
      { title: new RegExp(escapeRegex(query.q), 'i') },
      { description: new RegExp(escapeRegex(query.q), 'i') },
      { city: new RegExp(escapeRegex(query.q), 'i') },
    ];
  }
  return filter;
}

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const propertyService = {
  async list(query) {
    const filter = buildFilter(query);
    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 9));
    return propertyRepository.findMany(filter, { page, limit });
  },

  async getById(id, { trackView = false } = {}) {
    const property = await propertyRepository.findById(id);
    if (!property) throw ApiError.notFound('Property not found');
    if (trackView) propertyRepository.incrementViews(id).catch(() => {});
    return property;
  },

  async listMine(ownerId) {
    return propertyRepository.findByOwner(ownerId);
  },

  async create(ownerId, data) {
    return propertyRepository.create({ ...data, owner: ownerId });
  },

  /**
   * Ownership is enforced here before any write reaches the database.
   */
  async update(id, userId, data) {
    const property = await propertyRepository.findById(id);
    if (!property) throw ApiError.notFound('Property not found');
    if (property.owner._id.toString() !== userId.toString()) {
      throw ApiError.forbidden('You can only modify your own listings');
    }
    return propertyRepository.update(id, data);
  },

  async remove(id, userId) {
    const property = await propertyRepository.findById(id);
    if (!property) throw ApiError.notFound('Property not found');
    if (property.owner._id.toString() !== userId.toString()) {
      throw ApiError.forbidden('You can only delete your own listings');
    }
    await propertyRepository.delete(id);
    return { message: 'Listing deleted' };
  },
};

export default propertyService;
