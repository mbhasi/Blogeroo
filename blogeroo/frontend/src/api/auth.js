import api from './axiosConfig';

export const signupRequest = (formData) =>
  api.post('/auth/signup/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const loginRequest = (credentials) => api.post('/auth/login/', credentials);

export const logoutRequest = () => api.post('/auth/logout/');

export const getMe = () => api.get('/auth/me/');

export const updateAccount = (data) => {
  if (data instanceof FormData) {
    return api.patch('/auth/me/', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }
  return api.patch('/auth/me/', data);
};

export const deleteAccount = () => api.delete('/auth/me/');
