import axiosInstance from './axiosInstance';

export const getApplications = () => axiosInstance.get('/api/applications');
export const applyToJob = (data: any) => axiosInstance.post('/api/applications', data);
export const getApplicationById = (id: number) => axiosInstance.get(`/api/applications/${id}`); 