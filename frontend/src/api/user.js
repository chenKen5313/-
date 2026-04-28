import axios from './axios';

export async function login(username, password) {
  const response = await axios.post('/users/login', { username, password });
  return response.data;
}

export async function register(username, password, name, phone) {
  const response = await axios.post('/users/register', { username, password, name, phone });
  return response.data;
}

export async function getUserProfile() {
  const response = await axios.get('/users/profile');
  return response.data;
}

export async function getAllUsers() {
  const response = await axios.get('/users');
  return response.data;
}

export async function updateUser(id, data) {
  const response = await axios.put(`/users/${id}`, data);
  return response.data;
}

export async function deleteUser(id) {
  const response = await axios.delete(`/users/${id}`);
  return response.data;
}
