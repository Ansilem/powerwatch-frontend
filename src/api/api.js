import axios from 'axios';

// 1. Create the base connection to Render
const API = axios.create({ 
  baseURL: 'https://powerwatch-backend.onrender.com/api' 
});

// 2. Export the specific functions the Dashboard is asking for
export const fetchPrediction = (city) => API.get(`/predict?city=${city}`);

export const fetchNews = () => API.get('/news');

// Also export the default API just in case
export default API;