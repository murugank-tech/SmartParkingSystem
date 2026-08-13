import axios from 'axios';

const HOST = 'http://localhost:8011/api';

export const loginUser = (email, password) =>
  axios.post(`${HOST}/auth/login?email=${email}&password=${password}`);
export const registerUser = (userData) =>
  axios.post(`${HOST}/auth/register`, userData);
export const getEnterprises = () => axios.get(`${HOST}/auth/enterprises`);

export const getSlots = () => axios.get(`${HOST}/parking/slots`);
export const addSlot = (enterpriseId, slotData) => axios.post(`${HOST}/parking/slots/${enterpriseId}`, slotData);
export const deleteSlot = (id) => axios.delete(`${HOST}/parking/slots/${id}`);
export const checkInVehicle = (slotId, vehicleNumber, ownerName) =>
  axios.post(`${HOST}/parking/checkin/${slotId}?vehicleNumber=${vehicleNumber}&ownerName=${ownerName}`);
export const checkOutTicket = (ticketId) => axios.post(`${HOST}/parking/checkout/${ticketId}`);