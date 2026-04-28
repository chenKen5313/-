import axios from './axios';

export async function createReport(data) {
  const response = await axios.post('/reports', data);
  return response.data;
}

export async function getReports(params = {}) {
  const response = await axios.get('/reports', { params });
  return response.data;
}

export async function getReportById(id) {
  const response = await axios.get(`/reports/${id}`);
  return response.data;
}

export async function updateReport(id, data) {
  const response = await axios.put(`/reports/${id}`, data);
  return response.data;
}

export async function deleteReport(id) {
  const response = await axios.delete(`/reports/${id}`);
  return response.data;
}

export async function getReportStats() {
  const response = await axios.get('/reports/stats');
  return response.data;
}
