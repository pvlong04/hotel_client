import axiosClient from './axiosClient';

const reservationApi = {
  checkAvailability: (data) => axiosClient.post('/reservations/availability', data),
  createReservation: (data) => axiosClient.post('/reservations', data),
  getReservationById: (id) => axiosClient.get(`/reservations/${id}`),
  getMyReservations: () => axiosClient.get('/reservations/me'),
  getReservations: (params) => axiosClient.get('/reservations', { params }),
  updateReservationStatus: (id, data) => axiosClient.patch(`/reservations/${id}/status`, data),
  createPayment: (data) => axiosClient.post('/reservations/payments', data),
  createCharge: (data) => axiosClient.post('/reservations/charges', data),
};

export default reservationApi;
