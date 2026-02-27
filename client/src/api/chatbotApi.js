import axios from 'axios';

const API = axios.create({ baseURL: '/api/chat' });

export const sendChatMessage = (message, token) =>
  API.post('/', { message }, { headers: { Authorization: `Bearer ${token}` } });
