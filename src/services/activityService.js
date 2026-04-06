import api from './api';

export const fetchActivities = async () => {
  const response = await api.get('/api/activities');
  return response.data || [];
};

export const createActivity = async (payload) => {
  const response = await api.post('/api/activities', payload);
  return response.data;
};

export const deleteActivity = async (id) => {
  const response = await api.delete(`/api/activities/${id}`);
  return response.data;
};
