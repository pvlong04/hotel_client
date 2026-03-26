import axiosClient from './axiosClient';

const roomApi = {
  getRooms: (params) => axiosClient.get('/rooms', { params }),
  getRoomById: (id) => axiosClient.get(`/rooms/${id}`),
  createRoom: (data) => axiosClient.post('/rooms/add_rooms', data),
  updateRoom: (id, data) => axiosClient.put(`/rooms/${id}`, data),
  deleteRoom: (id) => axiosClient.delete(`/rooms/${id}`),
  getAvailableRooms: (hotelId, checkIn, checkOut) =>
    axiosClient.get('/rooms/available', { params: { hotelId, checkIn, checkOut } }),
  getRoomImages: (id) => axiosClient.get(`/rooms/${id}/images`),
};

export default roomApi;
