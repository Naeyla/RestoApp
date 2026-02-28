import axios from 'axios'

const API_URL = 'http://127.0.0.1:8000/api'

const getAuthHeaders = () => {
  const token = localStorage.getItem('token')
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  }
}

// ── Menu Management ──
export const getMenus = async () => {
  const response = await axios.get(`${API_URL}/menu`, getAuthHeaders())
  return response.data
}

export const createMenu = async (data) => {
  const response = await axios.post(`${API_URL}/menu`, data, getAuthHeaders())
  return response.data
}

export const updateMenu = async (id, data) => {
  const response = await axios.put(`${API_URL}/menu/${id}`, data, getAuthHeaders())
  return response.data
}

export const deleteMenu = async (id) => {
  const response = await axios.delete(`${API_URL}/menu/${id}`, getAuthHeaders())
  return response.data
}

// ── User / Employee Management ──
export const getUsers = async () => {
  const response = await axios.get(`${API_URL}/users`, getAuthHeaders())
  return response.data
}

export const createUser = async (data) => {
  const response = await axios.post(`${API_URL}/users`, data, getAuthHeaders())
  return response.data
}

export const updateUser = async (id, data) => {
  const response = await axios.put(`${API_URL}/users/${id}`, data, getAuthHeaders())
  return response.data
}

export const deleteUser = async (id) => {
  const response = await axios.delete(`${API_URL}/users/${id}`, getAuthHeaders())
  return response.data
}

// ── Category Management ──
export const getCategories = async () => {
  const response = await axios.get(`${API_URL}/kategori`, getAuthHeaders())
  return response.data
}

export const createCategory = async (data) => {
  const response = await axios.post(`${API_URL}/kategori`, data, getAuthHeaders())
  return response.data
}

export const updateCategory = async (id, data) => {
  const response = await axios.put(`${API_URL}/kategori/${id}`, data, getAuthHeaders())
  return response.data
}

export const deleteCategory = async (id) => {
  const response = await axios.delete(`${API_URL}/kategori/${id}`, getAuthHeaders())
  return response.data
}
