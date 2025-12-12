import api from './api';

export function listProducts() {
  return api.get('/products');
}
export function createProduct(payload) {
  return api.post('/products', payload);
}
export function updateProduct(id, payload) {
  return api.put(`/products/${id}`, payload);
}
export function deleteProduct(id) {
  return api.delete(`/products/${id}`);
}
