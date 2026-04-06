import api from './api';

export const registerUser = async (payload) => {
  const response = await api.post('/api/users/register', payload);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await api.post('/api/users/login', payload);
  return response.data;
};
