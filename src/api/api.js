import axios from 'axios';

export const API_URL = 'http://localhost:3001';

export const api = axios.create({
  baseURL: API_URL,
});

// AUTH
export function loginRequest(data) {
  // возвращает промис
  return api.post('/auth/login', data).then((res) => res.data);
}

export function registerRequest(data) {
  return api.post('/auth/register', data).then((res) => res.data);
}

// USER
export function getUserRequest(id) {
  return api.get(`/users/${id}`).then((res) => res.data);
}

export function updateUserRequest(id, data) {
  return api.put(`/users/${id}`, data).then((res) => res.data);
}

// FEEDBACK
export function getFeedbackRequest() {
  return api.get('/feedback').then((res) => res.data);
}

export function createFeedbackRequest(data) {
  return api.post('/feedback', data).then((res) => res.data);
}

export function deleteFeedbackRequest(id) {
  return api.delete(`/feedback/${id}`).then((res) => res.data);
}

// (опционально) update
export function updateFeedbackRequest(id, data) {
  return api.put(`/feedback/${id}`, data).then((res) => res.data);
}