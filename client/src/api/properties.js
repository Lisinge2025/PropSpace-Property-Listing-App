import api from './client.js';

export const propertiesApi = {
  // Public, filterable feed. `params` -> { city, minPrice, maxPrice, propertyType, listingType, q, page }
  list: (params) => api.get('/properties', { params }).then((r) => r.data),
  mine: () => api.get('/properties/mine').then((r) => r.data),
  get: (id) => api.get(`/properties/${id}`).then((r) => r.data),
  create: (payload) => api.post('/properties', payload).then((r) => r.data),
  update: (id, payload) => api.put(`/properties/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/properties/${id}`).then((r) => r.data),
};
