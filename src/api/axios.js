// src/api/axios.js - Axios configured to talk to our backend
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',  // Backend URL
});

// Automatically attach JWT token to every request if it exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers['authorization'] = token;
  return config;
});

export default API;
