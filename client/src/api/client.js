import axios from 'axios';

const TOKEN_KEY = 'propspace_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Request interceptor: attach the JWT to every outbound request centrally.
api.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: normalize errors and auto-logout on expired tokens.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.message || error.message || 'Something went wrong';
    const details = error.response?.data?.details;

    if (status === 401 && tokenStore.get()) {
      tokenStore.clear();
      // Notify the app so the AuthContext can redirect to /auth.
      window.dispatchEvent(new Event('propspace:unauthorized'));
    }

    return Promise.reject({ status, message, details });
  }
);

export default api;
