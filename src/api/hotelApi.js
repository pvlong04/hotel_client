import axiosClient from './axiosClient';

const hotelApi = {
  getCurrentHotel: () => axiosClient.get('/hotels/current'),
  updateCurrentHotel: (data) => axiosClient.put('/hotels/current', data),
  searchHotels: (data) => axiosClient.post('/hotels/search', data),
  getHotelById: (hotelId) => axiosClient.get(`/hotels/${hotelId}`),
  createHotel: (data) => axiosClient.post('/hotels', data),
  updateHotel: (hotelId, data) => axiosClient.put(`/hotels/${hotelId}`, data),
  deleteHotel: (hotelId) => axiosClient.delete(`/hotels/${hotelId}`),
};

export default hotelApi;
