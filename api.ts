import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor to attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

// ----- Resource-specific API helpers -----
export const authApi = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  register: (data: any) => api.post('/auth/register', data),
};

export const attendanceApi = {
  getAll: () => api.get('/attendance'),
  update: (records: any[]) => api.put('/attendance', { records }),
};

export const feeApi = {
  getAll: () => api.get('/fees'),
  updateStatus: (id: string, status: string) => api.patch(`/fees/${id}`, { status }),
  create: (data: any) => api.post('/fees', data),
};

export const materialApi = {
  getAll: () => api.get('/materials'),
  create: (data: any) => api.post('/materials', data),
};

export const examApi = {
  getAll: () => api.get('/exams'),
  submit: (examId: string, answers: Record<number, number>) => api.post(`/exams/${examId}/submit`, { answers }),
};

export const eventApi = {
  getAll: () => api.get('/events'),
  create: (data: any) => api.post('/events', data),
};

export const timetableApi = {
  getForClass: (className: string) => api.get(`/timetable/${className}`),
};

export const notificationApi = {
  getAll: () => api.get('/notifications'),
  markRead: (id: string) => api.patch(`/notifications/${id}`),
  clearAll: () => api.delete('/notifications'),
};

// (You can add more endpoints for students, teachers, etc. later)