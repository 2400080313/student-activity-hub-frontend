import api from './api';

export const fetchAllRegistrations = async () => {
  const response = await api.get('/api/registrations');
  return response.data || [];
};

export const fetchRegistrationsByUser = async (userId) => {
  const response = await api.get(`/api/registrations/user/${userId}`);
  return response.data || [];
};

export const registerForActivity = async ({ userId, activityId }) => {
  const payload = {
    status: 'REGISTERED',
    user: { id: userId },
    activity: { id: activityId }
  };
  const response = await api.post('/api/registrations', payload);
  return response.data;
};
