import axiosClient from './axiosClient';

const authApi = {
  login: (data) => axiosClient.post('/auth/login', data),
  register: (data) => axiosClient.post('/auth/register', data),
  refresh: (data) => axiosClient.post('/auth/refresh', data),
  logout: (data) => axiosClient.post('/auth/logout', data),
};

export default authApi;
