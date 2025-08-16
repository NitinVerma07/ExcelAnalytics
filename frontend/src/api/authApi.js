import axiosInstance from './axiosInstance';

export const registerUser = (userData) => {
  return axiosInstance.post('/api/auth/register', userData);
};

export const loginUser = (credentials) => {
  return axiosInstance.post('/api/auth/login', credentials);
};

export const googleLogin = (tokenId) => {
  return axiosInstance.post('/api/auth/google', { tokenId });
};
