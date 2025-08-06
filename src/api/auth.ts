import axiosInstance from './axiosInstance';

export const login = (data: { email: string; password: string }) =>
  axiosInstance.post('/api/auth/login', data);

export const register = (data: { name: string; email: string; password: string; role: string }) =>
  axiosInstance.post('/api/auth/register', data);

export const logout = () => axiosInstance.post('/api/auth/logout'); 