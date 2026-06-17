import axios from 'axios';

// Default config
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // IMPORTANT: to send and receive cookies automatically
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for responses to handle 401 Unauthorized globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Logic for handling unauthorized, maybe redirect to login or clear store
      console.warn('Unauthorized access. Redirecting to login...');
    }
    return Promise.reject(error);
  }
);
