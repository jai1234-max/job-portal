import axiosInstance from './axiosInstance';

export const getUsers = () => axiosInstance.get('/api/users');
export const getUserById = (id: number) => axiosInstance.get(`/api/users/${id}`);
export const updateUser = (id: number, data: any) => axiosInstance.put(`/api/users/${id}`, data);
export const deleteUser = (id: number) => axiosInstance.delete(`/api/users/${id}`); 