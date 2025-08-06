import axiosInstance from './axiosInstance';

export const getJobs = () => axiosInstance.get('/api/jobs');
export const getJobById = (id: number) => axiosInstance.get(`/api/jobs/${id}`);
export const createJob = (data: any) => axiosInstance.post('/api/jobs/employer', data);
export const getMyJobs = () => axiosInstance.get('/api/jobs/employer/my-jobs');
export const updateJob = (id: number, data: any) => axiosInstance.put(`/api/jobs/employer/${id}`, data);
export const deleteJob = (id: number) => axiosInstance.delete(`/api/jobs/employer/${id}`); 