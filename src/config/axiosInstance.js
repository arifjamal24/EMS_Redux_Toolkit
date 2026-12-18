import axios from 'axios';

const api = axios.create({
  // Use import.meta.env.VITE_API_URL for Vite, or process.env.REACT_APP_API_URL for Create React App
  baseURL: 'https://6b23c43b3f297a0c91528fe2.mockapi.io',
  timeout: 5000, // Request timeout in milliseconds (10 seconds)
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;