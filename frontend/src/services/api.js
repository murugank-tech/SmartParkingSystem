import axios from 'axios';

const HOST = 'http://localhost:8011/api';

export const loginUser = (email, password) =>
  axios.post(`${HOST}/auth/login?email=${email}&password=${password}`);
export const registerUser = (userData) =>
  axios.post(`${HOST}/auth/register`, userData);
export const getEnterprises = () => axios.get(`${HOST}/auth/enterprises`);

export const getSlots = () => axios.get(`${HOST}/parking/slots`);
export const getSlotsWithEnterprise = () => axios.get(`${HOST}/parking/slots/with-enterprise`);
export const getSlotsByEnterprise = (enterpriseId) => axios.get(`${HOST}/parking/slots/enterprise/${enterpriseId}`);
export const addSlot = (enterpriseId, slotData) => axios.post(`${HOST}/parking/slots/${enterpriseId}`, slotData);
export const deleteSlot = (id) => axios.delete(`${HOST}/parking/slots/${id}`);

export const getFloors = (enterpriseId) => axios.get(`${HOST}/parking/floors/${enterpriseId}`);
export const addFloor = (enterpriseId, floorData) => axios.post(`${HOST}/parking/floors/${enterpriseId}`, floorData);
export const deleteFloor = (floorId) => axios.delete(`${HOST}/parking/floors/${floorId}`);

export const checkInVehicle = (slotId, vehicleNumber, ownerName, userId = null) => {
  let url = `${HOST}/parking/checkin/${slotId}?vehicleNumber=${vehicleNumber}&ownerName=${ownerName}`;
  if (userId) url += `&userId=${userId}`;
  return axios.post(url);
};
export const checkOutTicket = (ticketId) => axios.post(`${HOST}/parking/checkout/${ticketId}`);
export const getUserTickets = (userId) => axios.get(`${HOST}/parking/tickets/user/${userId}`);