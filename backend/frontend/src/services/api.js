import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => API.post('/auth/register/', data),
  login: (data) => API.post('/auth/login/', data),
  logout: (data) => API.post('/auth/logout/', data),
  profile: () => API.get('/auth/profile/'),
};

export const categoryService = {
  list: () => API.get('/menu/categories/'),
  create: (data) => API.post('/menu/categories/', data),
  update: (id, data) => API.put(`/menu/categories/${id}/`, data),
  delete: (id) => API.delete(`/menu/categories/${id}/`),
};

export const foodService = {
  list: () => API.get('/menu/foods/'),
  detail: (id) => API.get(`/menu/foods/${id}/`),
  create: (data) => API.post('/menu/foods/', data),
  update: (id, data) => API.put(`/menu/foods/${id}/`, data),
  delete: (id) => API.delete(`/menu/foods/${id}/`),
};

export const tableService = {
  list: () => API.get('/tables/tables/'),
  create: (data) => API.post('/tables/tables/', data),
  update: (id, data) => API.put(`/tables/tables/${id}/`, data),
  delete: (id) => API.delete(`/tables/tables/${id}/`),
  patch: (id, data) => API.patch(`/tables/tables/${id}/`, data),
};

export const cartService = {
  get: () => API.get('/cart/'),
  add: (data) => API.post('/cart/items/', data),
  update: (id, data) => API.put(`/cart/items/${id}/`, data),
  remove: (id) => API.delete(`/cart/items/${id}/`),
  clear: () => API.delete('/cart/clear/'),
};

export const orderService = {
  place: () => API.post('/orders/place/', {}),
  list: () => API.get('/orders/'),
  detail: (id) => API.get(`/orders/${id}/`),
  updateStatus: (id, data) => API.patch(`/orders/${id}/status/`, data),
};

export const paymentService = {
  create: (data) => API.post('/payments/', data),
  list: () => API.get('/payments/list/'),
  detail: (id) => API.get(`/payments/${id}/`),
  bill: (id) => API.get(`/payments/bill/${id}/`),
};

export const dashboardService = {
  stats: () => API.get('/dashboard/'),
};
