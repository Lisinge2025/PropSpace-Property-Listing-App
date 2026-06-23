import Property from '../models/Property.js';

/**
 * Data Repository Layer — encapsulates all direct Property model queries.
 */
const propertyRepository = {
  create(data) {
    return Property.create(data);
  },

  findById(id) {
    return Property.findById(id).populate('owner', 'username email phone avatarUrl');
  },

  /**
   * Paginated public feed with optional filters.
   * @param {object} filter mongo filter object
   * @param {object} opts { page, limit, sort }
   */
  async findMany(filter, { page = 1, limit = 9, sort = '-createdAt' } = {}) {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Property.find(filter)
        .populate('owner', 'username avatarUrl')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Property.countDocuments(filter),
    ]);
    return { items, total, page, limit, pages: Math.ceil(total / limit) || 1 };
  },

  findByOwner(ownerId) {
    return Property.find({ owner: ownerId }).sort('-createdAt');
  },

  update(id, data) {
    return Property.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  delete(id) {
    return Property.findByIdAndDelete(id);
  },

  incrementViews(id) {
    return Property.findByIdAndUpdate(id, { $inc: { views: 1 } });
  },
};

export default propertyRepository;
