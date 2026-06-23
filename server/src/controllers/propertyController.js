import asyncHandler from '../utils/asyncHandler.js';
import propertyService from '../services/propertyService.js';

// GET /api/properties — public, paginated, filterable feed
export const listProperties = asyncHandler(async (req, res) => {
  const data = await propertyService.list(req.query);
  res.status(200).json({ success: true, ...data });
});

// GET /api/properties/mine — author's private feed
export const listMyProperties = asyncHandler(async (req, res) => {
  const items = await propertyService.listMine(req.user._id);
  res.status(200).json({ success: true, items, total: items.length });
});

// GET /api/properties/:id — public detail (tracks a view)
export const getProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.getById(req.params.id, { trackView: true });
  res.status(200).json({ success: true, property });
});

// POST /api/properties — create (auth required)
export const createProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.create(req.user._id, req.body);
  res.status(201).json({ success: true, property });
});

// PUT /api/properties/:id — update (auth + ownership)
export const updateProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.update(req.params.id, req.user._id, req.body);
  res.status(200).json({ success: true, property });
});

// DELETE /api/properties/:id — delete (auth + ownership)
export const deleteProperty = asyncHandler(async (req, res) => {
  const result = await propertyService.remove(req.params.id, req.user._id);
  res.status(200).json({ success: true, ...result });
});
