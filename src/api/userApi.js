import axiosClient from './axiosClient';

const userApi = {
  getAllUsers: (params) => axiosClient.get('/users', { params }),
  getMyProfile: () => axiosClient.get('/users/me'),
  getUserById: (id) => axiosClient.get(`/users/${id}`),
  createUser: (data) => axiosClient.post('/users', data),
  updateUser: (id, data) => axiosClient.put(`/users/${id}`, data),
  deleteUser: (id) => axiosClient.delete(`/users/${id}`),
  updateUserStatus: (id, status) => axiosClient.patch(`/users/${id}/status`, null, { params: { status } }),
};

export default userApi;
