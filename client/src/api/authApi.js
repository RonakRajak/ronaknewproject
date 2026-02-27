import axios from 'axios';

const API = axios.create({ baseURL: '/api/auth' });

export const register = (data) => API.post('/register', data);
export const login = (data) => API.post('/login', data);
export const getUserFromToken = async (token) => {
  const payload = JSON.parse(atob(token.split('.')[1]));
  return payload;
};